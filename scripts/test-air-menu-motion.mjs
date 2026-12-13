/** Run against the same seven built origins, in the same order, as test-air-presence.mjs. */
import assert from "node:assert/strict";
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const sites =
  process.env.AIR_FAMILY_URLS?.split(",") ??
  Array.from({ length: 7 }, (_, i) => "http://127.0.0.1:" + (8470 + i));
assert.equal(sites.length, 7);

// Sample the actual layout, since a fade can conceal an instantaneous height jump.
// Engines don't consistently expose pseudo-element transitions via getAnimations().
async function exercise(menu) {
  const summary = menu.querySelector("summary");
  const link = menu.querySelector("nav a");
  const frame = () => new Promise(requestAnimationFrame);
  const height = () => menu.getBoundingClientRect().height;
  const opacity = () => Number(getComputedStyle(menu, "::details-content").opacity);
  const toggle = async () => {
    const from = height();
    summary.click();
    const start = performance.now();
    const samples = [];
    do {
      await frame();
      samples.push(height());
    } while (opacity() !== Number(menu.open) && performance.now() - start < 1000);
    const to = height();
    const between = samples.filter((h) => h > Math.min(from, to) + 1 && h < Math.max(from, to) - 1);
    if (!between.length || opacity() !== Number(menu.open))
      throw Error("Abrupt disclosure: " + [from, ...samples]);
    return to;
  };
  await document.fonts.ready;
  await frame();
  const initiallyOpen = menu.open;
  const initial = height();
  const other = await toggle();
  const back = await toggle();
  if (Math.abs(initial - back) > 1 || (initiallyOpen ? initial <= other : initial >= other))
    throw Error("Disclosure did not return to its original size");
  summary.click();
  await frame();
  await frame();
  const before = height();
  summary.click();
  if (Math.abs(height() - before) > 1) throw Error("Reversing jumped");
  if (!menu.open && getComputedStyle(link).pointerEvents !== "none")
    throw Error("Exiting link accepts taps");
  await new Promise((resolve) => setTimeout(resolve, 250));
  if (menu.open !== initiallyOpen || Math.abs(height() - initial) > 1)
    throw Error("Reversal failed");
  if (document.documentElement.scrollWidth > innerWidth + 1) throw Error("Horizontal overflow");
}
let count = 0;
const engines = process.env.AIR_BROWSER
  ? [{ chromium, webkit }[process.env.AIR_BROWSER]]
  : [chromium, webkit];
for (const engine of engines) {
  const browser = await engine.launch(
    engine === chromium ? { executablePath: process.env.CHROME_PATH } : {},
  );
  try {
    for (const [i, url] of sites.entries()) {
      const page = await browser.newPage({
        viewport: { width: 390, height: 844 },
        hasTouch: true,
        isMobile: true,
        serviceWorkers: "block",
      });
      page.setDefaultTimeout(6000);
      try {
        await page.goto(url);
        const header = page.locator("header details").first();
        await header.waitFor();
        await header.evaluate(exercise);
        const trigger = header.locator("summary");
        await trigger.focus();
        await page.keyboard.press("Enter");
        await page.keyboard.press(engine === webkit ? "Alt+Tab" : "Tab");
        assert(
          await header.evaluate((menu) => {
            const style = getComputedStyle(menu, "::details-content");
            return (
              document.activeElement === menu.querySelector("nav a") &&
              style.overflow === "visible" &&
              style.opacity === "1"
            );
          }),
          "Keyboard focus hidden by the reveal",
        );
        await page.keyboard.press("Escape");
        assert(await trigger.evaluate((node) => node === document.activeElement));
        await trigger.tap();
        const section = header.locator('nav a[href^="#"]').first();
        const hash = await section.getAttribute("href");
        await section.tap();
        await page.waitForFunction((hash) => location.hash === hash, hash);
        // A native scroll may take longer than the menu transition. The URL
        // changes at the start, so measure the destination after arrival.
        await page.locator(hash).evaluate(async (target) => {
          const until = performance.now() + 3000;
          let previous;
          let stable = 0;
          while (performance.now() < until) {
            await new Promise(requestAnimationFrame);
            const top = target.getBoundingClientRect().top;
            stable = top === previous && top >= -1 && top < 100 ? stable + 1 : 0;
            if (stable >= 2) return;
            previous = top;
          }
          throw Error("Unsettled destination " + target.id + " at " + previous);
        });
        assert.equal(await header.getAttribute("open"), null);
        await page.evaluate(() => scrollTo(0, 0));
        for (const mode of [
          { reducedMotion: "reduce", forcedColors: "none" },
          ...(engine === chromium
            ? [{ reducedMotion: "no-preference", forcedColors: "active" }]
            : []),
        ]) {
          await page.emulateMedia(mode);
          const immediate = await header.evaluate((menu) => {
            const summary = menu.querySelector("summary");
            const heights = [menu.offsetHeight];
            summary.click();
            heights.push(menu.offsetHeight);
            summary.click();
            heights.push(menu.offsetHeight);
            return heights;
          });
          assert(
            immediate[0] === immediate[2] && immediate[1] > immediate[0],
            "Delayed disclosure " + JSON.stringify(mode),
          );
        }
        count++;
        await page.emulateMedia({
          reducedMotion: "no-preference",
          forcedColors: "none",
          colorScheme: "dark",
        });
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.evaluate(() => {
          document.documentElement.style.fontSize = "32px";
        });
        await header.waitFor();
        await header.evaluate(exercise);
        count++;
        for (const route of i === 6
          ? ["/privacy/", "/support/", "/source/", "/install/"]
          : ["/privacy/"]) {
          await page.goto(new URL(route, url).href);
          const contents = page.locator("details.air-contents");
          for (const width of [390, 1280]) {
            await page.setViewportSize({ width, height: 844 });
            await contents.evaluate(exercise);
            count++;
          }
        }
        console.log(engine.name(), url, "passed");
      } catch (error) {
        throw new Error(engine.name() + " " + page.url(), { cause: error });
      } finally {
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
}
console.log(count, "navigation layouts passed");
