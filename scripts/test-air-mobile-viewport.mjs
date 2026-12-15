/** Real editor flows with simulated Chromium safe areas and visual viewport changes.
 * Supply AIR_EDITOR_URLS (PDF, IMG, Resume), AIR_PDF_FIXTURE and PLAYWRIGHT_MODULE
 * as for test-air-editors.mjs. Set AIR_EVIDENCE_DIR for screenshots and geometry.
 * This models a keyboard that resizes only the visual viewport, not a native IME.
 */
import assert from "node:assert/strict";
import { phoneInsets, phoneProfiles } from "./air-phone-insets.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const root = resolve(import.meta.dirname, "../..");
const [pdf, img, resume] = (
  process.env.AIR_EDITOR_URLS || "http://127.0.0.1:8471,http://127.0.0.1:8475,http://127.0.0.1:8473"
).split(",");
const evidence = process.env.AIR_EVIDENCE_DIR;
if (evidence) await mkdir(evidence, { recursive: true });
const cases = [
  {
    app: "pdf",
    url: pdf,
    field: "#metadata-title",
    actions: ".editor-mobile-sheet__header button",
  },
  {
    app: "img",
    url: img,
    field: '[aria-label="Watermark text"]',
    actions: ".editor-mobile-header button",
  },
  {
    app: "resume",
    url: resume,
    field: '[placeholder="Your name"]',
    actions: ".resume-section-close",
  },
  {
    app: "tools",
    url: pdf,
    field: "#mobile-editor-tool-search",
    actions: '[aria-label="Close tools"]',
    query: "metadata",
    result: ".editor-mobile-tool-list button",
  },
  {
    app: "search",
    url: img,
    field: "#editor-tool-search",
    actions: '[aria-label="Close tool search"]',
    query: "crop",
    result: "#tool-search-listbox [role=option]",
  },
  {
    app: "library",
    url: resume,
    field: '[name="template-search"]',
    actions: ".resume-library .air-dismiss",
    query: "modern",
  },
];
async function open(page, { app, url }) {
  const button = (name) => page.getByRole("button", { name, exact: true }).first();
  await page.goto(url);
  const file = page.locator("input[type=file]").first();
  if (url === pdf) {
    await file.setInputFiles(
      process.env.AIR_PDF_FIXTURE || resolve(root, "cloakpdf/tests/fixtures/demo/multipage.pdf"),
    );
    await page.locator('img[alt="Page 1"]').first().waitFor();
    await button("All tools").click();
    if (app === "pdf") await button("Metadata").click();
  } else if (url === img) {
    await file.setInputFiles(resolve(root, "cloakimg/scripts/fixtures/orange.webp"));
    await page.locator("canvas.upper-canvas").waitFor();
    await button("Open tools").click();
    if (app === "img") await page.getByRole("option", { name: "Watermark", exact: true }).click();
  } else {
    await button("Start blank").click();
    await page.locator(".resume-editor").waitFor();
    if (app === "library") await button(/^Template:/).click();
    else if (await button("Profile").isVisible()) await button("Profile").click();
  }
}
async function viewport(page, height, offsetTop = 0, scale = 1) {
  await page.evaluate(
    (props) => {
      for (const [key, value] of Object.entries(props))
        Object.defineProperty(window.visualViewport, key, { configurable: true, value });
      visualViewport.dispatchEvent(new Event("resize"));
      visualViewport.dispatchEvent(new Event("scroll"));
    },
    { height, offsetTop, scale },
  );
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
  );
}
const rows = [],
  errors = [];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  for (const scenario of cases)
    for (const theme of ["light", "dark"]) {
      const { app, field, actions, result, query } = scenario;
      const page = await browser.newPage({
        viewport: app === "library" ? { width: 1280, height: 720 } : { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
        colorScheme: theme,
        reducedMotion: "reduce",
        serviceWorkers: "block",
      });
      page.on("pageerror", (e) => errors.push(app + " " + e.message));
      page.setDefaultTimeout(20000);
      try {
        const cdp = await page.context().newCDPSession(page);
        await open(page, scenario);
        const input = page.locator(field).first();
        const draft = query || "Mobile check";
        await input.fill(draft);
        for (const [width, height, visible] of phoneProfiles) {
          const insets = phoneInsets(width, height, theme);
          await page.setViewportSize({ width, height });
          await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets });
          await viewport(page, height);
          for (const font of [16, 32]) {
            const key = [app, theme, width, font].join("-");
            await page.evaluate((f) => (document.documentElement.style.fontSize = f + "px"), font);
            await input.focus();
            await viewport(page, visible, 14);
            assert.equal(
              await page.locator("html").getAttribute("data-air-short-viewport"),
              "",
              key + " keyboard",
            );
            const row = await input.evaluate(
              (el, { actions, result, insets }) => {
                const { height, offsetTop } = window.visualViewport;
                function measure(target) {
                  if (!target) return { usable: false };
                  const b = target.getBoundingClientRect();
                  const hit = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
                  const scroller = target.closest(".air-scroll")?.getBoundingClientRect();
                  const usable =
                    (!scroller || (b.top >= scroller.top - 1 && b.bottom <= scroller.bottom + 1)) &&
                    b.width >= 43.5 &&
                    b.height >= 43.5 &&
                    b.left >= insets.left - 1 &&
                    b.right <= innerWidth - insets.right + 1 &&
                    b.top >= offsetTop + insets.top - 1 &&
                    b.bottom <= offsetTop + height + 1 &&
                    target.contains(hit);
                  return { box: [b.x, b.y, b.width, b.height].map(Math.round), usable };
                }
                const buttons = [...document.querySelectorAll(actions)]
                  .filter((b) => b.offsetWidth > 0)
                  .map(measure);
                if (result) buttons.push(measure(document.querySelector(result)));
                return {
                  input: measure(el),
                  buttons,
                  focused: document.activeElement === el,
                  overflow: document.documentElement.scrollWidth > innerWidth + 1,
                };
              },
              { actions, result, insets },
            );
            rows.push({ key, ...row });
            if (
              !row.input.usable ||
              !row.focused ||
              row.overflow ||
              !row.buttons.length ||
              row.buttons.some((b) => !b.usable)
            )
              errors.push(key + " " + JSON.stringify(row));
            if (evidence && [320, 536].includes(width))
              await page.screenshot({
                path: resolve(evidence, key + ".png"),
                clip: { x: 0, y: 14, width, height: visible },
              });
            if (width === 320) {
              await viewport(page, visible, 14, 2);
              assert.equal(
                await page.locator("html").getAttribute("data-air-short-viewport"),
                null,
                key + " pinch zoom",
              );
            }
            await viewport(page, height);
            assert.equal(
              await page.locator("html").getAttribute("data-air-short-viewport"),
              null,
              key + " dismissal",
            );
            assert.equal(await input.inputValue(), draft, key + " draft");
            if (app === "img") await page.locator(".editor-mobile-dock").waitFor();
          }
        }
        console.log(app, theme, rows.length, errors.length);
      } catch (err) {
        errors.push(app + " " + theme + " " + err.message);
      } finally {
        await page.close();
      }
    }
} finally {
  await browser.close();
}
if (evidence)
  await writeFile(resolve(evidence, "results.json"), JSON.stringify({ rows, errors }, null, 2));
assert.deepEqual(errors, []);
console.log(rows.length + " mobile viewport layouts passed");
