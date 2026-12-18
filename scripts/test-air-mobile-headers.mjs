// Use the seven production sites in test-air-family order. Only local
// fixtures enter the editors. Run the menu motion and inset suites separately.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";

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
const sites =
  process.env.AIR_FAMILY_URLS?.split(",") ??
  products.map((_, i) => "http://127.0.0.1:" + (8470 + i));
assert.equal(sites.length, products.length);
const family = resolve(import.meta.dirname, "../..");
const fixtures = {
  cloakpdf:
    process.env.AIR_PDF_FIXTURE || resolve(family, "cloakpdf/tests/fixtures/demo/multipage.pdf"),
  cloakimg: resolve(family, "cloakimg/scripts/fixtures/orange.webp"),
  cloakresume: null,
};
const out = process.env.AIR_EVIDENCE_DIR;
if (out) await mkdir(out, { recursive: true });
const rows = [];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const settle = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });

async function measure(page, product, view, theme, width) {
  await settle(page);
  const menu = view !== "editor";
  const header = page
    .locator(menu ? ".air-page-header" : "header.air-editor-header--compact")
    .first();
  await header.waitFor();
  const result = await header.evaluate((el) => {
    const bar = el.getBoundingClientRect();
    const mark = el.querySelector("img").getBoundingClientRect();
    const targets = [...el.querySelectorAll("[data-air-header-action]")]
      .filter((n) => n.getClientRects().length)
      .map((n) => {
        const r = n.getBoundingClientRect(),
          face = getComputedStyle(n, "::before"),
          glyph = n.querySelector("svg").getBoundingClientRect();
        return {
          role: n.dataset.airHeaderAction,
          x: r.x,
          y: r.y,
          width: r.width,
          height: r.height,
          face: [parseFloat(face.width), parseFloat(face.height)],
          symbol: glyph.width,
          hit: n.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)),
        };
      });
    return {
      height: bar.height,
      markWidth: mark.width,
      markY: mark.top + mark.height / 2,
      markX: mark.left,
      targets,
    };
  });
  const key = [product, view, theme, width].join("-");
  if (out)
    await page.screenshot({
      path: join(out, key + ".png"),
      clip: { x: 0, y: 0, width, height: Math.ceil(result.height) + 10 },
    });
  const { targets } = result;
  assert.equal(result.height, 64, key);
  assert.equal(result.markWidth, 36, key);
  assert.equal(result.markY, 32, key);
  assert.equal(result.markX, 16, key);
  assert.deepEqual(
    targets.map((t) => t.role),
    menu ? ["menu"] : ["export", "more"],
    key,
  );
  for (const [i, t] of targets.entries()) {
    assert.deepEqual(
      [t.width, t.height, ...t.face, t.symbol],
      [44, 44, 36, 36, menu ? 20 : 18],
      key,
    );
    assert(t.hit, key + " " + t.role);
    assert.equal(t.y + 22, result.markY, key);
    assert.equal(width - t.x - 22, 34 + (targets.length - 1 - i) * 48, key);
  }
  rows.push([
    product,
    view,
    theme,
    width,
    result.height,
    result.markX,
    targets.map((t) => t.role).join("+"),
    targets.at(-1).x + 22,
  ]);
}

async function editor(page, product) {
  if (product === "cloakresume") {
    await page.getByRole("button", { name: "Start blank", exact: true }).first().click();
    await page.locator(".resume-editor").waitFor();
  } else {
    await page.locator("input[type=file]").first().setInputFiles(fixtures[product]);
    await page
      .locator(product === "cloakpdf" ? 'img[alt="Page 1"]' : "canvas.upper-canvas")
      .waitFor();
  }
}
try {
  for (const [i, product] of products.entries()) {
    const page = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    try {
      await page.goto(sites[i]);
      const menu = page.locator(".air-page-header details").first(),
        trigger = menu.locator("summary");
      await trigger.waitFor();
      for (const theme of ["light", "dark"]) {
        await page.emulateMedia({ colorScheme: theme });
        for (const width of [320, 390, 430]) {
          await page.setViewportSize({ width, height: 844 });
          // Mobile Chromium can keep :active briefly after tap has returned.
          await page.locator('[data-air-header-action="menu"]:active').waitFor({ state: "hidden" });
          await measure(page, product, "home", theme, width);
          const box = await trigger.boundingBox();
          await trigger.tap();
          assert(await menu.evaluate((n) => n.open));
          assert.deepEqual(await trigger.boundingBox(), box, "Menu moved on opening");
          if (out && width === 390) {
            const expanded = await page.locator(".air-page-header").first().boundingBox();
            await page.screenshot({
              path: join(out, product + "-menu-" + theme + ".png"),
              clip: { x: 0, y: 0, width, height: Math.ceil(expanded.height) },
            });
          }
          await trigger.tap();
          assert(!(await menu.evaluate((n) => n.open)));
        }
      }
      if (product in fixtures) {
        await page.setViewportSize({ width: 390, height: 844 });
        await editor(page, product);
        for (const theme of ["light", "dark"]) {
          await page.emulateMedia({ colorScheme: theme });
          for (const [width, height] of [
            [320, 568],
            [390, 844],
            [430, 932],
            [568, 320],
            [768, 1024],
          ]) {
            await page.setViewportSize({ width, height });
            await measure(page, product, "editor", theme, width);
          }
        }
      }
      assert.deepEqual(errors, []);
      console.log(product, rows.length, "headers checked");
    } finally {
      await page.close();
    }
  }
  if (out)
    await writeFile(
      join(out, "headers.csv"),
      "product,view,theme,width,height,mark_left,actions,trailing_centre_x\n" +
        rows.map((row) => row.join(",") + "\n").join(""),
    );
} finally {
  await browser.close();
}
