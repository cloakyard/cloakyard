// Use the production résumé app and Chromium's input protocol to exercise real composition events.
// This does not install an OS input method or open a mobile keyboard.
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { blankResume } = await import(
  pathToFileURL(
    resolve(
      process.env.AIR_FAMILY_ROOT || resolve(import.meta.dirname, "../.."),
      "cloakresume/src/data/blankResume.ts",
    ),
  )
);
const url = process.env.AIR_EDITOR_URLS?.split(",")[2];
assert(url, "Set AIR_EDITOR_URLS to PDF, IMG and résumé builds");
const headed = process.env.AIR_SCREEN_READER === "1";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: !headed,
  args: ["--force-renderer-accessibility"],
});
const draft = {
  resume: {
    ...blankResume,
    profile: { ...blankResume.profile, name: "Sample", summary: "Keep the original draft." },
  },
  templateId: "ats-plain",
  primary: "#047857",
  paperSize: "a4",
  activeSection: "profile",
};
try {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 960 },
      hasTouch: width < 1024,
      reducedMotion: "reduce",
      colorScheme: width === 768 ? "dark" : "light",
      serviceWorkers: "block",
    });
    const cdp = await page.context().newCDPSession(page);
    const pause = async () => {
      if (headed) await page.waitForTimeout(1200);
    };
    await page.goto(url, { waitUntil: "domcontentloaded" });
    await page.evaluate(
      (data) => localStorage.setItem("cloakresume:v1", JSON.stringify(data)),
      draft,
    );
    await page.reload({ waitUntil: "domcontentloaded" });
    await page.getByRole("button", { name: "Resume editing", exact: true }).click();
    await page.locator('.resume-root[data-template-ready="true"]').waitFor();
    const open = async () => {
      if (width < 1024) {
        await page.getByRole("button", { name: "More actions" }).press("Enter");
        await page
          .locator('[role="dialog"]')
          .getByText("Template", { exact: true })
          .first()
          .click();
      } else await page.locator('button[aria-label^="Template:"]').press("Enter");
      await page.locator(".resume-library").waitFor();
      await pause();
    };
    const search = page.getByRole("searchbox", { name: "Search templates" });
    const choices = page.locator(".resume-template-choice");
    const compose = (text) =>
      cdp.send("Input.imeSetComposition", {
        text,
        selectionStart: text.length,
        selectionEnd: text.length,
      });
    const saved = () => page.evaluate(() => JSON.parse(localStorage.getItem("cloakresume:v1")));
    const original = (await saved()).resume;
    assert.equal(original.profile.summary, draft.resume.profile.summary);
    await open();
    await search.focus();
    await compose("仮入力");
    assert.equal(await search.inputValue(), "仮入力");
    assert.equal(await choices.count(), 17);
    await compose("");
    assert.equal(await search.inputValue(), "");
    assert.equal(await choices.count(), 17);
    await compose("Pris");
    assert.equal(await choices.count(), 17);
    await page.setViewportSize({ width: width === 1440 ? 768 : 1024, height: 768 });
    assert.ok(await search.evaluate((el) => document.activeElement === el));
    await cdp.send("Input.insertText", { text: "Prism" });
    await page.waitForFunction(
      () => document.querySelectorAll(".resume-template-choice").length === 1,
    );
    assert.match(await choices.getAttribute("aria-label"), /^Prism template/);
    assert.equal(await choices.getAttribute("aria-pressed"), "false");
    await pause();
    await page.keyboard.press("Escape");
    await page.locator(".resume-library").waitFor({ state: "hidden" });
    await pause();
    assert.equal((await saved()).templateId, draft.templateId);
    await page.setViewportSize({ width, height: width === 390 ? 844 : 960 });
    await open();
    await search.fill("Prism");
    await choices.focus();
    await pause();
    await choices.press("Enter");
    await page.locator(".resume-library").waitFor({ state: "hidden" });
    await page.waitForFunction(
      () => JSON.parse(localStorage.getItem("cloakresume:v1")).templateId === "prism",
    );
    const result = await saved();
    assert.deepEqual(result.resume, original);
    assert.equal(result.primary, draft.primary);
    assert.equal(result.paperSize, draft.paperSize);
    assert.equal(
      await page.evaluate(() => document.activeElement.getAttribute("aria-label")),
      width === 1440 ? "Template: Prism" : "More actions",
    );
    await pause();
    await open();
    assert.match(
      await page.locator('.resume-template-choice[aria-pressed="true"]').getAttribute("aria-label"),
      /^Prism template/,
    );
    await page.keyboard.press("Escape");
    await page.locator(".resume-library").waitFor({ state: "hidden" });
    await page.close();
    console.log(
      width,
      "composition cancelled and committed across reflow, preview dismissed, Prism applied and retained",
    );
  }
} finally {
  await browser.close();
}
