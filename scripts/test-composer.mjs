/** Exercise the local study directly from disk, including Finder's file URL path. */
import assert from "node:assert/strict";
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const url = new URL("../artwork/icon-composer/index.html#artwork", import.meta.url).href;
for (const engine of [chromium, webkit]) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, hasTouch: true });
    page.setDefaultTimeout(6500);
    const errors = [];
    const sheets = [];
    page.on("request", (r) => {
      if (r.url().includes("-motion-")) sheets.push(r.url());
    });
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("requestfailed", (r) => errors.push(r.url()));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
      Object.defineProperty(navigator, "deviceMemory", { value: undefined });
    });
    await page.goto(url);
    const all = page.locator(".scenes .air-artwork");
    const ready = ".scenes button[aria-disabled=false]";
    const drop = page.getByRole("button", { name: "Replay CloakDrop animation" });
    const playing = ".scenes .parts";
    assert.equal(await all.count(), 7);
    for (const theme of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: theme });
      await page.waitForFunction((t) => document.documentElement.dataset.airTheme === t, theme);
      await page.locator(".scenes").scrollIntoViewIfNeeded();
      await page.waitForFunction((s) => document.querySelectorAll(s).length === 7, ready);
      await all.evaluateAll(async (roots) =>
        Promise.all(roots.map((r) => r.querySelector("img").decode())),
      );
      const still = await page.locator(".scenes").screenshot();
      if (theme === "light") assert.deepEqual(sheets, [], "Replay assets loaded at rest");
      await all.evaluateAll((roots) => roots.forEach((r) => r.querySelector("button").click()));
      await page.waitForFunction((s) => document.querySelectorAll(s).length === 7, playing);
      const runs = await all.evaluateAll((roots) =>
        roots.map((r) => {
          const button = r.querySelector("button");
          const original = r.querySelector(".parts");
          button.click();
          return (
            button.tabIndex === -1 &&
            button.getAttribute("aria-disabled") === "true" &&
            r.querySelector(".parts") === original &&
            r.getAnimations({ subtree: true }).length > 1
          );
        }),
      );
      assert.ok(runs.every(Boolean));
      // No change in shadows or silhouette before the first movement.
      await all.evaluateAll((roots) => {
        for (const root of roots) {
          for (const animation of root.getAnimations({ subtree: true })) {
            animation.pause();
            animation.currentTime = 0;
          }
        }
      });
      const first = await page.locator(".scenes").screenshot();
      assert.ok(first.equals(still), "Replay must start on the original still");
      const samples = await all.evaluateAll((roots) =>
        roots.map((root) => {
          const sheet = root.querySelector(".parts img");
          const project = root.closest("[data-project]").dataset.project;
          const { columns, rows, frames, duration } = window.composerMotion[project];
          const [animation] = sheet.getAnimations();
          // Seek across a row boundary. A smooth transition between these
          // tiles would flash unrelated frames during playback.
          const saved = animation.currentTime;
          const { delay } = animation.effect.getTiming();
          const valid = [columns - 1, columns, frames - 2].every((frame) => {
            animation.currentTime = delay + ((frame + 0.5) * duration) / (frames - 1);
            const matrix = new DOMMatrix(getComputedStyle(sheet).transform);
            const { width, height } = sheet.getBoundingClientRect();
            return (
              Math.abs(matrix.e + (frame % columns) * (width / columns)) < 0.1 &&
              Math.abs(matrix.f + Math.floor(frame / columns) * (height / rows)) < 0.1
            );
          });
          animation.currentTime = saved;
          for (const run of root.getAnimations({ subtree: true })) run.play();
          return (
            valid &&
            sheet.src.endsWith("-motion-" + document.documentElement.dataset.airTheme + ".webp")
          );
        }),
      );
      assert.ok(samples.every(Boolean), "Replay must display complete native frames");
      await page.waitForFunction((s) => document.querySelectorAll(s).length === 7, ready);
      assert.equal(await page.locator(playing).count(), 0);
      assert.deepEqual(await page.locator(".scenes").screenshot(), still);
    }
    await drop.focus();
    await page.keyboard.press("Enter");
    await page.locator(playing).waitFor();
    assert.ok(await drop.evaluate((b) => b === document.activeElement));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.locator('[data-project^="CloakDrop"] [data-art-state="offscreen"]').waitFor();
    assert.ok(
      await page
        .locator(playing)
        .evaluate((p) => p.getAnimations({ subtree: true }).every((a) => a.playState === "paused")),
    );
    await drop.scrollIntoViewIfNeeded();
    await page.locator(playing).waitFor({ state: "detached" });
    await drop.tap();
    await page.locator(playing).waitFor();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator(playing).waitFor({ state: "detached" });
    assert.equal(await page.locator(".scenes button:visible").count(), 0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await drop.tap();
    await page.locator(playing).waitFor();
    await page.emulateMedia({ colorScheme: "light" });
    await page.locator(playing).waitFor({ state: "detached" });
    assert.ok(
      (await page.locator('[data-project^="CloakDrop"] img').getAttribute("src")).endsWith(
        "-light.webp",
      ),
    );
    assert.deepEqual(errors, []);
    console.log(
      engine.name(),
      "7 scenes × 2 themes, settled pixels, replay guards, keyboard, touch, suspension and preference changes passed",
    );
  } finally {
    await browser.close();
  }
}
