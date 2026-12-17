// Inspect the first screen without scrolling any locator into view.
// --measure-only records the previous build without applying the new bounds.
import assert from "node:assert/strict";
import { browser, errors, open } from "./review-browser.mjs";
import { products, touch, pointer, visit } from "./review-visits.mjs";

const baseline = process.argv.includes("--measure-only");
async function read(dialog) {
  return dialog.evaluate((d) => {
    const hero = d.querySelector(".story-hero");
    const [primary, example] = hero.querySelectorAll(".air-button");
    const title = hero.querySelector("h1");
    const rect = (node) => node.getBoundingClientRect();
    const a = rect(primary),
      b = rect(example),
      copy = rect(hero.querySelector(".story-copy")),
      art = rect(hero.querySelector(".air-composer"));
    const gap = art.left >= copy.right ? art.left - copy.right : art.top - copy.bottom;
    function hit(button) {
      const r = rect(button);
      return [r.top + 1, r.bottom - 1].every((y) =>
        button.contains(document.elementFromPoint(r.left + r.width / 2, y)),
      );
    }
    return {
      clearance: [a, b, copy, art].map((r) => Math.floor(d.clientHeight - r.bottom)),
      gap: Math.floor(gap),
      lines: Math.round(rect(title).height / parseFloat(getComputedStyle(title).lineHeight)),
      pair: a.right <= b.left && Math.abs(a.top - b.top) < 1,
      fit:
        !d.scrollTop &&
        d.scrollWidth === d.clientWidth &&
        art.top >= 0 &&
        art.left >= 0 &&
        art.right <= d.clientWidth &&
        Math.abs(art.height - 0.75 * art.width) < 0.1,
      targets: [primary, example].map((el) => rect(el).height),
      faces: [primary, example].map((el) => parseFloat(getComputedStyle(el, "::before").height)),
      live: hit(primary) && hit(example),
    };
  });
}
async function sweep(theme, hasTouch, sizes) {
  const p = await open(390, 844, theme, { hasTouch, reducedMotion: "reduce" });
  for (const name of products) {
    const dialog = await visit(p, name);
    await p.waitForSelector(".story[data-quiet]");
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      await dialog.evaluate(async (d) => {
        d.scrollTo({ top: 0, behavior: "instant" });
        await new Promise((r) => requestAnimationFrame(r));
      });
      const m = await read(dialog);
      const row = [
        width + "x" + height,
        hasTouch ? "touch" : "mouse",
        theme,
        name,
        ...m.clearance,
        m.gap,
        m.lines,
        Number(m.pair),
        m.targets[0],
        m.faces[0],
      ].join(",");
      console.log(row);
      if (baseline) continue;
      assert.ok(m.fit && m.lines === 2 && m.pair && m.live && m.gap >= 16, row);
      assert.ok(Math.min(...m.clearance) >= 8 && Math.min(...m.targets) >= 44, row);
      const face = width <= 360 || height < 500 ? 38 : hasTouch && width >= 768 ? 44 : 40;
      assert.deepEqual(m.faces, [face, face], row);
    }
    await p.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
  }
  await p.close();
}

async function contact(theme) {
  const p = await open(1280, 800, theme);
  const panel = await visit(p, "resume");
  await p.waitForSelector(".story:not([data-quiet])");
  const buttons = panel.locator(".air-hero-actions .air-button");
  for (const button of await buttons.all()) {
    const sample = () =>
      button.evaluate((el) => {
        const face = getComputedStyle(el, "::before");
        const rect = (node) => {
          const { x, y, width, height } = node.getBoundingClientRect();
          return [x, y, width, height];
        };
        return {
          boxes: [el, el.firstElementChild, el.lastElementChild].map(rect),
          fill: face.backgroundColor,
          shadow: face.boxShadow,
          time: face.transitionDuration,
        };
      });
    const rest = await sample();
    await button.hover();
    await p.mouse.down();
    await p.waitForTimeout(200);
    const held = await sample();
    assert.deepEqual(held.boxes, rest.boxes);
    assert.notEqual(held.fill, rest.fill);
    assert.notEqual(held.shadow, rest.shadow);
    assert.equal(held.time.split(",")[0], "0.12s");
    await p.mouse.move(1, 1);
    await p.mouse.up();
    assert.deepEqual(await sample(), rest);
  }
  await buttons.first().focus();
  await p.keyboard.press("Tab");
  assert.deepEqual(
    await buttons.last().evaluate((el) => {
      const face = getComputedStyle(el, "::before");
      return [el.matches(":focus-visible"), face.outlineWidth, face.outlineOffset];
    }),
    [true, "2px", "3px"],
  );
  await p.close();
}
try {
  console.log(
    "viewport,input,theme,product,belowPrimary,belowExample,belowCopy,belowArt,gap,titleLines,oneRow,hitHeight,faceHeight",
  );
  for (const theme of ["light", "dark"]) {
    await sweep(theme, true, [
      ...touch,
      [384, 690],
      [430, 932],
      [568, 568],
      [768, 768],
      [820, 768],
      [1024, 320],
    ]);
    await sweep(theme, false, [...pointer, [960, 360], [1280, 540], [1280, 720]]);
    if (!baseline) await contact(theme);
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
