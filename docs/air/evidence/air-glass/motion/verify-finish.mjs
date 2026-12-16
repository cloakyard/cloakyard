// Composite the packed study on the exact inputs used by render.mjs --calibrate.
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
const [, , study, dir] = process.argv;
const css = process.argv.includes("--css");
const fixture = process.argv.includes("--fixtures");
const captures = process.argv.includes("--captures");
assert(study && dir, "Pass the packed editor and the output of render.mjs --calibrate");
const editor = await readFile(study, "utf8");
const load = (name) => readFile(join(dir, name + ".png"), "base64");
const names = ["silk", "split", "grey", "lake"];
const board = `<div id="board" style="position:fixed;inset:0;z-index:99;width:512px;height:256px;isolation:isolate">
<img style="position:absolute;inset:0;width:100%;height:100%" src="data:image/png;base64,${await load("backdrops")}">
${names.map((_, i) => `<div class="glass" style="position:absolute;width:180px;height:52px;--bar-inset:0px;left:${38 + 256 * (i % 2)}px;top:${38 + 128 * (i >> 1)}px"></div>`).join("")}</div>`;
const html = editor.replace("<body>", () => "<body>" + board);
// Other engines can report a computed filter without painting it. Export
// the same fixture for an external capture of the composited window.
if (fixture) {
  for (const theme of ["light", "dark"]) {
    await writeFile(
      join(dir, theme + ".html"),
      html.replace("<html ", `<html data-air-theme="${theme}" `),
    );
  }
  process.exit(0);
}
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
try {
  let switched;
  for (const theme of ["light", "dark"]) {
    const p = await browser.newPage({
      colorScheme: theme,
      deviceScaleFactor: 2,
      reducedMotion: "reduce",
      viewport: { width: 900, height: 680 },
      offline: true,
    });
    if (css)
      await p.evaluate(() => {
        Object.defineProperty(navigator, "userAgentData", { value: undefined });
        Object.defineProperty(navigator, "userAgent", { value: "Unverified engine" });
      });
    await p.setContent(html);
    await p.waitForFunction(
      (soft) =>
        [...document.querySelectorAll("#board .glass")].every((el) =>
          getComputedStyle(el, "::before").backdropFilter.includes(soft ? "contrast(" : "url("),
        ),
      css,
      { timeout: 5000 },
    );
    const capture = async () => {
      await p.evaluate(async () => {
        await document.querySelector("#board img").decode();
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      });
      return p.screenshot({ clip: { x: 0, y: 0, width: 512, height: 256 } });
    };
    const snap = await capture();
    if (css) assert.equal(await p.locator("feImage").count(), 0, "No unused maps");
    await writeFile(join(dir, (css ? "css-" : "web-") + theme + ".png"), snap);
    if (theme === "light") {
      await p.locator("#theme").evaluate((button) => button.click());
      switched = await capture();
    } else {
      assert(switched.equals(snap), "Relighting the original map should match a fresh dark render");
    }
    // Compare each scene independently. A large, calm centre could otherwise
    // hide a bright white line or a shifted reflection in the first few pixels.
    const { scores, referenceStep, webStep } = await p.evaluate(
      async ({ target, actual, names }) => {
        const decode = async (src) => {
          const img = new Image();
          img.src = "data:image/png;base64," + src;
          await img.decode();
          if (img.width !== 1024 || img.height !== 512) throw Error("Wrong calibration board size");
          const canvas = document.createElement("canvas");
          canvas.width = 1024;
          canvas.height = 512;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, 1024, 512).data;
        };
        const a = await decode(target),
          b = await decode(actual);
        // The mean across the face is insensitive to a smeared colour split.
        // Sample red 0.75 CSS px either side of its centre in the upper right.
        const step = (pixels) => pixels[4 * (128 * 1024 + 769)] - pixels[4 * (128 * 1024 + 766)];
        const scores = names.map((scene, index) => {
          const err = [0, 0],
            count = [0, 0];
          for (let y = 0; y < 256; y++)
            for (let x = 0; x < 512; x++) {
              // Pixel centres inside a 180 x 52 CSS capsule at 2x.
              const d =
                26 -
                Math.hypot(Math.max(0, Math.abs((x + 0.5) / 2 - 128) - 64), (y + 0.5) / 2 - 64);
              if (d < 0) continue;
              const band = d < 4 ? 0 : 1;
              const k = 4 * ((y + (index >> 1) * 256) * 1024 + x + (index % 2) * 512);
              for (let i = k; i < k + 3; i++) err[band] += Math.abs(a[i] - b[i]);
              count[band] += 3;
            }
          return {
            scene,
            rim: +(err[0] / count[0]).toFixed(2),
            face: +(err[1] / count[1]).toFixed(2),
          };
        });
        return { scores, referenceStep: step(a), webStep: step(b) };
      },
      {
        target: await load(theme),
        actual: captures ? await load("capture-" + theme) : snap.toString("base64"),
        names,
      },
    );
    await p.close();
    console.log(theme, scores, { referenceStep, webStep });
    if (css || captures) {
      assert(webStep >= 8 && webStep <= 50, "Soften the split without losing it");
    } else {
      assert(
        referenceStep > 10 && Math.abs(referenceStep - webStep) <= 5,
        "The narrow transition across the split should survive the blur",
      );
    }
    for (const { scene, rim, face } of scores) {
      assert(
        css || captures ? rim < 21 && face < 5 : rim < 10 && face < 3,
        theme + " " + scene + " differs from Glassloom Regular with the Air finish",
      );
    }
  }
} finally {
  await browser.close();
}
