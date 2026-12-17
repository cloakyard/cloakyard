// Point AIR_FAMILY_URLS at seven local production builds in test-air-family order.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
const driver = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = driver.default ?? driver;
const urls = process.env.AIR_FAMILY_URLS?.split(",");
const products = [
  "cloakyard",
  "cloakpdf",
  "cloakdrop",
  "cloakresume",
  "cloakroll",
  "cloakimg",
  "cloaktools",
];
assert.equal(urls?.length, products.length);
const sizes = [
  [390, 844],
  [768, 1024],
  [1280, 720],
  [1440, 900],
];
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const rows = [],
  failures = [];
const paint = (p) =>
  p.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
async function navigation(p, product) {
  const bar = p.locator("[data-air-navigation]");
  const style = () =>
    bar.evaluate((el) => {
      const s = getComputedStyle(el, "::before");
      return {
        top: el.getBoundingClientRect().top,
        alpha: Number(s.opacity),
        filter: s.backdropFilter,
        position: getComputedStyle(el).position,
      };
    });
  await p.emulateMedia({ reducedMotion: "no-preference", colorScheme: "light" });
  await p.setViewportSize({ width: 1280, height: 720 });
  await paint(p);
  assert.equal((await style()).alpha, 0, product + " at the top");
  await p.evaluate(() => scrollTo({ top: 24, behavior: "instant" }));
  await paint(p);
  assert(Math.abs((await style()).alpha - 0.5) < 0.03, product + " halfway");
  await p.evaluate(() => scrollTo({ top: 244, behavior: "instant" }));
  await paint(p);
  const scrolled = await style();
  assert.equal(scrolled.top, 0, product + " scroll position");
  assert.equal(scrolled.alpha, 1, product + " surface");
  assert.notEqual(scrolled.filter, "none", product + " backdrop");
  if (output) await p.screenshot({ path: join(output, product + "-scroll.png") });
  await p.emulateMedia({ contrast: "more" });
  await paint(p);
  assert.equal((await style()).filter, "none", product + " high contrast");
  await p.emulateMedia({ contrast: "no-preference", reducedMotion: "reduce" });
  await paint(p);
  assert.equal((await style()).filter, "none", product + " reduced motion");
  await p.setViewportSize({ width: 844, height: 390 });
  await paint(p);
  assert.notEqual((await style()).position, "sticky", product + " short landscape");
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  console.log(product, scrolled.filter);
}
// Exercise the controls embedded in the public examples, after each fresh capture.
async function example(p, product, width, theme) {
  const samples = {
    cloakyard: ".principle-choice",
    cloakdrop: ".digest-disclosure",
    cloaktools: ".sample-rule",
    cloakroll: "output[aria-live=polite]",
    cloakpdf: ".pdf-tool-entry-title",
  };
  if (!samples[product]) return;
  const sample = p.locator(samples[product]);
  if (product === "cloakyard") {
    for (const choice of [sample.last(), sample.first()]) {
      await choice.press("Enter");
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      assert.equal(await p.locator(".principle-choice[aria-pressed=true]").count(), 1);
    }
  } else if (product === "cloakroll") {
    const frames = new Set();
    for (let i = 0; i < 3; i++) {
      await p.getByRole("button", { name: "Next frame" }).press("Enter");
      frames.add(await sample.textContent());
    }
    assert.equal(frames.size, 3);
  } else if (product === "cloakpdf") {
    // Check the entry screen without starting a model download.
    await sample.filter({ hasText: "Ask your PDF" }).first().click();
    await p.getByRole("heading", { name: "Ask your PDF", level: 1 }).waitFor();
  } else {
    await sample.locator("summary").press("Enter");
    assert(await sample.locator("dl").isVisible());
    assert.equal(await sample.locator("dd").count(), 2);
    assert(await sample.evaluate((el) => el.scrollWidth <= el.clientWidth + 1));
  }
  await paint(p);
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  if (output)
    await p.screenshot({
      path: join(output, [product, "example", width, theme].join("-") + ".png"),
    });
  if (product === "cloakpdf") {
    await p.goto(urls[products.indexOf(product)]);
    await p.locator("[data-air-navigation]").waitFor();
  } else if (product === "cloakdrop" || product === "cloaktools") {
    await sample.locator("summary").press("Enter");
  }
  await p.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await paint(p);
}

async function review(product, origin, route) {
  const p = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    serviceWorkers: "block",
    reducedMotion: "no-preference",
  });
  p.setDefaultTimeout(15000);
  p.on("pageerror", (e) => failures.push({ product, route, error: e.message }));
  try {
    await p.goto(new URL(route, origin).href);
    await p.locator("main").first().waitFor();
    assert.equal(await p.getAttribute("html", "data-air-glass"), product);
    if (route === "/") await navigation(p, product);
    for (const theme of ["light", "dark"]) {
      await p.emulateMedia({ colorScheme: theme, reducedMotion: "reduce" });
      for (const [width, height] of sizes) {
        await p.setViewportSize({ width, height });
        await paint(p);
        // Picture sources change with the theme. Wait for the chosen image
        // to decode before recording the header and the opening artwork.
        await p.evaluate(() =>
          Promise.all(
            [...document.images]
              .filter(
                (image) =>
                  image.currentSrc &&
                  image.getClientRects().length &&
                  image.getBoundingClientRect().top < innerHeight,
              )
              .map((image) => image.decode()),
          ),
        );
        await paint(p);
        const metrics = await p.evaluate(() => {
          const doc = document.documentElement;
          const actions = [...document.querySelectorAll(".air-button--primary")].filter(
            (el) => el.getClientRects().length,
          );
          return {
            overflow: Math.max(0, doc.scrollWidth - doc.clientWidth),
            actions: actions.length,
            quiet: actions.every(
              (el) =>
                getComputedStyle(el).backgroundImage === "none" &&
                getComputedStyle(el).backdropFilter === "none",
            ),
            main: document.querySelector("main").getBoundingClientRect().height > 0,
          };
        });
        const row = { product, route, theme, width, height, ...metrics };
        rows.push(row);
        if (metrics.overflow > 1 || !metrics.quiet || !metrics.main) failures.push(row);
        if (output && (route === "/" || product === "cloaktools" || width === 390))
          await p.screenshot({
            path: join(
              output,
              [product, route.replaceAll("/", "") || "home", width, theme].join("-") + ".png",
            ),
          });
        if (route === "/") await example(p, product, width, theme);
      }
    }
  } finally {
    await p.close();
  }
}
try {
  for (const [i, product] of products.entries()) {
    const routes = ["/", "/privacy/", "/404.html"];
    if (product === "cloaktools") routes.push("/install/", "/support/", "/license/", "/source/");
    for (const route of routes) {
      try {
        await review(product, urls[i], route);
      } catch (error) {
        failures.push({ product, route, error: error.message });
        console.error(product, route, error.message);
      }
    }
  }
  console.log(rows.length, "layouts tested", failures.length, "failures");
  assert.deepEqual(failures, []);
} finally {
  if (output)
    await writeFile(
      join(output, "public.json"),
      JSON.stringify({ rows, failures }, null, 2) + "\n",
    );
  await browser.close();
}
