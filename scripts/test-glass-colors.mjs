/** Check the painted pigment of each app's mobile, moving, and shelved glass. */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
// Each entry names a visible material or feature in the illustration. Hue is
// measured in degrees, chroma in sRGB byte levels. Position ranges are generous
// enough for the small rotation and perspective differences along the flight.
const neutral = {
  name: "neutral glass",
  chroma: [0, 28],
  minShare: 0.7,
};
const ochre = { hue: [25, 61], chroma: [24, 255] };
const pigments = {
  pdf: [
    neutral,
    {
      name: "blue engraved rules",
      // In WebKit the two angled white leaves soften a different number of blue rule pixels in flight.
      coverageTolerance: 0.04,
      hue: [190, 235],
      chroma: [12, 110],
      value: [0, 0.6],
      area: [0.15, 0.22, 0.85, 0.81],
      minShare: 0.018,
      maxShare: 0.12,
    },
  ],
  resume: [
    neutral,
    {
      name: "green milestone engraving",
      hue: [139, 177],
      chroma: [24, 255],
      area: [0, 0.05, 0.6, 0.95],
      minShare: 0.025,
      maxShare: 0.12,
    },
  ],
  img: [
    neutral,
    {
      name: "coral crop ticks",
      hue: [347, 24],
      chroma: [29, 255],
      area: [0.4, 0, 1, 1],
      minShare: 0.01,
      maxShare: 0.085,
    },
    { name: "ochre sail", ...ochre, area: [0.46, 0, 0.84, 0.82], minShare: 0.012, maxShare: 0.08 },
  ],
  drop: [
    neutral,
    {
      name: "teal receiver detail",
      hue: [165, 215],
      chroma: [13, 255],
      area: [0.18, 0.55, 0.91, 0.94],
      minShare: 0.008,
      maxShare: 0.085,
    },
  ],
  roll: [
    neutral,
    {
      name: "violet film edge",
      hue: [249, 307],
      chroma: [13, 255],
      minShare: 0.004,
      maxShare: 0.075,
    },
    { name: "warm bird in the exposures", ...ochre, minShare: 0.012, maxShare: 0.085 },
  ],
  tools: [
    neutral,
    {
      name: "cobalt template etch",
      hue: [201, 246],
      chroma: [25, 255],
      area: [0, 0, 0.48, 0.65],
      minShare: 0.009,
      maxShare: 0.085,
    },
    {
      name: "ochre original slide",
      ...ochre,
      area: [0.28, 0.14, 0.8, 0.55],
      minShare: 0.023,
      maxShare: 0.14,
    },
    {
      name: "ochre smaller copy",
      ...ochre,
      area: [0.46, 0.57, 0.83, 0.84],
      minShare: 0.007,
      maxShare: 0.065,
    },
    {
      name: "soft violet route",
      hue: [249, 305],
      chroma: [11, 255],
      area: [0.55, 0.29, 0.99, 0.74],
      minShare: 0.003,
      maxShare: 0.065,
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
          const total = totals[index];
          total.count++;
          total.r += r;
          total.g += g;
          total.b += b;
        }
      }
      const features = totals.map((total, i) => ({
        name: rules[i].name,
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
      // These patches are deliberately inside the visible coastal scene: the clear
      // sky and water on the original, and the two sails inside its crop loupe.
      const landscape = phone
        ? {
            sky: patch(0.24, 0.36),
            water: patch(0.25, 0.7),
            mainSail: patch(0.617, 0.505),
            jib: patch(0.716, 0.49),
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

async function checkPhoneLandscape(page, colorScheme, engine, output, report, failures) {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
    await seek(page, 0);
    const label = `${engine}-${colorScheme}-img-phone-${width}`;
    const sample = await sampleGlass(
      page,
      page.locator(stages.hero("img")),
      pigments.img,
      output && resolve(output, label + ".png"),
      true,
    );
    report.push({ label, ...sample });
    checkPalette(label, sample, pigments.img, null, failures);
    const { sky, water, mainSail, jib } = sample.landscape;
    const [r, g, b] = mainSail.rgb;
    if (
      sky.light - water.light < 48 ||
      mainSail.light - water.light < 22 ||
      jib.light - mainSail.light < 26 ||
      r - g < 25 ||
      g - b < 30
    ) {
      failures.push(
        `${label}: the small ochre mainsail, pale jib, sky and water must read separately: ${JSON.stringify(sample.landscape)}`,
      );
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
    await checkPhoneLandscape(page, colorScheme, engine, output, report, failures);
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
