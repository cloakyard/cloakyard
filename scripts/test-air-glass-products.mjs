// Run against disposable local builds. No product data or remote model required.
import assert from "node:assert/strict";
import { join, resolve } from "node:path";
import { mkdir } from "node:fs/promises";
import { pathToFileURL } from "node:url";
const driver = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = driver.default ?? driver;
const urls = process.env.AIR_GLASS_URLS?.split(",");
assert.equal(urls?.length, 7, "Supply directory, IMG, Resume, PDF, Drop, Roll and Tools URLs");
const root = resolve(process.argv[2] || "..");
const { blankResume } = await import(
  pathToFileURL(join(root, "cloakresume/src/data/blankResume.ts"))
);
const fixture =
  process.env.AIR_PDF_FIXTURE || join(root, "cloakpdf/tests/fixtures/demo/multipage.pdf");
const output = process.env.AIR_EVIDENCE_DIR;
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
const errors = [];
const button = (p, name) => p.getByRole("button", { name, exact: true });
async function open(index, width, height, colorScheme, hasTouch) {
  const page = await browser.newPage({
    viewport: { width, height },
    colorScheme,
    hasTouch,
    reducedMotion: colorScheme === "light" ? "no-preference" : "reduce",
    serviceWorkers: "block",
  });
  page.setDefaultTimeout(12000);
  page.on("pageerror", (e) => errors.push(String(e)));
  if (index === 2)
    await page.addInitScript(
      (resume) => {
        const draft = {
          resume,
          templateId: "ats-plain",
          primary: "#047857",
          paperSize: "a4",
          activeSection: "experience",
        };
        localStorage.setItem("cloakresume:v1", JSON.stringify(draft));
        localStorage.setItem(
          "cloakresume:application:fixture",
          JSON.stringify({ ...draft, applicationLabel: "North" }),
        );
      },
      {
        ...blankResume,
        profile: { ...blankResume.profile, name: "Alex" },
        experience: [
          {
            id: "a",
            title: "Editor",
            company: "North",
            start: "2020",
            end: "2025",
            location: "",
            bullets: ["One"],
          },
        ],
      },
    );
  await page.goto(urls[index]);
  await page.locator("html[data-air-glass] main").first().waitFor({ state: "attached" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      Array.from(document.images)
        .filter((image) => image.getBoundingClientRect().top < innerHeight && image.currentSrc)
        .map((image) => image.decode().catch(() => {})),
    );
  });
  return page;
}
async function brokenPhoto(p) {
  await p
    .locator("input[type=file]")
    .first()
    .setInputFiles({
      name: "broken.png",
      mimeType: "image/png",
      buffer: Buffer.from([137, 80, 78, 71, 13, 10, 26, 10, 0, 0]),
    });
  const back = button(p, "Back to start");
  await back.waitFor();
  assert(await back.evaluate((el) => el === document.activeElement));
  for (const key of ["Tab", "Shift+Tab", "Control+k", "Tab"]) {
    await p.keyboard.press(key);
    assert.equal(await p.locator(".editor-shell button:not([inert] *)").count(), 1);
  }
  await back.click();
  await p.locator(".img-entry .img-dropzone__actions button:focus").waitFor();
}
async function resume(p, touch) {
  // Place a representative cache notice in the production notice slot.
  assert(
    await p.evaluate(() => {
      const banner = document.createElement("section");
      banner.className = "air-update";
      banner.dataset.state = "offline";
      banner.innerHTML = '<div class="air-update-panel">Core app cached</div>';
      document.querySelector(".resume-app").append(banner);
      const safe =
        banner.getBoundingClientRect().bottom <=
        document.querySelector(".resume-site").getBoundingClientRect().top;
      banner.remove();
      return safe;
    }),
  );
  await button(p, "Local drafts").first().click();
  await button(p, "Remove North").click();
  const nested = p.locator("[data-air-layer=nested] [role=dialog]");
  await nested.waitFor();
  await p
    .locator(".air-modal-viewport[inert] > .air-presence-backdrop")
    .waitFor({ state: "hidden" });
  assert.equal(await p.locator(".air-modal-viewport > .air-presence-backdrop:visible").count(), 1);
  await p.evaluate(() =>
    document.activeElement.dispatchEvent(
      new KeyboardEvent("keydown", { key: "Escape", bubbles: true, isComposing: true }),
    ),
  );
  assert(await nested.isVisible());
  await p.keyboard.down("Escape");
  await nested.waitFor({ state: "detached" });
  await p.keyboard.down("Escape");
  await p.keyboard.up("Escape");
  assert(await button(p, "Remove North").isVisible());
  await p.keyboard.press("Escape");
  await button(p, "Remove North").waitFor({ state: "detached" });
  await p.getByText("Resume editing", { exact: false }).first().click();
  if (p.viewportSize().width < 1024) return;
  await p.locator(".resume-date-trigger").first().click();
  await button(p, "Select year").click();
  await p.locator('[aria-label="Years"]').waitFor();
  await p.keyboard.down("Escape");
  await p.keyboard.down("Escape");
  await p.keyboard.up("Escape");
  assert(await button(p, "Select year").isVisible());
  const press = touch ? "tap" : "click";
  const action = button(p, "Export to PDF");
  await action[press]();
  await button(p, "Select year").waitFor({ state: "hidden" });
  assert.equal(await p.locator("[aria-modal=true]:visible").count(), 0);
  await button(p, "Primary colour").click();
  await p.locator(".resume-colour-picker").waitFor();
  await p.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter((a) => a.effect.getTiming().iterations === 1)
        .map((a) => a.finished.catch(() => {})),
    ),
  );
  assert(
    await p.evaluate(() => {
      const rect = document.querySelector(".resume-colour-picker").getBoundingClientRect();
      return [...document.querySelectorAll(".resume-preview-tools button")].every((b) => {
        const { x, y, width, height } = b.getBoundingClientRect();
        const cx = x + width / 2,
          cy = y + height / 2;
        return cx < rect.left || cx > rect.right || cy < rect.top || cy > rect.bottom;
      });
    }),
  );
  await action[press]();
  await p.locator(".resume-colour-picker").waitFor({ state: "hidden" });
  assert.equal(await p.locator("[aria-modal=true]:visible").count(), 0);
  await p.locator('nav button[aria-label="Profile"]').first().click();
  const logo = p.locator(".resume-logo-trigger").first();
  await logo[press]();
  await p.locator(".resume-logo-picker").waitFor();
  await action[press]();
  await p.locator(".resume-logo-picker").waitFor({ state: "hidden" });
  assert.equal(await p.locator("[aria-modal=true]:visible").count(), 0);
  assert(await logo.evaluate((el) => el === document.activeElement));
  await action[press]();
  await p.locator("[aria-modal=true]:visible").first().waitFor();
}
async function pdf(p, touch) {
  await p.locator("input[type=file]").first().setInputFiles(fixture);
  const press = touch ? "tap" : "click";
  await button(p, "N-up").first()[press]();
  await p.locator('[aria-label="N-up settings"] [role=combobox]').first()[press]();
  await p.locator("[role=listbox]").waitFor();
  const action = button(p, "Export");
  await action[press]();
  await p.locator("[role=listbox]").waitFor({ state: "hidden" });
  assert.equal(await p.locator("[aria-modal=true]:visible").count(), 0);
  await action[press]();
  await p.locator("[aria-modal=true]:visible").first().waitFor();
}
try {
  for (const [w, h] of [
    [1280, 720],
    [390, 844],
    [820, 1112],
    [1440, 900],
  ]) {
    for (const theme of ["light", "dark"]) {
      const touch = w < 1024 || theme === "dark";
      for (const i of [2, 3, 1, 0, 4, 5, 6]) {
        const p = await open(i, w, h, theme, touch);
        try {
          assert(
            await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
            "layout width",
          );
          if (output) await p.screenshot({ path: join(output, [i, w, theme].join("-") + ".png") });
          if (i === 1) await brokenPhoto(p);
          if (i === 2) await resume(p, touch);
          if (i === 3 && w >= 1024) await pdf(p, touch);
          console.log(i, w, theme, touch ? "touch" : "pointer", "passed");
        } catch (error) {
          console.error(
            "Product",
            i,
            w,
            theme,
            await p
              .locator("body")
              .innerText()
              .then((s) => s.slice(-340)),
          );
          throw error;
        } finally {
          await p.close();
        }
      }
    }
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
