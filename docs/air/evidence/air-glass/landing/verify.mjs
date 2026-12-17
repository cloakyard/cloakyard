// Exercise the saved review file. Every network request outside this one
// in-memory navigation is an error, including missing dark or motion artwork.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = playwright.default ?? playwright;
const html = await readFile(process.argv[2]);
const url = "https://review.test/";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const errors = [];
async function open(width, height, colorScheme, options = {}, init) {
  const page = await browser.newPage({
    offline: true,
    viewport: { width, height },
    colorScheme,
    hasTouch: width < 1025,
    ...options,
  });
  page.setDefaultTimeout(8000);
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", (route) => {
    if (route.request().url() === url)
      return route.fulfill({ contentType: "text/html", body: html });
    errors.push(route.request().url().slice(0, 120));
    return route.abort();
  });
  if (init) await page.addInitScript(init);
  await page.goto(url);
  await page.locator("h1").waitFor();
  return page;
}

async function scroll(page, top) {
  return page.evaluate(async (top) => {
    scrollTo({ top, behavior: "instant" });
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    const count = (selector) => document.querySelectorAll(selector).length;
    return [
      count("[data-paper-transit]:not([hidden])"),
      count("[data-paper-away]"),
      count("[data-paper-piece][data-paper-travelling]"),
    ];
  }, top);
}

try {
  for (const [width, height, zoom] of [
    [390, 844],
    [820, 1112],
    [1280, 800],
    [1440, 900],
    [740, 360],
    [320, 568, true],
  ]) {
    for (const theme of ["light", "dark"]) {
      const p = await open(width, height, theme);
      if (zoom) await p.addStyleTag({ content: "html {font-size:200%!important}" });
      await p.waitForSelector("[data-paper-interactive]");
      await p.waitForSelector(".paper-grip:enabled");
      await p.evaluate(() => document.fonts.ready);
      const size = () =>
        p.evaluate(() => [document.documentElement.scrollWidth, document.body.scrollHeight]);
      const initial = await size();
      assert.equal(initial[0], width);
      const links = await p.locator(".tool-name").evaluateAll((nodes) => nodes.map((a) => a.href));
      assert.equal(links.length, 6);
      await p.locator(".paper-grip").first().focus();
      for (const [index, expected] of links.entries()) {
        if (index) await p.keyboard.press("ArrowRight");
        await p.waitForFunction(
          (href) => document.querySelector(".destination a")?.href === href,
          expected,
        );
        assert.deepEqual(await size(), initial);
      }
      await p.keyboard.press("Tab");
      assert.equal(await p.evaluate(() => document.activeElement.href), links[5]);
      await p.locator(".hero a").first().focus();
      await scroll(p, 0);
      const middle = await p.evaluate(() => {
        const top = document.querySelector(".paper-stage").getBoundingClientRect().top;
        return (
          Math.max(12, top - innerHeight * (top > innerHeight ? 0.22 : 0.4)) + innerHeight * 0.22
        );
      });
      const flying = await scroll(p, middle);
      assert.ok(flying[0] > 0);
      assert.deepEqual(await scroll(p, initial[1]), [0, 0, 6]);
      assert.deepEqual(await scroll(p, middle), flying);
      assert.deepEqual(await scroll(p, 0), [0, 6, 0]);
      for (const id of ["web-title", "macos-title"]) {
        const link = p.locator('.hero a[href="#' + id + '"]');
        // In short windows the first action can be below the fold.
        await link.scrollIntoViewIfNeeded();
        const departure = await p.evaluate(() => scrollY);
        await link.click();
        await p.waitForFunction(
          (id) =>
            document.activeElement.id === id &&
            Math.abs(document.getElementById(id).getBoundingClientRect().top) < 98,
          id,
        );
        await p.goBack();
        await p.waitForFunction((top) => !location.hash && Math.abs(scrollY - top) < 2, departure);
      }
      await scroll(p, middle);
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.waitForSelector(".paper-transit-layer", { state: "detached" });
      assert.deepEqual(await scroll(p, middle), [0, 0, 0]);
      assert.equal(
        await p.locator("[data-air-reveal=pending],[data-air-reveal=entering]").count(),
        0,
      );
      await p.close();
      console.log(width, height, theme, "passed");
    }
  }
  for (const [mode, options, init] of [
    ["forced", { forcedColors: "active" }],
    ["constrained", {}, () => Object.defineProperty(navigator, "deviceMemory", { value: 4 })],
    [
      "save-data",
      {},
      () => Object.defineProperty(navigator.connection, "saveData", { value: true }),
    ],
  ]) {
    const p = await open(390, 844, "light", options, init);
    assert.equal(await p.locator(".paper-stage").getAttribute("data-paper-motion"), mode);
    assert.deepEqual(await scroll(p, 320), [0, 0, 0]);
    assert.equal(await p.locator(".tool-name").count(), 6);
    await p.close();
  }
  const fallback = await open(390, 844, "light", { javaScriptEnabled: false });
  assert.equal(await fallback.locator("nav a").count(), 9);
  await fallback.close();
  assert.deepEqual(errors, []);
  console.log("Static and offline checks passed");
} finally {
  await browser.close();
}
