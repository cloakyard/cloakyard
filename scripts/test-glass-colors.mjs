/** Check the painted pigment of each app's mobile, moving, and shelved glass. */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
// Each entry names a visible material or feature in the illustration. Hue is
// measured in degrees, chroma in sRGB byte levels. Position ranges are generous
// enough for the small rotation and perspective differences along the flight.
const clearGlass = { name: "clear face and engraving", chroma: [0, 28], minShare: 0.35 };
const ochre = { hue: [23, 62], chroma: [34, 255], saturation: [0.21, 1] };
// The connected fraction checks that the pigment reads as a physical plate.
// Scattering equivalent color over many lettering strokes must not pass.
const layer = (name, hue, chroma, saturation, minShare, minConnected) => ({
  name,
  hue,
  chroma: [chroma, 255],
  saturation: [saturation, 1],
  minShare,
  minConnected,
  maxShare: 0.52,
});
const pigments = {
  pdf: [clearGlass, layer("cobalt binding", [196, 240], 40, 0.2, 0.16, 0.095)],
  resume: [clearGlass, layer("emerald career slips", [139, 179], 38, 0.2, 0.135, 0.065)],
  img: [clearGlass, layer("coral photograph backing", [351, 26], 33, 0.2, 0.07, 0.048)],
  drop: [
    clearGlass,
    { ...layer("teal pocket", [155, 207], 38, 0.2, 0.14, 0.11), area: [0.08, 0.64, 0.94, 0.96] },
    {
      name: "engraved download arrow",
      hue: [173, 202],
      chroma: [34, 255],
      value: [0.18, 0.56],
      area: [0.32, 0.16, 0.69, 0.56],
      minShare: 0.038,
      minConnected: 0.026,
    },
  ],
  roll: [
    clearGlass,
    layer("violet contact strip", [246, 314], 34, 0.2, 0.1, 0.045),
    { name: "warm bird exposure", ...ochre, minShare: 0.012 },
  ],
  tools: [
    clearGlass,
    {
      ...layer("cobalt sizing rail", [198, 241], 44, 0.24, 0.065, 0.055),
      area: [0.06, 0.765, 0.96, 0.96],
    },
    { name: "single landscape print", ...ochre, area: [0.18, 0.36, 0.69, 0.79], minShare: 0.07 },
    {
      ...layer("inward resize arrow", [205, 235], 45, 0.25, 0.048, 0.035),
      area: [0.53, 0.14, 0.88, 0.51],
    },
  ],
};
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

async function sampleGlass(page, element, rules, file, phone = false) {
  const box = await element.boundingBox();
  assert.ok(box && box.width > 0 && box.height > 0, "Glass must have visible bounds");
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
  const previous = await element.evaluate((el) => {
    const old = el.style.visibility;
    el.style.visibility = "hidden";
    return old;
  });
  let backdrop;
  try {
    backdrop = await capture();
  } finally {
    await element.evaluate((el, old) => {
      el.style.visibility = old;
    }, previous);
  }

  return page.evaluate(
    async ({ on, off, rules, phone }) => {
      async function pixels(bytes) {
        const bitmap = await createImageBitmap(
          new Blob([new Uint8Array(bytes)], { type: "image/png" }),
        );
        const canvas = document.createElement("canvas");
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(bitmap, 0, 0);
        bitmap.close();
        return ctx.getImageData(0, 0, canvas.width, canvas.height);
      }
      const [glass, behind] = await Promise.all([pixels(on), pixels(off)]);
      const { data, width, height } = glass;
      const masks = rules.map((rule) =>
        rule.minConnected ? new Uint8Array(width * height) : null,
      );
      const totals = rules.map(() => ({ count: 0, r: 0, g: 0, b: 0 }));
      let changed = 0;
      function between(value, range) {
        if (!range) return true;
        // A red/coral interval can wrap across zero degrees.
        return range[0] <= range[1]
          ? value >= range[0] && value <= range[1]
          : value >= range[0] || value <= range[1];
      }
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i],
          g = data[i + 1],
          b = data[i + 2];
        // Difference against the same location without this ornament removes
        // the wall, text and unrelated objects even within a rotated image box.
        if (
          Math.max(
            Math.abs(r - behind.data[i]),
            Math.abs(g - behind.data[i + 1]),
            Math.abs(b - behind.data[i + 2]),
          ) < 9
        )
          continue;
        changed++;
        const max = Math.max(r, g, b);
        const chroma = max - Math.min(r, g, b);
        const sector = max === r ? g - b : max === g ? b - r : r - g;
        const hue = chroma
          ? (360 + (max === r ? 0 : max === g ? 120 : 240) + (60 * sector) / chroma) % 360
          : 0;
        const x = (((i / 4) % width) + 0.5) / width;
        const y = (Math.floor(i / 4 / width) + 0.5) / height;
        for (const [index, rule] of rules.entries()) {
          const area = rule.area;
          if (area && (x < area[0] || y < area[1] || x > area[2] || y > area[3])) continue;
          if (
            !between(hue, rule.hue) ||
            !between(chroma, rule.chroma) ||
            !between(max ? chroma / max : 0, rule.saturation) ||
            !between(max / 255, rule.value)
          )
            continue;
          if (masks[index]) masks[index][i / 4] = 1;
          const total = totals[index];
          total.count++;
          total.r += r;
          total.g += g;
          total.b += b;
        }
      }
      // Eight neighbors keep a diagonal, antialiased glass edge connected.
      function largestRegion(mask) {
        if (!mask) return undefined;
        let largest = 0;
        const queue = new Int32Array(mask.length);
        for (let start = 0; start < mask.length; start++) {
          if (!mask[start]) continue;
          queue[0] = start;
          mask[start] = 0;
          let size = 1;
          for (let cursor = 0; cursor < size; cursor++) {
            const pixel = queue[cursor];
            const x = pixel % width;
            const y = Math.floor(pixel / width);
            for (let row = Math.max(0, y - 1); row <= Math.min(height - 1, y + 1); row++) {
              for (let col = Math.max(0, x - 1); col <= Math.min(width - 1, x + 1); col++) {
                const next = row * width + col;
                if (!mask[next]) continue;
                mask[next] = 0;
                queue[size++] = next;
              }
            }
          }
          largest = Math.max(largest, size);
        }
        return largest / Math.max(1, changed);
      }
      const features = totals.map((total, i) => ({
        name: rules[i].name,
        connected: largestRegion(masks[i]),
        count: total.count,
        share: total.count / Math.max(1, changed),
        rgb: [total.r, total.g, total.b].map((value) =>
          Math.round(value / Math.max(1, total.count)),
        ),
      }));
      function patch(x, y) {
        const rgb = [0, 0, 0];
        const centerX = Math.round((width - 1) * x);
        const centerY = Math.round((height - 1) * y);
        for (let row = centerY - 1; row <= centerY + 1; row++) {
          for (let col = centerX - 1; col <= centerX + 1; col++) {
            const index = (row * width + col) * 4;
            for (let c = 0; c < 3; c++) rgb[c] += data[index + c] / 9;
          }
        }
        return {
          rgb: rgb.map(Math.round),
          light: 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2],
        };
      }
      // The main sail is pale fabric. Its hull must remain legible below it
      // and the patch of water to its left must stay darker at handset scale.
      const landscape = phone
        ? {
            sky: patch(0.68, 0.34),
            water: patch(0.42, 0.64),
            sail: patch(0.558, 0.487),
            hull: patch(0.57, 0.566),
          }
        : undefined;
      return { width, height, changed, features, landscape };
    },
    { on: [...painted], off: [...backdrop], rules, phone },
  );
}

function checkPalette(label, sample, rules, hero, failures) {
  for (const [i, feature] of sample.features.entries()) {
    if (
      feature.count < 7 ||
      feature.share < rules[i].minShare ||
      feature.share > (rules[i].maxShare ?? 1)
    ) {
      failures.push(
        `${label}: ${feature.name} covers ${(100 * feature.share).toFixed(1)}% of changed pixels (expected ${(100 * rules[i].minShare).toFixed(1)}–${(100 * (rules[i].maxShare ?? 1)).toFixed(1)}%).`,
      );
    }
    if (rules[i].minConnected && feature.connected < rules[i].minConnected) {
      failures.push(
        `${label}: largest connected ${feature.name} covers ${(feature.connected * 100).toFixed(1)}%, below ${rules[i].minConnected * 100}%.`,
      );
    }
    if (!hero) continue;
    const original = hero.features[i];
    const rgbDistance = Math.max(
      ...feature.rgb.map((channel, c) => Math.abs(channel - original.rgb[c])),
    );
    // The smaller flight raster antialiases fine rules differently. Large
    // regions and small accents must keep both their coverage and their colour.
    if (
      Math.abs(feature.share - original.share) >
        Math.max(rules[i].coverageTolerance ?? 0.027, original.share * 0.3) ||
      rgbDistance > 36
    ) {
      failures.push(
        `${label}: ${feature.name} differs from its painted hero, ${JSON.stringify(original)} → ${JSON.stringify(feature)}.`,
      );
    }
  }
}

async function checkPhone(page, colorScheme, engine, output, report, failures) {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
    await seek(page, 0);
    for (const [slug, rules] of Object.entries(pigments)) {
      const label = `${engine}-${colorScheme}-${slug}-phone-${width}`;
      const sample = await sampleGlass(
        page,
        page.locator(stages.hero(slug)),
        rules,
        output && resolve(output, label + ".png"),
        slug === "img",
      );
      report.push({ label, ...sample });
      checkPalette(label, sample, rules, null, failures);
      if (sample.landscape) {
        const { sky, water, sail, hull } = sample.landscape;
        if (
          sky.light - water.light < 32 ||
          sail.light - water.light < 20 ||
          sail.light - hull.light < 22
        ) {
          failures.push(
            `${label}: coastal sky, pale sail, hull and water must read separately: ${JSON.stringify(sample.landscape)}`,
          );
        }
      }
    }
  }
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
    for (const [slug, rules] of Object.entries(pigments)) {
      const shelf = page.locator(stages.shelf(slug));
      assert.ok(Number.isFinite(flightY[slug]), `No visible flight for ${slug}`);
      const shelfY = await shelf.evaluate(
        (el) => scrollY + el.getBoundingClientRect().top - innerHeight * 0.18,
      );
      let hero;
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
          rules,
          output && resolve(output, label + ".png"),
        );
        report.push({ label, ...sample });
        checkPalette(label, sample, rules, hero, failures);
        if (stage === "hero") hero = sample;
      }
    }
    await checkPhone(page, colorScheme, engine, output, report, failures);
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
