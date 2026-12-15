// Build a single local file. Include the actual Air presence controller and tokens.
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const read = (file, encoding = "utf8") => readFile(new URL(file, import.meta.url), encoding);
const air = "../../../../../design/air/";
const moduleURL = (source) =>
  "data:text/javascript;base64," + Buffer.from(source).toString("base64");
const timing = moduleURL(await read(air + "motion.mjs"));
const presence = moduleURL((await read(air + "presence.mjs")).replace("./motion.mjs", timing));
const script = (await read("study.mjs"))
  .replace(air + "motion.mjs", timing)
  .replace(air + "presence.mjs", presence);
const tokens = await read(air + "air.css"),
  css = await read("study.css");
const recovery = process.argv.includes("--recovery");
const html = (await read("index.html"))
  .replace("<body>", recovery ? '<body data-example="recovery">' : "<body>")
  .replace(
    "Air Glass · Motion study",
    recovery ? "Air Glass · Recovery example" : "Air Glass · Motion study",
  )
  .replaceAll(
    "../alpine.webp",
    "data:image/webp;base64," + (await read("../alpine.webp", "base64")),
  )
  .replace(/<link[^>]*air.css"[^>]*>/, () => "<style>" + tokens + "</style>")
  .replace(/<link[^>]*study.css"[^>]*>/, () => "<style>" + css + "</style>")
  .replace(
    /<script type="module" src="\.\/study.mjs"><\/script>/,
    () => '<script type="module">' + script + "</script>",
  );
if (
  !process.argv[2]?.endsWith(".html") ||
  resolve(process.argv[2]) === resolve(import.meta.dirname, "index.html")
)
  throw new Error("Provide an output .html file separate from index.html");
if (html.includes("../alpine.webp") || /<link |<script [^>]*src=/.test(html))
  throw new Error("Unpacked resource in the offline example");
await writeFile(resolve(process.argv[2]), html);
