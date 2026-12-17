// Offline scroll study. Run from the repository with the pinned pnpm dependencies.
// Nothing here is imported by the site. Keep the original travel, folio and reveal code.
import { build } from "vite";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const output = process.argv[2];
if (!output?.endsWith(".html")) throw Error("Pass a new output .html path outside the checkout");
const here = (file) => fileURLToPath(new URL(file, import.meta.url));
const root = here("../../../../../");
const plates = {};
for (const name of await readdir(root + "public/composer")) {
  if (!name.endsWith(".webp")) continue;
  const path = "/composer/" + name;
  plates[path] =
    "data:image/webp;base64," + (await readFile(root + "public" + path)).toString("base64");
}

// These adapters apply to this build only. Fail loudly if a source seam changes.
function adapt(code, id) {
  if (!id.startsWith(root + "src/components/")) return;
  function change(from, to) {
    const next = code.replace(from, to);
    if (next === code) throw Error("Update study adapter for " + id + " (" + from + ")");
    code = next;
  }
  if (id.endsWith("/ProductMark.tsx")) {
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
  } else if (id.endsWith("/paper-transit.ts")) {
    // A browser centring the first focus target can scroll beyond the release
    // line with enlarged text. Keep the whole set available below the fold.
    change(
      "branchCapacity ? 0.14 : 0.4",
      "branchCapacity ? 0.14 : scene.heroTop > height ? 0.22 : 0.4",
    );
  } else if (id.endsWith("/PaperMobile.tsx")) {
    change(
      "data-paper-grip={tool.slug}",
      `data-paper-grip={tool.slug}
      aria-pressed={tool === active}
      tabIndex={tool === (active ?? items[0]) ? 0 : -1}
      onKeyDown={moveSelection}`,
    );
    change(/<figcaption[\s\S]*?<\/figcaption>/, "<Destination active={active} />");
    code = 'import { Destination, moveSelection } from "' + here("Destination.jsx") + '";\n' + code;
  }
  if (/\/(GlassMark\.tsx|folio\.ts|Principles\.tsx)$/.test(id))
    change(/`\/composer\/[^`]+\.webp`/g, "globalThis.plates[$&]");
  return code;
}

const result = await build({
  root,
  configFile: false,
  publicDir: false,
  logLevel: "warn",
  plugins: [{ name: "scroll-study", enforce: "pre", transform: adapt }],
  build: {
    write: false,
    cssCodeSplit: false,
    assetsInlineLimit: Infinity,
    modulePreload: false,
    rolldownOptions: { input: here("entry.mjs"), output: { codeSplitting: false } },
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
    css.source +
    `</style>
<body id="top"><div id="root"></div>` +
    fallback +
    '<script type="module">globalThis.plates=' +
    JSON.stringify(plates) +
    ";\n" +
    script.code.replace(/<\/script/gi, "<\\/script") +
    "</script></body></html>",
  { flag: "wx" },
);
