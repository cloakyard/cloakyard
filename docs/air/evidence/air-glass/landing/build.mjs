// Offline scroll study. Run from the repository with the pinned pnpm dependencies.
// Nothing here is imported by the site. Keep the original travel, folio and reveal code.
import { build } from "vite";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";

const output = process.argv[2];
if (!output?.endsWith(".html")) throw Error("Pass a new output .html path outside the checkout");
const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const root = here("../../../../../");
const plates = {};
const family = process.argv[3] === "--family" && process.argv[4];
if (process.argv[3] && !family) throw Error("Use --family <parent of the six product checkouts>");
for (const name of await readdir(root + "public/composer")) {
  if (!name.endsWith(".webp")) continue;
  const path = "/composer/" + name;
  plates[path] =
    "data:image/webp;base64," + (await readFile(root + "public" + path)).toString("base64");
}

// The full study is opt-in. Read only the original opening images from each
// product. Reuse the drawings and local ranges from the standalone chapters.
const examples = {};
let chapterCSS = "";
if (family) {
  const document = await readFile(here("chapters.html"), "utf8");
  const rules = document.match(/<style>([\s\S]*?)<\/style>/)[1];
  chapterCSS = rules
    .slice(rules.indexOf(".proof {"), rules.lastIndexOf("header {"))
    .replace(/#(resume|tools)\b/g, "#story-$1");
  if (!chapterCSS.includes("@keyframes arrive")) throw Error("Missing chapter motion");
  for (const slug of ["pdf", "resume", "img", "drop", "roll", "tools"]) {
    const name = "cloak" + slug;
    const site = ["drop", "roll", "tools"].includes(slug) ? "apps/site" : "";
    const section = document.split('<section id="' + slug + '"')[1].split("</section>")[0];
    const proof = section.match(/<div class="proof"[^>]*>([\s\S]*?)<\/div>/)[1];
    if (!proof.includes("<svg") || /<script|\son\w+=|href="(?!#|data:)/i.test(proof))
      throw Error("Expected local artwork for " + slug);
    examples[slug] =
      slug === "pdf"
        ? proof.replace(
            /<text([^>]*)>\s*0([12])\s*<\/text>/g,
            (_, attrs, number) =>
              `<text class="original-number"${attrs}>0${number}</text>` +
              `<text class="swapped-number"${attrs}>0${3 - number}</text>`,
          )
        : proof;
    for (const palette of ["light", "dark"]) {
      for (const suffix of ["", "-motion"]) {
        const file = name + "-opening" + suffix + "-" + palette + ".webp";
        const image = await readFile(resolve(family, name, site, "public/composer", file));
        plates[file] = "data:image/webp;base64," + image.toString("base64");
      }
    }
  }
}

// These adapters apply to this build only. Fail loudly if a source seam changes.
function adapt(code, id) {
  if (
    !id.startsWith(root + "src/components/") &&
    id !== root + "docs/air/composer.mjs" &&
    id !== root + "src/App.tsx"
  )
    return;
  function change(from, to) {
    const next = code.replace(from, to);
    if (next === code) throw Error("Update study adapter for " + id + " (" + from + ")");
    code = next;
  }
  if (id.endsWith("/composer.mjs")) {
    change(
      /sheet\.src = still\.src\.replace\(.+?\);/,
      'sheet.src = globalThis.plates[root.dataset.opening + "-motion-" + appearance + ".webp"];',
    );
  } else if (!family && id.endsWith("/App.tsx")) {
    change('querySelectorAll(".tool-paper")', 'querySelectorAll(".tool-sculpture picture")');
  } else if (!family && id.endsWith("/ToolEntry.tsx")) {
    change("paper.current.animate(", "paper.current.parentElement!.animate(");
  } else if (family && id.endsWith("/ToolEntry.tsx")) {
    change("href={tool.href}", 'href={"#visit-" + tool.slug}');
    change(/ArrowUpRight/g, "ArrowRight");
    // One link owns the artwork and the name. Source remains independent.
    change(/<button\s+className="tool-nudge"[\s\S]*?\/>/, "");
    change(
      /<div\s+className="tool-sculpture"/,
      '<a href={"#visit-"+tool.slug} aria-hidden="true" tabIndex={-1} className="tool-sculpture"',
    );
    change(/<\/div>\s*<\/article>/, "</a></article>");
  } else if (id.endsWith("/ProductMark.tsx")) {
    change("<picture>", '<picture className="app-disc">');
    change("src={src}", "src={globalThis.plates[src]}");
    change(/srcSet=\{(src\.replace\(.+?\))\}/, "srcSet={globalThis.plates[$1]}");
  } else if (id.endsWith("/GlassMark.tsx")) {
    change(/(srcSet|src)=("\/composer\/[^"]+\.webp")/g, "$1={globalThis.plates[$2]}");
  } else if (id.endsWith("/Brand.tsx")) {
    change('href="/"', 'href="#top"');
  } else if (id.endsWith("/Footer.tsx")) {
    change('href="/privacy/"', 'href="https://cloakyard.com/privacy/"');
    change('href="/#tools"', 'href="#tools"');
  } else if (id.endsWith("/Hero.tsx")) {
    change('href="#tools"', 'href="#web-title"');
    change("Explore the apps", "Web apps");
    change('href="#principles"', 'href="#macos-title" data-air-arrow="down"');
    change("Our approach", 'Mac apps <ArrowDown size={18} aria-hidden="true" />');
  } else if (id.endsWith("/ToolSection.tsx")) {
    change(/Native Swift apps for macOS.*?27\./, "Check each app’s requirements.");
    change("<h2 id=", "<h2 tabIndex={-1} id=");
    if (family) {
      code = 'import {ArrowDown,ArrowUp} from "lucide-react";\n' + code;
      change('title: "macOS apps"', 'title: "Mac apps"');
      change(
        "<p>{group.description}</p>",
        `<a className="platform-jump" href={group.type==="web"?"#macos-title":"#web-title"}>
        {group.type==="web"?<>Mac apps <ArrowDown size={15} aria-hidden="true"/></>:<>Web apps <ArrowUp size={15} aria-hidden="true"/></>}
        </a><p>{group.description}</p>`,
      );
    }
  } else if (family && id.endsWith("/tools-navigation.ts")) {
    change('.hero-actions a[href^="#"]', '.hero-actions a[href^="#"], .platform-jump');
  } else if (id.endsWith("/mobile/interaction.ts")) {
    change(
      "setPaperPose(papers[i], { tilt, turn });",
      `const light = { tilt, turn, offset: (p.x - xMin) / width - 0.5 };
      setPaperPose(papers[i], light);
      sheets[i].style.setProperty("--reflection", reflection(light));`,
    );
    // A touch down may be the start of a scroll. Confirm intent on tap or lateral pull.
    change(
      /describe\(i\);\s*handle.setPointerCapture/,
      'if (e.pointerType !== "touch") describe(i); handle.setPointerCapture',
    );
    change(
      "if (Math.hypot(dx, dy) > 3) dragging.moved = true;",
      `if (!dragging.moved && Math.hypot(dx, dy) > 3) {
      if (e.pointerType === "touch" && Math.abs(dy) >= Math.abs(dx)) return;
      if (e.pointerType === "touch") describe(i);
      dragging.moved = true;
    }`,
    );
  } else if (id.endsWith("/paper-transit.ts")) {
    // Carry the reflection on the same picture as the registered image.
    change("image, clone, index, basis", "image, clone, disc: flyingPicture, index, basis");
    change("image, clone, index } = item", "image, clone, disc, index } = item");
    change(
      "turn: (orientation?.turn",
      "offset: (orientation?.offset ?? 0) * (1 - t), turn: (orientation?.turn",
    );
    change(
      "clone.style.transform =",
      `disc.style.setProperty("--rim-scale", String(item.basis / flight.width));
      disc.style.setProperty("--reflection", reflection(flight));
      disc.style.transform =`,
    );
    change("clone.style.opacity =", "disc.style.opacity =");
    // A browser centring the first focus target can scroll beyond the release
    // line with enlarged text. Keep the whole set available below the fold.
    change(
      "branchCapacity ? 0.14 : 0.4",
      "branchCapacity ? 0.14 : scene.heroTop > height ? 0.22 : 0.4",
    );
  } else if (id.endsWith("/PaperMobile.tsx")) {
    change("Nudge the ${tool.name} logo", "Select ${tool.name}");
    change(
      "data-paper-grip={tool.slug}",
      `data-paper-grip={tool.slug}
      aria-pressed={tool === active}
      tabIndex={tool === (active ?? items[0]) ? 0 : -1}
      onKeyDown={moveSelection}`,
    );
    change(/<figcaption[\s\S]*?<\/figcaption>/, "<Destination active={active} />");
    if (family) {
      change('role={interactive ? "group" : "img"}', 'role="group"');
      change(
        /: null\}\s*<\/div>\s*<\/div>\s*\{interactive \? \(\s*<Destination active=\{active\} \/>\s*\) : null\}/,
        ": <StaticTargets items={items} active={active} choose={selectPiece}/> }</div></div><Destination active={active}/>",
      );
    }
    code =
      'import { Destination, moveSelection, StaticTargets } from "' +
      here("Destination.jsx") +
      '";\n' +
      code;
  }
  if (/\/mobile\/(interaction|paper-transit)\.ts$/.test(id))
    code = 'import { reflection } from "' + here("reflection.mjs") + '";\n' + code;
  if (/\/(GlassMark\.tsx|folio\.ts|Principles\.tsx)$/.test(id))
    change(/`\/composer\/[^`]+\.webp`/g, "globalThis.plates[$&]");
  return code;
}

const result = await build({
  root,
  configFile: false,
  publicDir: false,
  define: { __FAMILY__: JSON.stringify(Boolean(family)) },
  logLevel: "warn",
  plugins: [{ name: "scroll-study", enforce: "pre", transform: adapt }],
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: Infinity,
    modulePreload: false,
    rolldownOptions: {
      input: here(family ? "Family.jsx" : "entry.mjs"),
      output: { codeSplitting: false },
    },
  },
});
const parts = result.output;
const script = parts.find((x) => x.type === "chunk");
const css = parts.find((x) => x.fileName.endsWith(".css"));
if (parts.length !== 2 || !script || !css || script.imports.length)
  throw Error("Expected one self-contained script and stylesheet");
const fallback = (await readFile(root + "index.html", "utf8"))
  .match(/<noscript>[\s\S]*?<\/noscript>/)[0]
  .replaceAll("%BASE_URL%", "https://cloakyard.com/");
await writeFile(
  output,
  `<!doctype html><html lang="en"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Cloakyard · Air Glass scroll study</title>
<style>` +
    chapterCSS +
    css.source +
    `</style>
<body id="top"><div id="root"></div>` +
    fallback +
    '<script type="module">globalThis.plates=' +
    JSON.stringify(plates) +
    ";globalThis.examples=" +
    JSON.stringify(examples) +
    ";\n" +
    script.code.replace(/<\/script/gi, "<\\/script") +
    "</script></body></html>",
  { flag: "wx" },
);
