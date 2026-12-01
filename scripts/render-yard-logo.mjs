/** Export browser and home-screen derivatives from the editable Air marks. */
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";

const assets = new URL("../public/", import.meta.url);
const check = process.argv.includes("--check");

async function output(name, bytes) {
  const path = new URL(name, assets);
  if (check) assert.deepEqual(await readFile(path), bytes, name);
  else await writeFile(path, bytes);
}

const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE || "puppeteer-core");
const browser = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  args: ["--disable-gpu"],
});
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 180, height: 180, deviceScaleFactor: 1 });
  await page.emulateMediaFeatures([{ name: "prefers-color-scheme", value: "light" }]);
  const square = await readFile(new URL("cloakyard-app-icon.svg", assets));
  await page.goto(`data:image/svg+xml;base64,${square.toString("base64")}`);
  await page.evaluate(() => {
    // iOS supplies the home-screen mask. Extend the square field to the canvas edges.
    const artwork = document.querySelector("#field")?.parentElement;
    const rim = document.querySelector(".air-icon-contour");
    if (!artwork || !rim) throw new Error("Expected the Air field and its separate contour");
    artwork.removeAttribute("clip-path");
    rim.remove();
    document.documentElement.setAttribute("width", "180");
    document.documentElement.setAttribute("height", "180");
  });
  await output("apple-touch-icon.png", Buffer.from(await page.screenshot()));
  await output("favicon.svg", await readFile(new URL("cloakyard-mark.svg", assets)));
} finally {
  await browser.close();
}
