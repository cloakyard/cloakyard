// Exercise the real guide, including changes that leave the same dialog mounted.
import assert from "node:assert/strict";

function checkLayout(zoom) {
  const $ = (s) => document.querySelector(s);
  const rect = (s) => $(s).getBoundingClientRect();
  const require = (condition, label) => {
    if (!condition) throw Error([innerWidth, innerHeight, zoom, label].join(" · "));
  };
  const compact = $("#drawer").open;
  const near = (a, b) => Math.abs(a - b) < 0.6;
  const list = rect("#index");
  const row = rect("#index [aria-current]");
  const field = rect(".find");
  require(row.top >= list.top - 1 && row.bottom <= list.bottom + 1, "current row outside list");
  require($("#index").scrollWidth <= $("#index").clientWidth, "horizontal list overflow");
  require(field.bottom <= list.top && list.height >= 44, "pinned search");
  if (compact) {
    const panel = rect("#drawer-panel");
    const close = rect("#hide-index");
    const title = rect("#drawer-panel h2");
    const inset =
      (close.width - parseFloat(getComputedStyle($("#hide-index"), "::before").width)) / 2;
    require(document.activeElement.id === "hide-index", "opening requested the keyboard");
    require(close.width === 44 && close.height === 44 && inset === 6, "close target");
    require(near(close.right - inset, field.right) &&
      near(close.top + inset - panel.top, panel.right - field.right), "unequal gutters");
    require(near(title.left + title.width / 2, field.left + field.width / 2), "title axis");
    require(panel.top >= 0 && panel.bottom <= innerHeight + 1, "panel overflow");
    require((panel.width === innerWidth) === innerWidth <= 640, "sheet breakpoint");
    const first = [...document.querySelectorAll("#index h3, #index a")]
      .map((el) => el.getBoundingClientRect())
      .find((box) => box.bottom > list.top + 9);
    require(first.top >= list.top + 7, "first label under the top fade");
    require($("#drawer:modal") && !document.getAnimations().length, "reduced motion");
  }
  $("#index").scrollTop = $("#index").scrollHeight;
  require(near(rect(".find").top, field.top), "search moved with list");
  $("#search").value = "no such family";
  $("#search").dispatchEvent(new Event("input"));
  const clear = rect("#clear");
  const target = parseFloat(getComputedStyle($("#clear")).minWidth);
  require(near(rect(".find").height, field.height) &&
    clear.width === target &&
    clear.height === target, "clear target");
  require(near(clear.top + clear.height / 2, field.top + field.height / 2) &&
    clear.left >= rect("#search").right - 1, "clear position");
  require(rect("#no-results").top >= field.bottom &&
    rect("#no-results").top < field.bottom + 32, "empty result");
  $("#clear").click();
  require(document.activeElement.id === "search" && !$("#search").value, "clear focus");
  if (compact) {
    $("#hide-index").click();
    require(!$("#drawer").open && document.activeElement.id === "browse", "opener focus");
  }
}

async function resize(page, width, height) {
  await page.setViewportSize({ width, height });
  await page.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))),
  );
}

async function transfer(p) {
  await p.evaluate(() => document.querySelector('#index a[href="#privacy/1"]').click());
  await p.tap("#browse");
  for (const [width, height] of [
    [740, 360],
    [390, 844],
    [640, 320],
    [820, 1180],
    [390, 844],
  ]) {
    await resize(p, width, height);
    assert(
      await p.evaluate(() => {
        const list = document.querySelector("#index").getBoundingClientRect();
        const row = document.querySelector("#index [aria-current]").getBoundingClientRect();
        return row.top >= list.top && row.bottom <= list.bottom;
      }),
      "Keep the current row in view after rotating to " + width,
    );
  }
  const field = await p.locator(".find").boundingBox();
  await p.touchscreen.tap(field.x + field.width / 2, field.y + 1);
  assert.equal(
    await p.evaluate(() => document.activeElement.id),
    "search",
    "Field padding accepts touch",
  );
  await p.fill("#search", "editing");
  await p.locator("#search").evaluate((input) => input.setSelectionRange(1, 4, "backward"));
  for (const w of [820, 1024, 944, 390]) {
    await resize(p, w, 768);
    assert.deepEqual(
      await p.evaluate(() => {
        const field = document.querySelector("#search");
        return [
          document.querySelector("#drawer").open,
          document.activeElement === field,
          field.value,
          field.selectionStart,
          field.selectionEnd,
          field.selectionDirection,
        ];
      }),
      [w <= 944, true, "editing", 1, 4, "backward"],
    );
  }
  await p.keyboard.down("Escape");
  await p.keyboard.down("Escape");
  await p.keyboard.up("Escape");
  assert.equal(await p.inputValue("#search"), "");
  assert(await p.isVisible("#drawer"));
  await p.keyboard.press("Escape");
  await p.waitForSelector("#drawer", { state: "hidden" });
  assert.equal(await p.evaluate(() => document.activeElement.id), "browse");
  await p.tap("#browse");
  await p.fill("#search", "checkbox");
  await p
    .locator("#search")
    .evaluate((input) =>
      input.dispatchEvent(
        new KeyboardEvent("keydown", { key: "Enter", isComposing: true, bubbles: true }),
      ),
    );
  assert(await p.isVisible("#drawer"));
  await p.keyboard.press("ArrowDown");
  await p.keyboard.press("Enter");
  await p.waitForSelector("#drawer", { state: "hidden" });
  assert.equal(await p.evaluate(() => document.activeElement.id), "name");
  assert.equal(await p.textContent("#name"), "Checkboxes & radios");
}

async function interruption(p) {
  await p.emulateMedia({ reducedMotion: "no-preference" });
  const result = await p.evaluate(() => {
    const drawer = document.querySelector("#drawer"),
      panel = document.querySelector("#drawer-panel");
    document.querySelector("#browse").click();
    const animations = drawer.getAnimations({ subtree: true });
    for (const a of animations) {
      a.pause();
      a.currentTime = 96;
    }
    const position = () => panel.getBoundingClientRect().top;
    const start = position();
    document.querySelector("#hide-index").click();
    const out = drawer.getAnimations({ subtree: true });
    for (const a of out) {
      a.pause();
      a.currentTime = 0;
    }
    return [
      animations.map((a) => a.effect.getTiming().duration),
      out.map((a) => a.effect.getTiming().duration),
      Math.abs(start - position()) < 0.5,
      drawer.matches(":modal"),
      panel.inert,
    ];
  });
  assert.deepEqual(result, [[240, 240], [160, 160], true, true, true]);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector("#drawer", { state: "hidden" });
  await p.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
  await p.tap("#browse");
  assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
  await p.touchscreen.tap(4, 4);
  assert.equal(await p.evaluate(() => document.activeElement.id), "browse");
}

export async function verifyIndex(open) {
  let count = 0;
  for (const theme of ["light", "dark"]) {
    for (const touch of [true, false]) {
      const p = await open(390, 844, theme, { hasTouch: touch });
      for (const [width, height] of [
        [320, 320],
        [320, 568],
        [390, 844],
        [536, 320],
        [640, 720],
        [641, 720],
        [740, 360],
        [820, 1180],
        [944, 700],
        [945, 700],
        [1024, 768],
        [1366, 900],
        [1600, 960],
      ]) {
        await resize(p, width, height);
        for (const zoom of [100, 200]) {
          await p.evaluate((z) => {
            document.documentElement.style.fontSize = z + "%";
            document.querySelector('#index a[href="#privacy/1"]').click();
            document.querySelector("#index").scrollTop = 0;
            if (document.querySelector("#browse").clientWidth)
              document.querySelector("#browse").click();
            else
              document.querySelector("#index [aria-current]").scrollIntoView({ block: "nearest" });
          }, zoom);
          await p.evaluate(checkLayout, zoom);
          count++;
        }
      }
      await p.close();
    }
    const p = await open(390, 844, theme);
    await transfer(p);
    await interruption(p);
    await p.close();
  }
  console.log(
    "Verified",
    count,
    "index layouts, focus transfer, interrupted motion and dismissal.",
  );
}
