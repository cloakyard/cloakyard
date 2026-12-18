// AIR_FAMILY_URLS uses test-air-glass-surfaces order. Use only local production builds.
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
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
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const rows = [],
  failures = [];
const viewport = { width: 1280, height: 960 };
const paint = (page) =>
  page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });

async function reachable(control) {
  assert(
    await control.evaluate((el) => {
      const { left, top, width, height } = el.getBoundingClientRect();
      return (
        el === document.activeElement &&
        el.contains(document.elementFromPoint(left + width / 2, top + height / 2))
      );
    }),
    "Focused control obscured: " + (await control.innerText()).trim(),
  );
}

async function checkMenu(page) {
  const menu = page.locator("header details").first();
  const trigger = menu.locator("summary");
  if (!(await trigger.isVisible())) return 0;
  await trigger.press("Enter");
  await paint(page);
  const links = menu.locator("nav a:visible");
  const count = await links.count();
  assert(count > 0, "Empty navigation");
  for (const link of await links.all()) {
    await page.keyboard.press("Tab");
    await paint(page);
    await reachable(link);
  }
  await page.keyboard.press("Escape");
  await paint(page);
  assert(!(await menu.evaluate((el) => el.open)));
  await reachable(trigger);
  return count;
}

const family = resolve(import.meta.dirname, "../..");
async function editor(page, product) {
  const pdf = product === "cloakpdf",
    resume = product === "cloakresume";
  const button = (name) => page.getByRole("button", { name, exact: true });
  const dialog = page.getByRole("dialog").last();
  const more = button("More actions");
  if (resume) {
    await button("Start blank").first().click();
    await page.locator(".resume-editor").waitFor();
  } else {
    const file = pdf
      ? process.env.AIR_PDF_FIXTURE || resolve(family, "cloakpdf/tests/fixtures/demo/multipage.pdf")
      : resolve(family, "cloakimg/scripts/fixtures/orange.webp");
    await page.locator("input[type=file]").first().setInputFiles(file);
    await page.locator(pdf ? 'img[alt="Page 1"]' : "canvas.upper-canvas").waitFor();
  }
  await more.click();
  await dialog.locator(".air-dismiss").first().click({ trial: true });
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  await reachable(more);

  if (pdf) {
    await button("All tools").click();
    await page
      .locator(".editor-mobile-sheet")
      .getByRole("button", { name: "Metadata", exact: true })
      .click();
  } else if (!resume) {
    await button("Open tools").click();
    await page.getByRole("option", { name: "Watermark", exact: true }).click();
  } else if (await button("Profile").isVisible()) await button("Profile").click();

  const field = page
    .locator(
      resume
        ? 'input[name="profile-name"]'
        : pdf
          ? "#metadata-title"
          : '[aria-label="Watermark text"]',
    )
    .first();
  await field.click();
  await field.fill("Zoom proof");
  await paint(page);
  await reachable(field);
  // A button or field can pass a centre hit test while clipped by its scroller.
  const space = await field.evaluate((el) => {
    const box = el.getBoundingClientRect();
    let top = 0,
      bottom = innerHeight;
    for (let node = el.parentElement; node; node = node.parentElement) {
      if (getComputedStyle(node).overflowY === "visible") continue;
      const edge = node.getBoundingClientRect().top + node.clientTop;
      top = Math.max(top, edge);
      bottom = Math.min(bottom, edge + node.clientHeight);
    }
    return {
      field: box.height,
      visible: bottom - top,
      above: Math.round(box.top - top),
      below: Math.round(bottom - box.bottom),
    };
  });
  assert(space.field > 0 && space.above >= 24 && space.below >= 2, JSON.stringify(space));
  return space;
}

async function finish(page, product) {
  const button = (name) => page.getByRole("button", { name, exact: true });
  if (product === "cloakresume") {
    await page.locator(".resume-section-close").click();
    await button("Profile").waitFor();
    return;
  }
  const actions = page.locator(".air-editor-actions:visible");
  const cancel = actions.getByRole("button", { name: "Cancel", exact: true });
  const apply = actions.getByRole("button", { name: "Apply", exact: true });
  for (const control of [cancel, apply]) await control.click({ trial: true });
  const left = await cancel.boundingBox(),
    right = await apply.boundingBox();
  assert(
    left.x + left.width <= right.x && Math.abs(left.y - right.y) < 1,
    "Cancel and Apply must share one row",
  );
  await cancel.click();
  await actions.waitFor({ state: "hidden" });
  await button(product === "cloakpdf" ? "All tools" : "Open tools").click({ trial: true });
  await button("Export").click();
  const dialog = page.getByRole("dialog").last();
  await dialog.getByRole("button", { name: "Download", exact: true }).click({ trial: true });
  await dialog.locator(".air-dismiss").first().click();
  await dialog.waitFor({ state: "hidden" });
}

async function review(context, product, url, route, theme, zoom) {
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const label = [product, route.replaceAll("/", "") || "home", theme, zoom].join("-");
  page.on("pageerror", (error) => failures.push([label, error.message]));
  try {
    await page.emulateMedia({ colorScheme: theme });
    const response = await page.goto(new URL(route, url).href);
    assert(response.ok() || (route === "/404.html" && response.status() === 404));
    await page.locator("main").first().waitFor();
    await paint(page);
    assert.equal(await page.getAttribute("html", "data-air-glass"), product);
    const [w, h, dpr, scale, overflow] = await page.evaluate(() => [
      innerWidth,
      innerHeight,
      devicePixelRatio,
      visualViewport.scale,
      Math.max(0, document.documentElement.scrollWidth - document.documentElement.clientWidth),
    ]);
    // Distinguish browser zoom from pinch zoom, device emulation and CSS scaling.
    assert.deepEqual([w, h, dpr, scale], [viewport.width / zoom, viewport.height / zoom, zoom, 1]);
    if (output && route === "/") await page.screenshot({ path: join(output, label + ".png") });
    assert(overflow <= 1, "Horizontal overflow: " + overflow);
    const links = await checkMenu(page);
    const simpleRecovery = route === "/404.html" && ["cloakpdf", "cloakresume"].includes(product);
    assert.equal(links === 0, simpleRecovery, "Unexpected menu coverage");
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
      ),
    );
    let space;
    if (route === "/" && ["cloakpdf", "cloakimg", "cloakresume"].includes(product)) {
      space = await editor(page, product);
      if (output) await page.screenshot({ path: join(output, label + "-editor.png") });
      await finish(page, product);
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1,
        ),
      );
    }
    rows.push([
      product,
      route,
      theme,
      zoom * 100,
      w,
      h,
      overflow,
      links,
      space?.field,
      space?.visible,
      space?.above,
      space?.below,
    ]);
  } catch (error) {
    failures.push([label, error.message]);
    console.error(label, error.message.slice(0, 160));
    if (output) await page.screenshot({ path: join(output, label + "-error.png") });
  } finally {
    await page.close();
  }
}

// Keep saved drafts, recent documents and editor state out of the next theme.
async function profileReview(zoom, theme) {
  const profile = await mkdtemp(join(tmpdir(), "air-zoom-"));
  try {
    // Chromium stores its default zoom as log base 1.2 in the profile partition.
    await mkdir(join(profile, "Default"));
    await writeFile(
      join(profile, "Default", "Preferences"),
      JSON.stringify({ partition: { default_zoom_level: { x: Math.log(zoom) / Math.log(1.2) } } }),
    );
    const context = await chromium.launchPersistentContext(profile, {
      viewport,
      executablePath: process.env.CHROME_PATH,
      serviceWorkers: "block",
      reducedMotion: "reduce",
      ignoreDefaultArgs: ["--hide-scrollbars"],
    });
    try {
      for (const [i, product] of products.entries()) {
        const routes = ["/", "/privacy/", "/404.html"];
        if (product === "cloaktools")
          routes.push("/install/", "/support/", "/license/", "/source/");
        for (const route of routes) {
          await review(context, product, sites[i], route, theme, zoom);
        }
      }
    } finally {
      await context.close();
    }
  } finally {
    await rm(profile, { recursive: true, force: true });
  }
}
for (const zoom of [2, 4]) {
  for (const theme of ["light", "dark"]) await profileReview(zoom, theme);
}
console.log(rows.length, "layouts", failures.length, "failures");
assert.deepEqual(failures, []);
if (output)
  await writeFile(
    join(output, "web-zoom.csv"),
    "product,route,theme,zoom_percent,css_width,css_height,overflow_px,menu_links_tabbed,editor_field_px,editor_scrollport_px,room_above_px,room_below_px\n" +
      rows.map((r) => r.join(",") + "\n").join(""),
  );
