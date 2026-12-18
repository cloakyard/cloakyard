/** Actual app dialogs: scrolling/focus, fixed dismiss/actions, classic gutter and all Air sizes.
 * Supply PLAYWRIGHT_MODULE, AIR_DIALOG_URLS (PDF,IMG,Resume) and optionally AIR_PDF_FIXTURE.
 * AIR_BROWSER=chromium AIR_INSETS=1 also checks simulated display cutouts. */
import assert from "node:assert/strict";
import { controlScale } from "../docs/air/evidence/air-glass/layout.mjs";
import { phoneInsets } from "./air-phone-insets.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const family = resolve(import.meta.dirname, "../..");
const urls = (
  process.env.AIR_DIALOG_URLS || "http://127.0.0.1:8506,http://127.0.0.1:8502,http://127.0.0.1:8503"
).split(",");
const out = process.env.AIR_EVIDENCE_DIR || "/tmp/air-dialogs";
await mkdir(out, { recursive: true });
// Allow geometry-only runs on machines where encoding every large viewport
// competes with keyboard, native scrollbar and focus tests.
const screenshots = process.env.AIR_SCREENSHOTS !== "0";
const sizes = [
  [320, 568],
  [375, 812],
  [390, 844],
  [430, 932],
  [536, 320],
  [568, 320],
  [667, 375],
  [844, 390],
  [768, 1024],
  [1024, 768],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
];
let rows = [];
for (const engine of process.env.AIR_BROWSER ? [process.env.AIR_BROWSER] : ["chromium", "webkit"]) {
  const b = await (engine === "webkit"
    ? webkit.launch()
    : chromium.launch({
        ignoreDefaultArgs: ["--hide-scrollbars"],
        executablePath:
          process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
        args: ["--disable-features=OverlayScrollbar,FluentOverlayScrollbar"],
      }));
  try {
    for (const app of ["pdf", "img", "resume"])
      for (const theme of ["light", "dark"]) {
        const p = await b.newPage({
          viewport: { width: 1440, height: 900 },
          colorScheme: theme,
          reducedMotion: "reduce",
          serviceWorkers: "block",
        });
        const cdp =
          engine === "chromium" && process.env.AIR_INSETS === "1"
            ? await p.context().newCDPSession(p)
            : null;
        p.setDefaultTimeout(10000);
        await p.goto(urls[{ pdf: 0, img: 1, resume: 2 }[app]]);
        if (app === "pdf") {
          await p
            .locator("input[type=file]")
            .first()
            .setInputFiles(
              process.env.AIR_PDF_FIXTURE || resolve(family, "cloakpdf/tests/fixtures/sample.pdf"),
            );
          await p.locator('img[alt="Page 1"]').waitFor();
          await p.getByRole("button", { name: "Export", exact: true }).click();
        } else if (app === "img") {
          await p
            .locator("input[type=file]")
            .first()
            .setInputFiles(resolve(family, "cloakimg/scripts/fixtures/orange.webp"));
          await p.locator(".editor-topbar [aria-label=Export]:not(:disabled)").waitFor();
          await p.getByRole("button", { name: "Export", exact: true }).click();
        } else {
          await p.getByRole("button", { name: "Start blank", exact: true }).first().click();
          await p.getByRole("button", { name: /^Template:/ }).click();
        }
        const dialog = p.getByRole("dialog").last();
        await dialog.waitFor();
        for (const [width, height] of sizes)
          for (const font of [16, 32]) {
            await p.setViewportSize({ width, height });
            const insets =
              cdp && (width <= 430 || height <= 390)
                ? phoneInsets(width, height, theme)
                : { left: 0, right: 0, top: 0, bottom: 0 };
            if (cdp) await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets });
            await p.evaluate((f) => (document.documentElement.style.fontSize = f + "px"), font);
            await p.evaluate(() => document.fonts.ready);
            await p.waitForTimeout(50);
            const close = dialog.locator(".air-dismiss").first();
            await close.focus();
            const scrollSelector = (await dialog.evaluate((d) =>
              d.classList.contains("pdf-dialog--split"),
            ))
              ? ".pdf-export-settings"
              : ".pdf-dialog__body,.cloak-dialog__body,.resume-library-body";
            const scroll = dialog.locator(scrollSelector).first();
            const initial = await dialog.evaluate((d, selector) => {
              const q = d.getBoundingClientRect(),
                close = d.querySelector(".air-dismiss").getBoundingClientRect(),
                s = d.querySelector(selector),
                r = s?.getBoundingClientRect();
              const title = d.querySelector(
                ".pdf-dialog__title,.cloak-dialog__title,.resume-dialog-heading h2",
              );
              const style = getComputedStyle(title);
              const line = parseFloat(style.lineHeight);
              // A target can fit even when its command is broken in the middle.
              const split = [];
              const range = document.createRange();
              for (const el of d.querySelectorAll(
                ".cloak-dialog__footer button,.img-segments .air-segment,.privacy-audit-action",
              )) {
                const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
                for (let word = walker.nextNode(); word; word = walker.nextNode()) {
                  for (const found of word.data.matchAll(/\S+/g)) {
                    range.setStart(word, found.index);
                    range.setEnd(word, found.index + found[0].length);
                    if (range.getClientRects().length > 1) split.push(found[0]);
                  }
                }
              }
              return {
                titleSize: parseFloat(style.fontSize),
                titleOffset:
                  title.getBoundingClientRect().top + line / 2 - close.top - close.height / 2,
                split,
                box: { x: q.x, y: q.y, width: q.width, height: q.height },
                close: {
                  width: close.width,
                  height: close.height,
                  left: close.left,
                  right: close.right,
                  top: close.top,
                  bottom: close.bottom,
                },
                scroll: s && {
                  height: s.clientHeight,
                  content: s.scrollHeight,
                  width: s.offsetWidth - s.clientWidth,
                  style: getComputedStyle(s, "::-webkit-scrollbar").width,
                  overflow: getComputedStyle(s).overflowY,
                },
                overflow: d.scrollWidth > d.clientWidth + 1,
                bodyVisible: r && r.height >= 44,
              };
            }, scrollSelector);
            const key = `${engine}-${app}-${width}-${theme}-${font}`;
            if (screenshots) await p.screenshot({ path: `${out}/${key}.png` });
            assert.equal(
              initial.titleSize,
              (controlScale(width, height, false).title * font) / 16,
              key + " title size",
            );
            assert(
              Math.abs(initial.titleOffset) <= 1,
              key + " title alignment " + initial.titleOffset,
            );
            assert.deepEqual(initial.split, [], key + " split control labels");
            assert(
              !initial.overflow &&
                initial.box.y >= -1 &&
                initial.box.y + initial.box.height <= height + 1,
              key + JSON.stringify(initial),
            );
            assert(
              initial.close.width >= 44 &&
                initial.close.height >= 44 &&
                initial.close.left >= insets.left &&
                initial.close.right <= width - insets.right &&
                initial.close.top >= insets.top &&
                initial.close.bottom <= height,
              key + " close " + JSON.stringify(initial),
            );
            assert(initial.bodyVisible, key + " body squeezed " + JSON.stringify(initial));
            assert.equal(initial.scroll.overflow, "auto", key + " must scroll only when needed");
            if (engine === "chromium")
              assert.equal(initial.scroll.width, 8, key + " classic scrollbar gutter");
            const footer = dialog.locator(".pdf-dialog__footer,.cloak-dialog__footer").first();
            if (await footer.count()) {
              const f = await footer.boundingBox();
              assert(f.y >= 0 && f.y + f.height <= height + 1, key + " footer clipped");
            }
            // Real native scroll region moves while close stays in place; focused fields stay inside it.
            if (engine === "chromium" && width === 1280 && font === 16) {
              await scroll.evaluate((s) => {
                s.scrollTop = 0;
              });
              await close.focus();
              await p.mouse.move(1, 1);
              assert.equal(
                await scroll.evaluate(
                  (s) => getComputedStyle(s, "::-webkit-scrollbar-thumb").backgroundColor,
                ),
                "rgba(0, 0, 0, 0)",
                key + " idle thumb",
              );
              const rail = await scroll.boundingBox();
              await p.mouse.move(rail.x + rail.width - 4, rail.y + 12);
              assert.notEqual(
                await scroll.evaluate(
                  (s) => getComputedStyle(s, "::-webkit-scrollbar-thumb").backgroundColor,
                ),
                "rgba(0, 0, 0, 0)",
                key + " hover thumb",
              );
              assert.equal(
                await scroll.evaluate(
                  (s) => getComputedStyle(s, "::-webkit-scrollbar-button").display,
                ),
                "none",
                key + " no arrow buttons",
              );
              await p.mouse.down();
              await p.mouse.move(rail.x + rail.width - 4, rail.y + 80, { steps: 6 });
              await p.mouse.up();
              await p.waitForFunction(
                (selector) => document.querySelector(selector).scrollTop > 0,
                scrollSelector,
              );
              await scroll.evaluate((s) => {
                s.scrollTop = 0;
              });
              await p.mouse.move(rail.x + rail.width / 2, rail.y + rail.height / 2);
              await p.mouse.wheel(0, 350);
              await p.waitForFunction(
                (selector) => document.querySelector(selector).scrollTop > 0,
                scrollSelector,
              );
              if (screenshots) await p.screenshot({ path: `${out}/${key}-scroll.png` });
            }
            await scroll.evaluate((s) => (s.scrollTop = s.scrollHeight));
            const after = await close.boundingBox();
            assert(Math.abs(after.y - initial.close.top) < 1, key + " close moved");
            if (initial.scroll.content > initial.scroll.height + 1)
              assert(await scroll.evaluate((s) => s.scrollTop > 0), key + " cannot scroll");
            const controls = scroll.locator("button,input,select");
            for (const ctl of [
              controls.first(),
              ...(await scroll.locator('input[type="number"]').all()),
              controls.last(),
            ])
              if (await ctl.isVisible()) {
                await ctl.focus();
                const r = await ctl.boundingBox(),
                  s = await scroll.boundingBox();
                if (r && s && r.height <= s.height)
                  assert(
                    r.y >= s.y - 1 && r.y + r.height <= s.y + s.height + 1,
                    key +
                      " focus clipped " +
                      JSON.stringify({ r, s, html: await ctl.evaluate((e) => e.outerHTML) }),
                  );
              }
            rows.push({ engine, app, theme, width, height, font, ...initial });
            await scroll.evaluate((s) => (s.scrollTop = 0));
          }
        await closeDialog();
        async function closeDialog() {
          await dialog.locator(".air-dismiss").first().click();
          await dialog.waitFor({ state: "hidden" });
        }
        await p.close();
        console.log(engine, app, theme, "passed");
      }
  } finally {
    await b.close();
    await writeFile(`${out}/results.json`, JSON.stringify(rows, null, 2));
  }
}
