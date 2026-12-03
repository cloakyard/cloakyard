/** Check a built landing page. Set AIR_PRODUCT, SITE_URL and optionally AIR_EVIDENCE_DIR. */
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = process.env.SITE_URL || "http://127.0.0.1:4397/";
const pages = {
  cloakyard: { count: 11, hash: "principles", linkedBlock: ".principle", policy: "?view=privacy" },
  cloakpdf: {
    count: 4,
    storyHeading: "Combine & convert",
    hash: "privacy-model",
    linkedBlock: "#privacy-model",
    policy: "?view=privacy",
  },
  cloakimg: {
    count: 8,
    storyHeading: "Ready for paper, too.",
    hash: "privacy-model",
    linkedBlock: "#privacy-model",
    policy: "privacy/",
  },
  cloakresume: {
    count: 7,
    storyHeading: "Keep a copy",
    hash: "privacy",
    linkedBlock: "#privacy",
    policy: "?view=privacy",
  },
  cloakroll: {
    count: 13,
    storyHeading: "All the pieces, together.",
    hash: "download",
    linkedBlock: "#download .section-intro",
    policy: "privacy/",
  },
  cloakdrop: {
    count: 11,
    storyHeading: "Finish with confidence.",
    hash: "privacy",
    linkedBlock: "#privacy",
    policy: "privacy/",
  },
  cloaktools: {
    count: 13,
    storyHeading: "A new file, right here.",
    hash: "download",
    linkedBlock: "#download .section-intro",
    policy: "privacy/",
  },
};
const product = process.env.AIR_PRODUCT || "cloakyard";
const landing = pages[product];
assert.ok(landing, "Unknown AIR_PRODUCT: " + product);
const engine = process.env.AIR_BROWSER || "chromium";
const browser = await playwright[engine].launch();
async function measureReadingLine(page, input) {
  await page.goto(base);
  await page.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
  const destination = await page.evaluate(async () => {
    const top = (selector) =>
      scrollY + document.querySelector(selector).getBoundingClientRect().top;
    for (const y of [top("#tools") * 0.65, top(".tool-group:last-child") - 10]) {
      scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    return top(".principle:nth-child(2)") - innerHeight * 0.45;
  });
  const sample = page
    .locator(".principle")
    .nth(1)
    .evaluate(async (row) => {
      // The moving veil can hide a paragraph whose computed opacity is already 1.
      const paragraph = row.querySelector("p");
      const veil = row.querySelector(".air-reveal-veil");
      const deadline = performance.now() + 5000;
      let entered;
      let firstOpacity;
      do {
        await new Promise(requestAnimationFrame);
        if (row.getBoundingClientRect().top > innerHeight / 2) continue;
        entered ??= performance.now();
        const opacity = Number(getComputedStyle(paragraph).opacity);
        firstOpacity ??= opacity;
        const covered = getComputedStyle(veil).display !== "none";
        if (
          opacity === 1 &&
          !covered &&
          row.querySelector("button").getAttribute("aria-pressed") === "true"
        ) {
          return { firstOpacity, opacity, covered, elapsed: performance.now() - entered };
        }
      } while (performance.now() < deadline);
      throw new Error("The active principle stayed covered at the reading line");
    });
  if (input === "jump") {
    await page.evaluate((y) => scrollTo({ top: y, behavior: "instant" }), destination);
  } else {
    for (let step = 0; step < 32; step++) {
      const remaining = await page.evaluate((y) => y - scrollY, destination);
      if (remaining < 1) break;
      await page.mouse.wheel(0, Math.min(115, remaining));
      await page.waitForTimeout(34);
    }
  }
  const result = await sample;
  assert.ok(result.elapsed < 200, JSON.stringify({ engine, input, ...result }));
  return { input, ...result };
}

// The homepage can scroll its sculpture farther than a viewport in one native
// action. Rows the reader has passed must already be legible on the way back.
async function verifyDirectoryReading() {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await context.newPage();
  const timing = [];
  for (const input of ["jump", "wheel"]) timing.push(await measureReadingLine(page, input));
  if (out)
    await writeFile(
      resolve(out, engine + "-reading-line.json"),
      JSON.stringify(timing, null, 2) + "\n",
    );
  const row = page.locator(".tool-group").last().locator(".tool-info").first();
  await page.goto(base);
  await row.evaluate((el) => {
    const y = scrollY + el.getBoundingClientRect().top - innerHeight + 64;
    scrollTo({ top: y, behavior: "instant" });
  });
  await page.waitForFunction(() => {
    const item = document.querySelector(".tool-group:last-child .tool-info");
    return (
      item && !item.dataset.airReveal && getComputedStyle(item.firstElementChild).opacity === "1"
    );
  });
  await page.goto(base);
  await page.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
  const skipped = await page.evaluate(async () => {
    const pending = [...document.querySelectorAll('[data-air-reveal="pending"]')];
    scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" });
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return pending
      .filter((block) => block.getBoundingClientRect().bottom <= 0)
      .map((block) => block.dataset.airReveal);
  });
  assert.ok(
    skipped.length > 0 && skipped.every((state) => !state),
    "Passed chapters must settle across an instant jump",
  );
  await row.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  assert.equal(
    await row.getAttribute("data-air-reveal"),
    "",
    "Reverse scrolling cannot replay a skipped chapter",
  );
  await page.setViewportSize({ width: 844, height: 390 });
  assert.equal(await row.getAttribute("data-air-reveal"), "", "Reflow cannot rearm a read chapter");

  await page.goto(base);
  await page.locator('.hero-actions a[href="#tools"]').click();
  await page.waitForFunction(() => {
    const target = document.querySelector("#tools");
    return (
      target &&
      Math.abs(
        target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop),
      ) < 2
    );
  });
  const ready = await page.locator(".tool-info").evaluateAll((rows) =>
    rows.every((el) => {
      const rect = el.getBoundingClientRect();
      return rect.bottom <= 0 || rect.top >= innerHeight || !el.dataset.airReveal;
    }),
  );
  assert.ok(ready, "A smooth link must reveal the destination by arrival");
  const first = page.locator(".tool-entry").first();
  await first.locator(".tool-name").focus();
  // Option–Tab includes links with WebKit's default macOS keyboard setting.
  const nextControl = engine === "webkit" && process.platform === "darwin" ? "Alt+Tab" : "Tab";
  await page.keyboard.press(nextControl);
  assert.ok(await first.locator(".tool-meta a").evaluate((a) => a === document.activeElement));
  const nudge = first.locator(".tool-nudge");
  if (await nudge.isVisible()) {
    await page.keyboard.press(nextControl);
    assert.ok(
      await nudge.evaluate((el) => el === document.activeElement),
      "Optional artwork follows both product links",
    );
  }
  await context.close();
}

async function verifyRestrictedReading() {
  for (const mode of ["save-data", "constrained", "live-save-data"]) {
    const restricted = await browser.newContext({ viewport: { width: 390, height: 844 } });
    await restricted.addInitScript((mode) => {
      const connection = new EventTarget();
      connection.saveData = mode === "save-data";
      Object.defineProperty(navigator, "connection", { value: connection });
      Object.defineProperty(navigator, "deviceMemory", {
        value: mode === "constrained" ? 4 : undefined,
      });
    }, mode);
    const reader = await restricted.newPage();
    await reader.goto(base);
    await reader.locator("[data-air-reveal]").first().waitFor({ state: "attached" });
    if (mode === "live-save-data") {
      await reader.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
      await reader.evaluate(() => {
        navigator.connection.saveData = true;
        navigator.connection.dispatchEvent(new Event("change"));
      });
    }
    assert.equal(
      await reader.locator('[data-air-reveal="pending"], [data-air-reveal="entering"]').count(),
      0,
      mode,
    );
    assert.equal(await reader.locator(".air-reveal-veil:visible").count(), 0, mode);
    await restricted.close();
  }
}

const out = process.env.AIR_EVIDENCE_DIR;
const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [844, 390],
  [564, 936],
  [639, 800],
  [640, 800],
  [641, 800],
  [703, 800],
  [704, 800],
  [705, 800],
  [768, 1024],
  [959, 800],
  [960, 800],
  [961, 800],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
];
if (out) await mkdir(out, { recursive: true });
const layouts = [];
try {
  await verifyRestrictedReading();
  if (product === "cloakyard") await verifyDirectoryReading();
  if (landing.storyHeading) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    await page.goto(base);
    await page.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
    const heading = page.getByRole("heading", { name: landing.storyHeading, exact: true });
    const ready = await heading.evaluate(async (heading) => {
      const block = heading.closest("[data-air-reveal]");
      const veil = block.querySelector(".air-reveal-veil");
      scrollBy({
        top: block.getBoundingClientRect().top - innerHeight * 0.45,
        behavior: "instant",
      });
      // Once the reader reaches the chapter, its text takes priority over a pending wipe.
      for (let frame = 0; frame < 5; frame++) {
        await new Promise(requestAnimationFrame);
        if (!block.dataset.airReveal && getComputedStyle(veil).display === "none") return true;
      }
      return false;
    });
    assert.ok(ready, product + ": the chapter must be legible on a jump to the reading line");
    await page.close();
  }
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({ colorScheme: theme, reducedMotion: "no-preference" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    for (const [width, height] of sizes) {
      await page.goto("about:blank");
      await page.setViewportSize({ width, height });
      await page.goto(base);
      try {
        await page.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
      } catch (error) {
        throw new Error(JSON.stringify({ product, engine, width, height, theme, errors }), {
          cause: error,
        });
      }
      const result = await page.evaluate(async () => {
        const blocks = [...document.querySelectorAll("[data-air-reveal]")];
        const target = blocks.find(
          (block) =>
            block.dataset.airReveal === "pending" &&
            block.getBoundingClientRect().top >= innerHeight,
        );
        const top = target.getBoundingClientRect().top;
        const row = blocks.filter(
          (block) =>
            block.dataset.airReveal === "pending" &&
            Math.abs(block.getBoundingClientRect().top - top) < 1,
        );
        const delays = [];
        const durations = [];
        const record = (event) => {
          const index = row.indexOf(event.target.parentElement);
          if (index < 0 || event.animationName !== "air-landing-wipe") return;
          if (event.type === "animationstart")
            delays[index] = parseFloat(row[index].style.getPropertyValue("--air-reveal-delay"));
          else durations[index] = event.elapsedTime;
        };
        document.addEventListener("animationstart", record, true);
        document.addEventListener("animationend", record, true);
        // Measure gradual-entry choreography while the whole row is below its reading line.
        scrollBy(0, Math.ceil(top - innerHeight + 24));
        const deadline = performance.now() + 4500;
        let combined = false;
        do {
          await new Promise((r) => requestAnimationFrame(r));
          const content = getComputedStyle(target.querySelector(":scope > :not(.air-reveal-veil)"));
          const veil = getComputedStyle(target.querySelector(".air-reveal-veil"), "::before");
          if (content.transform !== "none" && veil.transform !== "none") {
            const y = new DOMMatrix(content.transform).m42;
            combined ||=
              Number(content.opacity) > 0.6 &&
              Number(content.opacity) < 1 &&
              y > 0 &&
              y < 4 &&
              new DOMMatrix(veil.transform).m42 > 0;
          }
        } while (
          performance.now() < deadline &&
          row.some((block) => block.dataset.airReveal !== "")
        );
        document.removeEventListener("animationstart", record, true);
        document.removeEventListener("animationend", record, true);
        return {
          count: blocks.length,
          combined,
          delays,
          durations,
          row: row.length,
          settled: row.every(
            (block) =>
              block.dataset.airReveal === "" &&
              getComputedStyle(block.querySelector(".air-reveal-veil")).display === "none",
          ),
          overflow: document.documentElement.scrollWidth > innerWidth,
        };
      });
      const label = JSON.stringify({ engine, width, height, theme, result });
      assert.equal(result.count, landing.count, label);
      assert.ok(result.combined && result.settled && !result.overflow, label);
      assert.equal(result.durations.length, result.row, label);
      assert.equal(result.delays.length, result.row, label);
      for (let i = 0; i < result.row; i++) {
        assert.ok(Math.abs(result.durations[i] - 0.52) < 0.002, label);
        if (i) assert.ok(Math.abs(result.delays[i] - result.delays[i - 1] - 240) < 2, label);
      }
      layouts.push({ width, height, theme, ...result });
      if (out && [390, 768, 1280, 1440].includes(width))
        await page.screenshot({ path: resolve(out, engine + "-" + width + "-" + theme + ".png") });
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    reducedMotion: "no-preference",
  });
  await page.goto(new URL("#" + landing.hash, base).href);
  await page.locator(landing.linkedBlock).first().waitFor();
  await page.waitForFunction((id) => document.activeElement.id === id, landing.hash);
  assert.ok(
    await page
      .locator(landing.linkedBlock)
      .first()
      .evaluate((block) => block.dataset.airReveal === ""),
  );
  await page.goto(base);
  await page.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
  const arrivals = await page.evaluate(async () => {
    const blocks = [...document.querySelectorAll("[data-air-reveal]")];
    const starts = [];
    const record = (event) => {
      if (event.animationName === "air-landing-wipe")
        starts.push(blocks.indexOf(event.target.parentElement));
    };
    document.addEventListener("animationstart", record, true);
    const expected = blocks.flatMap((block, index) =>
      block.getBoundingClientRect().top >= innerHeight ? [index] : [],
    );
    for (const index of expected) {
      const block = blocks[index];
      if (!block.dataset.airReveal) continue;
      scrollBy({
        top: block.getBoundingClientRect().top - innerHeight + 32,
        behavior: "instant",
      });
      const deadline = performance.now() + 4500;
      while (block.dataset.airReveal && performance.now() < deadline)
        await new Promise((resolve) => requestAnimationFrame(resolve));
    }
    scrollTo({ top: 0, behavior: "instant" });
    document.removeEventListener("animationstart", record, true);
    return { expected, starts: starts.filter((index) => expected.includes(index)) };
  });
  assert.deepEqual(
    arrivals.starts,
    arrivals.expected,
    "Each below-fold block reveals once in order",
  );
  // Keyboard entry starts on a fresh visit. A reload can legitimately
  // restore the scroll position at the last chapter and settle every block.
  await page.goto("about:blank");
  await page.goto(base);
  await page.waitForSelector('[data-air-reveal="pending"]', { state: "attached" });
  const entry = page.locator('[data-air-reveal="pending"]:has(a, button)').last();
  const control = entry.locator("a, button").first();
  const focusedBlock = await entry.elementHandle();
  await control.focus();
  assert.equal(await focusedBlock.getAttribute("data-air-reveal"), "");
  await page.reload();
  await page
    .locator("[data-air-reveal]")
    .last()
    .evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () => ![...document.querySelectorAll("[data-air-reveal]")].some((el) => el.dataset.airReveal),
  );
  assert.equal(await page.locator(".air-reveal-veil:visible").count(), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(new URL(landing.policy, base).href);
  await page.locator("h1:visible").first().waitFor();
  assert.equal(await page.locator("[data-air-reveal]").count(), 0);
  await page.goBack();
  await page.locator("[data-air-reveal]").first().waitFor({ state: "visible" });
  assert.ok(
    await page.evaluate(async () => {
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return [...document.querySelectorAll("[data-air-reveal]")].every((block) => {
        const rect = block.getBoundingClientRect();
        return rect.bottom <= 0 || rect.top >= innerHeight || !block.dataset.airReveal;
      });
    }),
    "Visible blocks should be ready when returning from privacy",
  );
  for (const media of [
    { media: "print" },
    { reducedMotion: "reduce" },
    { forcedColors: "active" },
  ]) {
    await page.emulateMedia(media);
    await page.reload();
    await page.locator("[data-air-reveal]").first().waitFor();
    assert.equal(await page.locator(".air-reveal-veil:visible").count(), 0);
    await page.emulateMedia({
      media: "screen",
      reducedMotion: "no-preference",
      forcedColors: "none",
    });
  }
  const staticPage = await browser.newPage({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: false,
  });
  await staticPage.goto(base);
  const heading = await staticPage.locator("h1").first().boundingBox();
  assert.ok(
    heading && heading.y >= 0 && heading.y < 844,
    `${product}: visible entry without JavaScript`,
  );
  await staticPage.close();
  if (out) await writeFile(resolve(out, engine + ".json"), JSON.stringify(layouts, null, 2) + "\n");
  console.log(
    engine +
      ": " +
      layouts.length +
      " layouts, combined pose, timing, focus, fragments, reduced motion and privacy passed.",
  );
} finally {
  await browser.close();
}
