/** Run the three compact editors against built AIR_FAMILY_URLS. Use the demo
 * PDF from cloakpdf/scripts/generate-demo-fixtures.py or supply AIR_PDF_FIXTURE.
 * AIR_BROWSER=chromium AIR_INSETS=1 exercises simulated display cutouts. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const urls =
  process.env.AIR_FAMILY_URLS?.split(",") ??
  Array.from({ length: 7 }, (_, i) => "http://127.0.0.1:" + (8470 + i));
const root = resolve(import.meta.dirname, "../..");
const editors = [
  {
    name: "PDF",
    url: urls[1],
    file:
      process.env.AIR_PDF_FIXTURE || resolve(root, "cloakpdf/tests/fixtures/demo/multipage.pdf"),
    stage: ".editor-stage-column",
    panel: ".editor-mobile-sheet__panel",
    open: "All tools",
    close: "Close tools",
  },
  {
    name: "Resume",
    url: urls[3],
    stage: ".resume-editor-preview",
    panel: ".resume-editor-panel",
    open: "All sections",
    close: "Close sections",
  },
  {
    name: "IMG",
    url: urls[5],
    file: resolve(root, "cloakimg/scripts/fixtures/orange.webp"),
    stage: ".canvas-container",
    panel: ".editor-mobile-surface",
    open: "Crop",
    close: "Cancel",
    persistent: true,
  },
];

// Observe animation creation in the browser. A round trip to the runner can
// easily outlast a short exit during image decoding or a busy CI run.
function track(panel) {
  window.changes = [];
  const observer = new MutationObserver((records) => {
    for (const { target } of records) {
      const isPanel = target.matches(panel);
      if (!isPanel && !target.matches(".air-editor-dock")) continue;
      const state = target.dataset.airPresence;
      if (state !== "entering" && state !== "closing") continue;
      const animation = target
        .getAnimations()
        .find((a) => a.effect.getKeyframes().some((k) => k.transform));
      if (!animation) continue;
      const frames = animation.effect.getKeyframes();
      changes.push({
        part: isPanel ? "panel" : "dock",
        state,
        inert: target.inert,
        duration: animation.effect.getTiming().duration,
        start: frames[0].transform,
        end: frames.at(-1).transform,
        controls: target.querySelectorAll("button").length,
        easing: animation.effect.getTiming().easing,
        innerOpacity: [...target.querySelectorAll(".air-editor-switch")].map(
          (el) => getComputedStyle(el).opacity,
        ),
      });
    }
  });
  observer.observe(document, {
    subtree: true,
    attributes: true,
    attributeFilter: ["data-air-presence"],
  });
}

// Check the actual text as well as the button. With overflow-wrap:anywhere
// a word can split and still pass a scrollWidth check.
function inspectShortcuts(dock) {
  const issues = [];
  for (const button of dock.querySelectorAll("button")) {
    const box = button.getBoundingClientRect();
    if (
      box.width < 44 ||
      box.height < 44 ||
      box.left < 0 ||
      box.right > innerWidth ||
      box.top < 0 ||
      box.bottom > innerHeight + 1 ||
      button.scrollWidth > button.clientWidth + 1
    )
      issues.push(button.innerText + " target");
    const walker = document.createTreeWalker(button, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      for (const word of node.data.matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        if (range.getClientRects().length > 1) issues.push(word[0] + " split");
      }
    }
  }
  return issues;
}

// Test the rendered bounds, including the fixed skip link and every dock
// action. Checking only the frame padding misses nested or doubled insets.
async function checkInsets(page, editor, insets) {
  const measure = async (selector) => {
    const el = page.locator(selector).first();
    await el.waitFor();
    return el.boundingBox();
  };
  const { width, height } = page.viewportSize();
  const frame = async (selector) => {
    const box = await measure(selector);
    assert.equal(box.x, insets.left, selector + " left");
    assert.equal(box.x + box.width, width - insets.right, selector + " right");
    assert.equal(box.y, insets.top, selector + " top");
  };
  for (const path of ["/privacy/", "/404.html", "/"]) {
    await page.goto(new URL(path, editor.url).href);
    await frame(".air-page-header");
    const skip = page.locator(".air-page-skip").first();
    await skip.focus();
    const box = await skip.boundingBox();
    assert(box.x >= insets.left && box.y >= insets.top, "Skip link under cutout");
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  await enterEditor(page, editor);
  await frame(".editor-topbar, .resume-editor-header");
  const dock = page.locator(".air-editor-dock");
  for (const font of [16, 32]) {
    await setTextSize(page, font);
    if (font === 16) {
      const frame = await dock.boundingBox();
      assert.equal(frame.y + frame.height, height, "Dock must include the safe area");
      assert.equal(
        frame.height - insets.bottom,
        editor.persistent ? 65 : 64,
        "Single-row dock and divider",
      );
    }
    assert.deepEqual(await dock.evaluate(inspectShortcuts), []);
    const boxes = await dock
      .locator("button")
      .evaluateAll((buttons) => buttons.map((button) => button.getBoundingClientRect().toJSON()));
    // Six equal tracks can leave a fraction of a CSS pixel at the last edge.
    assert.equal(
      Math.round(Math.min(...boxes.map((b) => b.left))),
      insets.left + 6,
      "Left dock inset",
    );
    assert.equal(
      Math.round(Math.max(...boxes.map((b) => b.right))),
      width - insets.right - 6,
      "Right dock inset",
    );
    assert(
      Math.max(...boxes.map((b) => b.bottom)) <= height - insets.bottom,
      "Home indicator covers shortcuts",
    );
  }
}

async function setTextSize(page, size) {
  await page.evaluate(async (size) => {
    document.documentElement.style.fontSize = size + "px";
    await document.fonts.ready;
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  }, size);
}

async function enterEditor(page, editor) {
  const button = (name) => page.getByRole("button", { name, exact: true }).first();
  if (editor.file) {
    await page.locator("input[type=file]").first().setInputFiles(editor.file);
  } else {
    await button("Start blank").click();
    await button("Show preview").click();
  }
  await page.locator('.air-editor-dock[data-air-presence="open"]').waitFor();
  await page.locator(editor.stage).first().waitFor();
}

async function exercise(page, editor, landscape) {
  const button = (name) => page.getByRole("button", { name, exact: true }).first();
  await page.goto(editor.url);
  await page.evaluate(track, editor.panel);
  await enterEditor(page, editor);
  const dock = page.locator(".air-editor-dock");
  const settled = async (selector) =>
    page.locator(selector + '[data-air-presence="open"]').waitFor();
  const stage = await page.locator(editor.stage).first().elementHandle();
  const resting = await dock.boundingBox();
  assert.deepEqual(await dock.evaluate(inspectShortcuts), []);
  const dockStart = await page.evaluate(() =>
    changes.splice(0).find((c) => c.part === "dock" && c.state === "entering"),
  );
  assert.equal(dockStart?.duration, 180);
  assert.equal(dockStart.start, "translateY(4px)");
  assert.equal(dockStart.easing, "cubic-bezier(0.23, 1, 0.32, 1)");
  await button(editor.open).tap();
  await settled(editor.panel);
  const opened = await page.evaluate(() => changes.splice(0));
  const panel = opened.find((c) => c.part === "panel" && c.state === "entering");
  assert.equal(panel?.duration, 240);
  assert.equal(panel.start, landscape ? "translateX(12px)" : "translateY(12px)");
  assert.equal(panel.inert, false);
  assert.equal(panel.easing, "cubic-bezier(0.32, 0.72, 0, 1)");
  assert.deepEqual(panel.innerOpacity, ["1"], "The panel and its controls must arrive together");
  if (editor.persistent) {
    assert.deepEqual(await dock.boundingBox(), resting);
    assert(!opened.some((c) => c.part === "dock"));
  } else {
    const exit = opened.find((c) => c.part === "dock" && c.state === "closing");
    assert.equal(exit?.duration, 160);
    assert(exit.inert);
    assert.equal(await dock.count(), 0);
  }
  await button(editor.close).tap();
  await settled(".air-editor-dock");
  await page.locator(editor.panel).waitFor({ state: "hidden" });
  const closed = await page.evaluate(() => changes.splice(0));
  const exit = closed.find((c) => c.part === "panel" && c.state === "closing");
  assert.equal(exit?.duration, 160);
  assert(exit.inert && exit.controls > 0);
  assert.equal(exit.end, panel.start);
  assert.equal(exit.easing, panel.easing);
  if (!editor.persistent) assert.equal(closed.find((c) => c.part === "dock")?.duration, 180);
  assert.deepEqual(await dock.boundingBox(), resting);
  if (!editor.persistent) {
    assert(await button(editor.open).evaluate((el) => document.activeElement === el));
    // Reverse during the outgoing panel's lifetime. The real control must
    // be available without waiting for the dock animation to finish.
    await button(editor.open).tap();
    await settled(editor.panel);
    await button(editor.close).evaluate(async (el) => {
      el.click();
      await new Promise(requestAnimationFrame);
      const returning = document.querySelector(".air-editor-dock");
      if (!returning || returning.inert || !returning.contains(document.activeElement))
        throw new Error("The closing panel delayed dock interaction");
      document.activeElement.click();
    });
    await settled(editor.panel);
    await button(editor.close).tap();
    await settled(".air-editor-dock");
    await page.locator(editor.panel).waitFor({ state: "hidden" });
    await page.evaluate(() => changes.splice(0));
  }
  assert(await stage.evaluate((el) => el.isConnected), "The editing stage was replaced");
  // With reduced motion there must be no retained exit or deferred interaction.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await button(editor.open).tap();
  await button(editor.close).tap();
  await button(editor.open).waitFor();
  await page.locator(editor.panel).waitFor({ state: "hidden" });
  assert.deepEqual(await page.evaluate(() => changes), []);
  assert.equal(await dock.evaluate((el) => el.inert), false);
  if (landscape && editor.name === "IMG") {
    await page.setViewportSize({ width: 568, height: 320 });
    await page.evaluate(() => (document.documentElement.style.fontSize = "32px"));
    assert.deepEqual(await dock.evaluate(inspectShortcuts), []);
    await button("Open tools").tap();
    const list = page.getByRole("listbox", { name: "Editor tools" });
    await list.waitFor();
    assert((await list.boundingBox()).height >= 44, "Tool results need room to scroll");
    await list.getByRole("option", { name: "Watermark", exact: true }).tap();
    await page.locator(editor.panel).getByRole("heading", { name: "Watermark" }).waitFor();
  }
  if (!landscape) {
    await page.setViewportSize({ width: 320, height: 568 });
    for (const size of [16, 32]) {
      await setTextSize(page, size);
      assert.deepEqual(await dock.evaluate(inspectShortcuts), [], size + "px shortcuts");
    }
  }
}

for (const engine of process.env.AIR_BROWSER ? [process.env.AIR_BROWSER] : ["chromium", "webkit"]) {
  const browser = await (engine === "webkit"
    ? webkit.launch()
    : chromium.launch({ executablePath: process.env.CHROME_PATH }));
  try {
    for (const [width, height] of [
      [390, 844],
      [667, 375],
      [844, 390],
      [600, 560],
      [768, 1024],
      [834, 1194],
    ])
      for (const colorScheme of ["light", "dark"])
        for (const editor of editors) {
          // PDF and IMG have persistent side rails on a full-height tablet.
          if (width >= 768 && height >= 500 && editor.name !== "Resume") continue;
          const page = await browser.newPage({
            viewport: { width, height },
            colorScheme,
            hasTouch: true,
            isMobile: true,
            serviceWorkers: "block",
          });
          page.setDefaultTimeout(15000);
          const errors = [];
          page.on("pageerror", (e) => errors.push(e.message));
          try {
            if (engine === "chromium" && process.env.AIR_INSETS) {
              const insets =
                height >= 500
                  ? { top: 47, bottom: 34, left: 0, right: 0 }
                  : colorScheme === "light"
                    ? { top: 0, bottom: 21, left: 44, right: 16 }
                    : { top: 0, bottom: 21, left: 16, right: 44 };
              const session = await page.context().newCDPSession(page);
              await session.send("Emulation.setSafeAreaInsetsOverride", { insets });
              await checkInsets(page, editor, insets);
            } else {
              await exercise(page, editor, height < 500);
            }
            assert.deepEqual(errors, []);
            console.log(engine, editor.name, width, colorScheme, "passed");
          } catch (error) {
            throw new Error([engine, editor.name, width, colorScheme].join(" "), { cause: error });
          } finally {
            await page.close();
          }
        }
  } finally {
    await browser.close();
  }
}
