/** Check the production paper mobile and its real directory with a Playwright browser. */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { productivityTools } from "../src/data/tools.ts";

const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];

export async function verifyPaperMobile(browser, url, out, matrix = sizes) {
  const result = { layouts: [], fallbacks: [], errors: [] };
  if (out) await mkdir(out, { recursive: true });
  for (const colorScheme of ["light", "dark"]) {
    const context = await browser.newContext({ colorScheme });
    await context.addInitScript(() => {
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
      Object.defineProperty(navigator, "deviceMemory", { value: undefined });
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => result.errors.push(error.message));
    for (const [width, height] of matrix) {
      await page.setViewportSize({ width, height });
      await page.goto(url);
      const hero = page.locator("[data-paper-hero]");
      await page.locator('[data-paper-motion="interactive"]').waitFor();
      await page.waitForSelector(".paper-transit-layer", { state: "attached" });
      const images = hero.locator("[data-paper-piece]");
      assert.equal(await images.count(), Math.min(productivityTools.length, 6));
      assert.deepEqual(
        await page
          .locator(".tool-name")
          .evaluateAll((nodes) => nodes.map((a) => [a.textContent.trim(), a.href])),
        ["web", "macos"].flatMap((platform) =>
          productivityTools
            .filter((tool) => tool.platformType === platform)
            .map((tool) => [tool.name, new URL(tool.href).href]),
        ),
      );
      assert.equal(await page.locator(".tool-logo").count(), productivityTools.length);
      assert.equal(await page.locator("[data-paper-slot]").count(), productivityTools.length);
      await page.evaluate(() =>
        Promise.all(
          [...document.images]
            .filter((i) => i.currentSrc && i.loading !== "lazy")
            .map((i) => i.decode()),
        ),
      );
      await page.waitForFunction(() =>
        [...document.querySelectorAll("[data-paper-slot] img")].every(
          (image) => getComputedStyle(image).opacity === "0",
        ),
      );
      assert.equal(
        await page
          .locator(".tool-name picture img")
          .first()
          .evaluate((i) => i.currentSrc.endsWith("-dark.svg")),
        colorScheme === "dark",
      );
      for (const font of [16, 32]) {
        await page.evaluate(
          (font) => (document.documentElement.style.fontSize = font + "px"),
          font,
        );
        const geometry = await hero.evaluate((el) => {
          const box = el.getBoundingClientRect();
          const papersFit = [...document.querySelectorAll("[data-paper-slot]")].every((slot) => {
            const frame = slot.getBoundingClientRect();
            const image = slot.querySelector("img").getBoundingClientRect();
            return (
              image.left >= frame.left - 1 &&
              image.right <= frame.right + 1 &&
              image.top >= frame.top - 1 &&
              image.bottom <= frame.bottom + 1
            );
          });
          return {
            overflow: document.documentElement.scrollWidth > innerWidth + 1,
            contained: box.left >= -1 && box.right <= innerWidth + 1,
            papersFit,
          };
        });
        assert.ok(
          geometry.contained && geometry.papersFit && !geometry.overflow,
          JSON.stringify({ width, height, colorScheme, font, geometry }),
        );
      }
      await page.evaluate(() => document.documentElement.style.removeProperty("font-size"));
      if (out && [320, 768, 1280, 1440].includes(width)) {
        await page.screenshot({
          path: resolve(out, `home-${width}-${colorScheme}.jpg`),
          quality: 82,
        });
      }
      if (width === 320 || width === 768 || width === 1440 || matrix.length === 1) {
        const piece = images.first();
        const grip = hero.getByRole("button", { name: /Nudge / }).first();
        await grip.focus();
        const before = await piece.boundingBox();
        await grip.press("Enter");
        await page.waitForFunction(
          ({ slug, x, y }) => {
            const box = document
              .querySelector('[data-paper-piece="' + slug + '"]')
              .getBoundingClientRect();
            return Math.hypot(box.x - x, box.y - y) > 0.5;
          },
          { slug: await piece.getAttribute("data-paper-piece"), x: before.x, y: before.y },
        );
        await page.locator(".hero-actions a").first().click();
        assert.equal(new URL(page.url()).hash, "#tools");
        await page.locator(".tool-nudge").first().click();
        assert.equal(
          await page
            .locator(".tool-paper")
            .first()
            .evaluate((image) => getComputedStyle(image).opacity),
          "1",
        );
        const principle = page.locator(".principle button").nth(1);
        await principle.click();
        assert.equal(await principle.getAttribute("aria-pressed"), "true");
        await page.evaluate(() =>
          scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }),
        );
        await page.waitForFunction(
          () => document.querySelectorAll("[data-paper-cell]:not([hidden])").length === 7,
        );
        if (out)
          await page.screenshot({
            path: resolve(out, `invitation-${width}-${colorScheme}.jpg`),
            quality: 82,
          });
      }
      result.layouts.push({ width, height, colorScheme });
    }
    await context.close();
  }
  const modes = ["reduced", "constrained", "save-data", "unsupported", "live-reduced"];
  if (browser.browserType().name() === "chromium") modes.push("forced");
  for (const mode of modes) {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      reducedMotion: mode === "reduced" ? "reduce" : "no-preference",
      forcedColors: mode === "forced" ? "active" : "none",
    });
    await context.addInitScript((mode) => {
      Object.defineProperty(navigator, "deviceMemory", {
        value: mode === "constrained" ? 4 : undefined,
      });
      if (mode === "save-data")
        Object.defineProperty(navigator, "connection", {
          value: { saveData: true, addEventListener() {}, removeEventListener() {} },
        });
      if (mode === "unsupported") window.PointerEvent = undefined;
    }, mode);
    const page = await context.newPage();
    page.on("pageerror", (error) => result.errors.push(error.message));
    const requests = [];
    page.on("request", (r) => requests.push(r.url()));
    await page.goto(url);
    if (mode === "live-reduced") {
      await page.waitForSelector(".paper-transit-layer", { state: "attached" });
      await page.emulateMedia({ reducedMotion: "reduce" });
    }
    await page
      .locator(`[data-paper-motion="${mode === "live-reduced" ? "reduced" : mode}"]`)
      .waitFor();
    await page.waitForSelector(".paper-transit-layer", { state: "detached" });
    assert.equal(await page.getByRole("button", { name: /^Nudge / }).count(), 0);
    assert.equal(await page.locator(".tool-name").count(), productivityTools.length);
    if (mode !== "live-reduced")
      assert.ok(!requests.some((u) => /\/paper-transit[^/]*\.js/.test(u)));
    assert.ok(
      !requests.some((u) => u.startsWith("http") && new URL(u).origin !== new URL(url).origin),
    );
    result.fallbacks.push(mode);
    await context.close();
  }
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  const staticPage = await staticContext.newPage();
  await staticPage.goto(url);
  for (const tool of productivityTools)
    assert.equal(await staticPage.locator(`noscript a[href="${tool.href}"]`).count(), 1);
  await staticContext.close();
  assert.deepEqual(result.errors, []);
  if (out) await writeFile(resolve(out, "growth.json"), JSON.stringify(result, null, 2));
  return result;
}

if (process.argv[1] && pathToFileURL(resolve(process.argv[1])).href === import.meta.url) {
  const driver = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
  const engine = process.env.AIR_BROWSER || "chromium";
  const browser = await driver[engine].launch();
  try {
    const result = await verifyPaperMobile(
      browser,
      process.env.SITE_URL || "http://127.0.0.1:8350/",
      process.env.AIR_EVIDENCE_DIR,
    );
    console.log(
      `${engine}: ${result.layouts.length} layouts, ${result.fallbacks.length} motion preferences, directory actions and no-JS links passed.`,
    );
  } finally {
    await browser.close();
  }
}
