import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import timing from "../src/folio.json" with { type: "json" };

export const folio = "Cloakyard-Folio.icon";
const [cover, first, last] = timing.pages;
export const sequence = {
  poses: Array.from({ length: last + 1 }, (_, i) => i),
  duration: timing.duration,
};

// The SVGs share a single book-local coordinate system inside the outer group.
function body(svg) {
  return svg.match(/<g transform="translate\(59 97\)[^>]+>([\s\S]*)<\/g>/)[1];
}

function hinge(content, scale, lift) {
  return `<g transform="translate(176 0) matrix(${scale} ${lift} 0 1 0 0) translate(-176 0)">${content}</g>`;
}

const reverse =
  '<path d="M207 30H308 M207 39H282 M207 173H308" fill="none" stroke="#c8bfae" stroke-width="1.2" opacity=".56"/>';

function restingLeaf(paper, index) {
  return hinge(body(paper) + reverse, -(1 - index * 0.028), 0);
}

function turn(paper, ink, progress, index) {
  const angle = Math.PI * progress;
  const lift = Math.sin(angle);
  const reach = Math.cos(angle);
  const root = 176 + 8 * reach;
  const width = (151 - index * 4.45 * progress) * reach;
  const height = 35 * lift;
  // Project a bowed sheet. The horizontal projection x(u) has a minimum
  // at the fold. Paint the back up to that point, then the front above it.
  // A flat scale would collapse all the paper into the spine at 90 degrees.
  const bend = 88 * lift ** 3;
  const fold = Math.min(1, Math.max(0, (bend - width) / (2 * bend)));
  const x = (u) => root + u * (width - bend * (1 - u));
  const y = (u) => -height * u;
  function face(start, end, print) {
    if (start === end) return "";
    const scale = (x(end) - x(start)) / 155;
    const slope = (y(end) - y(start)) / 155;
    // At the bend both sides share one continuous edge with a vertical
    // tangent. Only the free corners of the sheet are rounded.
    const curled = fold > 0 && fold < 1;
    const bow = lift * (end - start);
    let surface = body(paper)
      .replace("4H319", `4Q272 ${4 - 13 * bow} 319 4`)
      .replace("201H215", `201Q270 ${201 - 12 * bow} 215 201`);
    if (curled) {
      const top = 8 - 4 * fold;
      const bottom = 208 - 7 * fold;
      const rise = (height * (end - start)) / 2;
      const outline =
        start === 0
          ? `M180 8Q335 ${top + rise} 335 ${top}V${bottom}Q335 ${bottom + rise} 180 208Z`
          : `M180 ${top}Q180 ${top - rise} 318 4Q335 3 335 17V189Q335 200 318 201Q180 ${bottom - rise} 180 ${bottom}Z`;
      surface = surface.replace(/ d="[^"]+"/, ` d="${outline}"`);
    }
    return `<g transform="translate(${x(start)} ${y(start)}) matrix(${scale} ${slope} 0 1 0 0) translate(-180 0)">${surface}${print}</g>`;
  }
  return face(0, fold, reverse) + face(fold, 1, body(ink));
}

export async function prepareFolio(root, project, document, variant) {
  const paper = await readFile(join(project, "Assets", "privacy-leaf.svg"), "utf8");
  const prints = await Promise.all(
    [
      join(root, folio, "Assets", "sealed-letter.svg"),
      ...["open", "care"].map((name) => join(root, "variants", name, "sealed-letter.svg")),
    ].map((path) => readFile(path, "utf8")),
  );
  // Park completed pages behind the stitching. Only the lifted leaf crosses
  // in front of it, so the spine can never slice through a raised sheet.
  const group = document.groups.find((g) => g.layers[0].name === "Privacy leaf");
  const file = "turning-leaves.svg";
  const stack = { ...group, layers: [{ name: "Turned leaves", "image-name": file }] };
  document.groups.splice(1, 0, stack);
  const hidden = '<path d="M174 18h2v2h-2Z" fill="#2653a9"/>';
  function pages(frame) {
    let leaves = hidden;
    if (frame >= first) leaves += restingLeaf(paper, 0);
    if (frame === last) leaves += restingLeaf(paper, 1);
    return paper.replace(body(paper), leaves);
  }
  const flight = { ...group, layers: [{ name: "Raised page", "image-name": "raised-page.svg" }] };
  if (!variant) {
    document.groups.splice(1, 0, flight);
    await writeFile(join(project, "Assets", "raised-page.svg"), paper.replace(body(paper), hidden));
  }
  const airborne = (frame) => frame > cover && frame !== first && frame < last;
  const poster = variant === "care" ? last : variant === "open" ? first : cover;
  await writeFile(join(project, "Assets", file), pages(poster));
  const glass = document.groups.find((g) => g.layers[0].glass);
  const blur = glass["blur-material"];
  return {
    // Frost the ink beneath the closed cover. Restore the original material
    // by the time the cover crosses the binding.
    metadata(frame) {
      const contact = frame < cover / 2 ? Math.cos((Math.PI * frame) / cover) : 0;
      const top = airborne(frame) ? flight : frame > 0 && frame < cover ? glass : null;
      const groups = document.groups.filter((g) => g !== top && g !== flight);
      if (top) groups.unshift(top);
      return JSON.stringify({
        ...document,
        groups: groups.map((g) =>
          g === glass ? { ...g, "blur-material": blur + 0.19 * contact } : g,
        ),
      });
    },
    layer(svg, name, frame) {
      if (name === "raised-page" && airborne(frame)) {
        const index = frame > first ? 1 : 0;
        const start = timing.pages[index];
        const progress = (frame - start) / (timing.pages[index + 1] - start);
        return paper.replace(body(paper), turn(paper, prints[index], progress, index));
      }
      if (name === "turning-leaves") return pages(frame);
      if (name === "sealed-letter") return prints[frame > first ? 2 : frame > cover ? 1 : 0];
      if (name !== "frosted-cover" || frame >= cover) return svg;
      const angle = (Math.PI * frame) / cover;
      const glass = body(svg);
      const edge = frame === 0 ? 0 : 8 * Math.cos(angle);
      const transform = hinge(glass, -Math.cos(angle) + edge / 168, 0.13 * Math.sin(angle));
      return svg.replace(glass, `<g transform="translate(${edge} 0)">${transform}</g>`);
    },
  };
}
