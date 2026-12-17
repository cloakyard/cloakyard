// Inspect primary actions on the seven built sites. No live sites or app data.
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, sep, extname } from "node:path";
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const root = resolve(process.argv[2] || "..");
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const apps = [
  "cloakyard",
  "cloakpdf",
  "cloakimg",
  "cloakresume",
  "cloakdrop",
  "cloakroll",
  "cloaktools",
];
const types = {
  ".js": "text/javascript",
  ".html": "text/html",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".json": "application/json",
  ".woff2": "font/woff2",
};
const rows = [];
const errors = [];
function light(rgb) {
  const [r, g, b] = rgb
    .match(/\d+/g)
    .map((x) => Number(x) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(fg, bg) {
  const a = light(fg),
    b = light(bg);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}
try {
  for (const app of apps) {
    const repo = resolve(root, app);
    const config = JSON.parse(await readFile(resolve(repo, "artwork/social.json"), "utf8"));
    const dist = resolve(repo, config.dist);
    const page = await browser.newPage({ serviceWorkers: "block", reducedMotion: "reduce" });
    page.setDefaultTimeout(10000);
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", async (route) => {
      const u = new URL(route.request().url());
      if (u.origin !== "https://review.test") return route.abort();
      const path = resolve(
        dist,
        "." + decodeURIComponent(u.pathname) + (u.pathname.endsWith("/") ? "index.html" : ""),
      );
      if (!path.startsWith(dist + sep)) return route.abort();
      try {
        await route.fulfill({
          body: await readFile(path),
          contentType: types[extname(path)] || "application/octet-stream",
        });
      } catch {
        await route.fulfill({ status: 404, body: "" });
      }
    });
    await page.goto("https://review.test/");
    assert.equal(await page.locator("html").getAttribute("data-air-glass"), app);
    const target = page.locator("main .air-button--primary:visible").first();
    await target.waitFor();
    for (const theme of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: theme, forcedColors: "none" });
      // Reset focus left by the previous keyboard pass before capturing the idle face.
      await page.evaluate(() => document.activeElement?.blur());
      for (const [width, height] of [
        [390, 844],
        [820, 1112],
        [1280, 800],
        [1440, 900],
      ]) {
        await page.setViewportSize({ width, height });
        await page.mouse.move(0, 0);
        const measure = () =>
          target.evaluate((el) => {
            const s = getComputedStyle(el),
              r = el.getBoundingClientRect();
            return {
              fill: s.backgroundColor,
              ink: s.color,
              quiet:
                s.backgroundImage === "none" &&
                s.boxShadow.includes("inset") &&
                s.backdropFilter === "none",
              width: r.width,
              height: r.height,
              overflow: el.scrollWidth > el.clientWidth + 1,
            };
          });
        const m = await measure();
        assert(m.quiet && !m.overflow && m.height >= 39.9, JSON.stringify({ app, width, m }));
        let ratio = contrast(m.fill, m.ink);
        if (width === 1280) {
          if (output)
            await target.screenshot({ path: resolve(output, app + "-" + theme + ".png") });
          // PDF's file input owns the full drop area, including its visible Browse face.
          const drop = target
            .locator("xpath=..")
            .filter({ has: page.locator('input[type="file"]') });
          const wrapped = await target.evaluate((e) => e.matches('span[aria-hidden="true"]'));
          if (wrapped) await drop.locator('input[type="file"]').hover();
          else await target.hover();
          const hover = await measure();
          ratio = Math.min(ratio, contrast(hover.fill, hover.ink));
          await page.mouse.down();
          const press = await measure();
          ratio = Math.min(ratio, contrast(press.fill, press.ink));
          assert.equal(press.width, m.width);
          assert.equal(press.height, m.height);
          await page.mouse.move(0, 0);
          await page.mouse.up();
          await page.keyboard.press("Tab");
          await (wrapped ? drop.locator('input[type="file"]') : target).focus();
          assert.notEqual(
            await (wrapped ? drop : target).evaluate((el) => getComputedStyle(el).outlineStyle),
            "none",
          );
        }
        assert(ratio >= 4.5, JSON.stringify({ app, theme, ratio }));
        rows.push({ app, viewportWidth: width, theme, ...m, ratio });
      }
    }
    await page.emulateMedia({ forcedColors: "active" });
    assert.equal(await measureForced(target), "none");
    await page.close();
    console.log(app, rows.at(-8).fill, rows.at(-1).fill);
  }
  for (const theme of ["light", "dark"])
    assert.equal(
      new Set(rows.filter((r) => r.theme === theme).map((r) => r.fill)).size,
      apps.length,
    );
  assert.deepEqual(errors, []);
  console.log(
    rows.length,
    "primary layouts. Lowest tested text to fill contrast",
    Math.min(...rows.map((r) => r.ratio)).toFixed(2),
  );
} finally {
  if (output)
    await writeFile(resolve(output, "actions.json"), JSON.stringify(rows, null, 2) + "\n");
  await browser.close();
}
async function measureForced(target) {
  return target.evaluate((el) => getComputedStyle(el).backgroundImage);
}
