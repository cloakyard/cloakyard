// Check the painted outline separately from the native keyboard and tap target.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { controlScale } from "../layout.mjs";

const html = await readFile(process.argv[2], "utf8");
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});

// Read outwards at each midpoint. At 2× expect six clear samples then
// four accent samples. Allow one device pixel for fractional edge positions.
async function bands({ image, x, y, face }) {
  const img = new Image();
  img.src = "data:image/png;base64," + image;
  await img.decode();
  const canvas = document.createElement("canvas");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = face.colour;
  ctx.fillRect(0, 0, 1, 1);
  const ink = ctx.getImageData(0, 0, 1, 1).data;
  ctx.drawImage(img, 0, 0);
  const pixels = ctx.getImageData(0, 0, img.width, img.height).data;
  const cx = (face.left + face.right) / 2,
    cy = (face.top + face.bottom) / 2;
  function scan(left, top, dx, dy) {
    const matches = [];
    // Outside the 6px backing the artwork can itself have accent pixels.
    for (let i = 0; i < 12; i++) {
      const u = Math.floor(2 * (left - x) + dx * (i + 0.5));
      const v = Math.floor(2 * (top - y) + dy * (i + 0.5));
      const offset = (v * img.width + u) * 4;
      // The outer sample on a curved cap has some background mixed in.
      if ([0, 1, 2].every((c) => Math.abs(pixels[offset + c] - ink[c]) <= 32)) matches.push(i);
    }
    return matches;
  }
  return {
    top: scan(cx, face.top, 0, -1),
    bottom: scan(cx, face.bottom, 0, 1),
    left: scan(face.left, cy, -1, 0),
    right: scan(face.right, cy, 1, 0),
  };
}

let outlines = 0,
  captures = 0;
async function review(width, height, touch, colorScheme, scale = 100, forced = false) {
  const sizes = controlScale(width, height, touch);
  const p = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
    hasTouch: touch,
    isMobile: touch,
    colorScheme,
    reducedMotion: "reduce",
    forcedColors: forced ? "active" : "none",
    offline: true,
  });
  p.setDefaultTimeout(5000);
  await p.setContent(html);
  await p.locator(".dock .selection").waitFor();
  await p.evaluate((scale) => {
    document.documentElement.style.fontSize = scale + "%";
  }, scale);
  await p.keyboard.press("Tab");
  async function advance(group) {
    if (forced || scale !== 100) return p.keyboard.press("ArrowRight");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    // Let the motion preference listener settle any earlier movement.
    await p.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    const row = p.locator(group);
    // Freeze in the key event so even a slow screenshot runner samples
    // the move before the glass reaches the destination.
    await row.evaluate((node) => {
      node.addEventListener(
        "keydown",
        () => {
          for (const flight of node.getAnimations({ subtree: true })) {
            flight.pause();
            flight.currentTime = 33;
          }
        },
        { once: true },
      );
    });
    await p.keyboard.press("ArrowRight");
    const [focus, mark, glass] = await row.evaluate((node) =>
      [":focus-visible", ".selection-mark", ".selection"].map(
        (selector) => node.querySelector(selector).getBoundingClientRect().left,
      ),
    );
    assert.equal(focus, mark, group);
    assert(
      glass < mark,
      [width, height, colorScheme, group, glass, mark, "expected a moving face"].join(" "),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
  }
  async function check(selector, expectedHeight, preserveFocus = false) {
    const name = [p.viewportSize().width, height, colorScheme, scale, forced, selector].join(" ");
    const el = p.locator(selector);
    const before = await el.boundingBox();
    if (!preserveFocus) await el.focus();
    assert.deepEqual(await el.boundingBox(), before, name);
    assert(before.height >= (touch ? sizes.touch : sizes.normal), name);
    const face = await el.evaluate((button) => {
      const css = getComputedStyle(button, "::before");
      const b = button.getBoundingClientRect();
      const swatch = document.createElement("span");
      swatch.style.color = matchMedia("(forced-colors: active)").matches
        ? "Highlight"
        : "var(--air-accent)";
      document.body.append(swatch);
      const expectedColour = getComputedStyle(swatch).color;
      swatch.remove();
      return {
        active: button.matches(":focus-visible"),
        target: getComputedStyle(button).outlineStyle,
        ring: [css.outlineStyle, css.outlineWidth, css.outlineOffset],
        colour: css.outlineColor,
        expectedColour,
        left: b.left + parseFloat(css.left),
        top: b.top + parseFloat(css.top),
        right: b.right - parseFloat(css.right),
        bottom: b.bottom - parseFloat(css.bottom),
      };
    });
    assert(face.active, name);
    assert.equal(face.target, "none", name);
    assert.equal(face.colour, face.expectedColour, name);
    assert.deepEqual(face.ring, ["solid", "2px", "3px"], name);
    if (scale === 100) assert.equal(face.bottom - face.top, expectedHeight, name);
    if (["#theme", "#accept", "#discard", "#close"].includes(selector))
      assert.equal(face.right - face.left, face.bottom - face.top, name);
    outlines++;
    if (forced) return;
    const x = Math.floor(face.left) - 8,
      y = Math.floor(face.top) - 8;
    const clip = {
      x,
      y,
      width: Math.ceil(face.right) + 8 - x,
      height: Math.ceil(face.bottom) + 8 - y,
    };
    const image = (await p.screenshot({ clip })).toString("base64");
    const result = await p.evaluate(bands, { image, x, y, face });
    for (const [side, samples] of Object.entries(result)) {
      const start = samples[0];
      assert(
        Math.abs(start - 6) <= 1 && samples.length === 4 && samples.at(-1) === start + 3,
        name + " " + side + " " + JSON.stringify(samples),
      );
    }
    captures++;
  }
  await check("#theme", sizes.segment);
  await check("#adjust", sizes.segment);
  await check("#open", sizes.bar);
  await check('.dock [aria-checked="true"]', sizes.segment);
  await advance(".dock");
  await check('.dock button:nth-child(3)[aria-checked="true"]', sizes.segment, true);
  if (sizes.applyFace) await p.locator("#adjust").press("Enter");
  await check("#light-tab", sizes.segment);
  await advance(".segments");
  await check('#color-tab[aria-selected="true"]', sizes.segment, true);
  await check(sizes.applyFace ? "#discard" : "#cancel", sizes.applyFace || sizes.actionFace);
  await check(sizes.applyFace ? "#accept" : "#apply", sizes.applyFace || sizes.actionFace);
  if (width === 820) {
    // Check the first layout and a settled frame without refocusing the
    // replacement. Focus ownership alone cannot detect a stale outline.
    for (const w of [767, 768]) {
      await p.setViewportSize({ width: w, height });
      await p.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
      const profile = controlScale(w, height, touch);
      const action = profile.applyFace ? "#accept" : "#apply";
      const expected = profile.applyFace || profile.actionFace;
      await check(action, expected, true);
      await p.waitForTimeout(300);
      await check(action, expected, true);
    }
  }
  if (width === 320) {
    // A finger one pixel inside the target can still reach either action
    // above its smaller circle. A tap must not leave a keyboard ring.
    for (const action of ["#discard", "#accept"]) {
      const box = await p.locator(action).boundingBox();
      await p.touchscreen.tap(box.x + box.width / 2, box.y + 1);
      await p.locator("#panel").waitFor({ state: "hidden" });
      assert.equal(await p.locator("button:focus-visible").count(), 0);
      await p.tap("#adjust");
    }
  }
  await p.locator("#open").press("Enter");
  await check("#close", sizes.cornerFace, true);
  await check("#back", sizes.actionFace);
  await check("#download", sizes.actionFace);
  await p.close();
}

try {
  for (const theme of ["light", "dark"]) {
    for (const [w, h, touch] of [
      [320, 568, true],
      [390, 844, true],
      [844, 390, true],
      [820, 1180, true],
      [1280, 800, false],
      [1600, 960, false],
    ])
      await review(w, h, touch, theme);
    await review(390, 844, true, theme, 200);
    await review(390, 844, true, theme, 100, true);
  }
  console.log({ outlines, captures });
} finally {
  await browser.close();
}
