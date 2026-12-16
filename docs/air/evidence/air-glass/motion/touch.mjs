// Replay the same finger paths in the offline editor. No app data or network.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(process.argv[2], "utf8");
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const errors = [];
async function run(width, height, colorScheme) {
  const page = await browser.newPage({
    viewport: { width, height },
    colorScheme,
    hasTouch: true,
    isMobile: true,
  });
  page.on("pageerror", (err) => errors.push(String(err)));
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) errors.push(r.url());
  });
  await page.setContent(html);
  await page.waitForSelector("#Exposure", { state: "attached" });
  const session = await page.context().newCDPSession(page);
  const finger = (type, x, y) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x === undefined ? [] : [{ x, y }],
    });
  const down = (x, y) => finger("touchStart", x, y),
    move = async (x, y) => {
      await finger("touchMove", x, y);
      // The compositor can acknowledge the move before the main thread has
      // received pointermove. Inspect the next rendered position.
      await page.evaluate(
        () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
      );
    };
  const release = () => finger("touchEnd"),
    cancel = async () => {
      await finger("touchCancel");
      await page.waitForSelector("[data-contact],[data-gliding],[data-tracking]", {
        state: "detached",
        timeout: 2500,
      });
    };
  const settle = () =>
    page.evaluate(async () => {
      await Promise.allSettled(document.getAnimations().map((a) => a.finished));
    });
  const box = (sel) => page.locator(sel).boundingBox();
  const point = async (sel, at = 0.5) => {
    const { x, y, width, height } = await box(sel);
    return [x + at * width, y + 0.5 * height];
  };
  const selected = () => page.textContent('.dock [aria-checked="true"]');
  const image = () => page.locator(".art").evaluate((el) => el.style.filter);
  const face = ".dock .selection";
  const preset = () => box(face);
  await settle();
  const start = await preset(),
    before = await image();
  const [x, y] = await point(face),
    [warm] = await point(".dock button:nth-child(3)");
  await down(x, y);
  for (const dx of [45, 20, 45]) {
    await move(x + dx, y);
    const pos = await preset();
    assert(Math.abs(pos.x - start.x - dx) < 0.1, "Selection must follow in either direction");
    assert.equal(pos.width, start.width);
    assert.equal(await selected(), "Vivid");
  }
  assert.notEqual(await image(), before);
  assert.equal(await page.locator(".dock .candidate").innerText(), "Warm");
  await cancel();
  await settle();
  assert.deepEqual(await preset(), start);
  assert.equal(await image(), before);

  // Move through a seam from each direction. Keep the last preview and
  // the original mark independent of the travelling surface.
  const mark = ".dock .selection-mark";
  const [cool] = await point(".dock button:nth-child(4)");
  const seam = (warm + cool) / 2;
  await down(x, y);
  await move(warm, y);
  const warmImage = await image();
  await move(seam, y);
  assert.equal(await image(), warmImage);
  assert.equal(await page.getAttribute(".dock", "data-lifted"), "right");
  await move(cool, y);
  const coolImage = await image();
  assert.notEqual(coolImage, warmImage);
  await move(seam, y);
  assert.equal(await image(), coolImage);
  assert.equal(await page.getAttribute(".dock", "data-lifted"), "left");
  assert.equal(await selected(), "Vivid");
  assert.deepEqual(await box(mark), start);
  const lifted = await preset();
  // Pause both parts on the release frame, before the next screen paint.
  await page.evaluate(() => {
    window.addEventListener(
      "pointerup",
      () => {
        for (const part of document.querySelectorAll(".dock .selection,.dock .selection-mark")) {
          const move = part.getAnimations()[0];
          move.pause();
          move.currentTime = 0;
        }
      },
      { once: true },
    );
  });
  await release();
  await page.waitForSelector('.dock button:nth-child(4)[aria-checked="true"]');
  assert.equal(await image(), coolImage);
  assert.deepEqual(await preset(), lifted);
  assert.deepEqual(await box(mark), start);
  await page.evaluate(() =>
    document
      .getAnimations()
      .filter((a) => a.playState === "paused")
      .forEach((a) => a.finish()),
  );
  await settle();
  assert.deepEqual(await box(mark), await preset());
  assert(Math.abs((await point(mark))[0] - cool) < 0.1);
  await page.tap(".dock button:nth-child(2)");
  await settle();
  // A vertical start below the browser's pan threshold still cancels
  // preview. Turning sideways later cannot restart the gesture.
  await down(warm, y);
  await move(warm, y - 7);
  assert.equal(await image(), before);
  await move(cool, y - 7);
  await release();
  assert.equal(await selected(), "Vivid");
  assert.equal(await image(), before);
  // The selection stays put for a mouse on the very same touch screen.
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(warm, y);
  assert.deepEqual(await preset(), start);
  await page.mouse.move(2, 2);
  await page.mouse.up();
  assert.equal(await selected(), "Vivid");
  await down(x, y);
  await move(warm, y);
  await release();
  await settle();
  assert.equal(await selected(), "Warm");
  assert(Math.abs((await point(face))[0] - warm) < 0.1);
  await down(warm, y);
  await move(x, y);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(() => !document.querySelector("[data-gliding]"));
  await release();
  assert.equal(await selected(), "Warm");
  await down(warm, y);
  await move(x, y);
  assert(Math.abs((await point(face))[0] - warm) < 0.1, "No travelling glass in reduced motion");
  await release();
  assert.equal(await selected(), "Vivid");
  await page.emulateMedia({ reducedMotion: "no-preference" });

  // Flick with no pause at the end, then immediately tap Adjust. Browser
  // momentum used to swallow this click despite delivering both pointer events.
  if (await page.isHidden("#panel")) {
    await down(x, y);
    await finger("touchMove", warm, y);
    await release();
    await down(...(await point("#adjust")));
    await release();
    assert(await page.isVisible("#panel"), "First tap after a flick");
    assert.equal(await selected(), "Warm");
  }
  const adjustedImage = await image();
  await settle();
  const [light, row] = await point(".segments .selection"),
    [color] = await point(".segments button:last-of-type");
  await down(light, row);
  await move(color, row);
  assert(await page.isVisible("#light-panel"));
  assert(Math.abs((await point(".segments .selection"))[0] - color) < 0.1);
  await move((light + color) / 2, row);
  assert.equal(await page.locator(".segments .candidate").textContent(), "Color");
  assert(await page.isVisible("#light-panel"));
  await release();
  assert(await page.isVisible("#color-panel"));
  await page.tap(".segments button:first-of-type");
  await settle();
  const rail = "#Exposure + .rail",
    thumb = rail + " .knob";
  const [center, line] = await point(thumb);
  const offset = (await box(rail)).width / 4;
  const value = () => page.inputValue("#Exposure");
  // Air uses the same grab point for a mouse on a hybrid display.
  await page.mouse.move(center + 9, line);
  await page.mouse.down();
  assert.equal(await value(), "0");
  await page.mouse.move(center + 9 + offset, line);
  assert.equal(await value(), "1");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  assert.equal(await value(), "0");

  // The keyboard replaces a held edit. Neither a late release nor
  // cancellation can revert the newer value or its image.
  for (const finish of [release, cancel]) {
    await down(center, line);
    await move(center + offset, line);
    await page.keyboard.press("ArrowRight");
    assert.equal(await value(), "1.1");
    const replacement = await image();
    await move(center - offset, line);
    await finish();
    await settle();
    assert.equal(await value(), "1.1");
    assert.equal(await page.getAttribute("#Exposure", "aria-valuetext"), "1.1 EV");
    assert.equal(await image(), replacement);
    await page.locator("#reset").click();
    await settle();
  }
  // Take over an in-flight Reset from either side. Focus must not snap
  // the visible thumb to zero, but a cancelled edit still restores zero.
  for (const sign of [1, -1]) {
    await page.evaluate((sign) => {
      const slider = document.querySelector("#Exposure");
      slider.value = 2 * sign;
      slider.dispatchEvent(new Event("input"));
      // Resolve the starting geometry so Reset has a distance to travel.
      slider.getBoundingClientRect();
      document.querySelector("#reset").click();
      for (const a of document.querySelector("#levels").getAnimations({ subtree: true })) {
        a.pause();
        a.currentTime = 24;
      }
    }, sign);
    const [caught] = await point(thumb);
    assert(sign * (caught - center) > 5);
    await down(caught + 4, line);
    await settle();
    assert(Math.abs((await point(thumb))[0] - caught) < 0.1);
    assert.equal(await value(), "0");
    await move(caught + 4 - sign * offset, line);
    const target = caught - sign * offset;
    assert(Math.abs((await point(thumb))[0] - target) <= offset / 20 + 0.1, "Nearest 0.1 EV");
    await cancel();
    await settle();
    assert.equal(await value(), "0");
    assert.equal(await image(), adjustedImage);
    assert(Math.abs((await point(thumb))[0] - center) < 0.1);
  }
  await down(center + 9, line);
  assert.equal(await value(), "0", "Touching the thumb must not change the draft");
  await move(center + 9, line - 3);
  assert.equal(await value(), "0");
  await move(center + 9 + offset, line);
  assert.equal(await value(), "1");
  assert.equal(await page.getAttribute("#Exposure", "aria-valuetext"), "1.0 EV");
  assert(Math.abs((await point(thumb))[0] - center - offset) < 0.2);
  await page.waitForSelector(".range[data-contact=hold]");
  await settle();
  const held = await page.locator(thumb).evaluate((el) => {
    const face = getComputedStyle(el, "::before");
    return Math.round(el.offsetWidth * new DOMMatrix(face.transform).a);
  });
  assert.equal(held, (await box(thumb)).width + 4);
  await move(center + 9 - offset, line);
  assert.equal(await value(), "-1");
  await cancel();
  assert.equal(await value(), "0");
  assert.equal(await image(), adjustedImage);
  // Keep the first contact down while adding another. Chromium can defer
  // pointercancel until pinch zoom actually starts.
  await down(center, line);
  await move(center + offset, line);
  assert.equal(await value(), "1");
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [
      { id: 0, x: center + offset, y: line },
      { id: 1, x: center - offset, y: line },
    ],
  });
  await page.waitForSelector(".range[data-contact]", { state: "detached", timeout: 2500 });
  assert.equal(await value(), "0", "A second finger cancels the uncommitted edit");
  assert.equal(await image(), adjustedImage);
  await release();
  assert.equal(await value(), "0");
  await down(center + offset, line);
  assert.equal(await value(), "0", "An undecided pan must not seek the rail");
  await release();
  assert.equal(await value(), "1");
  await down(center + offset, line);
  await move(center, line);
  await page.keyboard.press("Escape");
  await release();
  assert.equal(await value(), "1");
  await page.locator("#Exposure").press("ArrowLeft");
  assert.equal(await value(), "0.9");

  const checked = () => page.getAttribute("#preview", "aria-checked");
  const [label, sy] = await point("#preview", 0.2);
  for (const state of ["false", "true"]) {
    await down(label, sy);
    await move(label + 5, sy);
    await release();
    assert.equal(await checked(), state, "Label drift must still toggle once");
    await settle();
  }
  const [right] = await point(".track", 0.75),
    [left] = await point(".track", 0.25);
  const track = await box(".track");
  const travel = track.width - track.height;
  const origin = track.x + track.height / 2;
  async function checkThumb(expected) {
    const [x] = await point(".track .knob");
    const tint = await page
      .locator(".track")
      .evaluate((el) => Number(getComputedStyle(el, "::after").opacity));
    assert(Math.abs(x - expected) < 0.1, "Keep the switch grab point");
    assert(
      Math.abs(tint * travel - (x - origin)) < 0.1,
      "Switch tint and thumb must move together",
    );
  }
  // Starting 8px in from the centre used to turn a 7px movement into
  // 15px and switch off the image. Try both an early and a late return.
  const on = origin + travel;
  const photo = await image();
  for (const path of [[7], [7, 14, 7]]) {
    await down(on - 8, sy);
    for (const dx of path) {
      await move(on - 8 - dx, sy);
      await checkThumb(on - dx);
      assert.equal(await checked(), "true");
      assert.equal(await image(), photo, "An uncommitted switch drag changed the image");
    }
    await release();
    await settle();
    assert.equal(await checked(), "true");
    await checkThumb(on);
  }
  // Grab a tap while its thumb is travelling and cancel the new drag.
  await page.locator("#preview").evaluate((el) => {
    el.click();
    for (const effect of el.querySelector(".track").getAnimations()) {
      effect.pause();
      effect.currentTime = 12;
    }
  });
  const [moving] = await point(".track .knob");
  assert(moving > origin && moving < on);
  await down(moving + 2, sy);
  await checkThumb(moving);
  await move(moving - 5, sy);
  await checkThumb(moving - 7);
  await cancel();
  await settle();
  assert.equal(await checked(), "false");
  await checkThumb(origin);
  // Mirror the pickup in the off position.
  await down(origin + 8, sy);
  await move(origin + 15, sy);
  await checkThumb(origin + 7);
  await release();
  await settle();
  assert.equal(await checked(), "false");
  await page.tap("#preview");
  await settle();
  assert.equal(await checked(), "true");
  await down(right, sy);
  await move(left, sy);
  assert.equal(await checked(), "true");
  await move(right, sy);
  await release();
  assert.equal(await checked(), "true");
  await down(right, sy);
  await move(left, sy);
  await release();
  assert.equal(await checked(), "false");
  await settle();
  await down(left, sy);
  await move(right, sy);
  await cancel();
  assert.equal(await checked(), "false");
  await settle();
  await checkThumb(origin);
  assert.equal(
    await page.locator(".track").evaluate((el) => el.style.getPropertyValue("--switch-position")),
    "",
  );

  const [ex, ey] = await point("#open");
  await down(ex, ey);
  await move(ex - 120, ey);
  await release();
  assert(await page.isHidden("dialog"));
  // One candidate moves through the open picker. Its check and export
  // settings stay put through reversals and interrupted contact.
  await page.tap("#open");
  await settle();
  await page.tap("#format");
  await settle();
  const picker = page.locator("#picker");
  const [jpeg, webp, png] = await Promise.all(["#jpeg", "#webp", "#png"].map((s) => point(s)));
  const active = () => picker.getAttribute("aria-activedescendant");
  const checkedFormat = () => picker.locator("[aria-selected=true]").getAttribute("id");
  assert(await picker.evaluate((el) => el.hasAttribute("data-fits")));
  await down(...jpeg);
  for (const [where, id] of [
    [webp, "webp"],
    [png, "png"],
    [webp, "webp"],
  ]) {
    await move(...where);
    assert.equal(await active(), id);
    assert.equal(await checkedFormat(), "jpeg");
    assert(await page.isVisible("#Quality"));
    await settle();
    assert(
      await picker.evaluate((el) => {
        const paint = getComputedStyle(el, "::before");
        const row = el.querySelector(".active");
        return (
          Math.abs(new DOMMatrix(paint.transform).m42 - row.offsetTop) < 0.1 &&
          parseFloat(paint.height) === row.offsetHeight
        );
      }),
    );
  }
  await cancel();
  assert.equal(await active(), "jpeg");
  await down(...jpeg);
  await move(...webp);
  await page.keyboard.press("ArrowDown");
  await release();
  assert.equal(await active(), "png");
  assert.equal(await checkedFormat(), "jpeg");
  await page.keyboard.press("Home");
  await down(...jpeg);
  await move(...png);
  await session.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [
      { id: 0, x: png[0], y: png[1] },
      { id: 1, x: webp[0], y: webp[1] },
    ],
  });
  await release();
  assert.equal(await active(), "jpeg");
  assert.equal(await checkedFormat(), "jpeg");
  await down(...jpeg);
  await move(...webp);
  await move(...png);
  await release();
  await settle();
  assert.equal(await checkedFormat(), "png");
  assert.equal(await page.evaluate(() => document.activeElement.id), "format");
  assert(await page.isHidden("#Quality"));
  await page.tap("#close");
  await settle();
  // With larger text, start a vertical scroll on the range itself. Verify
  // that the scroll owner moves without briefly editing the draft.
  if (width === 320) {
    await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
    await page.locator(rail).scrollIntoViewIfNeeded();
    const [sx, sy] = await point(rail, 0.75);
    const scroll = () => page.locator(".tools").evaluate((el) => el.scrollTop);
    const origin = await scroll();
    await down(sx, sy);
    await move(sx, sy - 20);
    await move(sx, sy - 65);
    await release();
    await page.waitForFunction((y) => document.querySelector(".tools").scrollTop > y, origin, {
      timeout: 2500,
    });
    assert.equal(await value(), "0.9");
  }
  assert.equal(
    await page
      .locator("[data-gliding],[data-lifted],[data-finger],[data-contact],[data-down],.candidate")
      .count(),
    0,
  );
  if (width === 320) {
    await page.setViewportSize({ width: 568, height: 320 });
    await page.tap("#open");
    await settle();
    await page.tap("#format");
    await settle();
    const menu = await box("#picker");
    assert(await picker.evaluate((el) => el.scrollHeight > el.clientHeight));
    const x = menu.x + menu.width / 2,
      y = menu.y + 24;
    await down(x, y);
    await move(x, y + 20);
    await move(x, y + 55);
    await release();
    await page.waitForFunction(() => document.querySelector("#picker").scrollTop === 0);
    assert.equal(await checkedFormat(), "png");
    assert(await picker.isVisible());
  }
  await page.close();
  console.log(width, height, colorScheme, "touch passed");
}
try {
  for (const [width, height] of [
    [320, 568],
    [390, 844],
    [768, 1024],
    [1024, 768],
  ])
    for (const mode of ["light", "dark"]) await run(width, height, mode);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
