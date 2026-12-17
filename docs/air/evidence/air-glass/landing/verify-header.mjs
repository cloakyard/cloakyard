// Exercise the glass edge on native scroll, including a reversal over the artwork.
import assert from "node:assert/strict";
import { browser, errors, open } from "./review-browser.mjs";
import { products, visit } from "./review-visits.mjs";

async function sample(dialog, y) {
  return dialog.evaluate(async (d, y) => {
    d.scrollTo({ top: y, behavior: "instant" });
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    const header = d.querySelector(".visit-bar");
    const bg = getComputedStyle(header, "::before");
    const rect = (el) => el.getBoundingClientRect();
    const [back, brand, source] = header.children;
    const a = rect(back),
      b = rect(brand),
      c = rect(source),
      h = rect(header);
    function target(n) {
      const { x, y, width, height } = rect(n);
      return (
        width >= 44 &&
        height >= 44 &&
        n.contains(document.elementFromPoint(x + width / 2, y + height / 2))
      );
    }
    const frame = rect(d.querySelector(".story-hero"));
    return {
      top: h.top,
      height: h.height,
      left: h.left,
      right: d.clientWidth - h.right,
      aligned:
        a.left === frame.left &&
        c.right === frame.right &&
        Math.abs(b.left + b.width / 2 - (h.left + h.width / 2)) < 1,
      fit:
        d.clientWidth === d.scrollWidth &&
        a.right <= c.left &&
        (b.top >= a.bottom || (a.right <= b.left && b.right <= c.left)),
      targets: target(back) && target(source),
      mark: rect(brand.querySelector("img")).width,
      labels: getComputedStyle(back.querySelector("span")).position !== "absolute",
      sticky: getComputedStyle(header).position === "sticky",
      single: b.top < a.bottom,
      radius: bg.borderRadius,
      opacity: Number(bg.opacity),
      blur: bg.backdropFilter,
      bleed: parseFloat(bg.width) - d.clientWidth,
      shadow: bg.boxShadow,
      animation: bg.animationName,
      lens: bg.getPropertyValue("--lens-filter"),
    };
  }, y);
}
async function check(theme) {
  const p = await open(390, 844, theme);
  for (const slug of products) {
    const dialog = await visit(p, slug);
    await p.waitForSelector(".story:not([data-quiet])");
    const header = dialog.locator("header");
    assert.equal(await header.getByRole("button", { name: "All apps" }).count(), 1);
    assert.equal(await header.getByRole("link", { name: "Source" }).count(), 1);
    for (const [width, height] of [
      [320, 568],
      [390, 844],
      [479, 760],
      [480, 760],
      [568, 320],
      [768, 580],
      [820, 1112],
      [1280, 800],
      [1440, 900],
    ]) {
      await p.setViewportSize({ width, height });
      const first = await sample(dialog, 0);
      const fixed = height >= 544;
      const label = width >= 480;
      const during = await sample(dialog, 24);
      const full = await sample(dialog, 240);
      const row = [
        theme,
        slug,
        width + "x" + height,
        first.left,
        first.right,
        first.mark,
        +first.labels,
        +first.sticky,
        first.opacity,
        during.opacity,
        full.opacity,
      ].join(",");
      console.log(row);
      assert.ok(first.fit && first.single && first.targets && first.aligned, row);
      assert.equal(first.labels, label, row);
      assert.equal(first.height, 64, row);
      assert.equal(first.mark, 36, row);
      assert.equal(first.sticky, fixed, row);
      assert.equal(first.lens, "", row);
      if (fixed) {
        assert.equal(first.radius, "0px", row);
        assert.equal(first.shadow, "none", row);
        assert.equal(first.bleed, 0, row);
        assert.equal(first.opacity, 0, row);
        assert.ok(Math.abs(during.opacity - 0.5) < 0.01, row);
        assert.ok(
          full.aligned &&
            full.targets &&
            full.top === 0 &&
            full.opacity === 1 &&
            full.blur.includes("blur("),
          row,
        );
        assert.equal((await sample(dialog, 0)).opacity, 0, row);
      } else assert.ok(full.top < 0 && full.blur === "none", row);
    }
    await p.keyboard.press("Escape");
    await dialog.waitFor({ state: "detached" });
  }
  await p.setViewportSize({ width: 390, height: 844 });
  const dialog = await visit(p, "resume");
  const cd = await p.context().newCDPSession(p);
  await cd.send("Emulation.setSafeAreaInsetsOverride", {
    insets: { top: 47, bottom: 34, left: 0, right: 0 },
  });
  for (const y of [0, 280]) {
    const m = await sample(dialog, y);
    assert.ok(m.top === 47 && m.targets && m.fit);
  }
  await cd.send("Emulation.setSafeAreaInsetsOverride", {
    insets: { top: 0, bottom: 21, left: 47, right: 47 },
  });
  await p.setViewportSize({ width: 844, height: 390 });
  const wide = await sample(dialog, 0);
  assert.ok(wide.targets && wide.fit && wide.left === 47 && wide.right === 47);
  // The emulated insets persist after disconnecting from the page.
  await cd.send("Emulation.setSafeAreaInsetsOverride", {
    insets: { top: 0, bottom: 0, left: 0, right: 0 },
  });
  await cd.detach();
  await p.setViewportSize({ width: 320, height: 568 });
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const zoom = await sample(dialog, 0);
  assert.ok(zoom.targets && zoom.fit && !zoom.single && !zoom.sticky);
  await p.evaluate(() => (document.documentElement.style.fontSize = ""));
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector(".story[data-quiet]");
  assert.equal((await sample(dialog, 96)).animation, "none");
  await p.emulateMedia({ forcedColors: "active" });
  const solid = await sample(dialog, 96);
  assert.ok(solid.sticky && solid.left === 16 && solid.blur === "none" && solid.targets);
  await dialog.locator(".visit-bar .return").focus();
  await p.keyboard.press("Tab");
  assert.ok(
    await dialog
      .locator(".visit-bar a")
      .evaluate(
        (el) => el.matches(":focus-visible") && getComputedStyle(el).outlineWidth === "2px",
      ),
  );
  await p.close();
}
try {
  console.log("theme,product,viewport,left,right,mark,labels,sticky,opacity0,opacity24,opacity240");
  for (const theme of ["light", "dark"]) await check(theme);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
