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
  const failures = await page.evaluate(() => {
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
    for (const el of document.querySelectorAll("button,label")) {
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
    return issues;
  });
  assert.deepEqual(failures, [], width + "×" + height + " at " + scale + "% " + failures);
}

try {
  let count = 0;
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
