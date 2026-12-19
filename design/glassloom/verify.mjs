import { resolve } from "node:path";
import fs from "node:fs";
import assert from "node:assert/strict";
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const useWebKit = process.env.ENGINE === "webkit";
const root = resolve(process.argv[2] || "review");
const browser = useWebKit
  ? await webkit.launch({ executablePath: process.env.WEBKIT_PATH || undefined })
  : await chromium.launch({
      executablePath: process.env.CHROME_PATH || undefined,
      args: ["--disable-gpu", "--disable-webgl"],
    });
console.log(useWebKit ? "WebKit" : "Chromium", browser.version());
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
  [820, 1180],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [699, 930],
  [700, 930],
  [701, 930],
  [999, 760],
  [1000, 760],
  [1001, 760],
  [1179, 760],
  [1180, 760],
  [1181, 760],
  [850, 459],
  [850, 460],
  [850, 461],
  [850, 559],
  [850, 560],
  [850, 561],
  [390, 370],
];
const observations = [],
  errors = [];
try {
  for (const app of ["CloakIMG", "CloakPDF", "CloakResume"]) {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      hasTouch: true,
      reducedMotion: "reduce",
    });
    page.setDefaultTimeout(5500);
    page.on("pageerror", (e) => errors.push([app, e.message]));
    await page.route("**/*", (route) =>
      route.request().url() === "http://localhost/"
        ? route.fulfill({ path: resolve(root, app + ".html"), contentType: "text/html" })
        : route.abort(),
    );
    for (const theme of ["dark", "light"]) {
      await page.emulateMedia({ colorScheme: theme });
      await page.goto("http://localhost/");
      await page.evaluate(() => document.fonts.ready);
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        await page.evaluate(
          () =>
            new Promise((done) =>
              requestAnimationFrame(() =>
                requestAnimationFrame(() => requestAnimationFrame(() => done())),
              ),
            ),
        );
        const result = await page.evaluate(() => {
          const faults = [];
          const get = (s) => document.querySelector(s);
          const nodes = (s) =>
            [...document.querySelectorAll(s)].filter((n) => n.offsetWidth && n.offsetHeight);
          const box = (el) => el.getBoundingClientRect();
          const hits = (a, b) =>
            a.right > b.left + 1 &&
            a.left < b.right - 1 &&
            a.bottom > b.top + 1 &&
            a.top < b.bottom - 1;
          for (const selector of [
            "header>.pane,.destinations",
            "#app>#rail,#app>.destinations,#app>.inspector,#app>.stage",
          ]) {
            const all = nodes(selector);
            for (const [i, n] of all.entries()) {
              const r = box(n);
              if (
                r.left < -0.5 ||
                r.top < -0.5 ||
                r.right > innerWidth + 0.5 ||
                r.bottom > innerHeight + 0.5
              )
                faults.push("bounds " + n.className);
              if (n.scrollWidth - n.clientWidth > 1)
                faults.push("overflow " + n.className + " " + (n.scrollWidth - n.clientWidth));
              if (all.slice(i + 1).some((m) => hits(r, box(m))))
                faults.push("collision " + n.className);
            }
          }
          for (const el of nodes(".actions,.head,.inspector .body,.shortcuts,.gl-rail"))
            if (el.scrollWidth > el.clientWidth + 2) faults.push("width " + el.className);
          for (const el of nodes("header button,.gl-find,.destinations button,.actions button"))
            if (box(el).width < 43.9 || box(el).height < 43.9)
              faults.push("small " + el.getAttribute("aria-label"));
          const stage = box(get(".stage")),
            form = box(get(".inspector .body"));
          if (stage.height < 44 && innerHeight > 480) faults.push("stage");
          if (form.height < 44) faults.push("form");
          if (!get(".gl-find").offsetWidth) faults.push("picker");
          for (const n of nodes(".paper,.page")) {
            const container = box(n.closest(".viewport")),
              r = box(n);
            if (r.height > container.height + 2 || r.width > container.width + 2)
              faults.push("paper");
          }
          return {
            stage: [Math.round(stage.width), Math.round(stage.height)],
            formHeight: Math.round(form.height),
            faults,
          };
        });
        if (result.faults.length) errors.push([app, theme, width, height, ...result.faults]);
        observations.push({ app, theme, width, height, ...result });
      }
    }
    const act = (id) =>
      page
        .locator('[data-action="' + id + '"]:visible')
        .first()
        .click();
    const first = page.locator(".gl-find");
    for (const [width, height] of [
      [1440, 900],
      [820, 1180],
      [390, 844],
      [844, 390],
      [320, 568],
    ]) {
      await page.setViewportSize({ width, height });
      const tabs = page.locator("[role=tab]");
      if (await tabs.count()) {
        const before = await page.locator("[role=tab][aria-selected=true]").getAttribute("id");
        await tabs.first().focus();
        await page.keyboard.press("ArrowRight");
        assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
        await page.keyboard.press("ArrowLeft");
        assert.equal(await tabs.first().getAttribute("aria-selected"), "true");
        await page.keyboard.press("End");
        assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
        await page.keyboard.press("Home");
        assert.equal(await tabs.first().getAttribute("aria-selected"), "true");
        assert.equal(
          await page.locator("[role=tab][aria-selected=true]").getAttribute("id"),
          before,
        );
        await tabs.last().tap();
        assert.equal(await tabs.last().getAttribute("aria-selected"), "true");
        await tabs.first().tap();
      }
      await first.tap();
      const count = await page.locator(".gl-result:visible").count();
      assert.equal(count, { CloakIMG: 26, CloakPDF: 22, CloakResume: 13 }[app]);
      await page.keyboard.press("Escape");
      assert.ok(await first.evaluate((n) => document.activeElement === n));
      await act("export");
      await page.locator("dialog.sheet[open]").waitFor();
      await page.keyboard.press("Escape");
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    if (app === "CloakIMG") {
      const number = page.locator(".numeric input").first();
      await number.fill("1.2");
      await act("apply");
      await act("undo");
      assert.equal(await number.inputValue(), "0.2");
      await act("redo");
      assert.equal(await number.inputValue(), "1.2");
      await page.locator(".gl-glyph[data-key=crop]").click();
      await act("ratio2");
      await page.setViewportSize({ width: 390, height: 844 });
      assert.equal(await page.locator("[data-action=ratio2]").getAttribute("aria-pressed"), "true");
      await act("cancel");
      await page.locator("#tab-batch").click();
      await page.locator(".recipe").waitFor();
      await act("single");
    } else if (app === "CloakPDF") {
      await page.locator(".gl-glyph[data-key=redact-pdf]").click();
      await act("sample");
      await act("next");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator("#tab-grid").click();
      await page.locator(".paper:visible").first().click();
      assert.equal(await page.locator("#pending").innerText(), "1 pending");
      await act("undo");
      assert.ok(await page.locator("#pending").isHidden());
    } else {
      await page.locator(".field input").first().fill("New sample name");
      await page.setViewportSize({ width: 390, height: 844 });
      await page.locator("#tab-preview").click();
      assert.equal(await page.locator(".page h1").innerText(), "New sample name");
      await page.locator("#tab-edit").click();
      await first.click();
      await page.locator(".gl-result[data-key=experience]").click();
      await first.click();
      await page.locator(".gl-result[data-key=profile]").click();
      assert.equal(await page.locator(".field input").first().inputValue(), "New sample name");
    }
    await page.close();
    console.log(app, "journey completed");
  }
} finally {
  await browser.close();
  if (process.argv[3])
    fs.writeFileSync(process.argv[3], JSON.stringify({ observations, errors }, null, 2));
  console.log(observations.length, "layouts", errors.length, "issues", errors.slice(0, 24));
}
assert.equal(errors.length, 0);
