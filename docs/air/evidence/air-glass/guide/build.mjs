// Assemble a self-contained reference. Reuse the studies and store the shared artwork once.
import { pack, presence, hints } from "../motion/pack.mjs";
import { writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { guideData, air, read } from "./source.mjs";
const output = process.argv[2];
if (!output?.endsWith(".html") || dirname(resolve(output)) === import.meta.dirname)
  throw Error("Pass an output .html file outside the source directory");
const data = guideData();
const art = "data:image/webp;base64," + read("../alpine.webp", "base64");
const studies = {};
const returnKey = read("study-return.mjs");
for (const mode of Object.keys(data.work)) {
  const page = await pack(mode === "editor" ? "" : "--" + mode);
  studies[mode] = page
    .replace("</body>", () => `<script type="module">${returnKey}</script></body>`)
    .replaceAll(art, "$ALPINE");
}
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const html = read("guide.html")
  .replace("/* styles */", () =>
    [read(air + "air.css"), read("../motion/study.css"), read("guide.css")].join("\n"),
  )
  .replace("/* modules */", () =>
    [
      `import { createPresenceMotion } from ${json(presence)};`,
      `import ${json(hints)};`,
      "const {work,components,type,scale,timing,profiles,radii,headers,materials,levels,priorities}=" +
        json(data) +
        "; const studies=" +
        json(studies) +
        "; const artwork=" +
        json(art) +
        ";",
      read("../motion/refraction.mjs"),
      read("frames.mjs"),
      read("guide.mjs"),
    ].join("\n"),
  );
writeFileSync(output, html);
