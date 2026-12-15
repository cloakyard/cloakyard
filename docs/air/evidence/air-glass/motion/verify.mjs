// Headless checks for the standalone study. No network, GPU or app server.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { inspectionSizes } from "../layout.mjs";

const html = await readFile(process.argv[2], "utf8");
const contract = await readFile(
  new URL("../../../../../design/air/contract.md", import.meta.url),
  "utf8",
);
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const errors = [];
async function specimen(touch) {
  const p = await browser.newPage({
    hasTouch: touch,
    viewport: { width: touch ? 375 : 1024, height: touch ? 812 : 680 },
    colorScheme: touch ? "dark" : "light",
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("request", (r) => {
    if (/^https?:/.test(r.url())) errors.push(r.url());
  });
  await p.setContent(html);
  await p.waitForSelector("#Exposure", { state: "attached" });
  return p;
}
async function settle(p) {
  await p.evaluate(async () => {
    await Promise.allSettled(document.getAnimations().map((a) => a.finished));
  });
}
async function point(p, selector, fraction = 0.5) {
  const r = await p.locator(selector).boundingBox();
  assert(r, selector);
  return [r.x + r.width * fraction, r.y + r.height / 2];
}
try {
  const desktop = await specimen(false),
    phone = await specimen(true);
  for (const p of [desktop, phone]) {
    const small = p === phone;
    await settle(p);
    if (small) await p.tap("#adjust");
    await settle(p);
    const range = "#Exposure + .rail";
    const slider = p.locator("#Exposure");
    const original = await slider.inputValue();
    const mouse = p.mouse;
    await mouse.move(...(await point(p, range)));
    await mouse.down();
    await mouse.move(...(await point(p, range, 0.75)));
    assert.equal(await slider.inputValue(), "1");
    await mouse.move(...(await point(p, range, 0.25)));
    assert.equal(await slider.inputValue(), "-1");
    await p.keyboard.press("Escape");
    await mouse.up();
    assert.equal(await slider.inputValue(), original);
    await slider.press("ArrowRight");
    assert.equal(await slider.inputValue(), "0.1");
    const toggle = p.locator("#preview");
    await mouse.move(...(await point(p, ".track", 0.75)));
    await mouse.down();
    await mouse.move(...(await point(p, ".track", 0.25)));
    assert.equal(await toggle.getAttribute("aria-checked"), "true");
    await mouse.move(...(await point(p, ".track", 0.75)));
    await mouse.up();
    assert.equal(await toggle.getAttribute("aria-checked"), "true");
    await mouse.move(...(await point(p, ".track", 0.75)));
    await mouse.down();
    await mouse.move(...(await point(p, ".track", 0.25)));
    await mouse.up();
    assert.equal(await toggle.getAttribute("aria-checked"), "false");
    await toggle.press("Space");
    assert.equal(await toggle.getAttribute("aria-checked"), "true");
    await toggle.press("Space");
    assert.equal(await toggle.getAttribute("aria-checked"), "false");
    await p.click(small ? "#discard" : "#cancel");
    await settle(p);
    await mouse.move(...(await point(p, ".dock button:nth-child(2)")));
    await mouse.down();
    await mouse.move(...(await point(p, ".dock button:nth-child(4)")));
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Vivid");
    await mouse.move(4, 4);
    await mouse.up();
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Vivid");
    await p.locator(".dock [aria-checked=true]").press("ArrowRight");
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Warm");

    // Freeze an opening partway, then inspect the first exit keyframe.
    const motion = await p.evaluate(() => {
      const el = document.querySelector("[data-air-surface]");
      document.querySelector("#open").focus();
      document.querySelector("#open").click();
      const a = el.getAnimations()[0];
      a.pause();
      a.currentTime = 60;
      const pose = getComputedStyle(el).transform;
      const focused = document.activeElement.id;
      document.querySelector("#close").click();
      const b = el.getAnimations()[0];
      b.pause();
      b.currentTime = 0;
      const start = getComputedStyle(el).transform;
      document.querySelector("#close").click();
      const same = b === el.getAnimations()[0];
      return {
        pose,
        start,
        focused,
        same,
        enter: a.effect.getTiming().duration,
        exit: b.effect.getTiming().duration,
      };
    });
    assert.equal(motion.enter, 240);
    assert.equal(motion.exit, 160);
    assert.equal(motion.focused, "close");
    assert(motion.same);
    const coords = (s) =>
      s
        .slice(s.indexOf("(") + 1, -1)
        .split(",")
        .map(Number);
    const start = coords(motion.start);
    assert(
      coords(motion.pose).every((v, i) => Math.abs(v - start[i]) < 0.01),
      JSON.stringify(motion),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForSelector("dialog", { state: "hidden" });
    assert.equal(await p.evaluate(() => document.activeElement.id), "open");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.locator("#open").press("Enter");
    await settle(p);
    const duration = await p.evaluate(() => {
      document.querySelector("#format").click();
      return document.querySelector("#picker").getAnimations()[0].effect.getTiming().duration;
    });
    assert.equal(duration, 180);
    await p.keyboard.press("ArrowDown");
    assert.equal(await p.textContent("#value"), "JPEG");
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => document.activeElement.id), "format");
    await p.keyboard.press("Escape");
    await settle(p);
    assert.equal(await p.locator("dialog").isVisible(), false);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.click("#open");
    await p.click("#format");
    await p.keyboard.press("ArrowDown");
    await p.keyboard.press("Enter");
    assert.equal(await p.textContent("#value"), "WebP");
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    if (small) await p.keyboard.press("Escape");
    else {
      const download = p.waitForEvent("download");
      await p.click("#download");
      const file = await download;
      assert.equal(file.suggestedFilename(), "Alpine lake.webp");
      assert.equal((await readFile(await file.path())).toString("ascii", 8, 12), "WEBP");
      await file.delete();
    }
    console.log(
      small ? "Phone" : "Desktop",
      "passed input, reversal, focus and live motion preference checks",
    );
  }
  for (const [width, height] of inspectionSizes(contract)) {
    const p = width <= 1024 ? phone : desktop;
    await p.setViewportSize({ width, height });

    const hit = (selector) => (p === phone ? p.tap(selector) : p.click(selector));
    const fit = async (selector) => {
      const r = await p.locator(selector).boundingBox();
      assert(
        r && r.x >= -1 && r.x + r.width <= width + 1 && r.y >= -1 && r.y + r.height <= height + 1,
        selector + " at " + width + "×" + height + " " + JSON.stringify(r),
      );
    };
    await fit(".dock");
    await hit("#adjust");
    await fit("#panel");
    const apply = width < 768 || height < 500 ? "#accept" : "#apply";
    await fit(apply);
    await hit(apply);
    await hit("#open");
    await fit("[data-air-surface]");
    await fit("#download");
    await hit("#format");
    await fit("#picker");
    await p.keyboard.press("Escape");
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
  }
  // A compact enlarged heading and inputs must reflow without horizontal clipping.
  await phone.setViewportSize({ width: 320, height: 568 });
  await phone.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await phone.tap("#adjust");
  const overflow = await phone.evaluate(() =>
    [...document.querySelectorAll("header, #panel .heading, #panel .tools, #panel .row")]
      .filter((node) => node.offsetWidth && node.scrollWidth > node.clientWidth + 1)
      .map((node) => node.className),
  );
  assert.deepEqual(overflow, []);
  await phone.tap("#discard");
  await phone.evaluate(() => document.documentElement.style.removeProperty("font-size"));
  await phone.tap("#adjust");
  const session = await phone.context().newCDPSession(phone);
  const touch = (type, x, y) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x === undefined ? [] : [{ x, y }],
    });
  const track = "#Exposure + .rail";
  await touch("touchStart", ...(await point(phone, track)));
  await touch("touchMove", ...(await point(phone, track, 0.75)));
  assert.equal(await phone.inputValue("#Exposure"), "1");
  await touch("touchCancel");
  assert.equal(await phone.inputValue("#Exposure"), "0");
  await phone.tap("#discard");
  await phone.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
  await phone.tap("#open");
  assert.equal(await phone.evaluate(() => document.getAnimations().length), 0);
  assert.deepEqual(errors, []);
  console.log("Verified all Air inspection sizes, forced colours and no external requests.");
} finally {
  await browser.close();
}
