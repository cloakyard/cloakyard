// Run against the full offline study. Write the measured rows to stdout.
import assert from "node:assert/strict";
import { browser, errors, open } from "./review-browser.mjs";

async function visit(page, slug) {
  await page.evaluate((name) => {
    location.hash = "visit-" + name;
  }, slug);
  const group = page.locator("#story-" + slug + "[open] .choices");
  await group.waitFor();
  await group.evaluate((g) => {
    g.scrollIntoView({ block: "center", behavior: "instant" });
    g.dataset.changes = "0";
    g.addEventListener("change", () => (g.dataset.changes = String(+g.dataset.changes + 1)));
  });
  await page.waitForTimeout(90);
  return group;
}

function sample(group) {
  return group.evaluate((g) => {
    const controls = [...g.querySelectorAll("input")];
    const lens = getComputedStyle(g, "::before");
    const box = g.closest(".example");
    const offset = (part) => new DOMMatrixReadOnly(getComputedStyle(g, part).transform).m41;
    const label = box.querySelector('.sample-result-copy [aria-hidden="false"]');
    return {
      scene: Number(box.dataset.choice),
      chosen: controls.findIndex((i) => i.checked),
      preview: box.hasAttribute("data-preview"),
      changes: Number(g.dataset.changes),
      announced: box.querySelector("[aria-live]").textContent,
      visible: label.textContent,
      slots: controls.map((i) => {
        const { x, y, width: w, height: h } = i.getBoundingClientRect();
        const mid = x + w / 2;
        return [
          mid,
          y + h / 2,
          w,
          h,
          ...[y + 1, y + h - 1].map((py) => document.elementFromPoint(mid, py) === i),
        ];
      }),
      group: g.offsetHeight,
      face: parseFloat(lens.height),
      width: parseFloat(lens.width),
      marker: new DOMMatrixReadOnly(getComputedStyle(g.querySelector(".choice-mark")).transform)
        .m41,
      glass: offset("::before"),
      side: g.dataset.side,
      duration: lens.transitionDuration.split(",")[0],
    };
  });
}

// A busy compositor can still be painting the last frame at a fixed delay.
// Measure the final transform once both the face and mark have landed.
async function settled(group) {
  await group.evaluate(async (g) => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    await Promise.all(
      g
        .getAnimations({ subtree: true })
        .filter((a) => a.transitionProperty === "transform")
        .map((a) => a.finished),
    );
  });
  return sample(group);
}

async function check(page, slug, contact, heights) {
  const group = await visit(page, slug);
  const a = await sample(group);
  assert.deepEqual([a.group, a.face], heights);
  for (const [, , w, h, top, bottom] of a.slots) {
    assert.ok(h >= 44 && w >= 44 && top && bottom && Math.abs(w - a.width) < 0.1);
  }
  const start = a.chosen,
    end = start === 0 ? 1 : 0,
    sign = end - start;
  const [x, y, w, h] = a.slots[start],
    [to] = a.slots[end];
  const gap = (to + x) / 2;
  assert.ok(Math.abs(Math.abs(to - x) - w - 4) < 0.1);
  const step = (type, px) => contact(type, px, y);
  await step("Start", x);
  await step("Move", x + (to - x) * 0.34);
  const moving = await sample(group);
  assert.ok(Math.abs(moving.glass - a.glass - (to - x) * 0.34) < 1);
  assert.equal(moving.side, sign > 0 ? "right" : "left");
  await step("Move", gap + sign);
  assert.equal((await sample(group)).scene, start);
  await step("Move", to);
  await step("Move", gap - sign);
  const b = await sample(group);
  assert.equal(b.side, sign > 0 ? "left" : "right");
  assert.deepEqual([b.chosen, b.scene, b.preview, b.changes], [start, end, true, 0]);
  assert.equal(b.announced, a.announced);
  assert.notEqual(b.visible, a.visible);
  assert.equal(b.marker, a.marker);
  assert.equal(b.width, a.width);
  assert.deepEqual(b.slots, a.slots);
  await step("End", gap - sign);
  const c = await settled(group);
  assert.deepEqual([c.chosen, c.scene, c.preview, c.changes], [end, end, false, 1]);
  assert.deepEqual(c.slots, a.slots);
  assert.equal(c.announced, b.visible);
  assert.equal(c.marker, c.glass);
  assert.ok(Math.abs(c.glass - a.glass - (to - x)) < 0.1);
  assert.equal(c.duration, "0.18s");

  await step("Start", to);
  await step("Move", x);
  assert.equal((await sample(group)).scene, start);
  const outside = a.slots[0][0] - w / 2 - 2;
  await step("Move", outside);
  await step("End", outside);
  const d = await settled(group);
  assert.deepEqual([d.chosen, d.scene, d.preview, d.changes], [end, end, false, 1]);
  assert.equal(d.glass, c.glass);

  await page.keyboard.press(end === 0 ? "End" : "Home");
  const key = await sample(group);
  assert.equal(key.chosen, end === 0 ? a.slots.length - 1 : 0);
  assert.ok(Math.abs(key.marker - (a.slots[key.chosen][0] - a.slots[0][0])) < 0.1);
  assert.equal(await group.locator("input:checked:focus-visible").count(), 1);
  await page.keyboard.press("Escape");
  await group.waitFor({ state: "detached" });
  return [slug, a.group, a.face, a.width.toFixed(2), h, b.scene, c.changes, d.changes, key.chosen];
}
async function pointer(p, touch) {
  const c = touch && (await p.context().newCDPSession(p));
  return async (type, x, y) => {
    if (c) {
      await c.send("Input.dispatchTouchEvent", {
        type: "touch" + type,
        touchPoints: ["End", "Cancel"].includes(type) ? [] : [{ x, y }],
      });
    } else {
      if (type === "Start" || type === "Move") await p.mouse.move(x, y);
      if (type === "Start") await p.mouse.down();
      if (type === "End") await p.mouse.up();
    }
    if (type === "Move") await p.waitForTimeout(42);
  };
}

async function reverseDirection() {
  const p = await open(390, 844, "dark");
  const send = await pointer(p, true);
  const group = await visit(p, "roll");
  await group.evaluate((g) => (g.dir = "rtl"));
  const before = await settled(group);
  const [[right], [x, y], [left]] = before.slots;
  assert.ok(right > x && x > left);
  await send("Start", x, y);
  await send("Move", left, y);
  const moving = await sample(group);
  assert.deepEqual([moving.chosen, moving.scene, moving.side], [1, 2, "left"]);
  assert.ok(Math.abs(moving.glass - before.glass - (left - x)) < 0.1);
  await send("End");
  const after = await settled(group);
  assert.equal(after.chosen, 2);
  assert.ok(Math.abs(after.marker - (left - right)) < 0.1);
  await p.keyboard.press("ArrowRight");
  assert.equal((await sample(group)).chosen, 1);
  await p.close();
}

async function interruptions() {
  const p = await open(390, 844, "dark");
  const send = await pointer(p, true);
  const group = await visit(p, "roll");
  const { slots } = await sample(group);
  const [[left], [x, y], [right]] = slots;
  for (const how of ["Cancel", "Escape"]) {
    await send("Start", x, y);
    await send("Move", right, y);
    assert.equal((await sample(group)).scene, 2);
    if (how === "Escape") await p.keyboard.press("Escape");
    await send(how === "Cancel" ? "Cancel" : "End");
    const after = await settled(group);
    assert.deepEqual([after.chosen, after.scene, after.changes], [1, 1, 0]);
  }
  await p.touchscreen.tap((x + left) / 2 - 1, y);
  assert.equal((await settled(group)).chosen, 0);
  const scroll = () => p.locator("dialog[open]").evaluate((d) => d.scrollTop);
  const before = await scroll();
  await send("Start", right, y);
  for (let i = 1; i < 5; i++) await send("Move", right, y - 25 * i);
  await send("End");
  assert.ok((await scroll()) > before);
  assert.equal((await sample(group)).changes, 1);
  await p.close();
}

try {
  console.log(
    "viewport,theme,contact,product,track,face,slotWidth,hitHeight,previewIndex,changesAtRelease,changesAfterCancel,keyIndex",
  );
  for (const [width, height, track, face] of [
    [320, 568, 36, 30],
    [390, 844, 40, 34],
    [740, 360, 36, 30],
    [820, 1112, 44, 36],
    [1280, 800, 48, 40],
    [1440, 900, 48, 40],
  ]) {
    const touch = width < 1025;
    for (const theme of ["light", "dark"]) {
      const p = await open(width, height, theme);
      const contact = await pointer(p, touch);
      for (const slug of ["pdf", "resume", "img", "drop", "roll", "tools"]) {
        const row = await check(p, slug, contact, [track, face]);
        console.log([width + "x" + height, theme, touch ? "touch" : "mouse", ...row].join(","));
      }
      await p.close();
    }
  }
  await interruptions();
  await reverseDirection();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
