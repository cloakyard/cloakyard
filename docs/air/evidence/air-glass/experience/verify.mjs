// Run against the standalone file produced by build.mjs. No live sites or app data.
import assert from "node:assert/strict";
import { mkdir, readFile } from "node:fs/promises";
import { join } from "node:path";

const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const html = await readFile(process.argv[2], "utf8");
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [536, 320],
  [568, 320],
  [667, 375],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
async function open(width, height, colorScheme = "light") {
  const p = await browser.newPage({
    viewport: { width, height },
    colorScheme,
    hasTouch: width <= 1024,
  });
  p.setDefaultTimeout(8000);
  p.on("pageerror", (err) => errors.push(err.message));
  await p.route("**/*", (route) => {
    if (route.request().url() === "https://air.test/")
      return route.fulfill({ contentType: "text/html", body: html });
    errors.push(route.request().url());
    return route.abort();
  });
  await p.goto("https://air.test/");
  await ready(p);
  return p;
}
async function ready(p) {
  await p.waitForFunction(() => document.getElementById("weight").textContent.endsWith("B"));
  await p.evaluate(async () => {
    await Promise.allSettled(document.getAnimations().map((a) => a.finished));
  });
}
async function capture(p, name) {
  if (output) await p.screenshot({ path: join(output, name + ".png") });
}
async function layout(p) {
  const { width, height } = p.viewportSize();
  // After a resize, wait for the new displacement map to decode.
  await p.waitForFunction(() => {
    const panel = document.getElementById("panel");
    const bounds = panel.getBoundingClientRect();
    const photo = document.getElementById("lake").getBoundingClientRect();
    const overlaps = photo.right > bounds.left && photo.bottom > bounds.top;
    return overlaps === panel.hasAttribute("data-regular");
  });
  const check = await p.evaluate(() => {
    const rect = (selector) => document.querySelector(selector).getBoundingClientRect();
    const photo = rect("#lake");
    const panel = rect("#panel"),
      close = rect("#close"),
      text = rect(".file");
    const buttons = [...document.querySelectorAll("#formats button")];
    const widths = buttons.map((b) => b.getBoundingClientRect().width);
    const targets = [...document.querySelectorAll("button,input")].filter(
      (b) => b.getClientRects().length,
    );
    const radius = parseFloat(
      getComputedStyle(document.getElementById("panel")).borderTopLeftRadius,
    );
    return {
      fits:
        document.documentElement.scrollWidth <= innerWidth &&
        document.documentElement.scrollHeight <= innerHeight,
      target: targets.every((b) => b.offsetHeight >= 44 && b.offsetWidth >= 44),
      spacing:
        rect("#quality").bottom <= rect(".row").top && rect(".row").bottom <= rect("#download").top,
      equal: Math.max(...widths) - Math.min(...widths) < 0.1,
      inset:
        Math.abs(panel.right - close.right + close.width / 2 - radius) < 0.2 &&
        Math.abs(close.top + close.height / 2 - panel.top - radius) < 0.2 &&
        Math.abs(close.right - 6 - text.right) < 0.2,
      subject:
        panel.left > photo.left + photo.width * 0.55 || panel.top > photo.top + photo.height * 0.79,
      aspect: Math.abs(photo.width / photo.height - 1.5) < 0.01,
      singleLayer: [...document.querySelectorAll("body *")].every(
        (el) => el.id === "panel" || getComputedStyle(el).backdropFilter === "none",
      ),
      glass:
        photo.right > panel.left && photo.bottom > panel.top
          ? getComputedStyle(document.getElementById("panel")).backdropFilter.includes("url(")
          : getComputedStyle(document.getElementById("panel")).backdropFilter === "none",
      loaded: [...document.images].every((img) => img.complete && img.naturalWidth > 0),
    };
  });
  for (const [key, value] of Object.entries(check)) assert(value, `${width}x${height} ${key}`);
}
async function file(p, name, width, height) {
  const [download] = await Promise.all([p.waitForEvent("download"), p.click("#download")]);
  assert.equal(download.suggestedFilename(), "Alpine Lake." + name);
  const data = await readFile(await download.path());
  const measure =
    data.length >= 1000000
      ? (data.length / 1000000).toFixed(2) + " MB"
      : (data.length / 1000).toFixed(1) + " kB";
  assert.equal(await p.textContent("#weight"), measure);
  const signature = { jpg: "ffd8ff", png: "89504e47", webp: "52494646" }[name];
  assert.equal(data.subarray(0, signature.length / 2).toString("hex"), signature);
  const info = await p.evaluate(
    async ({ base64, type }) => {
      const image = new Image();
      image.src = "data:image/" + type + ";base64," + base64;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    },
    { base64: data.toString("base64"), type: name === "jpg" ? "jpeg" : name },
  );
  assert.deepEqual(info, [width, height]);
  console.log(name, measure, width, height);
}

async function inspect(p) {
  const checked = () => p.textContent("#formats [aria-checked=true]");
  const active = () => p.evaluate(() => document.activeElement.id);
  const panel = () => p.locator("#panel").boundingBox();
  const start = await panel();
  await file(p, "jpg", 1800, 1200);
  assert.deepEqual(await panel(), start);
  await p.click("#products");
  await p.waitForSelector("#palette:popover-open");
  await ready(p);
  await capture(p, "palette");
  await p.keyboard.press("End");
  await p.keyboard.press("Enter");
  assert.equal(await active(), "products");
  assert.equal(await p.textContent("#brand"), "CloakTools");
  for (const app of await p.locator("#palette button").all()) {
    await p.click("#products");
    await app.click();
    assert.equal(
      await p.getAttribute("html", "data-air-glass"),
      await app.getAttribute("data-product"),
    );
  }
  await p.click("#products");
  await p.click('[data-product="cloakimg"]');
  await p.locator("#quality").press("ArrowLeft");
  await p.locator("#formats button").first().press("ArrowRight");
  assert.equal(await checked(), "PNG");
  assert(await p.isHidden("#quality"));
  await p.tap("#half");
  await ready(p);
  assert.deepEqual(await panel(), start);
  await file(p, "png", 900, 600);
  await p.tap("#more");
  await p.tap("#updates");
  await ready(p);
  const updateClose = await p.locator("#later").boundingBox();
  const updateBody = await p.locator("#apply").boundingBox();
  assert(
    Math.abs(updateClose.x + updateClose.width - 6 - updateBody.x - updateBody.width) < 1,
    "Align the update Close face with the trailing content gutter",
  );
  await capture(p, "update");
  await p.keyboard.press("Escape");
  assert.equal(await active(), "more");
  await p.click("#more");
  await p.click("#updates");
  await p.click("#apply");
  assert.equal(await checked(), "PNG");
  assert(await p.isChecked("#half"));
  await p.locator("#formats [aria-checked=true]").press("Home");
  assert.equal(await p.inputValue("#quality"), "89");
  assert.equal(await checked(), "JPEG");
  const [a, b, c] = await Promise.all(
    (await p.locator("#formats button").all()).map(async (element) => {
      const r = await element.boundingBox();
      return { x: Math.round(r.x + r.width / 2), y: Math.round(r.y + r.height / 2) };
    }),
  );
  const cdp = await p.context().newCDPSession(p);
  const touch = (type, point) =>
    cdp.send("Input.dispatchTouchEvent", { type, touchPoints: point ? [point] : [] });
  await touch("touchStart", a);
  await touch("touchMove", c);
  await p.waitForSelector("#formats[data-drag]");
  assert.equal(await checked(), "JPEG");
  await touch("touchCancel");
  await p.waitForSelector("#formats[data-drag]", { state: "detached" });
  assert.equal(await checked(), "JPEG");
  await touch("touchStart", a);
  await touch("touchMove", b);
  await touch("touchMove", c);
  await touch("touchEnd");
  assert.equal(await checked(), "WebP");
  await ready(p);
  await file(p, "webp", 900, 600);
  await p.tap("#formats button:nth-child(2)");
  assert.equal(await checked(), "PNG");
  await ready(p);
  const sw = await p.locator("#half").boundingBox();
  const point = (x) => ({ x: sw.x + x, y: sw.y + 22 });
  // Start off-centre on the thumb. A 7px pull leaves its centre on the
  // original side. A second, longer pull crosses the midpoint.
  await touch("touchStart", point(23));
  await touch("touchMove", point(16));
  await p.waitForSelector("#half[data-drag]");
  assert(await p.isChecked("#half"));
  await touch("touchEnd");
  assert(await p.isChecked("#half"));
  await touch("touchStart", point(31));
  await touch("touchMove", point(6));
  await touch("touchCancel");
  assert(await p.isChecked("#half"));
  await touch("touchStart", point(31));
  await touch("touchMove", point(6));
  await touch("touchEnd");
  assert(!(await p.isChecked("#half")));
  assert.equal(await p.textContent("#dimensions"), "1800 × 1200 px");
  await p.locator("#half").press("Space");
  assert(await p.isChecked("#half"));
  await p.tap("#close");
  assert.equal(await active(), "restore");
  await p.click("#restore");
  assert.equal(await active(), "close");
  await p.click("#more");
  await p.waitForSelector("#material:focus");
  const tint = p.locator("#material");
  const wash = () => p.locator("#panel").evaluate((el) => getComputedStyle(el).backgroundColor);
  const initial = await wash();
  await tint.press("Home");
  assert.notEqual(await wash(), initial);
  assert.equal(await p.textContent("#tintValue"), "Clear");
  await tint.press("End");
  assert.equal(await p.textContent("#tintValue"), "Solid");
  assert.equal(
    await p.locator("#panel").evaluate((el) => getComputedStyle(el).backdropFilter),
    "none",
  );
  await tint.press("ArrowLeft");
  await p.waitForSelector("#panel[data-regular]");
  await p.keyboard.press("Escape");
  assert.equal(await active(), "more");
  await ready(p);
  assert.deepEqual(await panel(), start);
  await p.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await p
      .locator("#formats")
      .evaluate((el) => getComputedStyle(el, "::before").transitionDuration),
    "0s",
  );
  await p.emulateMedia({ contrast: "more" });
  assert.equal(
    await p.locator("#panel").evaluate((el) => getComputedStyle(el).backdropFilter),
    "none",
  );
  assert(await p.isVisible("#lake"));
  await p.emulateMedia({ forcedColors: "active" });
  assert.equal(
    await p.locator("#panel").evaluate((el) => getComputedStyle(el).backdropFilter),
    "none",
  );
  assert(await p.isVisible("#lake"));
  await p.emulateMedia({ forcedColors: "none", contrast: "no-preference" });
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  for (const [width, height] of [
    [320, 568],
    [536, 320],
    [390, 844],
    [768, 1024],
    [1280, 720],
  ]) {
    await p.setViewportSize({ width, height });
    assert(
      await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      "200% text " + width,
    );
  }
}
async function optics(p) {
  // Disable the bend alone. A blur-only implementation would paint the same pixels.
  const panel = p.locator("#panel");
  const bend = p.locator("feDisplacementMap");
  await p.waitForSelector("#panel[data-regular]");
  const before = await panel.screenshot();
  await bend.evaluate((el) => el.setAttribute("scale", "0"));
  const flat = await panel.screenshot();
  assert(!before.equals(flat), "The bend should change the image at the panel edge");
}
async function pointer(p) {
  const option = p.locator("#formats [aria-checked=true]");
  await p.click("#formats button:last-child");
  assert.equal(await option.textContent(), "WebP");
  const rect = await p.locator("#formats").boundingBox();
  await p.mouse.move(rect.x + rect.width - 35, rect.y + 25);
  await p.mouse.down();
  await p.mouse.move(rect.x + 35, rect.y + 25);
  await p.mouse.move(rect.x + 35, rect.y - 12);
  await p.mouse.up();
  assert.equal(await option.textContent(), "WebP");
  await p.locator("#formats").evaluate((el) => (el.dir = "rtl"));
  await option.press("ArrowRight");
  assert.equal(await option.textContent(), "PNG");
  await p.click("#formats button:last-child");
  assert.equal(await option.textContent(), "WebP");
  await p.click(".row");
  assert(await p.isChecked("#half"));
  await ready(p);
  const sw = await p.locator("#half").boundingBox();
  await p.mouse.move(sw.x + sw.width - 14, sw.y + 22);
  await p.mouse.down();
  await p.mouse.move(sw.x + 10, sw.y + 22);
  await p.mouse.up();
  assert(!(await p.isChecked("#half")));
}
try {
  for (const scheme of ["light", "dark"]) {
    for (const [width, height] of sizes) {
      const p = await open(width, height, scheme);
      await layout(p);
      await capture(p, `${width}-${scheme}`);
      console.log(width, height, scheme, "ok");
      await p.close();
    }
  }
  const p = await open(390, 844);
  // Intermediate widths previously allowed the switch to overlap the range.
  for (const [width, height] of [
    [390, 500],
    [480, 320],
    [519, 359],
    [521, 361],
    [667, 576],
    [480, 800],
    [640, 640],
    [820, 1180],
    [1180, 820],
    [1024, 1366],
    [1366, 1024],
    [767, 640],
    [901, 361],
    [390, 844],
  ]) {
    await p.setViewportSize({ width, height });
    // Let the ResizeObserver invalidate the previous map before checking
    // whether the replacement is present.
    await p.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    await ready(p);
    await layout(p);
    if (width === 1024 && height === 1366) {
      const photo = await p.locator("#lake").boundingBox();
      assert(photo.width > width * 0.9);
      await capture(p, "portrait");
    }
    console.log(width, height, "resize ok");
    for (const [trigger, menu] of [
      ["#more", "#options"],
      ["#products", "#palette"],
    ]) {
      await p.click(trigger);
      await ready(p);
      const bounds = await p.locator(menu).boundingBox();
      assert(
        bounds.x >= 0 &&
          bounds.x + bounds.width <= width &&
          bounds.y >= 0 &&
          bounds.y + bounds.height <= height,
        menu + " " + width,
      );
      await p.keyboard.press("Escape");
    }
  }
  await inspect(p);
  await p.close();
  const desktop = await open(1280, 720, "dark");
  await optics(desktop);
  await pointer(desktop);
  await desktop.close();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
