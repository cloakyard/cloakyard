/** Exercise the portable reference's real WebGPU renderer and its static fallback. */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE || "puppeteer-core");
const browser = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const url = process.env.SITE_URL || "http://127.0.0.1:8360/docs/air/components.html";
const output = process.env.AIR_EVIDENCE_DIR;
const rows = [];
try {
  if (output) await mkdir(output, { recursive: true });
  for (const theme of ["light", "dark"]) {
    for (const motion of ["reduce", "no-preference"]) {
      const page = await browser.newPage();
      const requests = new Set(),
        errors = [];
      page.on("request", (request) => requests.add(request.url()));
      page.on("pageerror", (error) => errors.push(error.message));
      await page.setViewport({ width: 1440, height: 900 });
      await page.emulateMediaFeatures([
        { name: "prefers-color-scheme", value: theme },
        { name: "prefers-reduced-motion", value: motion },
      ]);
      await page.goto(url);
      const field = await page.waitForSelector("#air-light");
      await field.scrollIntoView();
      const state = (expected) =>
        page.waitForFunction(
          (wanted) => document.querySelector("#air-light").dataset.lightState === wanted,
          {},
          expected,
        );
      await state(motion === "reduce" ? "reduced" : "idle");
      const frames = Number(await field.evaluate((e) => e.dataset.lightFrames));
      assert.equal(frames > 0, motion === "no-preference");
      assert.equal(
        [...requests].some((u) => new URL(u).pathname.endsWith("/air-light-shader.js")),
        motion === "no-preference",
      );
      // A resting reference must not submit another frame.
      await new Promise((done) => setTimeout(done, 200));
      assert.equal(Number(await field.evaluate((e) => e.dataset.lightFrames)), frames);
      if (output) await field.screenshot({ path: resolve(output, `${theme}-${motion}.png`) });
      if (motion === "no-preference") {
        await page.click("#light-still");
        await state("still");
        await page.click("#light-still");
        await state("idle");
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await state("offscreen");
      }
      assert.deepEqual(errors, []);
      assert.equal(
        [...requests]
          .filter((u) => /^https?:/.test(u))
          .every((u) => new URL(u).origin === new URL(url).origin),
        true,
      );
      rows.push({ theme, motion, frames });
      await page.close();
    }
  }
} finally {
  await browser.close();
}
if (output) await writeFile(resolve(output, "results.json"), JSON.stringify(rows, null, 2) + "\n");
console.log(
  "Verified real draws, settled frames, offscreen disposal, and static reduced motion in both appearances.",
);
