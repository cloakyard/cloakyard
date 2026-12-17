// Verify all visits against the same offline file, including a touch that
// starts on the moving artwork. Use the directory verifier for the long scroll.
import assert from "node:assert/strict";
import { browser, errors, open } from "./review-browser.mjs";

const apps = ["pdf", "resume", "img", "drop", "roll", "tools"];
async function swipe(page) {
  const grip = page.locator(".paper-grip").first();
  await grip.waitFor();
  const box = await grip.boundingBox();
  assert.ok(
    await page
      .locator(".paper-grip")
      .evaluateAll((grips) => grips.every((g) => g.offsetWidth >= 44 && g.offsetHeight >= 44)),
  );
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  const c = await page.context().newCDPSession(page);
  for (let i = 0; i <= 5; i++) {
    await c.send("Input.dispatchTouchEvent", {
      type: i === 0 ? "touchStart" : i === 5 ? "touchEnd" : "touchMove",
      touchPoints: i === 5 ? [] : [{ x, y: y - i * 25 }],
    });
    await page.waitForTimeout(50);
  }
  await c.detach();
  await page.waitForFunction(() => scrollY > 15);
  assert.equal(
    await page.locator(".paper-grip[aria-pressed=true],.paper-grip[data-held]").count(),
    0,
  );
  await page.waitForTimeout(600);
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  await grip.waitFor();
  const tap = await grip.boundingBox();
  await page.touchscreen.tap(tap.x + tap.width / 2, tap.y + tap.height / 2);
  await page.locator('.destination a[href="#visit-pdf"]').tap();
  await page.waitForSelector("#story-pdf[open]");
  await page.keyboard.press("Escape");
  await page.waitForSelector(".destination a:focus");
}

async function platform(page, selector, id) {
  await page.locator(selector).click();
  await page.waitForFunction((id) => {
    const target = document.getElementById(id);
    return (
      location.hash === "#" + id &&
      document.activeElement === target &&
      Math.abs(target.getBoundingClientRect().top) < 96
    );
  }, id);
}

async function staticMarks(page) {
  const marks = page.locator(".still-grip");
  assert.equal(await marks.count(), 6);
  await marks.first().focus();
  for (const [i, slug] of apps.entries()) {
    if (i) await page.keyboard.press("ArrowRight");
    await page.waitForSelector('.destination a[href="#visit-' + slug + '"]');
    assert.ok(
      await marks
        .nth(i)
        .evaluate(
          (node) =>
            node.matches(":focus[aria-pressed=true]") &&
            node.offsetHeight >= 44 &&
            node.offsetWidth >= 44,
        ),
    );
  }
  await page.keyboard.press("Tab");
  await page.waitForSelector(".destination a:focus");
}
async function visit(page, slug, quiet) {
  const link = page.locator("#tool-" + slug + " .tool-name");
  // The reveal can still be settling when the link first comes into view.
  // Browser history should restore the position at activation.
  await link.evaluate((a) => {
    a.scrollIntoView({ block: "center", behavior: "instant" });
    a.addEventListener(
      "click",
      () => {
        a.dataset.departure = String(scrollY);
      },
      { once: true },
    );
  });
  await link.click();
  const top = Number(await link.getAttribute("data-departure"));
  const panel = page.locator("#story-" + slug + "[open]");
  await panel.waitFor();
  assert.deepEqual(
    await panel.evaluate((d) =>
      [d, ...d.querySelectorAll("[id]")]
        .filter((node) => document.querySelectorAll("#" + CSS.escape(node.id)).length !== 1)
        .map((node) => node.id),
    ),
    [],
  );
  await panel
    .locator(
      quiet
        ? ".air-composer picture img"
        : ".air-composer:is([data-art-state=playing],[data-art-state=complete])",
    )
    .waitFor();
  assert.ok(await panel.evaluate((d) => d.clientWidth === d.scrollWidth && d.scrollTop === 0));
  const header = panel.locator(".visit-bar");
  assert.ok(
    await header.evaluate((bar) => {
      const [back, brand, source] = Array.from(bar.children, (n) => n.getBoundingClientRect());
      return (
        back.width >= 44 &&
        back.height >= 44 &&
        source.width >= 44 &&
        source.height >= 44 &&
        back.right <= source.left &&
        (brand.top >= back.bottom || (back.right <= brand.left && brand.right <= source.left))
      );
    }),
  );
  const primary = await panel
    .locator(".air-button--primary")
    .evaluateAll((nodes) => nodes.map((a) => a.href));
  assert.deepEqual(
    primary,
    Array(2).fill(
      "https://" + slug + ".cloakyard.com/" + (apps.indexOf(slug) < 3 ? "" : "#download"),
    ),
  );
  await panel.locator(".air-button--quiet").click();
  await page.waitForFunction(
    () =>
      document.querySelector("#sample-title:focus") &&
      document.querySelector("dialog").scrollTop > 0,
  );
  const options = panel.locator(".choices input");
  const layout = () =>
    panel
      .locator(".choices")
      .evaluate((group) => [
        group.offsetWidth,
        group.offsetHeight,
        group.closest("dialog").scrollHeight,
      ]);
  const initial = await layout();
  const targets = await options.evaluateAll((ns) => ns.map((n) => [n.offsetWidth, n.offsetHeight]));
  for (const [w, h] of targets) {
    assert.ok(w >= 44 && h >= 44 && Math.abs(w - targets[0][0]) <= 1);
  }
  const checked = panel.locator(".choices input:checked");
  const value = await checked.inputValue();
  await checked.press("ArrowRight");
  assert.notEqual(await checked.inputValue(), value);
  assert.equal(await panel.locator(".sample-result-copy [aria-hidden=false]").count(), 1);
  await panel.locator(".proof.rest").waitFor();
  assert.deepEqual(await layout(), initial);
  await panel.evaluate((d) => d.scrollTo({ top: 0, behavior: "instant" }));
  await panel.evaluate((d) => d.scrollTo({ top: d.scrollHeight, behavior: "instant" }));
  assert.notEqual(await checked.inputValue(), value);
  assert.ok(await panel.evaluate((d) => d.scrollWidth === d.clientWidth));
  assert.ok(
    await header.evaluate((bar) => {
      const sticky = getComputedStyle(bar).position === "sticky";
      const compact =
        innerHeight < 544 ||
        innerWidth < 320 ||
        bar.clientWidth < 17 * parseFloat(getComputedStyle(document.documentElement).fontSize);
      const y = bar.getBoundingClientRect().top;
      return compact ? !sticky && y < 0 : sticky && y >= 0 && y <= 16;
    }),
  );
  if (slug === "pdf") await page.goBack();
  else if (slug === "tools") await panel.locator("footer button").click();
  else if (slug === "roll") await header.locator(".return").click();
  else await page.keyboard.press("Escape");
  await page.waitForSelector(".story", { state: "detached" });
  assert.equal(await page.locator('[id^="visit-lens-"]').count(), 0);
  await page
    .waitForFunction(
      ({ top, slug }) =>
        Math.abs(scrollY - top) < 2 && document.activeElement.closest("#tool-" + slug),
      { top, slug },
    )
    .catch(async (e) => {
      console.log(
        "Return",
        top,
        await page.evaluate(() => [
          scrollY,
          document.activeElement.tagName,
          document.activeElement.closest("h3")?.id,
        ]),
      );
      throw e;
    });
}

async function run(width, height, theme, large = false) {
  const quiet = large || height < 500;
  const p = await open(width, height, theme, quiet ? { reducedMotion: "reduce" } : {});
  try {
    if (large) await p.addStyleTag({ content: "html{font-size:200%!important}" });
    if (width === 390) await swipe(p);
    if (quiet) await staticMarks(p);
    await platform(p, '.hero-actions a[href="#web-title"]', "web-title");
    await platform(p, '.platform-jump[href="#macos-title"]', "macos-title");
    await platform(p, '.platform-jump[href="#web-title"]', "web-title");
    for (const slug of apps) {
      try {
        if (slug === "drop")
          await platform(p, '.platform-jump[href="#macos-title"]', "macos-title");
        await visit(p, slug, quiet);
      } catch (error) {
        console.error(width, theme, slug);
        throw error;
      }
    }
    console.log(width, height, theme, "all visits passed");
  } finally {
    await p.close();
  }
}
try {
  await Promise.all(
    ["light", "dark"].map(async (theme) => {
      for (const [w, h] of [
        [390, 844],
        [820, 1112],
        [1280, 800],
        [1440, 900],
        [740, 360],
        [320, 568],
      ]) {
        await run(w, h, theme, w === 320);
      }
    }),
  );
  for (const [options, init] of [
    [{ forcedColors: "active" }],
    [{}, () => Object.defineProperty(navigator.connection, "saveData", { value: true })],
    [{}, () => Object.defineProperty(navigator, "deviceMemory", { value: 4 })],
  ]) {
    const p = await open(390, 844, "light", options, init);
    await staticMarks(p);
    await p.locator("#tool-roll a").click();
    await p.waitForSelector(".story[data-quiet] .proof.rest");
    assert.equal(await p.locator(".story .air-composer-frames").count(), 0);
    await p.locator(".choices input").last().check();
    await p.locator(".return").click();
    await p.waitForSelector(".story", { state: "detached" });
    await p.close();
  }
  assert.deepEqual(errors, []);
  console.log("Touch, fallback and offline checks passed");
} finally {
  await browser.close();
}
