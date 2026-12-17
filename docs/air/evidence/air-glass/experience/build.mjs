// Build a private, offline example with the same controls and artwork as the web guide.
import { readFile, writeFile } from "node:fs/promises";
const read = (name, encoding = "utf8") => readFile(new URL(name, import.meta.url), encoding);
const root = "../../../../../";
const apps = [
  "Cloakyard",
  "CloakPDF",
  "CloakIMG",
  "CloakResume",
  "CloakDrop",
  "CloakRoll",
  "CloakTools",
];
const marks = await Promise.all(
  apps.map(async (name) => {
    const id = name.toLowerCase();
    const file = await read(root + "public/composer/" + id + "-light.webp", "base64");
    return `<button type="button" data-product="${id}" aria-label="${name}" aria-pressed="${name === "CloakIMG"}" title="${name}"><img src="data:image/webp;base64,${file}" width="36" height="36" alt=""></button>`;
  }),
);
const style = (await read(root + "design/air/air.css")) + "\n" + (await read("experience.css"));
const code = (await read("../motion/refraction.mjs")) + "\n" + (await read("experience.mjs"));
const lake = await read("../alpine.webp", "base64");
const html = (await read("experience.html"))
  .replace("/* style */", () => style)
  .replace("/* code */", () => code)
  .replace("<!-- palette -->", () => marks.join(""))
  .replace("alpine.webp", () => "data:image/webp;base64," + lake);
await writeFile(process.argv[2], html);
