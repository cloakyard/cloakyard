// Optional installed-window check for Linux Chromium with the PWA CDP domain.
// Only the test server supplies a manifest. The packed study stays offline.
import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { controlScale, inspectionSizes } from "../layout.mjs";

assert.equal(process.platform, "linux", "Run this disposable-profile test on Linux Chromium");
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const html = await readFile(process.argv[2], "utf8");
const contract = await readFile(
  new URL("../../../../../design/air/contract.md", import.meta.url),
  "utf8",
);
const home = await mkdtemp(join(tmpdir(), "air-glass-"));
let icon,
  context,
  session,
  manifestId,
  installed = false;
const server = createServer(({ url }, res) => {
  if (url === "/manifest.webmanifest") {
    res.setHeader("Content-Type", "application/manifest+json");
    res.end(
      JSON.stringify({
        id: "/",
        start_url: "/",
        scope: "/",
        name: "Air Glass sizing test",
        display: "standalone",
        icons: [{ src: "/icon.png", type: "image/png", sizes: "512x512" }],
      }),
    );
  } else if (url === "/icon.png") {
    res.setHeader("Content-Type", "image/png");
    res.end(icon);
  } else if (url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.end(html.replace("<head>", '<head><link rel="manifest" href="/manifest.webmanifest">'));
  } else {
    res.writeHead(404).end();
  }
});

async function inspect(app) {
  const client = await context.newCDPSession(app);
  const portrait = { top: 59, bottom: 34 };
  const short = { left: 44, right: 22, bottom: 21 };
  const tablet = { top: 24, bottom: 20 };
  const windows = [
    ...inspectionSizes(contract).map(([w, h]) => [w, h, w <= 1024]),
    [320, 568, true, { top: 20 }],
    [360, 640, true, { top: 24, bottom: 24 }],
    [375, 812, true, { top: 44, bottom: 34 }],
    [390, 844, true, portrait],
    [430, 932, true, portrait],
    [536, 320, true, short],
    [568, 320, true, { left: 22, right: 44, bottom: 21 }],
    [641, 320, true, { left: 59, right: 59, bottom: 21 }],
    [667, 375, true, short],
    [844, 390, true, { left: 59, right: 59, bottom: 21 }],
    [768, 1024, true, tablet],
    [1024, 768, true, tablet],
    [1280, 720, true],
    [768, 1024, false],
    [640, 720, false],
    [641, 720, false],
    [767, 720, false],
  ];
  let count = 0;
  for (const colorScheme of ["light", "dark"]) {
    await app.emulateMedia({ reducedMotion: "reduce", colorScheme });
    for (const [width, height, enabled, safe = {}] of windows) {
      const insets = { top: 0, bottom: 0, left: 0, right: 0, ...safe };
      const profile = controlScale(width, height, enabled);
      await client.send("Emulation.setDeviceMetricsOverride", {
        width,
        height,
        deviceScaleFactor: 1,
        mobile: enabled,
      });
      await client.send("Emulation.setTouchEmulationEnabled", { enabled, maxTouchPoints: 5 });
      await client.send("Emulation.setSafeAreaInsetsOverride", { insets });
      await app.evaluate(
        () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      );
      const errors = await app.evaluate(
        ({ insets: i, profile: s, width, height, enabled, colorScheme }) => {
          const failures = [];
          const check = (ok, detail) => {
            if (!ok) failures.push(detail);
          };
          const $ = (selector) => document.querySelector(selector);
          const rect = (sel) => $(sel).getBoundingClientRect();
          const face = (sel) => parseFloat(getComputedStyle($(sel), "::before").height);
          const fit = (sel) => {
            const r = rect(sel);
            check(
              r.width > 0 &&
                r.left >= i.left - 1 &&
                r.right <= width - i.right + 1 &&
                r.top >= i.top - 1 &&
                r.bottom <= height - i.bottom + 1,
              [sel, r.toJSON()],
            );
          };
          const edge = (sel) => {
            const r = rect(sel);
            for (const y of [r.top + 1, r.bottom - 1])
              check(
                $(sel).contains(document.elementFromPoint(r.left + r.width / 2, y)),
                sel + " hit edge",
              );
          };
          check(matchMedia("(display-mode: standalone)").matches, "standalone");
          check(matchMedia("(any-pointer: coarse)").matches === enabled, "pointer");
          check(matchMedia("(prefers-color-scheme: " + colorScheme + ")").matches, "theme");
          check(innerWidth === width && innerHeight === height, "viewport");
          for (const [side, value] of Object.entries(i))
            check(
              parseFloat(
                getComputedStyle(document.documentElement).getPropertyValue("--safe-" + side),
              ) === value,
              side,
            );
          if (!$("#panel").hidden) $("#adjust").click();
          for (const selector of [".dock", ".toolbar", "#open"]) {
            fit(selector);
            check(face(selector) === s.bar, [selector, face(selector), s.bar]);
          }
          edge("#open");
          $("#adjust").click();
          fit("#panel");
          fit("#open");
          const action = s.applyFace ? "#accept" : "#apply";
          fit(action);
          edge(action);
          if (s.applyFace) {
            fit("#discard");
            edge("#discard");
            check(
              rect("#discard").right <= rect("#heading").left &&
                rect("#heading").right <= rect("#accept").left,
              "Cancel and Apply flank the heading",
            );
            check(face("#discard") === s.cornerFace, "cancel face");
          }
          check(face(action) === (s.applyFace ?? s.actionFace), "apply");
          check($(".tools").scrollHeight <= $(".tools").clientHeight + 1, "Preview below fold");
          const checkLabel = (sel) => {
            const button = $(sel);
            const luminance = (color) => {
              const [r, g, b] = color
                .match(/\d+/g)
                .map((v) => Number(v) / 255)
                .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
              return 0.2126 * r + 0.7152 * g + 0.0722 * b;
            };
            const ink = luminance(getComputedStyle(button).color);
            const fill = luminance(getComputedStyle(button, "::before").backgroundColor);
            check(
              (Math.max(ink, fill) + 0.05) / (Math.min(ink, fill) + 0.05) >= 4.5,
              sel + " text contrast",
            );
          };
          checkLabel(action);
          $(action).click();
          $("#open").focus();
          $("#open").click();
          for (const sel of ["#close", "#format", "#download"]) {
            fit(sel);
            edge(sel);
          }
          check(face("#close") === s.cornerFace, "close face");
          const surface = rect("[data-air-surface]");
          const close = rect("#close");
          check(
            close.top + close.height / 2 - surface.top === s.exportGutter + s.cornerFace / 2 &&
              close.right - (close.width - s.cornerFace) / 2 === rect("#settings").right,
            "close centre",
          );
          checkLabel("#download");
          check($(".options").scrollHeight <= $(".options").clientHeight + 1, "Export below fold");
          $("#format").click();
          fit("#picker");
          $("#jpeg").click();
          $("#close").click();
          check(document.activeElement === $("#open"), "return focus");
          return failures;
        },
        { profile, width, height, enabled, insets, colorScheme },
      );
      if (errors.length)
        console.error({ width, height, insets, enabled, colorScheme }, JSON.stringify(errors));
      assert.deepEqual(errors, []);
      if (width === 390 && safe.top) {
        // Exercise the transparent strip above the visible glass with a touch.
        for (const [selector, expected] of [
          ["#open", "dialog[open]"],
          ["#format", "#picker:not([hidden])"],
        ]) {
          const r = await app.locator(selector).boundingBox();
          const touchPoints = [{ x: Math.round(r.x + r.width / 2), y: Math.round(r.y) + 1 }];
          await client.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints });
          await client.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
          await app.waitForSelector(expected, { timeout: 3000 });
        }
        await app.keyboard.press("Escape");
        await app.keyboard.press("Escape");
      }
      count++;
    }
  }
  console.log("Verified", count, "installed Chromium layouts and hit areas.");
}

try {
  context = await chromium.launchPersistentContext(join(home, "browser"), {
    executablePath: process.env.CHROME_PATH,
    headless: true,
    args: ["--disable-background-networking", "--no-first-run"],
    env: {
      ...process.env,
      HOME: home,
      XDG_CONFIG_HOME: join(home, "config"),
      XDG_DATA_HOME: join(home, "data"),
      XDG_CACHE_HOME: join(home, "cache"),
    },
  });
  const page = context.pages()[0];
  icon = Buffer.from(
    await page.evaluate(() => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 512;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "#285ad7";
      ctx.fillRect(0, 0, 512, 512);
      return canvas.toDataURL().split(",")[1];
    }),
    "base64",
  );
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  manifestId = "http://127.0.0.1:" + server.address().port + "/";
  await page.goto(manifestId);
  session = await context.newCDPSession(page);
  assert.deepEqual((await session.send("Page.getAppManifest")).errors, []);
  await session.send("PWA.install", { manifestId, installUrlOrBundleUrl: manifestId });
  installed = true;
  await session.send("PWA.changeAppUserSettings", { manifestId, displayMode: "standalone" });
  const launched = context.waitForEvent("page", { timeout: 8000 });
  await session.send("PWA.launch", { manifestId });
  const app = await launched;
  await app.waitForFunction(
    () => matchMedia("(display-mode: standalone)").matches && document.querySelector("#Exposure"),
  );
  await inspect(app);
} finally {
  try {
    if (installed) await session.send("PWA.uninstall", { manifestId });
  } finally {
    server.close();
    await context?.close();
    await rm(home, { recursive: true, force: true });
  }
}
