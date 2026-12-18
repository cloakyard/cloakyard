// Measure the portable CSS, including the two window boundaries, without
// product overrides. The dialog and editor suites cover the integrated UI.
import assert from "node:assert/strict";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join } from "node:path";
import { controlScale, reviewSizes } from "../docs/air/evidence/air-glass/layout.mjs";
import { roles } from "../docs/air/evidence/air-glass/typography.mjs";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const dir = process.env.AIR_EVIDENCE_DIR;
const source = (name) => readFile(new URL("../design/air/" + name, import.meta.url), "utf8");
const css = await source("air.css");
const sizes = [...reviewSizes(await source("contract.md")), [767, 800], [768, 499], [768, 500]];
const rows = [];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  for (const coarse of [false, true]) {
    const page = await browser.newPage({ hasTouch: coarse, reducedMotion: "reduce" });
    await page.setContent(
      `<!doctype html><html data-air-glass="cloakimg" lang="en"><style>` +
        css +
        `</style>
    <header class="air-editor-menu-heading"><h2 data-role="title">Actions</h2><button class="air-icon-button air-dismiss" aria-label="Close"></button></header>
    <h2 class="air-floating-title" data-role="title">Export</h2>
    <button class="air-button" data-role="action">Apply</button>
    <div class="air-segments"><button data-role="action">PNG</button><label class="air-segment" data-role="action">JPEG</label></div>
    <label class="air-label" data-role="label" for="value">Quality</label>
    <div class="air-field-group"><input class="air-field" id="value" data-role="editable" type="number" value="85"><span class="air-field-unit" data-role="note">%</span></div>
    <select class="air-field" data-role="editable"><option>JPG</option></select>
    <button class="air-field air-select-trigger" data-role="editable">Image</button>
    <label class="air-switch-row" data-role="body">Preview<small data-role="note">Local only</small></label>
    <p class="air-help air-help--error" data-role="note">Choose a valid filename.</p>
    <div class="air-menu-label" data-role="label">File</div>
    <span data-role="meta" style="font:400 var(--air-text-meta)/1.5 var(--air-font)">Today</span>`,
    );
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const scale = controlScale(width, height, coarse);
      for (const theme of ["light", "dark"]) {
        await page.emulateMedia({ colorScheme: theme });
        for (const root of [16, 32]) {
          const metrics = await page.evaluate(async (size) => {
            document.documentElement.style.fontSize = size + "px";
            await document.fonts.ready;
            return Array.from(document.querySelectorAll("[data-role]"), (el) => {
              const s = getComputedStyle(el);
              return {
                role: el.dataset.role,
                selector: el.className || el.tagName,
                size: parseFloat(s.fontSize),
                weight: Number(s.fontWeight),
                line: parseFloat(s.lineHeight),
                tracking: parseFloat(s.letterSpacing) || 0,
                font: s.fontFamily,
              };
            });
          }, root);
          for (const m of metrics) {
            const key = [width, height, coarse, theme, root, m.selector].join("/");
            const r = roles[m.role === "editable" && scale.name === "Pointer" ? "body" : m.role];
            const size = (m.role === "title" ? scale.title / 16 : r.size) * root;
            assert(m.font.includes("system-ui"), key + " system fallback");
            assert.equal(m.size, size, key + " type size");
            assert.equal(m.weight, r.weight, key + " weight");
            assert(Math.abs(m.line - size * r.leading) < 0.02, key + " leading " + m.line);
            assert(
              Math.abs(m.tracking - size * r.tracking) < 0.02,
              key + " tracking " + m.tracking,
            );
          }
          rows.push([
            width,
            height,
            coarse ? "touch" : "mouse",
            theme,
            root,
            metrics.find((x) => x.role === "title").size,
            metrics.find((x) => x.role === "editable").size,
            metrics.length,
          ]);
        }
      }
    }
    await page.close();
  }
} finally {
  await browser.close();
}
if (dir) {
  await mkdir(dir, { recursive: true });
  await writeFile(
    join(dir, "web-type.csv"),
    "width,height,input,theme,root,title,editable,samples\n" +
      rows.map((r) => r.join(",") + "\n").join(""),
  );
}
console.log(
  rows.length,
  "typography layouts,",
  rows.reduce((n, row) => n + row.at(-1), 0),
  "role checks passed",
);
