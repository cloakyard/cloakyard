// Local browser probes for the editable postcard. Pass the --layers build.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { inspectionSizes } from "../layout.mjs";

const html = await readFile(process.argv[2], "utf8");
const contract = await readFile(
  new URL("../../../../../design/air/contract.md", import.meta.url),
  "utf8",
);
const sizes = [
  ...inspectionSizes(contract),
  [320, 320],
  [535, 320],
  [536, 499],
  [536, 500],
  [767, 640],
  [768, 640],
];
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const nextFrame = (page) =>
  page.evaluate(
    () =>
      new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  );

async function checkMotion(page) {
  await nextFrame(page);
  await page.evaluate(() => {
    const $ = (s) => document.querySelector(s);
    const row = $("input:checked").closest("li");
    const y = () => row.getBoundingClientRect().top;
    const top = y();
    const buttons = () =>
      [...document.querySelectorAll(".heading button,.order button")].map((el) =>
        el.getBoundingClientRect().toJSON(),
      );
    const controls = JSON.stringify(buttons());
    const check = (value, what) => {
      if (!value) throw new Error(what);
    };
    function pose(ms) {
      for (const effect of document.getAnimations()) {
        effect.pause();
        effect.currentTime = ms;
      }
    }
    check(!document.getAnimations().length, "Animation on load");
    $("#up").focus();
    $("#up").click();
    pose(24);
    const mid = y();
    check(
      row.getAnimations()[0]?.effect.getTiming().duration === 180 &&
        mid < top &&
        mid > top - row.offsetHeight,
      "Moving row",
    );
    check(
      $("li") === row &&
        $(".cover").lastElementChild.id === "emblem" &&
        document.activeElement.id === "up",
      "Immediate order and focus",
    );
    check(
      $("#up").ariaDisabled === "true" && $(".announcement").textContent.includes("1 of 3"),
      "Boundary feedback",
    );
    $("#up").click();
    $("#undo").click();
    pose(0);
    check(
      Math.abs(y() - mid) < 0.1 && $("input:checked").closest("li") === row,
      "Retarget without jump",
    );
    pose(180);
    check(
      Math.abs(y() - top) < 0.1 && $(".cover").lastElementChild.id === "lettering",
      "Return to slot",
    );
    const eye = row.querySelector(".eye"),
      slash = eye.querySelector(".slash");
    eye.click();
    pose(24);
    const stroke = () => parseFloat(getComputedStyle(slash).strokeDashoffset);
    const progress = stroke();
    check(
      progress > 0 &&
        progress < 1 &&
        slash.getAnimations()[0].effect.getTiming().duration === 120 &&
        eye.ariaPressed === "false" &&
        getComputedStyle($("#emblem")).display === "none",
      "Immediate visibility and moving stroke",
    );
    eye.click();
    pose(0);
    check(
      Math.abs(progress - stroke()) < 0.01 &&
        eye.ariaPressed === "true" &&
        getComputedStyle($("#emblem")).display !== "none",
      "Interrupted stroke",
    );
    $("#remove").click();
    pose(24);
    check(
      !row.isConnected &&
        document.activeElement.id === "undo" &&
        getComputedStyle($(".recovery")).opacity === "0",
      "Message clear of moving row",
    );
    $("#undo").click();
    pose(24);
    check(
      row.isConnected &&
        row.querySelector("input").checked &&
        $(".announcement").textContent.includes("restored at position 2"),
      "Restored identity",
    );
    check(controls === JSON.stringify(buttons()), "Moving action targets");
    $("#up").click();
    pose(24);
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await nextFrame(page);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
}

async function checkHistory(page, touch) {
  const hit = (selector) => (touch ? page.tap(selector) : page.click(selector));
  // Enter with the emblem at the front. Preserve its visibility across removal.
  await hit("li:first-child .eye");
  await hit("#remove");
  await hit("#undo");
  assert.equal(await page.getAttribute("li:first-child .eye", "aria-pressed"), "false");
  await hit("#redo");
  await hit("#remove");
  await hit("#remove");
  assert.equal(await page.locator("li").count(), 0);
  assert.equal(await page.getAttribute("#remove", "aria-disabled"), "true");
  await page.locator("#undo").press("Space");
  await hit("#undo");
  await hit("#undo");
  assert.equal(await page.locator("li").count(), 3);
  await page.locator("input:checked").press("ArrowDown");
  assert.equal(await page.inputValue("input:checked"), "lettering");
  assert.equal(await page.getAttribute("#redo", "aria-disabled"), "false");
  await hit("#down");
  assert.equal(await page.getAttribute("#redo", "aria-disabled"), "true");
  assert.equal(await page.inputValue("li:last-child input"), "lettering");
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.emulateMedia({ reducedMotion: "no-preference", forcedColors: "active" });
  await hit("#up");
  await hit(".eye");
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.emulateMedia({ forcedColors: "none" });
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
}

async function checkLayout(page, width, height, scale) {
  await page.setViewportSize({ width, height });
  await page.evaluate((scale) => (document.documentElement.style.fontSize = scale + "%"), scale);
  const failures = await page.evaluate((scale) => {
    const issues = [];
    const panel = document.querySelector(".raised"),
      stack = document.querySelector(".stack");
    if (document.querySelector(".cover").getBoundingClientRect().height < 79)
      issues.push("missing preview");
    if (
      document.documentElement.scrollWidth > innerWidth ||
      document.documentElement.scrollHeight > innerHeight ||
      panel.scrollWidth > panel.clientWidth ||
      stack.scrollWidth > stack.clientWidth
    )
      issues.push("overflow");
    const roomy =
      innerWidth > 360 &&
      innerHeight >= 500 &&
      (innerWidth < 768 || matchMedia("(any-pointer: coarse)").matches);
    const minimum = roomy ? 48 : 44;
    for (const row of stack.querySelectorAll("li")) {
      const rect = (s) => row.querySelector(s).getBoundingClientRect();
      const box = row.getBoundingClientRect(),
        label = rect("label"),
        grip = rect(".grip"),
        eye = rect(".eye");
      if (
        box.height < minimum ||
        (scale === 100 && box.height !== minimum) ||
        label.height !== box.height ||
        eye.height !== box.height ||
        eye.width !== 44 ||
        grip.width !== 44 ||
        grip.height !== box.height ||
        grip.right !== eye.left ||
        label.left !== box.left ||
        label.right !== eye.left ||
        eye.right !== box.right
      )
        issues.push("overlap or gap at " + row.textContent.trim());
      const image = rect(".sample");
      const small =
        stack.clientWidth < 10 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      if (
        image.width !== (small ? 32 : roomy ? 44 : 40) ||
        image.right > rect("span").left ||
        rect("span").right > grip.left
      )
        issues.push("thumbnail or label overlaps");
    }
    if (innerWidth === 320 && innerHeight === 320 && stack.clientHeight < 2 * minimum)
      issues.push("clipped second row");
    for (const el of document.querySelectorAll(".layers :is(button,label,.grip)")) {
      el.scrollIntoView({ block: "nearest" });
      const { x, y, width, height } = el.getBoundingClientRect();
      if (
        width < 44 ||
        height < 44 ||
        !el.contains(document.elementFromPoint(x + width / 2, y + height / 2))
      )
        issues.push(el.getAttribute("aria-label") || el.textContent);
    }
    if (stack.scrollHeight > stack.clientHeight) {
      for (const id of ["down", "up", "up", "down"]) {
        document.getElementById(id).click();
        const view = stack.getBoundingClientRect(),
          row = stack.querySelector("input:checked").closest("li").getBoundingClientRect();
        if (row.top < view.top - 1 || row.bottom > view.bottom + 1)
          issues.push("offscreen after " + id);
      }
    }
    // Check More and each row, including both unavailable moves.
    const more = document.querySelector("#more"),
      menu = document.querySelector("#layer-menu");
    const commands = document.querySelector("#command-items");
    const heading = document.querySelector("#layer-name");
    for (const source of [more, ...stack.querySelectorAll("input")]) {
      if (source === more) more.click();
      else {
        source.closest("li").scrollIntoView({ block: "nearest" });
        source.dispatchEvent(
          new KeyboardEvent("keydown", { bubbles: true, key: "F10", shiftKey: true }),
        );
      }
      const box = menu.getBoundingClientRect();
      const head = heading.getBoundingClientRect();
      const view = commands.getBoundingClientRect();
      const anchor = (source === more ? more : source.closest("li")).getBoundingClientRect();
      const button = menu.querySelector("button");
      if (
        !menu.contains(document.activeElement) ||
        box.left < 15 ||
        box.top < 15 ||
        box.right > innerWidth - 15 ||
        box.bottom > innerHeight - 15 ||
        menu.scrollWidth > menu.clientWidth ||
        commands.scrollWidth > commands.clientWidth ||
        head.top < box.top ||
        head.bottom > view.top + 1 ||
        view.bottom > box.bottom
      )
        issues.push("menu clipped");
      if (Math.max(anchor.top - box.bottom, box.top - anchor.bottom, anchor.left - box.right) < 7)
        issues.push("menu covers anchor");
      for (const item of menu.querySelectorAll("button")) {
        if (item.offsetHeight < parseFloat(getComputedStyle(item).getPropertyValue("--target")))
          issues.push("small command");
      }
      for (const key of ["Home", "ArrowDown", "ArrowDown", "End", "Home"]) {
        document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
        const active = document.activeElement.getBoundingClientRect();
        if (active.bottom > view.bottom + 1 || active.top < view.top - 1)
          issues.push("focus clipped " + key);
        if (heading.getBoundingClientRect().top !== head.top) issues.push("layer heading moved");
      }
      button.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      if (document.activeElement !== source) issues.push("focus lost");
    }
    return issues;
  }, scale);
  assert.deepEqual(failures, [], width + "×" + height + " at " + scale + "% " + failures);
}

// Hold a real touch across a keyboard command. Chromium may deliver
// the subsequent click to a different item from the one at touchstart.
async function checkContacts(colorScheme) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    deviceScaleFactor: 2,
    offline: true,
    colorScheme,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(5000);
  await page.setContent(html);
  const first = page.locator("li:first-child");
  const selected = () => page.inputValue("input:checked");
  const hidden = () => page.locator('.eye[aria-pressed="false"]').count();
  const session = await page.context().newCDPSession(page);
  const touch = (type, ...touchPoints) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints });
  async function hold(part) {
    const { x, y, width, height } = await first.locator(part).boundingBox();
    await touch("touchStart", { x: x + width / 2, y: y + height / 2 });
  }
  async function release() {
    await touch("touchEnd");
    await nextFrame(page);
    assert.equal(await hidden(), 0);
    assert.equal(await selected(), "emblem");
  }

  // Down brings Lettering back under the held thumbnail. Up moves
  // Emblem into Lettering's old visibility target.
  await hold(".eye");
  await page.locator("#up").press("Enter");
  await release();
  assert.equal(await first.locator("input").inputValue(), "emblem");
  await hold(".sample");
  await page.locator("#down").press("Enter");
  await release();
  assert.equal(await first.locator("input").inputValue(), "lettering");
  await hold(".eye");
  await page.setViewportSize({ width: 390, height: 840 });
  await release();

  // The outermost strip of the row and its picture operate independently.
  const box = await first.boundingBox();
  await page.touchscreen.tap(box.x + box.width - 22, box.y + 1);
  assert.equal(await first.locator(".eye").getAttribute("aria-pressed"), "false");
  assert.equal(await selected(), "emblem");
  await first.locator(".sample").tap();
  assert.equal(await selected(), "lettering");
  assert.equal(await hidden(), 1);
  await page.touchscreen.tap(box.x + box.width - 22, box.y + box.height - 1);
  assert.equal(await hidden(), 0);
  await page.locator("input:checked").press("ArrowDown");
  assert.equal(await selected(), "emblem");
  assert.equal(await page.locator("label:has(:focus-visible)").count(), 1);

  await page.setViewportSize({ width: 320, height: 320 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await nextFrame(page);
  const s = await page.locator(".stack").boundingBox();
  const x = s.x + s.width - 22,
    y = s.y + s.height - 12;
  await touch("touchStart", { x, y });
  for (const delta of [12, 30, 50]) await touch("touchMove", { x, y: y - delta });
  await release();
  await page.waitForFunction(() => document.querySelector(".stack").scrollTop > 0);
  // Tabbing or using an arrow must expose the whole focused row, even
  // when the marker itself is already visible at the clipping edge.
  for (const key of ["ArrowDown", "ArrowDown"]) {
    await page.locator("input:checked").press(key);
    await nextFrame(page);
    const row = await page.locator("li:has(input:focus-visible)").boundingBox();
    assert(row.y >= s.y - 0.5 && row.y + row.height <= s.y + s.height + 0.5);
  }
  await page.close();
}

// Use real pointer capture. The source can scroll out of its original slot
// while the finger holds still at the edge of the clipping rectangle.
async function checkDrag(touch, colorScheme) {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: touch,
    hasTouch: touch,
    colorScheme,
    offline: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.setDefaultTimeout(4500);
  await page.setContent(html);
  await page.waitForSelector(".grip");
  await nextFrame(page);
  const session = await page.context().newCDPSession(page);
  const send = (type, ...touchPoints) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints });
  const grip = page.locator(".grip").first();
  const order = () =>
    page.evaluate(() => [
      [...document.querySelectorAll("ol input")].map((e) => e.value).join(),
      [...document.querySelector(".cover").children]
        .reverse()
        .map((e) => e.id)
        .join(),
      document.querySelector("input:checked").value,
      document.querySelectorAll('.eye[aria-pressed="false"]').length,
    ]);
  const initial = await order();
  const position = () => page.locator("#position:visible").textContent();
  let x, y;
  async function press(el = grip) {
    const r = await el.boundingBox();
    x = r.x + r.width / 2;
    y = r.y + r.height / 2;
    if (touch) await send("touchStart", { x, y });
    else {
      await page.mouse.move(x, y);
      await page.mouse.down();
    }
  }
  async function move(dy, dx = 0) {
    if (touch) await send("touchMove", { x: x + dx, y: y + dy });
    else await page.mouse.move(x + dx, y + dy);
    await nextFrame(page);
  }
  async function release() {
    if (touch) await send("touchEnd");
    else await page.mouse.up();
    await nextFrame(page);
    assert.equal(await page.locator("[data-held],[data-lifted],#position:visible").count(), 0);
  }
  const same = async () => {
    assert.deepEqual(await order(), initial);
    assert.equal(await page.getAttribute("#undo", "aria-disabled"), "true");
  };
  await press();
  await move(2, 26);
  await release();
  await same();
  await press();
  await move(53);
  assert.equal(await position(), "2 of 3");
  assert.equal((await grip.boundingBox()).y, y - 24 + 53);
  await same();
  await move(90);
  assert.equal(await position(), "3 of 3");
  await move(14);
  assert.equal(await position(), "1 of 3");
  await release();
  await same();
  await press();
  await move(60);
  await move(65, 120);
  await release();
  await same();
  if (touch) {
    await press();
    await move(70);
    await send("touchStart", { x, y: y + 70, id: 0 }, { x: 20, y: 80, id: 1 });
    await release();
    await same();
    await press();
    await move(66);
    await send("touchCancel");
    await same();
  }
  await press();
  await move(96);
  await release();
  assert.deepEqual(await order(), [
    "emblem,paper,lettering",
    "emblem,paper,lettering",
    "emblem",
    0,
  ]);
  assert.match(await page.textContent(".announcement"), /Lettering moved to position 3 of 3/);
  await page.click("#undo");
  await same();
  await page.click("#redo");
  await press(page.locator(".grip").last());
  await move(-96);
  await release();
  assert.deepEqual(await order(), initial);
  await page.click("#undo");
  await page.click("#undo");
  await same();
  // A fresh grip tap activates its original radio, even after a drag.
  if (touch) await grip.tap();
  else await grip.click();
  assert.equal(await page.inputValue("input:checked"), "lettering");
  await page.locator("input:checked").press("ArrowDown");
  await same();
  // The label under the grip travels immediately. Only the displaced
  // neighbour eases out. Dropping an unselected item keeps the selection.
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await nextFrame(page);
  await press();
  await move(31);
  assert.equal((await grip.boundingBox()).y, y - 24 + 31);
  assert.equal(await position(), "2 of 3");
  await same();
  await release();
  assert.deepEqual(await order(), [
    "emblem,lettering,paper",
    "emblem,lettering,paper",
    "emblem",
    0,
  ]);
  await page.waitForSelector("[data-landing]", { state: "detached" });
  await page.emulateMedia({ forcedColors: "active" });
  await page.click("#undo");
  await press();
  await move(50);
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.keyboard.press("Escape");
  await release();
  await same();
  await page.emulateMedia({ reducedMotion: "reduce", forcedColors: "none" });
  await page.setViewportSize({ width: 320, height: 320 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await nextFrame(page);
  const stack = page.locator(".stack");
  const clip = await stack.boundingBox();
  const scroll = () => stack.evaluate((el) => el.scrollTop);
  const end = await stack.evaluate((el) => el.scrollHeight - el.clientHeight);
  assert.ok(end >= 40);
  for (const cancel of [true, false]) {
    await press();
    await move(clip.y + clip.height - y - 3);
    await page.waitForFunction(() => {
      const s = document.querySelector(".stack");
      return s.scrollTop + s.clientHeight >= s.scrollHeight;
    });
    assert.equal(await position(), "3 of 3");
    assert.equal(await scroll(), end);
    const counter = await page.locator("#position").boundingBox();
    const undo = await page.locator("#undo").boundingBox();
    assert.ok(counter.x + counter.width <= undo.x);
    await same();
    if (cancel) await page.keyboard.press("Escape");
    await release();
    if (cancel) {
      await same();
      assert.equal(await scroll(), 0);
    } else {
      assert.equal((await order())[0], "emblem,paper,lettering");
      // Hold at the other edge, then restore a nonzero scroll position.
      await press(page.locator(".grip").last());
      await move(clip.y + 3 - y);
      await page.waitForFunction(() => document.querySelector(".stack").scrollTop === 0);
      assert.equal(await position(), "1 of 3");
      await page.keyboard.press("Escape");
      await release();
      assert.equal(await scroll(), end);
      await page.click("#undo");
      await same();
    }
  }
  await page.click("#remove");
  await page.click("#remove");
  assert.equal(await page.locator(".grip:visible").count(), 0);
  await page.click("#undo");
  assert.equal(await page.locator(".grip:visible").count(), 2);
  assert.deepEqual(errors, []);
  await page.close();
}

// A hold can place a live action under the releasing finger. Require a
// separate press and keep the command bound to the layer that opened it.
async function checkCommands() {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    offline: true,
    reducedMotion: "reduce",
  });
  page.setDefaultTimeout(4500);
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setContent(html);
  const menu = page.locator("#layer-menu"),
    more = page.locator("#more"),
    first = page.locator("li:first-child");
  const session = await page.context().newCDPSession(page);
  const send = (type, ...touchPoints) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints });
  const centre = async (el) => {
    const r = await el.boundingBox();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  };
  const selected = () => page.inputValue("input:checked");
  const unchanged = async () => {
    assert.equal(await selected(), "emblem");
    assert.equal(await page.locator("li").count(), 3);
    assert.equal(await page.getAttribute("#undo", "aria-disabled"), "true");
  };
  const closed = async () => menu.waitFor({ state: "hidden" });
  const start = async (el) => {
    const point = await centre(el);
    await send("touchStart", point);
    return point;
  };
  await first.waitFor();
  await nextFrame(page);
  const label = first.locator("label");
  await start(label);
  await menu.waitFor();
  assert.equal(await page.textContent("#layer-name"), "Lettering");
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle),
    "none",
  );
  await unchanged();
  const remove = menu.locator('[data-command="remove"]');
  await send("touchMove", await centre(remove));
  await send("touchEnd");
  await nextFrame(page);
  assert.ok(await menu.isVisible());
  await unchanged();
  const disabled = await centre(menu.locator('[aria-disabled="true"]'));
  await page.touchscreen.tap(disabled.x, disabled.y);
  assert.ok(await menu.isVisible());
  await menu.locator('[data-command="visibility"]').tap();
  await closed();
  assert.equal(await first.locator(".eye").getAttribute("aria-pressed"), "false");
  assert.equal(await selected(), "emblem");
  await page.tap("#undo");
  await unchanged();
  const delayed = async () => {
    await page.waitForTimeout(570);
    assert.equal(await menu.isVisible(), false);
  };
  const grip = await start(first.locator(".grip"));
  await delayed();
  await send("touchMove", { x: grip.x, y: grip.y + 52 });
  await nextFrame(page);
  assert.equal(await page.textContent("#position"), "2 of 3");
  await page.keyboard.press("Escape");
  await send("touchEnd");
  await start(first.locator(".eye"));
  await delayed();
  await send("touchCancel");
  const moved = await start(label);
  await send("touchMove", { x: moved.x + 22, y: moved.y });
  await delayed();
  await send("touchEnd");
  const extra = await start(label);
  await send("touchStart", { ...extra, id: 0 }, { x: 24, y: 32, id: 1 });
  await delayed();
  await send("touchEnd");
  await unchanged();
  // Secondary click, typeahead, dismissal and keyboard equivalence.
  await label.click({ button: "right" });
  await menu.waitFor();
  await page.keyboard.press("Escape");
  await closed();
  assert.ok(await first.locator("input").evaluate((el) => document.activeElement === el));
  await page.keyboard.press("Shift+F10");
  await menu.waitFor();
  await page.keyboard.type("send");
  assert.equal(await page.getAttribute(":focus", "data-command"), "back");
  await page.keyboard.press("Enter");
  await closed();
  assert.equal(await page.inputValue("li:last-child input"), "lettering");
  assert.equal(await selected(), "emblem");
  await page.click("#undo");
  await unchanged();
  await more.press("ArrowDown");
  await menu.waitFor();
  assert.equal(await page.getAttribute(":focus", "data-command"), "front");
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.activeElement).outlineWidth),
    "2px",
  );
  await page.keyboard.press("Tab");
  await closed();
  assert.equal(await more.getAttribute("aria-expanded"), "false");
  await more.tap();
  await page.touchscreen.tap(7, 7);
  await closed();
  assert.ok(await more.evaluate((el) => document.activeElement === el));
  await unchanged();
  await label.click({ button: "right" });
  await remove.click();
  await closed();
  assert.equal(await page.locator("li").count(), 2);
  assert.equal(await selected(), "emblem");
  assert.equal(await page.getAttribute(":focus", "id"), "undo");
  await page.click("#undo");
  await unchanged();
  // Resize while open, including text-only growth without panel resize.
  await page.setViewportSize({ width: 536, height: 320 });
  await nextFrame(page);
  await page.locator("li").nth(1).locator("label").click({ button: "right" });
  assert.equal(await menu.getAttribute("data-placement"), "beside");
  await page.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await nextFrame(page);
  const box = await menu.boundingBox();
  assert.ok(box.x >= 16 && box.x + box.width <= 520);
  assert.equal(await menu.getAttribute("data-placement"), "beside");
  const panel = await page.locator(".layers .raised").boundingBox();
  assert.ok(Math.abs(box.y + box.height / 2 - panel.y - panel.height / 2) < 1);
  const commands = page.locator("#command-items");
  assert.ok(await commands.evaluate((el) => el.scrollHeight === el.clientHeight));
  const back = page.getByRole("menuitem", { name: "Send to back" });
  assert.equal(await back.innerText(), "To back");
  await page.keyboard.type("to back");
  assert.equal(await page.getAttribute(":focus", "data-command"), "back");
  await page.keyboard.press("Home");
  await page.keyboard.type("send");
  assert.equal(await page.getAttribute(":focus", "data-command"), "back");
  await page.keyboard.press("End");
  // Simulate landscape cutouts, then narrow the window past the side fit.
  await page.evaluate(() => {
    const style = document.documentElement.style;
    style.setProperty("--safe-left", "44px");
    style.setProperty("--safe-right", "44px");
    style.setProperty("--safe-bottom", "21px");
  });
  for (const width of [568, 536]) {
    await page.setViewportSize({ width, height: 320 });
    await nextFrame(page);
    const inset = await menu.boundingBox();
    assert.ok(
      inset.x >= 44 && inset.x + inset.width <= width - 44 && inset.y + inset.height <= 300,
    );
    if (width === 568) {
      assert.equal(await menu.getAttribute("data-placement"), "beside");
      assert.ok(await commands.evaluate((el) => el.scrollHeight === el.clientHeight));
      await page.keyboard.press("Escape");
      await page.emulateMedia({ forcedColors: "active" });
      await first.locator("input").press("Shift+F10");
      await nextFrame(page);
      assert.equal(await page.textContent("#layer-name"), "Lettering");
      assert.ok(await commands.evaluate((el) => el.scrollHeight === el.clientHeight));
      await page.keyboard.press("Escape");
      await page.emulateMedia({ forcedColors: "none" });
      await page.locator("input:checked").press("Shift+F10");
    }
    for (const key of ["Home", "ArrowDown", "ArrowDown", "End"]) {
      await page.keyboard.press(key);
      assert.ok(
        await commands.evaluate((el) => {
          const view = el.getBoundingClientRect(),
            active = document.activeElement.getBoundingClientRect();
          return (
            active.height >= 44 && active.top >= view.top - 1 && active.bottom <= view.bottom + 1
          );
        }),
      );
    }
  }
  await page.evaluate(() => {
    for (const edge of ["left", "right", "bottom"])
      document.documentElement.style.removeProperty("--safe-" + edge);
  });
  await page.setViewportSize({ width: 320, height: 320 });
  await nextFrame(page);
  assert.ok(await commands.evaluate((el) => el.scrollTop > 0));
  assert.ok(
    await remove.evaluate((el) => {
      const m = el.parentElement.getBoundingClientRect(),
        r = el.getBoundingClientRect();
      return el === document.activeElement && r.top >= m.top && r.bottom <= m.bottom + 1;
    }),
  );
  // A scroll between pointerdown and click invalidates the press.
  await remove.evaluate((el) => {
    el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, isPrimary: true }));
    el.parentElement.scrollTop = 0;
    el.dispatchEvent(new MouseEvent("click", { bubbles: true, detail: 1 }));
  });
  await unchanged();
  assert.ok(await menu.isVisible());
  await page.setViewportSize({ width: 820, height: 1180 });
  await nextFrame(page);
  assert.equal(await back.innerText(), "Send to back");
  assert.equal(await page.getAttribute(":focus", "data-command"), "remove");
  await page.keyboard.press("Escape");
  await closed();
  await page.setViewportSize({ width: 320, height: 320 });
  await nextFrame(page);
  // A queued scroll from revealing Paper is harmless. Scrolling the
  // source away after opening must close the menu without a jump back.
  await page.evaluate(() => {
    const row = document.querySelector("li:last-child");
    row.scrollIntoView({ block: "end" });
    row
      .querySelector("input")
      .dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, key: "F10", shiftKey: true }));
  });
  await nextFrame(page);
  assert.ok(await menu.isVisible());
  assert.equal(await page.textContent("#layer-name"), "Paper");
  await page.keyboard.press("End");
  await page.keyboard.type("to f");
  assert.equal(await page.getAttribute(":focus", "data-command"), "front");
  await page.evaluate(() => (document.querySelector(".stack").scrollTop = 0));
  await closed();
  assert.equal(await page.getAttribute(":focus", "id"), "more");
  await unchanged();
  // Even a keyboard activation must recheck the row identity.
  await first.locator("input").press("Shift+F10");
  await menu.waitFor();
  await remove.evaluate((el) => {
    const input = document.querySelector("li:first-child input");
    const value = input.value;
    input.value = "replacement";
    el.click();
    input.value = value;
  });
  await closed();
  assert.equal(await page.getAttribute(":focus", "id"), "more");
  await unchanged();
  // Space outside typeahead still activates the focused item.
  await more.press("ArrowDown");
  await page.keyboard.press("Space");
  await closed();
  assert.equal(await page.inputValue("li:first-child input"), "emblem");
  await page.click("#undo");
  await unchanged();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.evaluate(() => (document.documentElement.style.fontSize = "100%"));
  await nextFrame(page);
  await page.evaluate(() => {
    document.querySelector("#more").click();
    const anim = document.querySelector("#layer-menu").getAnimations()[0];
    anim.pause();
    anim.currentTime = 45;
  });
  await page.keyboard.press("Escape");
  await closed();
  await unchanged();
  assert.deepEqual(errors, []);
  await page.close();
}
try {
  let count = 0;
  await checkCommands();
  console.log("Layer commands, held release, cancellation, keyboard and resizing passed.");
  await checkDrag(true, "light");
  await checkDrag(false, "dark");
  for (const colorScheme of ["light", "dark"]) await checkContacts(colorScheme);
  for (const hasTouch of [true, false])
    for (const colorScheme of ["light", "dark"]) {
      const viewport = hasTouch ? { width: 390, height: 844 } : { width: 1366, height: 768 };
      const page = await browser.newPage({ viewport, hasTouch, colorScheme });
      page.setDefaultTimeout(5000);
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("request", (request) => {
        if (/^https?:/.test(request.url())) errors.push(request.url());
      });
      await page.setContent(html);
      await page.waitForSelector("input:checked", { state: "attached" });
      await checkMotion(page);
      await checkHistory(page, hasTouch);
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const [width, height] of sizes)
        for (const scale of [100, 200]) {
          await checkLayout(page, width, height, scale);
          count++;
        }
      assert.deepEqual(errors, []);
      await page.close();
      console.log(colorScheme, hasTouch ? "touch" : "mouse", "passed");
    }
  console.log("Verified " + count + " layer layouts, motion, visibility and history.");
} finally {
  await browser.close();
}
