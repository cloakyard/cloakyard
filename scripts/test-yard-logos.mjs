/** Compare each displayed product mark with its registered, theme-specific WebP. */
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { productivityTools } from "../src/data/tools.ts";

const stages = {
  hero: (slug) => `[data-paper-piece="${slug}"]`,
  transit: (slug) => `[data-paper-transit="${slug}"]`,
  shelf: (slug) => `[data-paper-slot="${slug}"] img`,
};

async function seek(page, y) {
  await page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, y);
}

async function findFlights(page) {
  // Sample when the whole object is visible. During an intentional crossing
  // another translucent object contributes its own color to the same pixels.
  return page.evaluate(
    async (slugs) => {
      const samples = Object.fromEntries(slugs.map((slug) => [slug, []]));
      const lastShelf = Math.max(
        ...[...document.querySelectorAll("[data-paper-slot]")].map(
          (slot) => slot.getBoundingClientRect().bottom,
        ),
      );
      const artwork = [
        ...document.querySelectorAll(
          "[data-paper-piece], [data-paper-transit], [data-paper-slot] img",
        ),
      ];
      for (let y = 0; y < lastShelf; y += 18) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        const visible = artwork
          .filter((el) => !el.hidden && Number(getComputedStyle(el).opacity) > 0.05)
          .map((el) => ({ el, box: el.getBoundingClientRect() }));
        for (const { el, box } of visible) {
          if (
            !el.dataset.paperTransit ||
            box.top < 0 ||
            box.bottom > innerHeight ||
            box.left < 0 ||
            box.right > innerWidth
          )
            continue;
          const overlaps = visible.some(
            (other) =>
              other.el !== el &&
              other.box.left < box.right &&
              other.box.right > box.left &&
              other.box.top < box.bottom &&
              other.box.bottom > box.top,
          );
          if (!overlaps) samples[el.dataset.paperTransit]?.push(scrollY);
        }
      }
      return Object.fromEntries(
        Object.entries(samples).map(([slug, ys]) => [slug, ys[Math.floor(ys.length / 2)]]),
      );
    },
    productivityTools.map((tool) => tool.slug),
  );
}

function sourceFor(tool, theme) {
  return theme === "dark" ? tool.logo.replace(/-light\.webp$/, "-dark.webp") : tool.logo;
}

/** Compare each drawn cord endpoint with the first opaque pixel on the
 * corresponding master mark's vertical centreline. */
async function verifyCords(page) {
  await page.evaluate(async () => {
    const cords = document.querySelector('.paper-wires [data-wire="cords"]');
    const transform = cords.getScreenCTM();
    const ends = cords
      .getAttribute("d")
      .match(/M[^M]+/g)
      .map((d) => {
        const path = document.createElementNS(cords.namespaceURI, "path");
        path.setAttribute("d", d);
        return path.getPointAtLength(path.getTotalLength()).matrixTransform(transform);
      });
    for (const mark of document.querySelectorAll("img[data-paper-piece]")) {
      // A light-to-dark picture source change can invalidate a pending decode.
      if (!mark.complete)
        await new Promise((resolve) => {
          mark.addEventListener("load", resolve, { once: true });
          mark.addEventListener("error", resolve, { once: true });
        });
      if (!mark.naturalWidth) throw new Error("Missing registered mark: " + mark.currentSrc);
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 128;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(mark, 0, 0, 128, 128);
      const center = ctx.getImageData(64, 0, 1, 128).data;
      let row = 0;
      while (row < 128 && center[4 * row + 3] < 64) row++;
      const rect = mark.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + (rect.height * row) / 128;
      if (!ends.some((end) => Math.hypot(end.x - x, end.y - y) <= 2.2))
        throw new Error(
          mark.dataset.paperPiece + " cord must meet the visible north rim of its logo",
        );
    }
  });
}

async function verifySource(page, selector, path) {
  await page.waitForFunction(
    ({ selector, path }) => {
      const image = document.querySelector(selector);
      return (
        image?.complete &&
        image.naturalWidth > 0 &&
        image.currentSrc === new URL(path, location.href).href
      );
    },
    { selector, path },
    { timeout: 3500 },
  );
}

/** WebKit can retain the old palette of a fragment from an external SVG even
 * after the wall changes appearance. Compare the painted mark with a fresh visit. */
async function verifyClosingAppearance(browser, base, output) {
  const fresh = new Map();
  const switched = new Map();
  for (const initial of ["light", "dark"]) {
    const page = await browser.newPage({
      viewport: { width: 768, height: 1024 },
      colorScheme: initial,
      reducedMotion: "reduce",
    });
    await page.goto(new URL("#invitation", base).href);
    const mark = page.locator("[data-paper-close]");
    await mark.scrollIntoViewIfNeeded();
    const other = initial === "light" ? "dark" : "light";
    for (const theme of [initial, other]) {
      if (theme !== initial) await page.emulateMedia({ colorScheme: theme });
      await mark.evaluate(async (element) => {
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
        await Promise.all(
          [...element.querySelectorAll("image")].map((cell) => {
            const image = new Image();
            image.src = cell.getAttribute("href");
            return image.decode();
          }),
        );
      });
      const painted = await mark.screenshot({ scale: "css" });
      const switchedTheme = theme !== initial;
      (switchedTheme ? switched : fresh).set(theme, painted);
      if (output)
        await writeFile(
          resolve(output, `cube-${theme}-${switchedTheme ? "switched" : "fresh"}.png`),
          painted,
        );
    }
    await page.close();
  }
  for (const theme of ["light", "dark"])
    assert.ok(
      fresh.get(theme).equals(switched.get(theme)),
      `The closing cube must paint the same ${theme} palette on a live switch as on a fresh visit`,
    );
}

/** Capture the real owner, the same wall without it, and the official resource
 * in the same projected frame. This catches false source matches caused by CSS
 * tints or replacement images without hand-maintained color samples per app. */
async function checkPaint(page, owner, source, file) {
  const box = await owner.boundingBox();
  assert.ok(box && box.width >= 20 && box.height >= 20, "Registered mark needs a visible surface");
  const x = Math.floor(box.x);
  const y = Math.floor(box.y);
  const clip = {
    x,
    y,
    width: Math.ceil(box.x + box.width) - x,
    height: Math.ceil(box.y + box.height) - y,
  };
  const capture = () => page.screenshot({ clip, scale: "css" });
  const painted = await capture();
  if (file) await writeFile(file, painted);
  const original = await owner.evaluate((image) => {
    const original = image.getAttribute("style");
    image.style.setProperty("visibility", "hidden", "important");
    return original;
  });
  let background;
  let reference;
  try {
    background = await capture();
    await owner.evaluate(async (image, source) => {
      const official = new Image();
      official.src = source;
      await official.decode();
      // Keep the actual geometry, projection and parent stacking context.
      image.style.setProperty("visibility", "visible", "important");
      image.style.setProperty("content", 'url("' + official.src + '")', "important");
      // A drop shadow changes the compositing resolution on WebKit. Keep the
      // legitimate shadow on the reference, stripping filters that alter ink.
      const shadows = getComputedStyle(image).filter.match(/drop-shadow\((?:[^()]|\([^()]*\))*\)/g);
      image.style.setProperty("filter", shadows?.join(" ") || "none", "important");
      image.style.setProperty("clip-path", "none", "important");
      image.style.setProperty("mask-image", "none", "important");
      image.style.setProperty("mix-blend-mode", "normal", "important");
    }, source);
    reference = await capture();
  } finally {
    await owner.evaluate((image, style) => {
      if (style === null) image.removeAttribute("style");
      else image.setAttribute("style", style);
    }, original);
  }
  const result = await page.evaluate(
    async (captures) => {
      const [actual, background, official] = await Promise.all(
        captures.map(async (bytes) => {
          const blob = new Blob([new Uint8Array(bytes)], { type: "image/png" });
          const bitmap = await createImageBitmap(blob);
          const canvas = document.createElement("canvas");
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const context = canvas.getContext("2d");
          context.drawImage(bitmap, 0, 0);
          bitmap.close();
          return context.getImageData(0, 0, canvas.width, canvas.height).data;
        }),
      );
      let ink = 0;
      let colored = 0;
      let matching = 0;
      let error = 0;
      for (let i = 0; i < actual.length; i += 4) {
        const channels = [i, i + 1, i + 2];
        if (channels.every((j) => Math.abs(official[j] - background[j]) < 28)) continue;
        ink++;
        const rgb = channels.map((j) => actual[j]);
        if (Math.max(...rgb) - Math.min(...rgb) >= 32) colored++;
        const difference = Math.max(...channels.map((j) => Math.abs(actual[j] - official[j])));
        if (difference <= 24) matching++;
        error += difference;
      }
      return {
        coverage: (4 * ink) / actual.length,
        colored: colored / ink,
        matching: matching / ink,
        meanError: error / ink,
      };
    },
    [painted, background, reference].map((bytes) => [...bytes]),
  );
  assert.ok(
    result.coverage >= 0.16 &&
      result.colored >= 0.09 &&
      result.matching >= 0.9 &&
      result.meanError < 10,
    `${source}: official mark is missing, obscured or visually altered: ${JSON.stringify(result)}`,
  );
  return result;
}

const base = process.env.SITE_URL || "http://127.0.0.1:8350/";
const engine = process.env.AIR_BROWSER || "chromium";
const output = process.env.AIR_EVIDENCE_DIR;
const driver = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const browser = await driver[engine].launch(
  engine === "chromium" && process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {},
);
const samples = [];
try {
  if (output) await mkdir(output, { recursive: true });
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({
      colorScheme: theme,
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
      Object.defineProperty(navigator, "deviceMemory", { value: undefined });
    });
    await page.goto(base);
    await page.locator(".paper-transit-layer").waitFor({ state: "attached" });
    await page.evaluate(() => document.fonts.ready);
    await verifyCords(page);
    const flights = await findFlights(page);
    for (const tool of productivityTools) {
      const source = sourceFor(tool, theme);
      const response = await page.request.get(new URL(source, base).href);
      assert.ok(response.ok(), source);
      assert.deepEqual(
        await response.body(),
        await readFile(new URL("../public" + source, import.meta.url)),
        "The preview must serve the registered WebP",
      );
      assert.ok(Number.isFinite(flights[tool.slug]), "No unobstructed flight for " + tool.name);
      const shelf = page.locator(stages.shelf(tool.slug));
      const shelfY = await shelf.evaluate(
        (el) => scrollY + el.getBoundingClientRect().top - innerHeight * 0.18,
      );
      for (const [stage, y] of [
        ["hero", 0],
        ["transit", flights[tool.slug]],
        ["shelf", shelfY],
      ]) {
        const selector = stages[stage](tool.slug);
        await seek(page, y);
        await verifySource(page, selector, source);
        const label = `${engine}-${theme}-${tool.slug}-${stage}`;
        const result = await checkPaint(
          page,
          page.locator(selector),
          source,
          output && resolve(output, label + ".png"),
        );
        samples.push({ label, source, ...result });
      }
    }

    // An already flying mark must switch appearance without a scroll, remount
    // or navigation. Returning to the shelf must keep the same choice.
    const tool = productivityTools[0];
    await seek(page, flights[tool.slug]);
    await page.emulateMedia({ colorScheme: theme === "dark" ? "light" : "dark" });
    const switched = sourceFor(tool, theme === "dark" ? "light" : "dark");
    await verifySource(page, stages.transit(tool.slug), switched);
    await verifySource(page, stages.shelf(tool.slug), switched);
    await verifySource(page, stages.hero(tool.slug), switched);
    await page.emulateMedia({ colorScheme: theme });

    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
      await seek(page, 0);
      await verifyCords(page);
      for (const tool of productivityTools) {
        const source = sourceFor(tool, theme);
        const selector = stages.hero(tool.slug);
        await verifySource(page, selector, source);
        const label = `${engine}-${theme}-${tool.slug}-phone-${width}`;
        const result = await checkPaint(
          page,
          page.locator(selector),
          source,
          output && resolve(output, label + ".png"),
        );
        samples.push({ label, source, ...result });
      }
    }
    for (const width of [390, 768, 1280, 1440]) {
      await page.setViewportSize({ width, height: width === 768 ? 1024 : 900 });
      await seek(page, 0);
      for (const tool of productivityTools.filter((item) => item.compactLogo)) {
        await page.locator(`[data-paper-grip="${tool.slug}"]`).focus();
        const source =
          theme === "dark"
            ? tool.compactLogo.replace(/-light\.webp$/, "-dark.webp")
            : tool.compactLogo;
        await verifySource(page, ".paper-caption-mark", source);
        if (output) {
          const caption = page.locator(".paper-caption");
          await caption.screenshot({
            path: resolve(output, `${engine}-${theme}-${tool.slug}-caption-${width}.png`),
          });
        }
      }
    }
    await page.close();
  }
  await verifyClosingAppearance(browser, base, output);
  console.log(
    `${engine}: ${samples.length} rendered logo comparisons, live theme changes and closing cube paints passed.`,
  );
} finally {
  if (output)
    await writeFile(
      resolve(output, engine + "-logos.json"),
      JSON.stringify(samples, null, 2) + "\n",
    );
  await browser.close();
}
