import assert from "node:assert/strict";

// Use real keyboard focus and measure the same packed documents a reader opens.
function inspect(body, { ids, zoom }) {
  const root = body.ownerDocument.documentElement;
  root.style.fontSize = zoom + "%";
  const hint = document.querySelector("[role=tooltip]");
  for (const id of ids) {
    const control = document.getElementById(id);
    control.focus();
    const box = control.getBoundingClientRect();
    const tip = hint.getBoundingClientRect();
    const panel = control.closest(".raised")?.getBoundingClientRect();
    const check = (ok, label) => {
      if (!ok) throw Error([label, id, innerWidth, innerHeight, zoom].join(" "));
    };
    check(document.activeElement === control && !control.title, "trigger focus and name");
    check(control.getAttribute("aria-describedby") === hint.id && tip.height, "description");
    check(hint.getAnimations().length === 0, "instant");
    check(parseFloat(getComputedStyle(hint).fontSize) === (13 * zoom) / 100, "note size");
    check(tip.left >= 15.5 && tip.right <= innerWidth - 15.5, "inline fit");
    check(tip.top >= 15.5 && tip.bottom <= innerHeight - 15.5, "block fit");
    check(tip.bottom <= (panel?.top ?? box.top) - 7.5 || tip.top >= box.bottom + 7.5, "gap");
    check(hint.scrollWidth <= hint.clientWidth + 1, "wrapping");
    check(document.querySelectorAll("[aria-describedby~=tool-hint]").length === 1, "owner");
  }
  return ids.length;
}

async function checkHover(open) {
  const p = await open(1366, 900, "light");
  const next = p.locator("#next");
  const hint = p.getByRole("tooltip");
  await p.clock.install({ time: new Date("2026-10-01T12:00:00Z") });
  await p.clock.pauseAt(new Date("2026-10-01T12:00:15Z"));
  await next.evaluate((button) => button.setAttribute("aria-describedby", "num"));
  await next.hover();
  await p.clock.runFor(399);
  assert.equal(await hint.count(), 0);
  await p.clock.runFor(1);
  assert.equal(await hint.innerText(), "Checkboxes & radios");
  assert.equal(await next.getAttribute("aria-describedby"), "num tool-hint");
  const box = await next.boundingBox();
  const tip = await hint.boundingBox();
  await p.mouse.move(box.x + box.width / 2, tip.y - 4);
  await p.clock.runFor(600);
  await p.mouse.move(tip.x + tip.width / 2, tip.y + tip.height / 2);
  await p.clock.runFor(600);
  assert.equal(await hint.count(), 1);
  await p.keyboard.press("Escape");
  assert.equal(await hint.count(), 0);
  assert.equal(await next.getAttribute("aria-describedby"), "num");
  await p.locator("#previous").hover();
  await p.clock.runFor(200);
  await p.mouse.move(1, 1);
  await p.clock.runFor(400);
  assert.equal(await hint.count(), 0);
  await p.clock.resume();
  await p.close();
}

export async function verifyHints(open) {
  await checkHover(open);
  let count = 0;
  const sizes = [
    [320, 568],
    [390, 844],
    [640, 320],
    [740, 360],
    [820, 1180],
    [1024, 768],
    [1366, 900],
    [1600, 960],
  ];
  for (const theme of ["light", "dark"]) {
    const p = await open(390, 844, theme, { hasTouch: true });
    await p.keyboard.press("Tab");
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      for (const zoom of [100, 200]) {
        count += await p.locator("body").evaluate(inspect, {
          ids: ["solid", "mode", "previous", "next"],
          zoom,
        });
      }
    }
    await p.evaluate(() => document.querySelector('#index [href="#popovers/1"]').click());
    await p.tap("#launch");
    const f = p.frameLocator("#demo iframe");
    const tip = f.getByRole("tooltip");
    await f.locator("#more").tap();
    assert.equal(await tip.count(), 0);
    await f.getByRole("menu").waitFor();
    await p.keyboard.press("Escape");
    await f.locator("#more:focus").waitFor();
    assert.equal(await tip.count(), 0, "returning from a menu reopened its hint");
    for (const [width, height] of sizes) {
      await p.setViewportSize({ width, height });
      for (const zoom of [100, 200]) {
        count += await f.locator("body").evaluate(inspect, { ids: ["undo", "redo", "more"], zoom });
      }
    }
    await p.keyboard.press("Escape");
    assert.equal(await tip.count(), 0);
    await f.locator("#more:focus").waitFor();
    await p.keyboard.press("ArrowDown");
    await f.getByRole("menu").waitFor();
    await p.keyboard.press("Escape");
    await f.locator("#remove").tap();
    await p.keyboard.press("Tab");
    await p.keyboard.press("Shift+Tab");
    assert.equal(await tip.innerText(), "Restore Emblem");
    await p.keyboard.press("Enter");
    await f.locator("#undo:focus").waitFor();
    assert.equal(await f.locator("input:checked").inputValue(), "emblem");
    await p.keyboard.press("Tab");
    assert.equal(await tip.innerText(), "Remove Emblem");
    await p.keyboard.press("Escape");
    await p.keyboard.press("Escape");
    await p.locator("#launch:focus").waitFor();
    await p.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
    // Opening by touch left the outer document in pointer mode. Tab
    // into the button so this is real keyboard focus in that document.
    await p.locator("#previous").focus();
    await p.keyboard.press("Tab");
    await p.locator("#next:focus-visible").waitFor();
    const forced = p.getByRole("tooltip");
    assert.deepEqual(
      await forced.evaluate((el) => [el.getAnimations().length, getComputedStyle(el).outlineWidth]),
      [0, "1px"],
    );
    await p.close();
  }
  console.log(
    "Verified",
    count,
    "hint layouts, hover timing, travel, menu focus and edit history.",
  );
}
