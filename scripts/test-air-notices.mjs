/** Compare actual built PWA notices, driven by real disposable waiting workers. */
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
const base = resolve(import.meta.dirname, "../..");
const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE || "puppeteer-core");
const { default: sharp } = await import(process.env.SHARP_MODULE || "sharp");
const out = process.env.AIR_EVIDENCE_DIR || "/tmp/air-family-notices";
await mkdir(out, { recursive: true });
const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];
const rows = [],
  captures = [],
  errors = [];
const browser = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  headless: true,
  // Avoid GPU-dependent SVG antialiasing noise in exact cross-app captures.
  args: ["--disable-gpu"],
});
const servers = [];
async function serve(app) {
  const root = resolve(base, app, "dist"),
    state = { version: 1, hold: false };
  const server = createServer(async (request, response) => {
    const path = new URL(request.url, "http://localhost").pathname;
    response.setHeader("Cache-Control", "no-store");
    if (path === "/sw.js") {
      response.setHeader("Content-Type", "text/javascript");
      response.end(`// Notice fixture ${state.version}
        let finish, cacheReady;
        const activation = new Promise(resolve => { finish = resolve; });
        const firstCache = new Promise(resolve => { cacheReady = resolve; });
        self.addEventListener("install", event => {
          if (!self.registration.active) event.waitUntil(firstCache);
        });
        self.addEventListener("activate", event => {
          event.waitUntil(${state.hold ? "activation.then(() => self.clients.claim())" : "self.clients.claim()"});
        });
        self.addEventListener("message", event => {
          if (event.data?.type === "CACHE_READY") cacheReady();
          if (event.data?.type === "SKIP_WAITING") self.skipWaiting();
          if (event.data?.type === "FINISH") finish();
        });
      `);
      return;
    }
    try {
      const file = resolve(root, `.${path === "/" ? "/index.html" : path}`);
      assert.ok(file.startsWith(root + "/"));
      response.setHeader(
        "Content-Type",
        {
          ".html": "text/html",
          ".js": "text/javascript",
          ".css": "text/css",
          ".svg": "image/svg+xml",
          ".json": "application/json",
          ".webmanifest": "application/manifest+json",
          ".woff2": "font/woff2",
          ".wasm": "application/wasm",
        }[extname(file)] || "application/octet-stream",
      );
      response.end(await readFile(file));
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  servers.push(server);
  return { state, url: `http://127.0.0.1:${server.address().port}` };
}
async function frame(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
  });
}
// Chrome can vary a few SVG round-cap edge pixels between otherwise identical
// paints. Bound that noise while checking layout, text, fills and edges.
async function matchingPixels(a, b, comparePanel = 0) {
  const [left, right] = await Promise.all(
    [a, b].map((bytes) => sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true })),
  );
  if (left.info.width !== right.info.width || left.info.height !== right.info.height) return false;
  let changed = 0;
  // Separate low-amplitude differences in SVG/gradient rasterisation from
  // structural changes. A shifted glyph still exceeds the per-pixel cap.
  const edgeBudget = Math.max(24, Math.ceil(left.info.width * left.info.height * 0.003));
  for (let i = 0; i < left.data.length; i += 4) {
    if (comparePanel) {
      // Rounded outer corners reveal each app's page, not notice styling.
      const x = Math.min(
        ((i / 4) % left.info.width) + 0.5,
        left.info.width - ((i / 4) % left.info.width) - 0.5,
      );
      const y = Math.min(
        Math.floor(i / 4 / left.info.width) + 0.5,
        left.info.height - Math.floor(i / 4 / left.info.width) - 0.5,
      );
      const radius = comparePanel;
      if (x < radius && y < radius && Math.hypot(radius - x, radius - y) >= radius - 1) continue;
    }
    let difference = 0;
    for (let c = 0; c < 4; c++)
      difference = Math.max(difference, Math.abs(left.data[i + c] - right.data[i + c]));
    if (difference > 48 || (difference > 2 && ++changed > edgeBudget)) return false;
  }
  return true;
}
async function capture(page, path) {
  // Match compositing between a fixed toast and a cache notice in normal flow.
  // Scroll only after the visibility assertions, for a consistent crop.
  await page.evaluate(() => {
    const toast = document.querySelector(".air-update");
    toast.style.willChange = "transform";
  });
  let previous,
    previousBytes,
    firstBytes,
    stable = 0,
    bytes;
  for (let i = 0; i < 30 && stable < 2; i++) {
    await frame(page);
    // ElementHandle.screenshot can scroll the focused child a second time.
    // Capture the visible panel in place after the resize observer has settled.
    const clip = await page.evaluate(() => {
      const toast = document.querySelector(".air-update");
      toast.scrollTop = document.activeElement.closest(".air-update-actions")
        ? toast.scrollHeight
        : 0;
      const r = toast.getBoundingClientRect();
      return { x: r.x + scrollX, y: r.y + scrollY, width: r.width, height: r.height };
    });
    bytes = await page.screenshot({ clip });
    firstBytes ??= bytes;
    const hash = createHash("sha256").update(bytes).digest("hex");
    stable =
      previousBytes && (hash === previous || (await matchingPixels(bytes, previousBytes)))
        ? stable + 1
        : 0;
    previousBytes = bytes;
    previous = hash;
  }
  await writeFile(path, bytes);
  if (stable !== 2) await writeFile(path.replace(".png", "-first.png"), firstBytes);
  assert.equal(stable, 2, `Notice capture did not settle: ${path}`);
  await writeFile(path, bytes);
  await page.evaluate(() =>
    document.querySelector(".air-update").style.removeProperty("will-change"),
  );
  return previous;
}
try {
  for (const app of ["cloakpdf", "cloakresume", "cloakimg"]) {
    const server = await serve(app);
    for (const state of ["offline", "update", "updating", "error"])
      for (const coarse of [true, false]) {
        const context = await browser.createBrowserContext(),
          page = await context.newPage();
        page.on("pageerror", (e) => errors.push({ app, state, message: e.message }));
        // Capture-only timers hold transient states; product lifecycle suites test real timing.
        await page.evaluateOnNewDocument((noticeState) => {
          const timeout = window.setTimeout.bind(window);
          window.setTimeout = (fn, delay, ...args) => {
            if (delay === 4000 || (delay === 15_000 && noticeState === "updating"))
              return timeout(() => {}, delay);
            return timeout(fn, delay === 15_000 && noticeState === "error" ? 100 : delay, ...args);
          };
        }, state);
        await page.setViewport({ width: coarse ? 390 : 1280, height: 720, hasTouch: coarse });
        await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
        server.state.hold = false;
        await page.goto(server.url, { waitUntil: "networkidle0" });
        // Compare identical pigments for the pixel pass. The installed test checks
        // each product's actual action colour with its own waiting worker.
        assert.equal(await page.evaluate(() => document.documentElement.dataset.airGlass), app);
        await page.evaluate(() => (document.documentElement.dataset.airGlass = ""));
        // Model the first precache completing after registration, as it does with real app assets.
        await page.waitForFunction(
          async () =>
            (await navigator.serviceWorker.getRegistration())?.installing?.state === "installing",
        );
        await page.evaluate(async () =>
          (await navigator.serviceWorker.getRegistration()).installing.postMessage({
            type: "CACHE_READY",
          }),
        );
        await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
        await page.waitForSelector('.air-update[data-state="offline"]');
        if (state !== "offline") {
          server.state.version++;
          server.state.hold = state === "updating" || state === "error";
          await page.evaluate(async () => {
            await (await navigator.serviceWorker.ready).update();
          });
          await page.waitForSelector('.air-update[data-state="update"]');
          if (state === "updating" || state === "error") {
            await page.click('[aria-label="Update and reload"]');
            await page.waitForSelector(`.air-update[data-state="${state}"]`);
          }
        }
        for (const theme of ["light", "dark"])
          for (const root of [16, 32])
            for (const [width, height] of sizes.filter(([width]) => width <= 1100 === coarse)) {
              await page.setViewport({ width, height, hasTouch: coarse });
              await page.emulateMediaFeatures([
                { name: "prefers-color-scheme", value: theme },
                { name: "prefers-reduced-motion", value: "reduce" },
              ]);
              await page.evaluate(
                (px) => (document.documentElement.style.fontSize = px + "px"),
                root,
              );
              await page.mouse.move(width - 1, height - 1);
              await page.evaluate(() => {
                document.querySelector(".air-update").scrollTop = 0;
              });
              await frame(page);
              const buttons = await page.$$(".air-update button");
              for (const button of buttons) {
                await button.focus();
                await frame(page);
                assert(
                  await button.evaluate((b) => {
                    const r = b.getBoundingClientRect(),
                      host = b.closest(".air-update").getBoundingClientRect();
                    return r.top >= host.top + 3 && r.bottom <= host.bottom - 3;
                  }),
                  `Focused command clipped: ${app}/${state}/${width}/${root}`,
                );
              }
              if (root === 32 && [320, 844].includes(width)) {
                const file = `${app}-${state}-${width}-${theme}-${root}-focused.png`;
                captures.push({
                  app,
                  state,
                  theme,
                  root,
                  width,
                  focused: true,
                  file,
                  sha256: await capture(page, resolve(out, file)),
                });
              }
              await page.evaluate(() => {
                document.activeElement?.blur();
                document.querySelector(".air-update").scrollTop = 0;
                window.scrollTo(0, 0);
              });
              await frame(page);
              const metrics = await page.evaluate(() => {
                const host = document.querySelector(".air-update"),
                  panel = host.querySelector(".air-update-panel"),
                  copy = host.querySelector(".air-update-copy");
                const h = host.getBoundingClientRect(),
                  p = panel.getBoundingClientRect(),
                  skin = getComputedStyle(host),
                  title = getComputedStyle(copy.querySelector("h2"));
                return {
                  height: h.height,
                  hostWidth: h.width,
                  position: skin.position,
                  right: innerWidth - h.right,
                  bottom: innerHeight - h.bottom,
                  panelWidth: p.width,
                  panelHeight: p.height,
                  radius: skin.borderRadius,
                  border: skin.borderTopWidth,
                  background: skin.backgroundColor,
                  color: getComputedStyle(copy).color,
                  font: title.fontFamily,
                  titleSize: title.fontSize,
                  titleWeight: title.fontWeight,
                  text: copy.innerText,
                  actions: [...host.querySelectorAll("button")].map((b) => ({
                    label: b.getAttribute("aria-label") || b.innerText,
                    height: b.getBoundingClientRect().height,
                    width: b.getBoundingClientRect().width,
                    color: getComputedStyle(b).color,
                    background: getComputedStyle(b).backgroundColor,
                    border: getComputedStyle(b).borderColor,
                    disabled: b.getAttribute("aria-disabled"),
                  })),
                  overflow:
                    host.scrollWidth > host.clientWidth + 1 ||
                    document.documentElement.scrollWidth > innerWidth + 1,
                };
              });
              assert(
                !metrics.overflow,
                JSON.stringify({ app, state, theme, root, width, metrics }),
              );
              assert(metrics.height <= height * 0.45 + 1);
              // Resume reserves space for its landing cache confirmation.
              // Check placement separately from the shared panel appearance.
              const { position, right, bottom, ...panelMetrics } = metrics;
              if (app === "cloakresume" && state === "offline") {
                assert.equal(position, "relative");
                assert.ok(Math.abs(right - (width - metrics.hostWidth) / 2) <= 1);
                assert.equal(height - bottom - metrics.height, 12);
              } else {
                assert.equal(position, "fixed");
                assert.equal(right, 16);
                assert.equal(bottom, 16);
              }
              assert(metrics.panelWidth <= Math.min(384, width - 32));
              assert.equal(metrics.actions.filter((b) => b.label.startsWith("Dismiss")).length, 1);
              assert.equal(metrics.radius, width < 768 || height < 500 ? "24px" : "26px");
              assert.equal(metrics.border, "1px");
              assert.equal(metrics.titleWeight, "500");
              assert(metrics.actions.every((b) => b.height >= (width <= 1100 ? 43.9 : 39.9)));
              rows.push({
                app,
                state,
                theme,
                root,
                width,
                height,
                position,
                right,
                bottom,
                metrics: panelMetrics,
              });
              if (
                (root === 16 && [390, 768, 1024, 1280, 1440].includes(width)) ||
                (root === 32 && [320, 844].includes(width))
              ) {
                const file = `${app}-${state}-${width}-${theme}-${root}.png`;
                captures.push({
                  app,
                  state,
                  theme,
                  root,
                  width,
                  file,
                  sha256: await capture(page, resolve(out, file)),
                });
              }
            }
        if (state === "update") {
          await page.setViewport({
            width: coarse ? 390 : 1280,
            height: coarse ? 844 : 720,
            hasTouch: coarse,
          });
          await page.evaluate(() => (document.documentElement.style.fontSize = "16px"));
          if (app === "cloakresume") {
            await page.locator("button::-p-text(Start blank)").click();
            await page.waitForSelector('.resume-root[data-template-ready="true"]');
            if (coarse) await page.locator('[aria-label="Show preview"]').click();
          } else {
            const fixture =
              app === "cloakpdf"
                ? resolve(base, "cloakpdf/tests/fixtures/demo/multipage.pdf")
                : resolve(base, "cloakimg/scripts/fixtures/orange.webp");
            await (await page.waitForSelector("input[type=file]")).uploadFile(fixture);
            await page.waitForSelector(
              app === "cloakpdf" ? 'img[alt="Page 1"]' : "canvas.upper-canvas",
            );
          }
          await page.waitForSelector('.air-update[data-state="update"]', { visible: true });
          await frame(page);
          if (coarse)
            await page.waitForSelector('.air-editor-dock[data-air-presence="open"] button', {
              visible: true,
            });
          const covered = await page.$$eval(
            ".air-editor-dock button, .resume-preview-tools button",
            (buttons) =>
              buttons
                .filter((button) => {
                  const rect = button.getBoundingClientRect();
                  return (
                    rect.width &&
                    rect.height &&
                    document
                      .elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
                      ?.closest(".air-update")
                  );
                })
                .map((button) => button.getAttribute("aria-label") || button.innerText.trim()),
          );
          assert.deepEqual(covered, [], `${app} update covers workspace controls`);
        }
        await context.close();
      }
  }
  for (const row of rows.filter((r) => r.app !== "cloakpdf")) {
    const reference = rows.find(
      (r) =>
        r.app === "cloakpdf" &&
        r.state === row.state &&
        r.theme === row.theme &&
        r.root === row.root &&
        r.width === row.width,
    );
    assert.deepEqual(
      row.metrics,
      reference.metrics,
      `Cross-app notice drift: ${row.state}/${row.width}/${row.theme}/${row.root}`,
    );
  }
  for (const capture of captures.filter((c) => !c.file.startsWith("cloakpdf-"))) {
    const reference = captures.find(
      (c) => c.file === capture.file.replace(/^cloak(?:resume|img)-/, "cloakpdf-"),
    );
    assert(reference, `Missing reference for ${capture.file}`);
    assert(
      capture.sha256 === reference.sha256 ||
        (await matchingPixels(
          await readFile(resolve(out, capture.file)),
          await readFile(resolve(out, reference.file)),
          capture.width < 768 || capture.width === 844 ? 24 : 26,
        )),
      `Cross-app notice pixels: ${capture.file}`,
    );
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  for (const server of servers) {
    server.closeAllConnections();
    server.close();
  }
  await writeFile(
    resolve(out, "notices.json"),
    JSON.stringify({ rows, captures, errors }, null, 2) + "\n",
  );
}
console.log(
  `${rows.length} real-worker notice layouts match across PDF, Resume and IMG; ${captures.length} captures; no errors.`,
);
