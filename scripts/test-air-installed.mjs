// Install the three local production builds into disposable Linux Chromium profiles.
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { extname, join, resolve, sep } from "node:path";
import { once } from "node:events";

const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const root = resolve(process.argv[2] || "..");
const { PDFDocument } = createRequire(join(root, "cloakpdf/package.json"))("@pdfme/pdf-lib");
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".wasm": "application/wasm",
  ".woff2": "font/woff2",
  ".webmanifest": "application/manifest+json",
  ".json": "application/json",
};
const button = (page, name) => page.getByRole("button", { name, exact: true });
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const sizes = [
  [390, 844],
  [820, 1112],
  [1280, 800],
  [1440, 900],
];
const errors = [];
const savedTitle = "Kept while the update waited";
const draftName = "Alex River";

function host(dist) {
  let updated = false;
  const server = createServer(async (request, response) => {
    try {
      const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
      const file = resolve(dist, "." + path + (path.endsWith("/") ? "index.html" : ""));
      if (!file.startsWith(dist + sep)) throw Error("Outside build");
      let data = await readFile(file);
      // Trigger a real waiting worker without editing any build files.
      if (path === "/sw.js" && updated)
        data = Buffer.concat([data, Buffer.from("\n// Local update fixture\n")]);
      response
        .writeHead(200, {
          "Content-Type": types[extname(file)] || "application/octet-stream",
          "Cache-Control": "no-store",
        })
        .end(data);
    } catch {
      response.writeHead(404).end();
    }
  });
  let port = 0;
  return {
    async start() {
      server.listen(port, "127.0.0.1");
      await once(server, "listening");
      port = server.address().port;
      return "http://127.0.0.1:" + port + "/";
    },
    async stop() {
      if (!server.listening) return;
      const closed = once(server, "close");
      server.close();
      server.closeAllConnections();
      await closed;
    },
    async update(page) {
      updated = true;
      await page.evaluate(async () => {
        await (await navigator.serviceWorker.ready).update();
      });
      const ready = await page.evaluateHandle(() => navigator.serviceWorker.ready);
      await page.waitForFunction(
        (registration) => registration.waiting?.state === "installed",
        ready,
      );
      await button(page, "Update and reload").waitFor();
    },
  };
}

async function browser(home) {
  // Keep app metadata and desktop shortcuts out of the normal user profile.
  const context = await chromium.launchPersistentContext(join(home, "profile"), {
    executablePath: process.env.CHROME_PATH,
    headless: true,
    viewport: null,
    env: {
      ...process.env,
      HOME: home,
      XDG_CONFIG_HOME: join(home, "config"),
      XDG_CACHE_HOME: join(home, "cache"),
      XDG_DATA_HOME: join(home, "data"),
    },
  });
  context.setDefaultTimeout(15000);
  context.on("weberror", (error) => errors.push(String(error.error())));
  return context;
}

async function install(context, origin, manifestId) {
  const page = context.pages()[0];
  await page.goto(origin);
  await page.getByText("Core app cached", { exact: true }).waitFor();
  const ready = await page.evaluateHandle(() => navigator.serviceWorker.ready);
  await page.waitForFunction((registration) => registration.active?.state === "activated", ready);
  const errors = await (await context.newCDPSession(page)).send("Page.getInstallabilityErrors");
  assert.deepEqual(errors.installabilityErrors, []);
  const cdp = await context.browser().newBrowserCDPSession();
  await cdp.send("PWA.install", { manifestId, installUrlOrBundleUrl: origin });
  await cdp.send("PWA.changeAppUserSettings", { manifestId, displayMode: "standalone" });
  return page.locator("main h1").innerText();
}

async function launch(context, manifestId, heading) {
  const cdp = await context.browser().newBrowserCDPSession();
  await cdp.send("PWA.getOsAppState", { manifestId });
  const [page, { targetId }] = await Promise.all([
    context.waitForEvent("page"),
    cdp.send("PWA.launch", { manifestId }),
  ]);
  const { windowId } = await cdp.send("Browser.getWindowForTarget", { targetId });
  await cdp.send("Browser.setWindowBounds", { windowId, bounds: { width: 1440, height: 960 } });
  await page.locator("html[data-air-glass] main h1").waitFor();
  assert.equal(await page.locator("main h1").innerText(), heading);
  assert.ok(
    await page.evaluate(
      () =>
        matchMedia("(display-mode: standalone)").matches && !!navigator.serviceWorker.controller,
    ),
  );
  return page;
}

async function capture(page, name) {
  if (output) await page.screenshot({ path: join(output, name + ".png") });
}
async function inspectNotice(page, app) {
  const notice = page.getByRole("region", { name: "Update available" });
  const disabled = app !== "cloakresume";
  const dismiss = button(page, "Dismiss update notification");
  const update = button(page, "Update and reload");
  await notice.waitFor();
  assert.equal(await update.isDisabled(), disabled);
  if (disabled) assert.match(await update.ariaSnapshot(), /disabled/);
  for (const theme of ["dark", "light"]) {
    await page.emulateMedia({ colorScheme: theme });
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      await dismiss.focus();
      await page.keyboard.press("Tab");
      await page.waitForFunction(() =>
        document.activeElement.matches(".air-update-actions button:focus-visible"),
      );
      const metrics = await notice.evaluate(async (el) => {
        await document.fonts.ready;
        await Promise.all(
          el
            .getAnimations()
            .filter((a) => a.playState === "running")
            .map((a) => a.finished),
        );
        const r = el.getBoundingClientRect();
        const [close, action] = el.querySelectorAll("button");
        const a = action.getBoundingClientRect(),
          d = close.getBoundingClientRect();
        const style = getComputedStyle(action);
        const primary = style.backgroundColor !== getComputedStyle(el).backgroundColor;
        return {
          fits:
            r.left >= 0 &&
            r.top >= 0 &&
            r.right <= innerWidth &&
            r.bottom <= innerHeight &&
            el.scrollWidth <= el.clientWidth &&
            el.scrollHeight <= el.clientHeight,
          reachable: action.contains(
            document.elementFromPoint(a.x + a.width / 2, a.y + a.height / 2),
          ),
          corner:
            Math.abs(r.left + el.clientLeft + el.clientWidth - d.right - 8) <= 1 &&
            Math.abs(d.top - r.top - el.clientTop - 8) <= 1,
          targets: d.width >= 44 && d.height >= 44 && a.height >= 40,
          reason: document.getElementById(action.getAttribute("aria-describedby"))?.innerText,
          highlighted: primary,
          material:
            style.backgroundImage === "none" &&
            style.boxShadow.includes("inset") &&
            action.matches(".air-button--primary"),
          focus:
            style.outlineStyle === "solid" && style.outlineWidth === "2px" && style.opacity === "1",
        };
      });
      const label = [app, theme, width].join("-");
      assert.ok(
        metrics.fits && metrics.corner && metrics.targets && metrics.reachable && metrics.focus,
        label + " " + JSON.stringify(metrics),
      );
      assert.ok(metrics.reason);
      assert.equal(metrics.highlighted, !disabled, label + " focused update fill");
      assert.equal(metrics.material, !disabled, label + " active button finish");
      await capture(page, "notice-" + label);
    }
  }
  await page.emulateMedia({ forcedColors: "active" });
  assert.ok(
    await update.evaluate(
      (el) => el.matches(":focus-visible") && getComputedStyle(el).outlineStyle === "solid",
    ),
  );
  await page.emulateMedia({ forcedColors: "none" });
}

async function inspect(page, app, theme) {
  await page.emulateMedia({
    colorScheme: theme,
    reducedMotion: theme === "dark" ? "reduce" : "no-preference",
  });
  for (const [width, height] of sizes) {
    await page.setViewportSize({ width, height });
    await page.evaluate(() => document.fonts.ready);
    // The static poster is precached. A first offline visit has no optional animation.
    await page.waitForFunction((theme) => {
      const poster = document.querySelector(".air-composer picture img");
      return (
        poster?.currentSrc.endsWith("-" + theme + ".webp") &&
        poster.complete &&
        poster.naturalWidth > 0 &&
        poster.checkVisibility({ opacityProperty: true }) &&
        document.querySelector(".air-artwork-replay")?.hidden
      );
    }, theme);
    assert.deepEqual(
      await page.evaluate(() => [
        matchMedia("(display-mode: standalone)").matches,
        innerWidth,
        innerHeight,
        document.documentElement.scrollWidth,
      ]),
      [true, width, height, width],
    );
    await capture(page, app + "-" + theme + "-" + width);
  }
}

async function waitForDraft(page, app) {
  // A successful IndexedDB read commits no changes. Do not create an empty DB.
  const dbName = app === "cloakpdf" ? "cloakpdf-editor" : "cloakimg-draft";
  for (let i = 0; i < 80; i++) {
    const saved = await page.evaluate(async (name) => {
      if (!(await indexedDB.databases()).some((db) => db.name === name)) return false;
      return new Promise((resolve, reject) => {
        const request = indexedDB.open(name);
        request.onerror = () => reject(request.error);
        request.onsuccess = () => {
          const db = request.result;
          const pdf = name === "cloakpdf-editor";
          const store = pdf ? "drafts" : "draft";
          const read = db.transaction(store).objectStore(store).getAll();
          db.close();
          read.onerror = () => reject(read.error);
          read.onsuccess = () =>
            resolve(
              read.result.some((row) =>
                pdf ? row.fileName === "sample.pdf" : row.width === 300 && row.height === 200,
              ),
            );
        };
      });
    }, dbName);
    if (saved) return;
    await new Promise((r) => setTimeout(r, 125));
  }
  throw Error(app + " did not autosave");
}

async function edit(page, app) {
  if (app === "cloakresume") {
    await button(page, "Start blank").first().click();
    await page.getByPlaceholder("Your name", { exact: true }).fill(draftName);
    return;
  }
  const file = page.locator("input[type=file]").first();
  if (app === "cloakpdf") {
    const pdf = await PDFDocument.create();
    pdf.addPage([420, 595]);
    const source = {
      name: "sample.pdf",
      mimeType: "application/pdf",
      buffer: Buffer.from(await pdf.save()),
    };
    await file.setInputFiles(source);
    await button(page, "Metadata").click();
    await page.locator("#metadata-title").fill(savedTitle);
    return source;
  } else {
    const png = await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width = 600;
      canvas.height = 400;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#2790bc";
      ctx.fillRect(0, 0, 600, 400);
      ctx.fillStyle = "#e87927";
      ctx.fillRect(0, 0, 300, 400);
      return canvas.toDataURL().split(",")[1];
    });
    await file.setInputFiles({
      name: "sample.png",
      mimeType: "image/png",
      buffer: Buffer.from(png, "base64"),
    });
    await button(page, "Resize").click();
    const width = page.getByLabel("Width", { exact: true });
    await width.fill("300");
    await width.press("Tab");
    await button(page, "Apply").click();
  }
}

async function saveWork(page, app) {
  if (app === "cloakpdf") {
    assert.equal(await page.locator("#metadata-title").inputValue(), savedTitle);
    await button(page, "Save metadata").click();
    await page
      .locator("#metadata-save-status")
      .getByText(/Metadata saved/)
      .waitFor();
  }
  await waitForDraft(page, app);
}

async function restore(page, app, source) {
  if (app === "cloakpdf") {
    await page.locator("input[type=file]").first().setInputFiles(source);
    const restore = button(page, "Restore edits");
    await restore.click();
    await restore.waitFor({ state: "hidden" });
  } else {
    await button(page, "Open editor").click();
    await page.getByTitle("Resume editing sample.png").click();
    await button(page, "Open in editor").click();
  }
  await button(page, "Export").click();
  const action =
    app === "cloakpdf" ? page.locator("[data-export-download]") : button(page, "Download");
  const [download] = await Promise.all([page.waitForEvent("download"), action.click()]);
  const bytes = await readFile(await download.path());
  if (app === "cloakpdf") {
    const pdf = await PDFDocument.load(bytes);
    assert.equal(pdf.getTitle(), savedTitle);
    assert.equal(pdf.getPageCount(), 1);
  } else {
    const dimensions = await page.evaluate(async (data) => {
      const image = new Image();
      image.src = "data:image/png;base64," + data;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    }, bytes.toString("base64"));
    assert.deepEqual(dimensions, [300, 200]);
  }
}
async function review(app) {
  const home = await mkdtemp(join(tmpdir(), "air-installed-"));
  const dist = join(root, app, "dist");
  const site = host(dist);
  let context;

  try {
    const origin = await site.start();
    const manifest = JSON.parse(await readFile(join(dist, "manifest.webmanifest"), "utf8"));
    const manifestId = new URL(manifest.id, origin).href;
    assert.equal(manifestId, origin);
    assert.equal(manifest.display, "standalone");
    context = await browser(home);
    const heading = await install(context, origin, manifestId);
    await context.close();
    await site.stop();
    context = await browser(home);
    let page = await launch(context, manifestId, heading);

    await inspect(page, app, "light");
    const source = await edit(page, app);

    await site.start();
    await site.update(page);
    assert.equal(await page.locator("html").getAttribute("data-air-glass"), app);
    await inspectNotice(page, app);
    const update = button(page, "Update and reload");
    if (app === "cloakresume") {
      assert.equal(
        await page.getByPlaceholder("Your name", { exact: true }).inputValue(),
        draftName,
      );
      await Promise.all([page.waitForEvent("load"), update.click()]);
      await button(page, "Resume editing").waitFor();
      assert.equal(
        await page.evaluate(async () => !!(await navigator.serviceWorker.ready).waiting),
        false,
      );
    } else {
      assert.equal(await update.getAttribute("aria-disabled"), "true");
      await update.focus();
      await page.keyboard.press("Enter");
      await button(page, "Dismiss update notification").click();
      await page.locator(".air-update").waitFor({ state: "hidden" });
      assert.ok(await page.evaluate(async () => !!(await navigator.serviceWorker.ready).waiting));
      await site.stop();
      await saveWork(page, app);
    }

    await context.close();
    await site.stop();
    context = await browser(home);
    page = await launch(context, manifestId, heading);
    await inspect(page, app, "dark");
    if (app === "cloakresume") {
      await button(page, "Resume editing").click();
      await page.getByPlaceholder("Your name", { exact: true }).waitFor();
      assert.equal(
        await page.getByPlaceholder("Your name", { exact: true }).inputValue(),
        draftName,
      );
    } else await restore(page, app, source);
    const cdp = await context.browser().newBrowserCDPSession();
    await cdp.send("PWA.uninstall", { manifestId });
    assert.deepEqual(errors, []);
    console.log(
      app,
      "passed two standalone offline restarts, eight home layouts, eight update layouts, forced-colour focus and draft recovery",
      app === "cloakresume" ? "after updating" : "with a verified download",
    );
  } finally {
    await context?.close();
    await site.stop();
    await rm(home, { recursive: true, force: true });
  }
}
for (const app of ["cloakimg", "cloakpdf", "cloakresume"]) await review(app);
