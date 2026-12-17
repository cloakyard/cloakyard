// Exercise the saved review file. Every network request outside this one
// in-memory navigation is an error, including missing dark or motion artwork.
import { readFile } from "node:fs/promises";

const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = playwright.default ?? playwright;
const html = await readFile(process.argv[2]);
const url = "https://review.test/";
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const errors = [];
async function open(width, height, colorScheme, options = {}, init) {
  const page = await browser.newPage({
    offline: true,
    viewport: { width, height },
    colorScheme,
    hasTouch: width < 1025,
    ...options,
  });
  page.setDefaultTimeout(8000);
  page.setDefaultNavigationTimeout(30000);
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route("**/*", (route) => {
    if (route.request().url() === url)
      return route.fulfill({ contentType: "text/html", body: html });
    errors.push(route.request().url().slice(0, 120));
    return route.abort();
  });
  if (init) await page.addInitScript(init);
  await page.goto(url);
  await page.locator("h1").waitFor();
  return page;
}
export { browser, errors, open };
