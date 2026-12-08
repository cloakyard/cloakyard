/** Exercise the rendered manual against a local production build. */
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import timing from "../src/folio.json" with { type: "json" };

const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const [url, out] = process.argv.slice(2);
if (!url) throw new Error("Pass the URL of the local build");
if (out) await mkdir(out, { recursive: true });
const [one, two, three] = timing.pages;

// Correct timing alone cannot detect a spine drawn on top of the raised
// paper. Sample the stitched strip in the native 512 × 384 frames.
async function verifyBinding(sheet) {
  const coverage = await sheet.evaluate((image, pages) => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 384;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    function blueShare(frame) {
      ctx.drawImage(
        image,
        (frame % 8) * 512,
        Math.floor(frame / 8) * 384,
        512,
        384,
        0,
        0,
        512,
        384,
      );
      const { data } = ctx.getImageData(0, 0, 512, 384);
      let blue = 0;
      let samples = 0;
      // Follow the 11.15° tilt along the middle of the sewn binding.
      for (let y = 100; y < 265; y++) {
        const center = Math.round(255 + (y - 196) * Math.tan((11.15 * Math.PI) / 180));
        for (let x = center - 7; x <= center + 7; x++) {
          const offset = (y * 512 + x) * 4;
          if (data[offset + 3] < 240) throw new Error("Gap in the folio binding");
          if (data[offset + 2] - data[offset] > 55) blue++;
          samples++;
        }
      }
      return blue / samples;
    }
    return {
      still: pages.map(blueShare),
      turning: pages.slice(1).map((end, i) => blueShare(Math.floor((pages[i] + end) / 2))),
    };
  }, timing.pages);
  assert.ok(
    coverage.still.every((share) => share > 0.9),
    "The resting spine must remain visible",
  );
  assert.ok(
    coverage.turning.every((share) => share < 0.2),
    "The raised paper must cross above the binding",
  );
}

async function verify(browser, width, height, colorScheme) {
  const page = await browser.newPage({ viewport: { width, height }, colorScheme });
  page.setDefaultTimeout(8000);
  const errors = [];
  await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 8 }));
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(url);
  const scene = page.locator(".portfolio-scene");
  const replay = scene.locator("button");
  const select = (index) =>
    page
      .locator(".principle-choice")
      .nth(index)
      .evaluate((el) => el.click());
  const scroll = (index) =>
    page
      .locator(".principle")
      .nth(index)
      .evaluate((el) => {
        scrollTo({
          top: scrollY + el.getBoundingClientRect().top - innerHeight / 2 + 12,
          behavior: "instant",
        });
      });
  const ready = () => scene.locator('[data-art-state="complete"]').waitFor();
  const shot = async (name) => {
    if (out)
      await page.locator(".principle-portfolio").screenshot({
        path: join(
          out,
          [browser.browserType().name(), width, colorScheme, name].join("-") + ".png",
        ),
      });
  };

  // Seek the real animation. Read the rendered tile on each side of row
  // boundaries to catch interpolation, accidental resets and wrong turn directions.
  async function turn(start, end, name, interrupt = false) {
    await page.waitForFunction(
      () =>
        document.querySelector(".portfolio-scene .air-composer-frames img")?.getAnimations().length,
    );
    const sheet = scene.locator(".air-composer-frames img");
    const tiles = await sheet.evaluate((image) => {
      const animation = image.getAnimations()[0];
      animation.pause();
      const count = animation.effect.getKeyframes().length;
      const duration = animation.effect.getTiming().duration;
      const result = [];
      for (let i = 0; i < count; i++) {
        animation.currentTime = ((i + 0.25) / (count - 1)) * duration;
        const matrix = new DOMMatrix(getComputedStyle(image).transform);
        const rect = image.parentElement.getBoundingClientRect();
        result.push(
          Math.round(-matrix.e / rect.width) + 8 * Math.round(-matrix.f / rect.height) || 0,
        );
      }
      animation.currentTime = duration * 0.49;
      return result;
    });
    if (name === "cover") await verifyBinding(sheet);
    const steps = tiles.filter((frame, i) => !i || frame !== tiles[i - 1]);
    assert.deepEqual(
      steps,
      Array.from(
        { length: Math.abs(end - start) + 1 },
        (_, i) => start + i * Math.sign(end - start),
      ),
      name,
    );
    if (name) await shot(name);
    if (interrupt) return tiles[Math.floor((tiles.length - 1) * 0.49)];
    await sheet.evaluate((image) => image.getAnimations()[0].finish());
    await ready();
  }

  await scroll(0);
  await turn(0, one, "cover");
  await shot("first");
  await scroll(1);
  await turn(one, two, "paper-one");
  await shot("second");
  await scroll(2);
  await turn(two, three, "paper-two");
  await shot("third");
  await scroll(1);
  await turn(three, two);
  await select(0);
  await turn(two, one);
  await select(2);
  await turn(one, three);
  await replay.evaluate((el) => el.click());
  await turn(0, three);
  await select(1);
  const interrupted = await turn(three, two, undefined, true);
  await select(2);
  await turn(interrupted, three);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await select(0);
  await scene.locator('[data-art-state="reduced"]').waitFor();
  assert.equal(await scene.locator(".air-composer-frames").count(), 0);
  assert.ok(await replay.isHidden());
  assert.deepEqual(errors, []);
  console.log(browser.browserType().name(), width, height, colorScheme, "passed");
  await page.close();
}

for (const engine of [chromium, webkit]) {
  const browser = await engine.launch();
  try {
    for (const [width, height] of [
      [390, 844],
      [768, 1024],
      [1280, 720],
      [1440, 900],
    ]) {
      for (const theme of ["light", "dark"]) await verify(browser, width, height, theme);
    }
  } finally {
    await browser.close();
  }
}
