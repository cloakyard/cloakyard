/** Run with Chromium against the seven built AIR_FAMILY_URLS in test-air-family order.
 * Check the actual header, open menu, footer and skip link in both cutout orientations. */
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { phoneInsets, phoneProfiles } from "./air-phone-insets.mjs";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const sites =
  process.env.AIR_FAMILY_URLS?.split(",") ??
  Array.from({ length: 7 }, (_, i) => "http://127.0.0.1:" + (8470 + i));
const evidence = process.env.AIR_EVIDENCE_DIR;
if (evidence) await mkdir(evidence, { recursive: true });
const errors = [];
let layouts = 0;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
try {
  for (const site of sites) {
    const page = await browser.newPage({
      viewport: { width: 320, height: 568 },
      hasTouch: true,
      isMobile: true,
      reducedMotion: "reduce",
      serviceWorkers: "block",
    });
    page.on("pageerror", (e) => errors.push(site + " " + e.message));
    const cdp = await page.context().newCDPSession(page);
    try {
      await page.goto(site);
      const trigger = page.locator("header details summary").first();
      await trigger.waitFor();
      for (const theme of ["light", "dark"]) {
        await page.emulateMedia({ colorScheme: theme });
        for (const [width, height] of phoneProfiles) {
          const insets = phoneInsets(width, height, theme);
          await page.setViewportSize({ width, height });
          await cdp.send("Emulation.setSafeAreaInsetsOverride", { insets });
          for (const font of [16, 32]) {
            const key = [new URL(site).host.replaceAll(":", "-"), width, theme, font].join("-");
            await page.evaluate((f) => {
              document.documentElement.style.fontSize = f + "px";
              window.scrollTo(0, 0);
            }, font);
            const compact = await trigger.isVisible();
            if (compact) await trigger.tap();
            const issues = await page.evaluate(
              ({ insets, compact }) => {
                const header = document.querySelector("header"),
                  menu = header.querySelector("details");
                const issues = [];
                function check(target) {
                  const b = target.getBoundingClientRect();
                  if (
                    b.width < 43.5 ||
                    b.height < 43.5 ||
                    b.left < insets.left - 1 ||
                    b.right > innerWidth - insets.right + 1 ||
                    b.top + scrollY < insets.top - 1
                  )
                    issues.push([
                      target.innerText.trim() || target.ariaLabel,
                      b.x,
                      b.y,
                      b.width,
                      b.height,
                    ]);
                }
                if (compact && !menu.open) issues.push("menu did not open");
                for (const n of header.querySelectorAll("summary,a,button")) {
                  if (n.offsetWidth && getComputedStyle(n).visibility !== "hidden") check(n);
                }
                if (document.documentElement.scrollWidth > innerWidth + 1)
                  issues.push("document overflow");
                const footer = document.querySelector(".air-page-footer");
                if (parseFloat(getComputedStyle(footer).paddingBottom) < insets.bottom)
                  issues.push("footer inset");
                return issues;
              },
              { insets, compact },
            );
            if (evidence && width === 320 && font === 16)
              await page.screenshot({ path: resolve(evidence, key + ".png") });
            if (compact) await trigger.tap();
            const skip = page.locator(".air-page-skip").first();
            const skipFits = await skip.evaluate((link, { left, top }) => {
              link.focus({ preventScroll: true });
              const b = link.getBoundingClientRect();
              const fits = document.activeElement === link && b.x >= left && b.y >= top;
              link.blur();
              return fits;
            }, insets);
            if (!skipFits) issues.push("skip link behind cutout");
            if (await page.locator("header details[open]").count())
              issues.push("menu did not close");
            if (issues.length) errors.push([key, issues]);
            layouts++;
          }
        }
        console.log(site, theme, layouts, errors.length);
      }
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
assert.deepEqual(errors, []);
console.log(layouts + " public phone layouts passed");
