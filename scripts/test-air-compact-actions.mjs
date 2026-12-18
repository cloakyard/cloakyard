/** Real phone and tablet Actions menus. Use the same production fixtures and
 * AIR_EDITOR_URLS (PDF, IMG, Resume) as test-air-mobile-viewport.mjs. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { phoneProfiles, phoneInsets } from "./air-phone-insets.mjs";

const root = resolve(import.meta.dirname, "../..");
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const urls =
  process.env.AIR_EDITOR_URLS?.split(",") ??
  [8471, 8475, 8473].map((port) => "http://127.0.0.1:" + port);
const profiles = [
  ...phoneProfiles,
  [600, 560],
  [768, 1024],
  [834, 1194],
  [960, 500],
  [1024, 768],
  [1180, 820],
];
const examples = [
  [
    "PDF",
    process.env.AIR_PDF_FIXTURE || resolve(root, "cloakpdf/tests/fixtures/demo/multipage.pdf"),
  ],
  ["IMG", resolve(root, "cloakimg/scripts/fixtures/orange.webp")],
  ["Resume", null],
];

// Sample in the browser. A protocol round trip can outlast the entire transition.
function watch() {
  const seen = new WeakSet();
  const records = (window.motion = []);
  const tick = () => {
    for (const effect of document.getAnimations().map((a) => a.effect)) {
      const el = effect.target;
      if (!el || seen.has(effect)) continue;
      seen.add(effect);
      const scrim = el.matches(".air-motion-backdrop,.air-presence-backdrop,.pdf-modal-scrim");
      if (!scrim && !el.matches('[role="dialog"]')) continue;
      const frames = effect.getKeyframes();
      const property = scrim ? "opacity" : "transform";
      if (!(property in frames[0])) continue;
      const { duration, easing } = effect.getTiming();
      records.push({
        scrim,
        duration,
        easing: easing === "linear" ? frames[0].easing : easing,
        from: frames[0][property],
        to: frames.at(-1)[property],
      });
    }
    window.frame = requestAnimationFrame(tick);
  };
  tick();
}
function inspect(insets) {
  const list = document.querySelector(".air-editor-menu");
  const dialog = list.closest('[role="dialog"]');
  const heading = dialog.querySelector(".air-editor-menu-heading");
  const close = heading.querySelector("button");
  const rect = (el) => el.getBoundingClientRect();
  const box = rect(list),
    title = rect(heading),
    shell = rect(dialog);
  const issues = [];
  const label = heading.querySelector("h2");
  const titleStyle = getComputedStyle(label);
  const root = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const titleSize = innerWidth < 768 || innerHeight < 500 ? 1.125 : 1.25;
  if (Math.abs(parseFloat(titleStyle.fontSize) - titleSize * root) > 0.1)
    issues.push("Actions heading size");
  if (
    Math.abs(
      rect(label).top +
        parseFloat(titleStyle.lineHeight) / 2 -
        rect(close).top -
        rect(close).height / 2,
    ) > 1
  )
    issues.push("Actions first line and Close");
  const gutter = parseFloat(getComputedStyle(heading).paddingInlineEnd);
  if (
    Math.abs(title.right - rect(close).right - gutter) > 1 ||
    rect(close).left <= shell.left + shell.width / 2
  )
    issues.push("dismiss must stay at the trailing edge");
  const fits = (el) => {
    const b = rect(el);
    return (
      b.height >= 43.5 &&
      b.width >= 43.5 &&
      el.contains(document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2))
    );
  };
  if (
    shell.left < insets.left - 1 ||
    shell.right > innerWidth - insets.right + 1 ||
    shell.top < insets.top - 1 ||
    shell.bottom > innerHeight + 1
  )
    issues.push("dialog outside available area");
  if (
    list.scrollWidth > list.clientWidth + 1 ||
    dialog.scrollWidth > dialog.clientWidth + 1 ||
    dialog.scrollHeight > dialog.clientHeight + 1
  )
    issues.push("outer clipping");
  if (box.height < 44 || box.top < title.bottom - 1 || box.bottom > shell.bottom + 1)
    issues.push("scroll region does not fit");
  for (const button of list.querySelectorAll("button")) {
    if (!button.offsetWidth) continue;
    const b = rect(button);
    if (b.height > box.height + 1) issues.push("command taller than scroll region");
    list.scrollTop += b.top - box.top - (box.height - b.height) / 2;
    if (!fits(button)) issues.push(button.getAttribute("aria-label") || button.textContent.trim());
  }
  list.scrollTop = list.scrollHeight;
  const last = list.querySelectorAll("button");
  if (rect(last[last.length - 1]).bottom > innerHeight - insets.bottom + 1)
    issues.push("last control behind home indicator");
  if (!fits(close) || Math.abs(rect(heading).top - title.top) > 1) issues.push("dismiss moved");
  list.scrollTop = 0;
  return issues;
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
let layouts = 0,
  pairs = 0,
  staticMenus = 0;
try {
  for (const [index, [name, file]] of examples.entries()) {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      serviceWorkers: "block",
    });
    p.on("pageerror", (e) => errors.push([name, e.message]));
    const cdp = await p.context().newCDPSession(p);
    await p.goto(urls[index]);
    if (file) await p.locator('input[type="file"]').first().setInputFiles(file);
    else await p.getByRole("button", { name: "Start blank", exact: true }).first().click();
    const opener = p.getByRole("button", { name: "More actions", exact: true });
    const menu = p.locator(".air-editor-menu");
    await opener.waitFor();
    for (const [width, height] of profiles) {
      await p.setViewportSize({ width, height });
      const compact = width < (name === "IMG" ? 1180 : 1024);
      if (!compact) {
        await opener.waitFor({ state: "hidden" });
        continue;
      }
      for (const colorScheme of ["light", "dark"]) {
        const key = [name, width, height, colorScheme].join("/");
        const insets =
          width <= 430 || height <= 390
            ? phoneInsets(width, height, colorScheme)
            : { left: 0, right: 0, top: 0, bottom: 0 };
        await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets });
        await p.emulateMedia({ colorScheme, forcedColors: "none", reducedMotion: "no-preference" });
        await p.evaluate(watch);
        await opener.tap();
        await menu.waitFor();
        await p
          .waitForFunction(() => window.motion.length >= 2, null, { timeout: 5000 })
          .catch(() => errors.push([key, "no entrance"]));
        await p.evaluate(() =>
          Promise.all(
            document
              .querySelector('[role="dialog"]')
              .getAnimations()
              .map((a) => a.finished.catch(() => {})),
          ),
        );
        for (const size of [16, 32]) {
          await p.evaluate(async (size) => {
            document.documentElement.style.fontSize = size + "px";
            await document.fonts.ready;
            await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
          }, size);
          const issues = await p.evaluate(inspect, insets);
          if (issues.length) errors.push([key, size, issues]);
          layouts++;
        }
        await p.keyboard.press("Escape");
        await menu.waitFor({ state: "detached" });
        await opener.evaluate((el) =>
          el.ownerDocument.documentElement.style.removeProperty("font-size"),
        );
        await p
          .waitForFunction(
            () => document.activeElement?.getAttribute("aria-label") === "More actions",
            null,
            { timeout: 3000 },
          )
          .catch(() => errors.push([key, "focus"]));
        const effects = await p.evaluate(() => {
          cancelAnimationFrame(window.frame);
          return window.motion;
        });
        for (const scrim of [false, true]) {
          const animations = effects.filter((a) => a.scrim === scrim);
          const easing =
            !scrim && width <= 640
              ? "cubic-bezier(0.32, 0.72, 0, 1)"
              : "cubic-bezier(0.23, 1, 0.32, 1)";
          if (
            animations.length !== 2 ||
            animations[0].duration !== 240 ||
            animations[1].duration !== 160 ||
            animations.some((a) => a.easing !== easing)
          )
            errors.push([key, "timing", scrim, animations]);
          if (
            !scrim &&
            width <= 640 &&
            (!animations[0]?.from?.includes("100%") || !animations[1]?.to?.includes("100%"))
          )
            errors.push([key, "sheet direction"]);
        }
        pairs++;
        if (width === 390 || width === 768) {
          await p.emulateMedia(
            colorScheme === "dark" ? { forcedColors: "active" } : { reducedMotion: "reduce" },
          );
          await p.evaluate(watch);
          await opener.press("Enter");
          await menu.waitFor();
          await p.keyboard.press("Escape");
          await menu.waitFor({ state: "detached" });
          const moving = await p.evaluate(() => {
            cancelAnimationFrame(window.frame);
            return window.motion.filter((a) => a.duration > 0);
          });
          if (moving.length) errors.push([key, "static mode", moving]);
          staticMenus++;
        }
      }
      console.log(name, width, layouts, "layouts", errors.length, "issues");
    }
    await p.close();
  }
} finally {
  await browser.close();
}
assert.deepEqual(errors, []);
console.log(
  layouts +
    " action menu layouts, " +
    pairs +
    " animated round trips and " +
    staticMenus +
    " static round trips passed",
);
