// Diagnostic report for the three built editors. No real drafts or downloads.
// AIR_EDITOR_URLS is PDF, IMG, Resume. AIR_FAMILY_ROOT contains their checkouts.
import { appendFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import views from "../docs/air/evidence/air-glass/views.json" with { type: "json" };

const family = process.env.AIR_FAMILY_ROOT || resolve(import.meta.dirname, "../..");
const { blankResume } = await import(
  pathToFileURL(resolve(family, "cloakresume/src/data/blankResume.ts"))
);
const { selectEditorTool } = await import(
  pathToFileURL(resolve(family, "cloakimg/scripts/air-editor-driver.mjs"))
);
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const out = process.env.AIR_EVIDENCE_DIR || "/tmp/air-layer-handoffs";
await mkdir(out, { recursive: true });
const report = resolve(out, "handoffs.jsonl");
await writeFile(report, "");
const urls = (
  process.env.AIR_EDITOR_URLS || "http://127.0.0.1:8511,http://127.0.0.1:8512,http://127.0.0.1:8513"
).split(",");
const fixture = {
  resume: {
    ...blankResume,
    profile: {
      name: "Amara Morgan",
      title: "Design engineer",
      summary: "Designing dependable tools for local work.",
    },
    experience: [
      {
        id: "e1",
        title: "Engineer",
        company: "Studio",
        location: "Remote",
        start: "2021",
        end: "Present",
        bullets: ["Built a local editor."],
      },
    ],
  },
  templateId: "ats-plain",
  primary: "#047857",
  paperSize: "a4",
  activeSection: "profile",
};
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const totals = new Map();
async function inspect(app, url, [width, height], theme) {
  const touch = width <= 1024;
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: touch,
    colorScheme: theme,
    reducedMotion: "reduce",
    serviceWorkers: "block",
  });
  const button = (name) => p.getByRole("button", { name, exact: true }).first();
  const frame = () =>
    p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
        ),
    );
  const focusPosition = () =>
    p.evaluate(() => {
      const el = document.activeElement;
      const box = el.getBoundingClientRect();
      return {
        name: el.ariaLabel || el.tagName,
        covered:
          el !== document.body &&
          !el.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)),
      };
    });
  async function record(test, ok, detail) {
    const row = { app, width, height, theme, test, ok, detail };
    await appendFile(report, JSON.stringify(row) + "\n");
    const total = totals.get(test) || { cases: 0, findings: 0 };
    total.cases++;
    if (!ok) {
      total.findings++;
      await p.screenshot({ path: resolve(out, [app, width, theme, test].join("-") + ".png") });
    }
    totals.set(test, total);
  }
  // A locator click would retry behind the popup. Use the physical position
  // of Export and count whether this one gesture performs a second action.
  async function outside(test, trigger, overlay) {
    await trigger.click();
    await overlay.waitFor();
    await frame();
    const box = await button(app === "cloakresume" ? "Export to PDF" : "Export").boundingBox();
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2;
    if (
      await overlay.evaluate((el, [x, y]) => el.contains(document.elementFromPoint(x, y)), [x, y])
    )
      throw Error("Export point covered by picker content in " + test);
    if (touch) await p.touchscreen.tap(x, y);
    else await p.mouse.click(x, y);
    await frame();
    const listOpen = await overlay.isVisible();
    const exportOpen = await p
      .locator('#export-title,#export-dialog-title,[aria-label="Close PDF export"]')
      .first()
      .isVisible();
    await record(test, !listOpen && !exportOpen, { listOpen, exportOpen });
    if (listOpen || exportOpen) {
      await p.keyboard.press("Escape");
      await frame();
    }
  }
  try {
    p.setDefaultTimeout(12000);
    if (app === "cloakresume")
      await p.addInitScript((f) => {
        localStorage.setItem("cloakresume:v1", JSON.stringify(f));
        localStorage.setItem(
          "cloakresume:application:layer-fixture",
          JSON.stringify({ ...f, applicationLabel: "Layer fixture" }),
        );
      }, fixture);
    await p.goto(url);
    if (app === "cloakpdf") {
      await p
        .locator("input[type=file]")
        .first()
        .setInputFiles(
          process.env.AIR_PDF_FIXTURE ||
            resolve(family, "cloakpdf/tests/fixtures/demo/multipage.pdf"),
        );
      await p.locator('img[alt="Page 1"]').first().waitFor();
      await p.keyboard.press("Control+k");
      await p.getByRole("option", { name: "N-up", exact: true }).click();
      await outside(
        "layout",
        p.getByRole("combobox", { name: "Layout", exact: true }),
        p.getByRole("listbox"),
      );
    } else if (app === "cloakimg") {
      const file = p.locator("input[type=file]").first();
      // Pause only the local fixture's decode so Tab can reach the loading state.
      await p.evaluate(() => {
        const decode = window.createImageBitmap.bind(window);
        const gate = new Promise((resolve) => {
          window.resumeDecode = resolve;
        });
        window.createImageBitmap = async (source, ...args) => {
          if (source instanceof File && source.name === "orange.webp") await gate;
          return decode(source, ...args);
        };
      });
      await file.setInputFiles(resolve(family, "cloakimg/scripts/fixtures/orange.webp"));
      await p.getByText("Loading image…", { exact: true }).waitFor();
      await p.keyboard.press("Tab");
      const loadingFocus = await focusPosition();
      await record("image-loading", !loadingFocus.covered, loadingFocus);
      await p.evaluate(() => window.resumeDecode());
      await p.locator("canvas.upper-canvas").waitFor();
      await selectEditorTool(p, "Adjust");
      if (width <= 768)
        await outside(
          "adjust",
          p.getByRole("combobox", { name: "Adjustment group" }),
          p.getByRole("listbox"),
        );
      await p.goto(url);
      await file.setInputFiles({
        name: "sample.png",
        mimeType: "image/png",
        buffer: Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 1, 1]),
      });
      await p.getByText("Couldn't open this image", { exact: true }).waitFor();
      const focus = [];
      for (let i = 0; i < 4; i++) {
        await p.keyboard.press("Tab");
        focus.push(await focusPosition());
      }
      await record("image-recovery", !focus.some((x) => x.covered), focus);
    } else {
      await button("Resume editing").click();
      await p.locator('.resume-root[data-template-ready="true"]').waitFor();
      const drafts = async () => {
        if (await button("More actions").isVisible()) await button("More actions").click();
        await button("Local drafts").click();
        await p.locator('input[name="application-name"]').waitFor();
      };
      await drafts();
      const remove = p.locator('button[aria-label^="Remove Layer fixture"]');
      await remove.click();
      await button("Remove copy").waitFor();
      await frame();
      const scrims = await p.locator("[data-air-backdrop]:visible").evaluateAll((nodes) =>
        nodes.map((el) => {
          const css = getComputedStyle(el);
          return {
            level: getComputedStyle(el.parentElement).zIndex,
            background: css.backgroundColor,
            opacity: css.opacity,
          };
        }),
      );
      const dimming = scrims.filter((x) => +x.opacity > 0 && x.background !== "rgba(0, 0, 0, 0)");
      await record("nested-scrim", dimming.length === 1, scrims);
      await p.keyboard.down("Escape");
      await frame();
      const cancelled = await remove.evaluate((el) => el === document.activeElement);
      await p.keyboard.down("Escape");
      await p.keyboard.up("Escape");
      await frame();
      const retained = await remove.isVisible();
      await record("held-escape", cancelled && retained, { cancelled, retained });
      if (!retained) await drafts();
      const input = p.locator('input[name="application-name"]');
      await input.fill("Work in progress");
      await input.dispatchEvent("keydown", {
        key: "Escape",
        isComposing: true,
        keyCode: 229,
        bubbles: true,
        cancelable: true,
      });
      await frame();
      const composing = await input.isVisible();
      await record("composition", composing, { composing });
      if (composing) await p.keyboard.press("Escape");
      await outside("logo", p.locator(".resume-logo-trigger"), p.locator(".resume-logo-picker"));
      const close = p.locator(".resume-section-close");
      if (await close.isVisible()) await close.click();
      await p
        .locator(".resume-section-link[aria-label=Experience]")
        .or(p.locator(".resume-section-link").filter({ hasText: "Experience" }))
        .first()
        .click();
      const date = p.locator(".resume-date-trigger").first(),
        picker = p.locator(".resume-date-picker");
      await date.click();
      await button("Select year").click();
      await p.locator(".resume-year-grid").waitFor();
      await p.keyboard.down("Escape");
      await frame();
      const back = await picker.isVisible();
      await p.keyboard.down("Escape");
      await p.keyboard.up("Escape");
      await frame();
      const held = await picker.isVisible();
      await record("year-escape", back && held, { back, held });
      if (held) await p.keyboard.press("Escape");
      await outside("date", date, picker);
    }
  } finally {
    await p.close();
  }
}
try {
  for (const [index, app] of ["cloakpdf", "cloakimg", "cloakresume"].entries())
    for (const size of views.viewports)
      for (const theme of views.themes) await inspect(app, urls[index], size, theme);
  console.table(Object.fromEntries(totals));
  console.log("Review the observations in", report);
} finally {
  await browser.close();
}
