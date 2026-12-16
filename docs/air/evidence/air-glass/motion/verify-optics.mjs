// Compare actual composites, including a control with identical blur and no offsets.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const optics = await readFile(process.argv[2], "utf8");
const editor = await readFile(process.argv[3], "utf8");
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const errors = [];
const frame = (p) =>
  p.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
async function open(html, colorScheme, deviceScaleFactor, width = 900, height = 680) {
  const p = await browser.newPage({
    colorScheme,
    deviceScaleFactor,
    reducedMotion: "reduce",
    viewport: { width, height },
    hasTouch: width <= 820,
    isMobile: width <= 820,
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (err) => errors.push(String(err)));
  p.on("request", (req) => {
    if (/^https?:/.test(req.url())) errors.push(req.url());
  });
  await p.setContent(html);
  await frame(p);
  return p;
}
async function ready(p, selector = "#lens") {
  await frame(p);
  await p.waitForFunction(
    (s) => getComputedStyle(document.querySelector(s), "::before").backdropFilter.includes("url("),
    selector,
  );
  await frame(p);
}
// Only the test fixture reads pixels, from browser screenshots.
async function difference(p, scale, first, second) {
  return p.evaluate(
    async ([d, ...captures]) => {
      const canvas = document.createElement("canvas");
      canvas.width = 76 * d;
      canvas.height = 72 * d;
      const ctx = canvas.getContext("2d");
      const [a, b] = await Promise.all(
        captures.map(async (src) => {
          const img = new Image();
          img.src = "data:image/png;base64," + src;
          await img.decode();
          ctx.drawImage(img, 0, 0);
          return ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        }),
      );
      let edge = 0,
        centre = 0;
      for (let y = 26 * d; y < 46 * d; y++) {
        for (let x = 0; x < 52 * d; x++) {
          const i = 4 * (y * canvas.width + x);
          if (x < 12 * d) edge = Math.max(edge, a[i] - b[i]);
          if (x >= 24 * d)
            for (let c = i; c < i + 3; c++) centre = Math.max(centre, Math.abs(a[c] - b[c]));
        }
      }
      let sum = 0;
      for (let i = 0; i < a.length; i += 4)
        for (let c = i; c < i + 3; c++) sum += Math.abs(a[c] - b[c]);
      return { edge, centre, mean: sum / (3 * canvas.width * canvas.height) };
    },
    [scale, first.toString("base64"), second.toString("base64")],
  );
}
async function checkBend(p, scale, bent, flat) {
  const { edge, centre } = await difference(p, scale, bent, flat);
  assert(edge > 40, "The cream side bends into the blue at the rim");
  assert(centre <= 2, "The centre stays registered");
  return { edge, centre };
}

const shifts = [-40, -20, 0, 20, 40, -40];

// Glassloom dev f9596cb, showcase/shapes. Fit the editor's actual material
// to nine independent controls. Only the two upper rows have a moving split.
async function checkBoard(theme, scale, isolated) {
  const columns = [
    ["#2c2c2c", "#b2b2b2", "#303030"],
    ["#923274", "#e29d2d", "#999999"],
    ["#1f5c75", "#e9dfcf", "#e5e5e5"],
  ];
  const board = columns
    .map(([a, b, solid], i) => {
      const centre = 100 + 160 * i;
      const x = [0, 180, 340][i];
      const edge = "calc(" + (centre - x) + "px + var(--shift))";
      const background =
        "linear-gradient(transparent 224px," +
        solid +
        " 224px),linear-gradient(90deg," +
        a +
        " " +
        edge +
        "," +
        b +
        " " +
        edge +
        ")";
      const lens = (y, w, h, r) =>
        `<div class="glass" style="position:absolute;--bar-inset:0px;left:${centre - x - w / 2}px;top:${y - h / 2}px;width:${w}px;height:${h}px;border-radius:${r}px">100%</div>`;
      return `<div style="position:relative;width:${i === 1 ? 160 : 180}px;background:${background}">
      ${lens(64, 128, 64, 16)}${lens(172, 76, 72, 999)}${lens(288, 128, 64, 16 + 8 * i)}
    </div>`;
    })
    .join("");
  const fixture = `<div id="board" style="--shift:0px;display:flex;position:fixed;inset:0 auto auto 0;z-index:1;width:520px;height:352px;font-weight:500;font-variant-numeric:tabular-nums">${board}</div>`;
  const p = await open(editor.replace("<body>", "<body>" + fixture), theme, scale);
  await p.addStyleTag({ content: "#board .glass { justify-content:center }" });
  await p.waitForFunction(() =>
    [...document.querySelectorAll("#board .glass")].every((el) =>
      el.style.getPropertyValue("--lens-filter"),
    ),
  );
  const crop = (x, y, width, height) => p.screenshot({ clip: { x, y, width, height } });
  let stationary;
  let worst = 0;
  for (const [i, x] of shifts.entries()) {
    await p.locator("#board").evaluate((el, n) => el.style.setProperty("--shift", n + "px"), x);
    await frame(p);
    const { mean } = await difference(p, scale, isolated[i], await crop(382, 136, 76, 72));
    // Rasterising a rounded edge at another origin can change coverage.
    assert(mean < 1, "Mean channel difference against the single lens at " + x + " is " + mean);
    worst = Math.max(worst, mean);
    const lower = await crop(0, 240, 520, 112);
    stationary ??= lower;
    assert(lower.equals(stationary), "The three stationary controls never sample their neighbours");
  }
  console.log("Nine lenses, largest mean difference from the isolated sample", worst.toFixed(3));
  await p.close();
}
async function compare(theme, scale) {
  const p = await open(optics, theme, scale);
  const lens = p.locator("#lens");
  const capture = () => lens.screenshot();
  let first;
  for (const [shape, w, h] of [
    ["wide", 128, 64],
    ["tall", 64, 88],
    ["wide", 128, 64],
    ["compact", 76, 72],
  ]) {
    await p.locator('[value="' + shape + '"]').check();
    await ready(p);
    const box = await lens.boundingBox();
    assert.deepEqual([box.width, box.height], [w, h]);
    assert.equal(
      await p.locator("feDisplacementMap").getAttribute("scale"),
      String(Math.min(w, h)),
    );
    if (shape === "wide") {
      const actual = await capture();
      if (first) assert(first.equals(actual), "Refitting the same shape restores its image");
      first = actual;
    }
  }
  await p.locator('[value="split"]').check();
  const map = await p.locator("feImage").elementHandle();
  const pan = p.getByRole("slider");
  const samples = [];
  for (const x of shifts) {
    await pan.fill(String(x));
    await frame(p);
    samples.push(await capture());
  }
  assert.equal(new Set(samples.map((s) => s.toString("base64"))).size, 5, "Five distinct splits");
  assert(samples[0].equals(samples[5]), "Return to the same background");
  await pan.fill("-20");
  // Hold tone, reflection and the label veil fixed. Change only the bend.
  const bend = p.locator("feDisplacementMap");
  const scaleBefore = await bend.getAttribute("scale");
  await bend.evaluate((el) => el.setAttribute("scale", "0"));
  await frame(p);
  const delta = await checkBend(p, scale, samples[1], await capture());
  await bend.evaluate((el, n) => el.setAttribute("scale", n), scaleBefore);
  await p.locator("#theme").click();
  await p.locator('[value="lake"]').check();
  await pan.press("ArrowRight");
  assert.equal(await pan.inputValue(), "-19");
  await frame(p);
  assert(
    await map.evaluate((el) => el === document.querySelector("feImage")),
    "Reuse geometry on pan and theme change",
  );
  console.log(
    theme,
    scale + "×",
    "maximum red increase at rim and maximum channel change in centre",
    delta,
  );
  await p.close();
  await checkBoard(theme, scale, samples);
}
async function checkEditor() {
  const p = await open(editor, "light", 2, 320, 568);
  await ready(p, ".dock");
  const geometry = () =>
    p.locator(".dock").evaluate((dock) => {
      const face = getComputedStyle(dock, "::before");
      const filter = document.querySelector(
        dock.style.getPropertyValue("--lens-filter").match(/#[\w-]+/)[0],
      );
      return [
        dock.offsetHeight,
        parseFloat(face.height),
        +filter.querySelector("feDisplacementMap").getAttribute("scale"),
      ];
    });
  assert.deepEqual(await geometry(), [44, 36, 36]);
  await p.evaluate(() => (document.documentElement.style.fontSize = "150%"));
  await ready(p, ".dock");
  const [, height, diameter] = await geometry();
  assert(height > 48 && diameter === 48, "A wrapped strip keeps the 24px panel corner");
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await frame(p);
  assert(
    await p
      .locator(".dock")
      .evaluate((el) => getComputedStyle(el, "::before").backdropFilter.startsWith("blur(2px)")),
    "An oversized three-row group keeps the CSS finish",
  );
  await p.evaluate(() => document.documentElement.style.removeProperty("font-size"));
  await ready(p, ".dock");
  assert.deepEqual(await geometry(), [44, 36, 36]);
  const cdp = await p.context().newCDPSession(p);
  for (const [name, value] of [
    ["prefers-reduced-transparency", "reduce"],
    ["prefers-contrast", "more"],
    ["forced-colors", "active"],
  ]) {
    await cdp.send("Emulation.setEmulatedMedia", { features: [{ name, value }] });
    await p.waitForSelector("feImage", { state: "detached" });
    assert(
      await p.evaluate(() =>
        [...document.querySelectorAll(".glass")].every(
          (el) =>
            !el.style.getPropertyValue("--lens-filter") &&
            getComputedStyle(el, "::before").backdropFilter === "none",
        ),
      ),
    );
    await cdp.send("Emulation.setEmulatedMedia", { features: [] });
    await ready(p, ".dock");
  }
  await p.tap(".dock button:last-of-type");
  assert.equal(await p.textContent('.dock [aria-checked="true"]'), "Mono");
  await p.close();
}
// Measure a cross-section through the unfilled rail. Compare the very
// same lifted thumb and blur with the displacement disabled.
async function checkThumb(theme) {
  const scale = 4;
  const p = await open(editor, theme, scale, 390, 844);
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.tap("#adjust");
  await p.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
  const selector = "#Exposure + .rail .knob";
  const thumb = p.locator(selector);
  const { x, y, width, height } = await thumb.boundingBox();
  const cx = x + width / 2,
    cy = y + height / 2;
  await p.mouse.move(cx, cy);
  await p.mouse.down();
  await ready(p, selector);
  await p.waitForSelector(".range[data-contact=hold]");
  await p.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
  // Include the whole lens in the capture. A one-column screenshot can
  // clip the backdrop the displacement filter needs to sample.
  const clip = { x: Math.round(cx) - 25, y: Math.round(cy) - 15, width: 50, height: 30 };
  async function thickness() {
    const capture = await p.screenshot({ clip });
    return p.evaluate(
      async ([src, d]) => {
        const img = new Image();
        img.src = "data:image/png;base64," + src;
        await img.decode();
        const ctx = document.createElement("canvas").getContext("2d");
        ctx.drawImage(img, 0, 0);
        const pixels = ctx.getImageData(29 * d, 9 * d, 1, 12 * d).data;
        const red = Array.from({ length: 12 * d }, (_, i) => pixels[4 * i]);
        const centre = red[6 * d],
          edge = (red[0] + red.at(-1)) / 2;
        if (Math.abs(centre - edge) < 20) throw new Error("Rail disappeared under the thumb");
        return red.filter((v) => (v - edge) / (centre - edge) >= 0.5).length / d;
      },
      [capture.toString("base64"), scale],
    );
  }
  const bent = await thickness();
  await p.addStyleTag({ content: ".range { --thumb-filter: blur(0.4px) }" });
  await frame(p);
  const flat = await thickness();
  console.log(theme, "rail height at 4× in CSS px", { flat, bent });
  assert(bent >= 3 && bent < flat && Math.abs(flat - 5) <= 0.5);
  assert.deepEqual(await thumb.boundingBox(), { x, y, width, height });
  await p.mouse.up();
  await p.close();
}
async function fallback() {
  const p = await open(optics, "dark", 2, 390, 844);
  await ready(p);
  for (const rule of ["width:240px;height:180px", "width:1040px"]) {
    await p.locator("#lens").evaluate((el, style) => (el.style.cssText = style), rule);
    await frame(p);
    assert.equal(await p.locator("feImage").count(), 0);
  }
  await p.evaluate(() => {
    HTMLCanvasElement.prototype.toDataURL = () => {
      throw new Error("Disabled");
    };
  });
  await p.locator("#lens").evaluate((el) => el.removeAttribute("style"));
  await frame(p);
  const filters = await p
    .locator(".glass")
    .evaluateAll((nodes) => nodes.map((el) => getComputedStyle(el, "::before").backdropFilter));
  assert(
    filters[0] === "none" && filters[1].includes("blur(2px)"),
    "A blocked map compares a solid control to the CSS finish",
  );
  assert.deepEqual(await p.locator("figcaption").allTextContents(), ["Solid", "Air Glass"]);
  await p.close();
}
try {
  for (const theme of ["light", "dark"]) for (const scale of [1, 2]) await compare(theme, scale);
  await checkEditor();
  for (const theme of ["light", "dark"]) await checkThumb(theme);
  await fallback();
  assert.deepEqual(errors, []);
  console.log(
    "Verified refitting, moving split, touch, solid preferences and bounded fallback without network access.",
  );
} finally {
  await browser.close();
}
