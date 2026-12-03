/** Check the painted pigment of each app's mobile, moving, and shelved glass. */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { hexToHsv } from "../design/air/colour.mjs";

// The first four pairs are the Air landing artwork colors. Roll uses the
// violet ridge and Tools the blue case from their respective app marks.
const pigments = {
  pdf: ["#2563eb", "#74c7ff"],
  resume: ["#10b981", "#6ee7b7"],
  img: ["#f4512c", "#ff9a76"],
  drop: ["#338dab", "#5fcdd6"],
  roll: ["#6f4abc", "#b090ea"],
  tools: ["#2862da", "#427be4"],
};
// The glass transmits some background light even on an unobstructed frame.
// Allow that compositing difference while keeping cyan, blue and violet distinct.
const referenceTolerance = 12;
const transferTolerance = 6;
const stages = {
  hero: (slug) => `[data-paper-piece="${slug}"]`,
  transit: (slug) => `[data-paper-transit="${slug}"]`,
  shelf: (slug) => `[data-paper-slot="${slug}"] img`,
};

function hueDistance(a, b) {
  const difference = Math.abs(a - b);
  return Math.min(difference, 360 - difference);
}

async function seek(page, y) {
  await page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, y);
}

async function findFlights(page) {
  // Sample when the whole object is visible. During an intentional crossing
  // another translucent object contributes its own color to the same pixels.
  return page.evaluate(async (slugs) => {
    const samples = Object.fromEntries(slugs.map((slug) => [slug, []]));
    const lastShelf = Math.max(
      ...[...document.querySelectorAll("[data-paper-slot]")].map(
        (slot) => slot.getBoundingClientRect().bottom,
      ),
    );
    const artwork = [
      ...document.querySelectorAll(
        "[data-paper-piece], [data-paper-transit], [data-paper-slot] img, .tool-logo",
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
  }, Object.keys(pigments));
}

async function sampleGlass(page, element, file) {
  const box = await element.boundingBox();
  assert.ok(box && box.width > 0 && box.height > 0, "Glass must have visible bounds");
  const x = Math.floor(box.x),
    y = Math.floor(box.y);
  const clip = {
    x,
    y,
    width: Math.ceil(box.x + box.width) - x,
    height: Math.ceil(box.y + box.height) - y,
  };
  const capture = () => page.screenshot({ clip, scale: "css" });
  const painted = await capture();
  if (file) await writeFile(file, painted);
  const previous = await element.evaluate((el) => {
    const previous = el.style.visibility;
    el.style.visibility = "hidden";
    return previous;
  });
  let backdrop;
  try {
    backdrop = await capture();
  } finally {
    await element.evaluate((el, value) => {
      el.style.visibility = value;
    }, previous);
  }
  return page.evaluate(
    async ([on, off]) => {
      async function pixels(bytes) {
        const image = await createImageBitmap(
          new Blob([new Uint8Array(bytes)], { type: "image/png" }),
        );
        const canvas = document.createElement("canvas");
        canvas.width = image.width;
        canvas.height = image.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(image, 0, 0);
        image.close();
        return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      }
      const [glass, background] = await Promise.all([pixels(on), pixels(off)]);
      let x = 0,
        y = 0,
        colored = 0,
        changed = 0;
      for (let i = 0; i < glass.length; i += 4) {
        const r = glass[i],
          g = glass[i + 1],
          b = glass[i + 2];
        if (
          Math.max(
            Math.abs(r - background[i]),
            Math.abs(g - background[i + 1]),
            Math.abs(b - background[i + 2]),
          ) < 12
        )
          continue;
        changed++;
        // White glints and neutral cast shadows do not describe the glass dye.
        if (Math.max(r, g, b) - Math.min(r, g, b) < 15) continue;
        colored++;
        x += 2 * r - g - b;
        y += Math.sqrt(3) * (g - b);
      }
      return { hue: ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360, colored, changed };
    },
    [[...painted], [...backdrop]],
  );
}

async function checkPhoneLandscape(page, colorScheme) {
  await page.setViewportSize({ width: 390, height: 844 });
  await seek(page, 0);
  const slide = page.locator(stages.hero("img"));
  const painted = await slide.screenshot({ scale: "css" });
  const luminance = await page.evaluate(
    async (bytes) => {
      const image = await createImageBitmap(
        new Blob([new Uint8Array(bytes)], { type: "image/png" }),
      );
      const canvas = document.createElement("canvas");
      canvas.width = image.width;
      canvas.height = image.height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(image, 0, 0);
      image.close();
      function patch(x, y) {
        const left = Math.round(x * (canvas.width - 1)) - 1;
        const top = Math.round(y * (canvas.height - 1)) - 1;
        const { data } = ctx.getImageData(left, top, 3, 3);
        let light = 0;
        for (let i = 0; i < data.length; i += 4)
          light += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
        return light / 9;
      }
      return [patch(0.245, 0.3), patch(0.39, 0.28), patch(0.68, 0.52), patch(0.44, 0.82)];
    },
    [...painted],
  );
  const [sun, sky, far, near] = luminance;
  assert.ok(
    sun - sky >= 18 && sky - far >= 20 && far - near >= 20,
    `CloakIMG's sun, sky and two ridges should be distinct at phone size in ${colorScheme}: ${luminance}`,
  );
}

const driver = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const engine = process.env.AIR_BROWSER || "chromium";
const browser = await driver[engine].launch(
  engine === "chromium" && process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : {},
);
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const report = [];
const failures = [];
try {
  for (const colorScheme of ["light", "dark"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      colorScheme,
      deviceScaleFactor: 1,
      reducedMotion: "no-preference",
      forcedColors: "none",
    });
    await page.addInitScript(() => Object.defineProperty(navigator, "deviceMemory", { value: 8 }));
    await page.goto(process.env.SITE_URL || "http://127.0.0.1:8350/");
    await page.locator(".paper-transit-layer").waitFor({ state: "attached" });
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].filter((i) => i.currentSrc).map((i) => i.decode()));
    });
    const flightY = await findFlights(page);
    for (const [slug, colors] of Object.entries(pigments)) {
      const expected = hexToHsv(colors[colorScheme === "light" ? 0 : 1]).h;
      const shelf = page.locator(stages.shelf(slug));
      assert.ok(Number.isFinite(flightY[slug]), `No visible flight for ${slug}`);
      const shelfY = await shelf.evaluate(
        (el) => scrollY + el.getBoundingClientRect().top - innerHeight * 0.18,
      );
      let heroHue;
      for (const [stage, y] of [
        ["hero", 0],
        ["transit", flightY[slug]],
        ["shelf", shelfY],
      ]) {
        await seek(page, y);
        const label = `${engine}-${colorScheme}-${slug}-${stage}`;
        const sample = await sampleGlass(
          page,
          page.locator(stages[stage](slug)),
          output && resolve(output, label + ".png"),
        );
        report.push({ label, expected, ...sample });
        if (sample.colored < 100 || sample.colored < sample.changed * 0.25)
          failures.push(
            `${label}: insufficient pigment (${sample.colored}/${sample.changed} pixels)`,
          );
        if (hueDistance(sample.hue, expected) > referenceTolerance)
          failures.push(
            `${label}: measured hue ${sample.hue.toFixed(1)}°, app reference ${expected.toFixed(1)}°`,
          );
        if (stage === "hero") heroHue = sample.hue;
        else if (hueDistance(sample.hue, heroHue) > transferTolerance)
          failures.push(
            `${label}: pigment differs from the hero by ${hueDistance(sample.hue, heroHue).toFixed(1)}°`,
          );
      }
    }
    await checkPhoneLandscape(page, colorScheme);
    await page.close();
  }
  assert.equal(failures.length, 0, failures.join("\n"));
  console.log(`${engine}: ${report.length} painted glass samples passed.`);
} finally {
  if (output)
    await writeFile(
      resolve(output, engine + "-colors.json"),
      JSON.stringify(report, null, 2) + "\n",
    );
  await browser.close();
}
