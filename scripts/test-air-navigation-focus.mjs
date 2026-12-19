// Use the built sites in test-air-family order. Resize the same page and keep real DOM focus.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const names = [
  "cloakyard",
  "cloakpdf",
  "cloakdrop",
  "cloakresume",
  "cloakroll",
  "cloakimg",
  "cloaktools",
];
const sites = process.env.AIR_FAMILY_URLS?.split(",");
assert.equal(sites?.length, names.length, "Provide seven built sites in AIR_FAMILY_URLS");
const subset = process.env.AIR_PRODUCTS?.split(",") ?? names;
assert(subset.length && subset.every((n) => names.includes(n)));
const out = process.env.AIR_EVIDENCE_DIR;
if (out) await mkdir(out, { recursive: true });
const rows = [
  "product,route,appearance,text_px,compact_width,wide_width,first_destination,focus_return,escape,outside_focus",
];
const failures = [];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
async function settled(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))),
  );
}
async function focused(locator) {
  assert.ok(
    await locator.evaluate((el) => el === document.activeElement && el.getClientRects().length > 0),
    "Expected visible focus on " + locator,
  );
}
async function cycle(page, product, path, theme) {
  const dark = theme === "dark";
  const font = dark ? 32 : 16;
  const narrow = dark ? { width: 320, height: 568 } : { width: 390, height: 844 };
  const wide = dark ? { width: 1440, height: 900 } : { width: 1024, height: 768 };
  await page.emulateMedia({ colorScheme: theme, reducedMotion: dark ? "reduce" : "no-preference" });
  await page.setViewportSize(narrow);
  await page.evaluate((size) => {
    document.documentElement.style.fontSize = size + "px";
    window.scrollTo(0, 0);
  }, font);
  const menu = page.locator("header details").first();
  const trigger = menu.locator("summary");
  const closed = async () =>
    assert.equal(await menu.evaluate((el) => el.open), false, "Menu stayed open");
  assert.equal(await trigger.getAttribute("aria-label"), "Menu");
  await trigger.press("Enter");
  await page.keyboard.press("Tab");
  const first = menu.locator("a[href]").first();
  await focused(first);
  const destination = await first.getAttribute("href");
  await page.setViewportSize(wide);
  await settled(page);
  await closed();
  assert.equal(await trigger.isVisible(), false);
  const desktop = page.locator("header a:focus");
  await focused(desktop);
  assert.equal(await desktop.getAttribute("href"), destination);
  assert.equal(
    await desktop.evaluate(
      (el) => !!el.closest("details") || el.classList.contains("air-page-brand"),
    ),
    false,
  );
  if (out && path === "/")
    await page
      .locator("header")
      .first()
      .screenshot({ path: join(out, [product, theme, "wide.png"].join("-")) });
  await page.setViewportSize(narrow);
  await settled(page);
  await focused(trigger);
  await closed();
  if (out && path === "/")
    await page
      .locator("header")
      .first()
      .screenshot({ path: join(out, [product, theme, "compact.png"].join("-")) });
  await page.keyboard.press("Space");
  await page.keyboard.press("Tab");
  await focused(first);
  await page.keyboard.press("Escape");
  await focused(trigger);
  await closed();
  await page.setViewportSize(wide);
  await settled(page);
  await focused(page.locator("header a[href]").first());
  await page.setViewportSize(narrow);
  await settled(page);
  await trigger.tap();
  assert.ok(await menu.evaluate((el) => el.open));
  const outside = page.locator("footer a[href]").first();
  await outside.focus();
  await focused(outside);
  await page.setViewportSize(wide);
  await settled(page);
  await closed();
  await focused(outside);
  rows.push(
    [
      product,
      path,
      theme,
      font,
      narrow.width,
      wide.width,
      destination,
      "Menu",
      "Menu",
      "preserved",
    ].join(","),
  );
}
try {
  for (const [index, product] of names.entries()) {
    if (!subset.includes(product)) continue;
    const page = await browser.newPage({
      hasTouch: true,
      serviceWorkers: "block",
      viewport: { width: 390, height: 844 },
    });
    page.setDefaultTimeout(12000);
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
      Object.defineProperty(navigator, "deviceMemory", { value: undefined });
    });
    page.on("pageerror", (err) => failures.push(product + " " + err.message));
    const routes = ["/", "/privacy/", "/404.html"];
    if (product === "cloaktools") routes.push("/install/", "/support/", "/source/", "/license/");
    for (const path of routes) {
      try {
        const response = await page.goto(new URL(path, sites[index]).href, {
          waitUntil: "domcontentloaded",
        });
        assert.ok(response.ok(), String(response.status()));
        await page.locator("header").first().waitFor();
        // Two standalone recovery pages expose a direct home link instead of a disclosure.
        if (path === "/404.html" && ["cloakpdf", "cloakresume"].includes(product)) {
          assert.equal(await page.locator("header details").count(), 0);
          await page.locator("header a[href]").first().focus();
          await focused(page.locator("header a[href]").first());
          continue;
        }
        await page.locator("header details summary").first().waitFor({ state: "attached" });
        await page.evaluate(() => document.fonts.ready);
        for (const theme of ["light", "dark"]) await cycle(page, product, path, theme);
        console.log(product, path, "passed");
      } catch (err) {
        const msg = [product, path, err.message].join(" ");
        failures.push(msg);
        console.error(msg);
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
assert.deepEqual(failures, []);
if (out) await writeFile(join(out, "navigation-focus.csv"), rows.join("\n") + "\n");
console.log(rows.length - 1, "responsive keyboard and touch cycles passed");
