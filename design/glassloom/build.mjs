import fs from "node:fs";
import { resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as icons from "lucide-react";
import { build } from "vite";
import assert from "node:assert/strict";

const read = (path) => fs.readFileSync(path, "utf8");
const uri = (file, mime) => "data:" + mime + ";base64," + fs.readFileSync(file).toString("base64");
const root = fileURLToPath(new URL(".", import.meta.url));
const loom = resolve(process.argv[2] || "");
const out = resolve(process.argv[3] || "design/glassloom/review");
process.chdir(root);
assert.equal(basename(loom), "glassloom-37e6947ca04ca946", "Pass the pinned web output directory");
fs.mkdirSync(out, { recursive: true });
const css = ["shared/icon-rail.css", "shared/tokens.css"]
  .map(read)
  .join("\n")
  .replace("@geist@", uri("shared/geist.woff2", "font/woff2"));
const notices = [
  read("shared/Geist-LICENSE.txt"),
  read(loom + "/LICENSE"),
  read("../../LICENSE"),
  read("../../node_modules/lucide-react/LICENSE"),
].join("\n");
const shader = read(loom + "/glass-1fe0b87783e752aa.wgsl");
for (const app of ["CloakIMG", "CloakPDF", "CloakResume"]) {
  const name = app.toLowerCase();
  const items = JSON.parse(read(name + "/tools.json"));
  const ids = new Set(items.map((item) => item.icon));
  for (const id of read("shared/icons.txt").trim().split(/\s+/)) ids.add(id);
  const glyphs = {};
  for (const id of ids) {
    assert(icons[id], id);
    glyphs[id] = renderToStaticMarkup(
      createElement(icons[id], { size: 20, strokeWidth: 1.7, "aria-hidden": "true" }),
    );
  }
  const data = {
    app,
    items,
    glyphs,
    shader,
    logo: uri("../../public/composer/" + name + "-dark.webp", "image/webp"),
  };
  if (name !== "cloakresume")
    for (const key of ["river", "coast"]) data[key] = uri("shared/" + key + ".jpg", "image/jpeg");
  const [result] = await build({
    configFile: false,
    publicDir: false,
    logLevel: "warn",
    resolve: { alias: { glassloom: resolve(loom, "index.mjs") } },
    build: {
      lib: { entry: resolve(name, "study.mjs"), formats: ["iife"], name: app },
      write: false,
      rolldownOptions: { output: { codeSplitting: false } },
    },
  });
  const script = (
    "window.fixture=" +
    JSON.stringify(data) +
    ";\n" +
    result.output[0].code
  ).replaceAll("</script", "<\\/script");
  const html =
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' +
    app +
    ' · Design study</title><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,interactive-widget=resizes-content"><meta name="referrer" content="no-referrer"><style>' +
    css +
    "\n" +
    read(name + "/layout.css") +
    '</style></head><body class="' +
    name +
    '"><canvas id="art" aria-hidden="true"></canvas><canvas id="optics" hidden aria-hidden="true"></canvas><main id="app"></main><div id="notice" role="status"></div><script>' +
    script +
    "</script><!--" +
    notices.replaceAll("--", "–") +
    "--></body></html>";
  fs.writeFileSync(resolve(out, app + ".html"), html);
  console.log(app, items.length, "commands");
}
