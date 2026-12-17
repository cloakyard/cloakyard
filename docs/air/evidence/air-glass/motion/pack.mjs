// Build a single local file. Include the actual Air presence controller and tokens.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const read = (file, encoding = "utf8") => readFile(new URL(file, import.meta.url), encoding);
const air = "../../../../../design/air/";
const moduleURL = (source) =>
  "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const timing = moduleURL(await read(air + "motion.mjs"));
export const presence = moduleURL(
  (await read(air + "presence.mjs")).replace("./motion.mjs", timing),
);
export const hints = moduleURL((await read("hints.mjs")).replace(air + "presence.mjs", presence));
const workflows = ["writing", "drawing", "search", "privacy", "update"];
const modes = [
  "review",
  "recovery",
  "layers",
  "optics",
  "table",
  "intake",
  "colour",
  "landing",
  ...workflows,
];
export async function pack(mode = "") {
  const recovery = mode === "--recovery";
  const key = mode && !recovery ? mode.slice(2) : "study";
  const example = workflows.includes(key) ? "workflow" : key;
  const code = await read(example + ".mjs");
  const script = (
    example === "colour"
      ? code.replace(air + "colour.mjs", moduleURL(await read(air + "colour.mjs")))
      : code
  )
    .replace("./hints.mjs", hints)
    .replace("./refraction.mjs", moduleURL(await read("refraction.mjs")))
    .replace(air + "motion.mjs", timing)
    .replace(air + "presence.mjs", presence);
  const tokens = await read(air + "air.css"),
    css = await read("study.css");
  const extra = ["layers", "optics", "table", "intake", "colour", "landing", "workflow"].includes(
    example,
  )
    ? await read(example + ".css")
    : "";
  const template = await read(example === "study" ? "index.html" : example + ".html");
  const page =
    example === "landing" ? await (await import("./pack-landing.mjs")).landing(template) : template;
  const product =
    {
      study: "cloakimg",
      colour: "cloakimg",
      layers: "cloakimg",
      review: "cloakimg",
      writing: "cloakpdf",
      drawing: "cloakpdf",
      search: "cloakresume",
      intake: "cloakdrop",
    }[key] || "cloakyard";
  const html = page
    .replace('<html lang="en">', () => `<html lang="en" data-air-glass="${product}">`)
    .replace('data-flow="writing"', () => `data-flow="${key}"`)
    .replace("<body>", recovery ? '<body data-example="recovery">' : "<body>")
    .replace(
      "Air Glass · Motion study",
      recovery ? "Air Glass · Recovery example" : "Air Glass · Motion study",
    )
    .replace(/<link[^>]*air.css"[^>]*>/, () => "<style>" + tokens + "</style>")
    .replace(/<link[^>]*study.css"[^>]*>/, () => "<style>" + css + "</style>")
    .replace(
      `<link rel="stylesheet" href="./${example}.css" />`,
      () => "<style>" + extra + "</style>",
    )
    .replaceAll(
      "../alpine.webp",
      "data:image/webp;base64," + (await read("../alpine.webp", "base64")),
    )
    .replace(
      `<script type="module" src="./${example}.mjs"></script>`,
      () => '<script type="module">' + script + "</script>",
    );
  if (html.includes("../alpine.webp") || /<link |<script [^>]*src=/.test(html))
    throw new Error("Unpacked resource in the offline example");
  return html;
}
if (import.meta.main) {
  const flags = process.argv.slice(3);
  if (flags.length > 1 || flags.some((flag) => !modes.some((name) => "--" + name === flag)))
    throw new Error("Choose one study at a time");
  if (
    !process.argv[2]?.endsWith(".html") ||
    ["index", ...modes].some(
      (name) => resolve(process.argv[2]) === resolve(import.meta.dirname, name + ".html"),
    )
  )
    throw new Error("Provide an output .html file separate from the study sources");
  await writeFile(resolve(process.argv[2]), await pack(flags[0]));
}
