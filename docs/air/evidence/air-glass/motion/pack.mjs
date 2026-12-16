// Build a single local file. Include the actual Air presence controller and tokens.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const read = (file, encoding = "utf8") => readFile(new URL(file, import.meta.url), encoding);
const air = "../../../../../design/air/";
const moduleURL = (source) =>
  "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const timing = moduleURL(await read(air + "motion.mjs"));
export const presence = moduleURL((await read(air + "presence.mjs")).replace("./motion.mjs", timing));
export const hints = moduleURL((await read("hints.mjs")).replace(air + "presence.mjs", presence));
export async function pack(mode = "") {
  const recovery = mode === "--recovery";
  const example = mode && !recovery ? mode.slice(2) : "study";
  const script = (await read(example + ".mjs"))
    .replace("./hints.mjs", hints)
    .replace("./refraction.mjs", moduleURL(await read("refraction.mjs")))
    .replace(air + "motion.mjs", timing)
    .replace(air + "presence.mjs", presence);
  const tokens = await read(air + "air.css"),
    css = await read("study.css");
  const extra = ["layers", "optics", "table"].includes(example) ? await read(example + ".css") : "";
  const html = (await read(example === "study" ? "index.html" : example + ".html"))
    .replace("<body>", recovery ? '<body data-example="recovery">' : "<body>")
    .replace(
      "Air Glass · Motion study",
      recovery ? "Air Glass · Recovery example" : "Air Glass · Motion study",
    )
    .replace(/<link[^>]*air.css"[^>]*>/, () => "<style>" + tokens + "</style>")
    .replace(/<link[^>]*study.css"[^>]*>/, () => "<style>" + css + "</style>")
    .replace(/<link[^>]*(?:layers|optics|table)\.css"[^>]*>/, () => "<style>" + extra + "</style>")
    .replaceAll(
      "../alpine.webp",
      "data:image/webp;base64," + (await read("../alpine.webp", "base64")),
    )
    .replace(
      /<script type="module" src="\.\/(?:study|review|layers|optics|table)\.mjs"><\/script>/,
      () => '<script type="module">' + script + "</script>",
    );
  if (html.includes("../alpine.webp") || /<link |<script [^>]*src=/.test(html))
    throw new Error("Unpacked resource in the offline example");
  return html;
}
if (import.meta.main) {
  const modes = ["--review", "--recovery", "--layers", "--optics", "--table"].filter((flag) =>
    process.argv.includes(flag),
  );
  if (modes.length > 1) throw new Error("Choose one study at a time");
  if (
    !process.argv[2]?.endsWith(".html") ||
    ["index.html", "review.html", "layers.html", "optics.html", "table.html"].some(
      (file) => resolve(process.argv[2]) === resolve(import.meta.dirname, file),
    )
  )
    throw new Error("Provide an output .html file separate from the study sources");
  await writeFile(resolve(process.argv[2]), await pack(modes[0]));
}
