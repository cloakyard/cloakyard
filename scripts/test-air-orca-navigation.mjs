// Run with Orca already active on an isolated Linux display, logging debug output
// to AIR_ORCA_LOG. Capture only announcements for these local test actions.
import assert from "node:assert/strict";
import { open, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const products = [
  "cloakyard",
  "cloakpdf",
  "cloakdrop",
  "cloakresume",
  "cloakroll",
  "cloakimg",
  "cloaktools",
];
const sites = process.env.AIR_FAMILY_URLS?.split(",");
assert.equal(sites?.length, products.length);
const log = await open(process.env.AIR_ORCA_LOG, "r");
const results = [];
const browser = await chromium.launch({
  headless: false,
  executablePath: process.env.CHROME_PATH,
  args: ["--force-renderer-accessibility"],
});
async function listen(action, expected) {
  const offset = (await log.stat()).size;
  await action();
  const limit = Date.now() + 25000;
  let last = [];
  while (Date.now() < limit) {
    await delay(175);
    const size = (await log.stat()).size - offset;
    if (size <= 0) continue;
    const { buffer, bytesRead } = await log.read(Buffer.alloc(size), 0, size, offset);
    const lines = buffer.toString("utf8", 0, bytesRead).split("\n");
    last = lines.flatMap((line) => line.match(/SPEECH OUTPUT: '(.+?)' (?:\{|\[)/)?.slice(1) ?? []);
    const match = last.find(expected);
    if (match) return match;
  }
  throw new Error(
    "Expected announcement absent. Recent messages: " + JSON.stringify(last.slice(-5)),
  );
}
try {
  for (const [i, product] of products.entries()) {
    if (process.env.AIR_PRODUCTS && !process.env.AIR_PRODUCTS.split(",").includes(product))
      continue;
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 }),
    );
    try {
      await listen(
        () => page.goto(sites[i], { waitUntil: "domcontentloaded" }),
        (text) => text.startsWith("Finished loading "),
      );
      const trigger = page.locator("header details summary").first();
      await trigger.waitFor();
      await page.bringToFront();
      await delay(700);
      const collapsed = (text) => /Menu .*collapsed/i.test(text);
      await trigger.focus();
      const expand = await listen(
        () => page.keyboard.press("Enter"),
        (text) => /\bexpanded\b/i.test(text),
      );
      const link = page.locator("header details a").first();
      const label = await link.evaluate(
        (el) => el.getAttribute("aria-label") || el.innerText.trim(),
      );
      const destination = await listen(
        () => page.keyboard.press("Tab"),
        (text) => text.includes(label) && /link/i.test(text),
      );
      const escape = await listen(() => page.keyboard.press("Escape"), collapsed);
      assert.ok(
        await trigger.evaluate(
          (el) => el === document.activeElement && !el.closest("details").open,
        ),
      );
      results.push({ product, expand, destination, escape });
      console.log(product, expand, destination, escape);
    } catch (error) {
      console.error(product, error.message);
      process.exitCode = 1;
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
  await log.close();
}
assert.ok(results.length);
if (process.env.AIR_EVIDENCE_DIR) {
  await mkdir(process.env.AIR_EVIDENCE_DIR, { recursive: true });
  await writeFile(
    join(process.env.AIR_EVIDENCE_DIR, "orca-navigation.json"),
    JSON.stringify(results, null, 2) + "\n",
  );
}
