// Exercise the built pages at the same origins and in the same order as test-air-family.
// The server serves the shipped 404 document directly. Hosting rewrites are a separate check.
import assert from "node:assert/strict";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import views from "../docs/air/evidence/air-glass/views.json" with { type: "json" };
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
const urls = process.env.AIR_FAMILY_URLS?.split(",");
assert.equal(urls?.length, names.length, "Provide seven built sites in AIR_FAMILY_URLS");
const out = process.env.AIR_EVIDENCE_DIR;
assert(out, "Set AIR_EVIDENCE_DIR");
await mkdir(out, { recursive: true });
const failures = [];
const subset = process.env.AIR_PRODUCTS?.split(",") ?? names;
assert(subset.length && subset.every((n) => names.includes(n)));
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

// The scroll-linked artwork measures the native fragment destination. The
// first button must own its logo when the browser reaches that destination.
async function directoryJumps(origin, log) {
  const page = await browser.newPage({
    hasTouch: true,
    reducedMotion: "no-preference",
    serviceWorkers: "block",
  });
  page.on("pageerror", (e) => log.errors.push(e.message));
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "hardwareConcurrency", { value: 4 });
    Object.defineProperty(navigator, "deviceMemory", { value: undefined });
  });
  log.jumps = [];
  try {
    for (const theme of ["light", "dark"]) {
      await page.emulateMedia({ colorScheme: theme });
      for (const [width, height] of [
        [320, 568],
        [390, 844],
        [430, 932],
        [768, 1024],
        [844, 390],
        [1280, 720],
        [1440, 900],
      ]) {
        await page.setViewportSize({ width, height });
        await page.goto(origin);
        await page.locator(".paper-transit-layer").waitFor({ state: "attached" });
        const metrics = await page.evaluate(async () => {
          await document.fonts.ready;
          const frame = () => new Promise(requestAnimationFrame);
          const directory = document.querySelector("#tools");
          const first = directory.querySelector("[data-paper-slot]");
          const image = first.querySelector("img");
          await image.decode();
          await frame();
          directory.scrollIntoView({ block: "start", behavior: "instant" });
          await frame();
          await frame();
          const bounds = image.getBoundingClientRect();
          return {
            padding: getComputedStyle(document.documentElement).scrollPaddingTop,
            top: directory.getBoundingClientRect().top,
            docked:
              !first.hasAttribute("data-paper-away") &&
              !image.hasAttribute("data-paper-travelling"),
            inView: bounds.top >= 0 && bounds.bottom <= innerHeight && bounds.height > 0,
          };
        });
        log.jumps.push({ width, height, theme, ...metrics });
        assert(
          metrics.docked && metrics.inView,
          "First web app at #tools " + JSON.stringify(log.jumps.at(-1)),
        );
      }
    }
  } finally {
    await page.close();
  }
}
async function check(page, route, js) {
  await page.locator("main h1").first().waitFor();
  const proof = await page.evaluate(
    async ([path, scripted]) => {
      await document.fonts.ready;
      if (scripted)
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
      const q = (s) => document.querySelector(s);
      const visible = (e) =>
        e?.checkVisibility({ visibilityProperty: true }) && !e.closest("details:not([open]) nav");
      const links = [...document.links].filter(visible);
      const problems = [];
      if (document.documentElement.scrollWidth > innerWidth + 1) problems.push("page overflow");
      for (const a of links) {
        if (
          !a.innerText.trim() &&
          !a.getAttribute("aria-label") &&
          !a.querySelector("img[alt]")?.alt &&
          !a.getAttribute("aria-labelledby")
        )
          problems.push("unnamed link " + a.getAttribute("href"));
        if (
          a.getAttribute("href")?.startsWith("#") &&
          a.hash &&
          !document.getElementById(decodeURIComponent(a.hash.slice(1)))
        )
          problems.push("missing " + a.hash);
      }
      if (!visible(q(".air-page-header")) || !visible(q("main h1")) || !visible(q("footer")))
        problems.push("missing shell");
      if (path === "/privacy/" && !q(".air-contents nav a[href^='#']"))
        problems.push("missing contents");
      if (path === "/404.html" && !q('main a[href="/"]')) problems.push("missing return");
      const h = q("main h1").getBoundingClientRect();
      if (h.left < -1 || h.right > innerWidth + 1 || h.width === 0)
        problems.push("heading outside page");
      return { path, heading: q("main h1").innerText.trim(), links: links.length, problems };
    },
    [route, js],
  );
  assert.deepEqual(proof.problems, [], route + " " + proof.problems.join(", "));
  return proof;
}
async function exercise(page, product) {
  const menu = page.locator(".air-page-header details").first();
  const trigger = menu.locator("summary").first();
  assert(await trigger.isVisible(), "compact menu");
  await trigger.focus();
  await page.keyboard.press("Enter");
  await menu.locator("a").first().waitFor();
  await page.keyboard.press("Tab");
  assert(
    await menu.evaluate((el) => el.querySelector("a") === document.activeElement),
    "first link",
  );
  await page.keyboard.press("Escape");
  assert(
    await menu.evaluate((el) => !el.open && el.querySelector("summary") === document.activeElement),
    "dismiss and return",
  );
  await trigger.tap();
  await menu.locator("a").first().waitFor();
  await trigger.tap();
  assert(await menu.evaluate((el) => !el.open), "touch dismissal");
  const art = await page.evaluate(() => ({
    cards: document.querySelectorAll(".tool-entry a.tool-name").length,
    anchors: [...document.querySelectorAll("main a[href^='#']")].map((el) => el.hash),
    reveals: document.querySelectorAll("[data-air-reveal]").length,
    release: document.querySelector("#download a.air-button--primary")?.getAttribute("href"),
  }));
  if (product === "cloakyard") {
    assert(art.cards >= 6 && art.anchors.includes("#tools") && art.anchors.includes("#principles"));
    await page.locator('main a[href="#tools"]').first().click();
    await page.waitForURL("**/#tools");
    await page.locator(".experiment-link a").first().scrollIntoViewIfNeeded();
  }
  if (product === "cloakdrop" || product === "cloakroll") {
    assert(
      art.release?.startsWith("https://github.com/cloakyard/" + product + "/releases"),
      "release destination " + art.release,
    );
    const brand = page.locator(".air-page-header .air-page-brand");
    const title = product === "cloakdrop" ? "CloakDrop" : "CloakRoll";
    assert.equal(await brand.getAttribute("aria-label"), title + " home");
    assert.equal(await brand.getAttribute("href"), "/");
    const glyphs = page.locator('a svg[viewBox="0 0 24 24"],summary svg[viewBox="0 0 24 24"]');
    assert((await glyphs.count()) > 0);
    assert(
      await glyphs.evaluateAll((icons) =>
        icons.every((icon) => icon.getAttribute("aria-hidden") === "true" && icon.tabIndex < 0),
      ),
    );
    await menu.locator("summary").tap();
    await menu.locator('a[href="#download"]').first().tap();
    await page.waitForURL("**/#download");
    await page.waitForFunction(() => !document.querySelector(".air-page-header details").open);
    await page.locator("#download h2").scrollIntoViewIfNeeded();
    if (product === "cloakdrop") {
      assert.equal(await page.locator("#download ol li").count(), 3);
      await page.locator("#provenance").scrollIntoViewIfNeeded();
      const shot = page.locator('img[src="/hero.png"]');
      await shot.scrollIntoViewIfNeeded();
      assert(
        await shot.evaluate(async (img) => {
          await img.decode();
          return (
            img.naturalWidth === Number(img.getAttribute("width")) &&
            img.naturalHeight === Number(img.getAttribute("height"))
          );
        }),
        "screenshot intrinsic geometry",
      );
      const receipt = page.locator("#verification details.digest-disclosure");
      assert.equal(await receipt.count(), 1);
      const summary = receipt.locator("summary");
      await summary.focus();
      await page.keyboard.press("Enter");
      assert(await receipt.evaluate((el) => el.open));
      const hashes = await receipt.locator("code").allTextContents();
      assert.equal(hashes.length, 2);
      assert.match(hashes[0], /^[a-f0-9]{64}$/);
      assert.equal(hashes[0], hashes[1]);
      const fragment = hashes[0].slice(0, 4) + "…" + hashes[0].slice(-4);
      assert.deepEqual(await page.locator(".checksum-proof .digest").allTextContents(), [
        fragment,
        fragment,
      ]);
      assert(
        await page
          .locator(".checksum-proof path")
          .first()
          .evaluate((path) => path.getTotalLength() > 0),
      );
      await page.keyboard.press("Enter");
      assert(await receipt.evaluate((el) => !el.open));
    }
  }
  return art;
}
try {
  for (const product of subset) {
    assert(views.products[product]);
    const origin = urls[names.indexOf(product)];
    const log = { product, pages: [], errors: [] };
    try {
      for (const js of [true, false]) {
        const page = await browser.newPage({
          hasTouch: true,
          javaScriptEnabled: js,
          reducedMotion: "reduce",
          viewport: { width: 390, height: 844 },
          serviceWorkers: "block",
        });
        page.setDefaultTimeout(20000);
        page.on("pageerror", (e) => log.errors.push(e.message));
        try {
          for (const route of ["/", "/privacy/", "/404.html"]) {
            await page.setViewportSize({ width: 390, height: 844 });
            await page.emulateMedia({ colorScheme: "light", forcedColors: "none" });
            const res = await page.goto(new URL(route, origin).href);
            assert.equal(res.status(), 200);
            if (!js && route === "/") {
              const h = page.locator("main h1").first();
              await h.waitFor();
              assert((await h.innerText()).trim().length > 0);
              assert((await page.locator("main a[href]").count()) > 0);
              log.fallback = await h.innerText();
              continue;
            }
            if (js && route === "/") {
              await page.locator(".air-page-header").first().waitFor();
              log.home = await exercise(page, product);
              await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
            }
            const sizes = js
              ? [
                  [390, 844, 16, "light"],
                  [320, 568, 32, "dark"],
                  [844, 390, 16, "dark"],
                  [768, 1024, 16, "dark"],
                  [1280, 720, 16, "light"],
                  [1440, 900, 16, "dark"],
                  [390, 844, 16, "forced"],
                ]
              : [[390, 844, 16, "dark"]];
            for (const [width, height, root, theme] of sizes) {
              await page.setViewportSize({ width, height });
              await page.emulateMedia({
                colorScheme: theme === "dark" ? "dark" : "light",
                forcedColors: theme === "forced" ? "active" : "none",
              });
              if (js)
                await page.evaluate(
                  (size) => (document.documentElement.style.fontSize = size + "px"),
                  root,
                );
              const data = await check(page, route, js);
              if (["cloakdrop", "cloakroll"].includes(product) && theme !== "forced") {
                const mark = page.locator(".air-page-header .air-page-brand img");
                await page.waitForFunction(
                  (src) =>
                    document
                      .querySelector(".air-page-header .air-page-brand img")
                      .currentSrc.endsWith(src),
                  product + "-" + theme + ".webp",
                );
                assert(
                  await mark.evaluate(async (img) => {
                    await img.decode();
                    return img.alt === "" && img.naturalWidth > 0;
                  }),
                );
              }
              log.pages.push({ ...data, js, width, height, root, theme });
              if (
                js &&
                route === "/" &&
                [390, 768, 1280, 1440].includes(width) &&
                theme !== "forced"
              )
                await page.screenshot({
                  path: join(out, product + "-" + width + ".jpg"),
                  type: "jpeg",
                  quality: 88,
                });
            }
            if (route === "/privacy/") {
              const target = page.locator(".air-contents nav a").first();
              if (!(await target.isVisible()))
                await page.locator(".air-contents summary").first().click();
              const hash = await target.getAttribute("href");
              await target.click();
              await page.waitForURL((url) => url.hash === hash);
              assert(await page.locator(hash).first().isVisible());
            }
            if (route === "/404.html") {
              await page.locator('main a[href="/"]').first().click();
              await page.waitForURL((url) => url.pathname === "/");
              await page.locator("main h1").first().waitFor();
            }
          }
        } finally {
          await page.close();
        }
      }
      if (product === "cloakyard") await directoryJumps(origin, log);
      assert.deepEqual(log.errors, []);
      console.log(product, log.pages.length, "layouts, navigation, policy, recovery passed");
    } catch (e) {
      failures.push([product, e.message]);
      log.failure = String(e);
      console.log(product, log.pages.length, "FAILED", e.message.slice(0, 230));
    } finally {
      await writeFile(join(out, product + ".json"), JSON.stringify(log, null, 2) + "\n");
    }
  }
} finally {
  await browser.close();
}
assert.deepEqual(failures, []);
