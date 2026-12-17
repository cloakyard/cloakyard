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
    const mark = async (mode) => {
      const file = await read(root + "public/composer/" + id + "-" + mode + ".webp", "base64");
      return `<img class="${mode}" src="data:image/webp;base64,${file}" width="32" height="32" alt="">`;
    };
    return `<button type="button" data-product="${id}" aria-pressed="${name === "CloakIMG"}"><span class="mark">${await mark("light")}${await mark("dark")}</span>${name}<svg aria-hidden="true"><use href="#check"/></svg></button>`;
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
