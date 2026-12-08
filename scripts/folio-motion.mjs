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

function leaf(paper, ink, progress, index) {
  const angle = Math.PI * progress;
  const curl = Math.sin(angle);
  // The second leaf settles just inside the first. The fore edge rises higher
  // than the rigid cover and the top and bottom edges bow as the paper flexes.
  const width = Math.cos(angle) * (1 - index * 0.028 * progress);
  const face = body(paper)
    .replace("4H319", "4Q272 " + (4 - 20 * curl) + " 319 4")
    .replace("201H215", "201Q270 " + (201 - 16 * curl) + " 215 201");
  const reverse =
    '<path d="M207 30H308 M207 39H282 M207 173H308" fill="none" stroke="#c8bfae" stroke-width="1.2" opacity=".56"/>';
  return hinge(face + (progress < 0.5 ? body(ink) : reverse), width, -0.22 * curl);
}

export async function prepareFolio(root, project, document, variant) {
  const paper = await readFile(join(project, "Assets", "privacy-leaf.svg"), "utf8");
  const prints = await Promise.all(
    [
      join(root, folio, "Assets", "sealed-letter.svg"),
      ...["open", "care"].map((name) => join(root, "variants", name, "sealed-letter.svg")),
    ].map((path) => readFile(path, "utf8")),
  );
  // A separate opaque paper group casts a moving shadow across the glass,
  // underneath the stationary stitched binding. Never reflect the printed ink.
  const group = document.groups.find((g) => g.layers[0].name === "Privacy leaf");
  const file = "turning-leaves.svg";
  document.groups.splice(1, 0, {
    ...group,
    layers: [{ name: "Turning leaves", "image-name": file }],
  });
  function pages(frame) {
    let leaves = '<path d="M174 18h2v2h-2Z" fill="#2653a9"/>'; // under the spine when closed
    if (frame > cover)
      leaves += leaf(paper, prints[0], Math.min(1, (frame - cover) / (first - cover)), 0);
    if (frame > first) leaves += leaf(paper, prints[1], (frame - first) / (last - first), 1);
    return paper.replace(body(paper), leaves);
  }
  const poster = variant === "care" ? last : variant === "open" ? first : cover;
  await writeFile(join(project, "Assets", file), pages(poster));
  const glass = document.groups.find((g) => g.layers[0].glass);
  const blur = glass["blur-material"];
  return {
    // Frost the ink beneath the closed cover. Restore the original material
    // by the time the cover crosses the binding.
    metadata(frame) {
      const contact = frame < cover / 2 ? Math.cos((Math.PI * frame) / cover) : 0;
      return JSON.stringify({
        ...document,
        groups: document.groups.map((g) =>
          g === glass ? { ...g, "blur-material": blur + 0.19 * contact } : g,
        ),
      });
    },
    layer(svg, name, frame) {
      if (name === "turning-leaves") return pages(frame);
      if (name === "sealed-letter") return prints[frame > first ? 2 : frame > cover ? 1 : 0];
      if (name !== "frosted-cover" || frame >= cover) return svg;
      const angle = (Math.PI * frame) / cover;
      const glass = body(svg);
      return svg.replace(glass, hinge(glass, -Math.cos(angle), 0.13 * Math.sin(angle)));
    },
  };
}
