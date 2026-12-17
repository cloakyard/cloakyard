// Exercise the jump itself. Scrolling a locator into view before measuring
// could hide a cropped drawing or put the controls back on screen.
import assert from "node:assert/strict";
import { browser, errors, open } from "./review-browser.mjs";

const products = ["pdf", "resume", "img", "drop", "roll", "tools"];
const touch = [
  [320, 480],
  [320, 544],
  [320, 568],
  [360, 640],
  [375, 667],
  [390, 544],
  [390, 844],
  [412, 732],
  [480, 620],
  [540, 720],
  [480, 320],
  [512, 375],
  [540, 360],
  [544, 320],
  [568, 320],
  [600, 375],
  [600, 600],
  [640, 360],
  [667, 375],
  [740, 360],
  [768, 540],
  [768, 580],
  [768, 700],
  [820, 1112],
  [844, 390],
  [896, 504],
  [912, 600],
  [960, 540],
  [1024, 768],
];
const pointer = [
  [960, 540],
  [1024, 600],
  [1280, 800],
  [1440, 900],
];

async function visit(p, slug) {
  await p.evaluate((name) => {
    location.hash = "visit-" + name;
  }, slug);
  const dialog = p.locator("#story-" + slug + "[open]");
  await dialog.waitFor();
  return dialog;
}

function measure(dialog) {
  return dialog.evaluate((d) => {
    const box = (selector) => d.querySelector(selector).getBoundingClientRect();
    const bar = box(".visit-bar"),
      copy = box(".sample-copy"),
      art = box(".proof");
    const controls = box(".choices"),
      result = box(".comparison");
    const above = Math.min(art.top, copy.top) - Math.max(0, bar.bottom);
    const below = d.clientHeight - Math.max(result.bottom, art.bottom);
    const gap = art.right <= copy.left ? copy.left - art.right : art.top - copy.bottom;
    return {
      above: Math.floor(above),
      below: Math.floor(below),
      strip: Math.floor(d.clientHeight - controls.bottom),
      gap: Math.floor(gap),
      overflow: d.scrollWidth - d.clientWidth,
      heading: d.querySelector("#sample-title") === document.activeElement,
    };
  });
}

async function sweep(theme, hasTouch, sizes) {
  const p = await open(390, 844, theme, { hasTouch, reducedMotion: "reduce" });
  for (const slug of products) {
    const dialog = await visit(p, slug);
    await p.waitForSelector(".story[data-quiet]");
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      await dialog.evaluate(async (d) => {
        d.scrollTo({ top: 0, behavior: "instant" });
        await new Promise((r) => requestAnimationFrame(r));
        d.querySelector(".air-button--quiet").click();
        await new Promise((r) => requestAnimationFrame(r));
      });
      const m = await measure(dialog);
      const row = [
        width + "x" + height,
        hasTouch ? "touch" : "mouse",
        theme,
        slug,
        m.above,
        m.below,
        m.strip,
        m.gap,
      ].join(",");
      console.log(row);
      assert.ok(m.heading && m.overflow === 0 && m.gap >= 12, row);
      if (!process.argv.includes("--measure-only"))
        assert.ok(m.above >= 16 && m.below >= 16 && m.strip >= 16, row);
    }
    await p.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
  }
  await p.close();
}

// Confirm native scrolling produces intermediate frames. Only the heading
// gets focus during a jump. The first Tab reaches the checked radio.
async function motion(width, height, theme, slug) {
  const p = await open(width, height, theme);
  const dialog = await visit(p, slug);
  await p.waitForSelector(".story:not([data-quiet])");
  await dialog.evaluate((d) => {
    d.querySelector(".air-button--quiet").addEventListener("click", () => {
      let steps = 0;
      d.addEventListener("scroll", () => steps++);
      d.addEventListener(
        "scrollend",
        () => {
          d.dataset.steps = steps;
        },
        { once: true },
      );
    });
  });
  await dialog.locator(".air-button--quiet").click();
  await p.waitForSelector(".story[data-steps]");
  assert.ok(Number(await dialog.getAttribute("data-steps")) > 1);
  const frame = await measure(dialog);
  assert.ok(frame.above >= 16 && frame.below >= 16 && frame.heading, JSON.stringify(frame));
  const position = () => dialog.evaluate((d) => d.scrollTop);
  const top = await position();
  await p.keyboard.press("Tab");
  await dialog.locator(".choices input:checked:focus-visible").waitFor();
  await p.keyboard.press("ArrowRight");
  await dialog.locator(".proof.rest").waitFor();
  assert.equal(await position(), top);
  await p.close();
}

try {
  console.log("viewport,input,theme,product,topClearance,bottomClearance,belowStrip,copyArtGap");
  for (const theme of ["light", "dark"]) {
    await sweep(theme, true, touch);
    await sweep(theme, false, pointer);
  }
  if (!process.argv.includes("--measure-only")) {
    await motion(320, 568, "dark", "resume");
    await motion(568, 320, "light", "roll");
    await motion(768, 580, "dark", "drop");
    await motion(1280, 800, "light", "pdf");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
