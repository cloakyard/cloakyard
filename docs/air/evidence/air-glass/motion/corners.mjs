// Inspect the used curve on the painted layer. Computed CSS alone can report
// 999px for a capsule or an elliptical border around a circular inner edge.
import assert from "node:assert/strict";
import { controlScale, reviewSizes } from "../layout.mjs";

async function inspect(s) {
  const failures = [];
  const $ = (selector) => document.querySelector(selector);
  const wait = () =>
    new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const expect = (actual, wanted, name) => {
    if (!(Math.abs(actual - wanted) < 0.05))
      failures.push([
        innerWidth,
        innerHeight,
        document.documentElement.style.fontSize,
        name,
        actual,
        wanted,
      ]);
  };
  function corners(selector, expected, pseudo = null) {
    const css = getComputedStyle($(selector), pseudo);
    const w = parseFloat(css.width),
      h = parseFloat(css.height);
    const px = (v, d) => (v.endsWith("%") ? (parseFloat(v) * d) / 100 : parseFloat(v));
    const radii = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map((side) => {
      const [x, y = x] = css["border" + side + "Radius"].split(" ");
      return [px(x, w), px(y, h)];
    });
    // CSS scales all eight radii together when any two overlap.
    const [tl, tr, br, bl] = radii;
    const scale = Math.min(
      1,
      w / (tl[0] + tr[0]),
      w / (bl[0] + br[0]),
      h / (tl[1] + bl[1]),
      h / (tr[1] + br[1]),
    );
    const clip = css.backgroundClip === "padding-box";
    for (const [index, [x, y]] of radii.entries()) {
      const target =
        expected === "full"
          ? Math.min(w, h) / 2
          : Array.isArray(expected)
            ? expected[index]
            : expected;
      const offset = clip ? parseFloat(index < 2 ? css.borderTopWidth : css.borderBottomWidth) : 0;
      expect(x * scale, target, selector + " x" + index);
      expect(y * scale - offset, target, selector + " y" + index);
    }
  }
  function cornerAction(selector, gutter, target, start = false, safe = 0) {
    const radius = gutter + s.cornerFace / 2;
    const button = $(selector);
    const surface = button.closest(".raised").getBoundingClientRect();
    const hit = button.getBoundingClientRect();
    const face = getComputedStyle(button, "::before");
    const icon = button.querySelector("svg").getBoundingClientRect();
    const x = hit.left + hit.width / 2,
      y = hit.top + hit.height / 2;
    const left = start !== button.matches(":dir(rtl)");
    expect(
      left ? x - surface.left : surface.right - x,
      Math.max(radius, safe + target / 2),
      selector + " side",
    );
    expect(y - surface.top, radius, selector + " top");
    // Check real content, so changes to the body can't silently break the header.
    const dialog = selector === "#close";
    const body = $(dialog ? ".export .file" : ".segments").getBoundingClientRect();
    const fields = dialog ? $("#settings").getBoundingClientRect() : body;
    const title = $(dialog ? "#title" : "#heading").getBoundingClientRect();
    expect(
      left ? x - Math.min(body.left, fields.left) : Math.max(body.right, fields.right) - x,
      s.cornerFace / 2,
      selector + " body",
    );
    expect(
      (title.left + title.right) / 2,
      (Math.min(body.left, fields.left) + Math.max(body.right, fields.right)) / 2,
      selector + " title",
    );
    const line = parseFloat(getComputedStyle($(dialog ? "#title" : "#heading")).lineHeight);
    expect(title.top + line / 2, y, selector + " first line");
    for (const axis of ["width", "height"]) {
      expect(hit[axis], target, selector + " target " + axis);
      expect(parseFloat(face[axis]), s.cornerFace, selector + " face " + axis);
    }
    for (const edge of ["top", "left", "right", "bottom"])
      expect(parseFloat(face[edge]), (target - s.cornerFace) / 2, selector + " " + edge);
    expect(icon.x + icon.width / 2, x, selector + " glyph x");
    expect(icon.y + icon.height / 2, y, selector + " glyph y");
    for (const label of button.closest(".heading").querySelectorAll("h1, h2, #reset")) {
      const text = label.getBoundingClientRect();
      if (text.top < hit.bottom && text.bottom > hit.top)
        expect(
          Number(text.left < hit.right && text.right > hit.left),
          0,
          selector + " overlaps " + label.id,
        );
    }
    corners(selector, "full", "::before");
  }
  function group(selector) {
    const group = $(selector);
    const highlight = group.querySelector(".selection");
    const buttons = Array.from(group.querySelectorAll("button"));
    const initial = buttons.find((button) => button.tabIndex === 0);
    const slot = buttons[0].getBoundingClientRect();
    if (selector === ".dock" && document.documentElement.style.fontSize === "100%")
      expect(slot.width, s.preset, "preset width");
    // The test runs with motion reduced. Even the incomplete last row uses
    // the same cell as the first. Move to every option and back.
    for (const button of [...buttons, initial]) {
      button.click();
      const b = button.getBoundingClientRect();
      const mark = highlight.getBoundingClientRect();
      for (const size of ["width", "height"])
        expect(b[size], slot[size], selector + " uniform " + size);
      for (const side of ["left", "top", "width", "height"])
        expect(mark[side], b[side], selector + " highlight " + side);
      expect(highlight.getAnimations().length, 0, selector + " reduced motion");
    }
    const wrapped =
      group.querySelector("button:last-of-type").offsetTop >=
      group.firstElementChild.offsetTop + group.firstElementChild.offsetHeight;
    corners(selector, wrapped ? s.panel : "full", "::before");
    if (wrapped) return;
    const outer = getComputedStyle(group, "::before");
    const inner = getComputedStyle(group.firstElementChild, "::before");
    const pad = (parseFloat(outer.height) - parseFloat(inner.height)) / 2;
    expect(pad, s.inset, selector + " vertical inset");
    for (const side of ["paddingLeft", "paddingRight"])
      expect(parseFloat(getComputedStyle(group)[side]), pad, selector + " " + side);
  }
  if (!$("#panel").hidden) $("#adjust").click();
  for (const scale of [100, 200]) {
    document.documentElement.style.fontSize = scale + "%";
    await wait();
    group(".dock");
    corners(".dock .selection", "full", "::before");
    corners("#open", "full", "::before");
    $("#adjust").click();
    await wait();
    group(".segments");
    corners(".segments .selection", "full", "::before");
    corners("#panel", s.applyFace ? s.panelGutter + s.cornerFace / 2 : s.panel);
    if (s.applyFace) {
      const heading = $("#panel .heading");
      for (const dir of ["ltr", "rtl"]) {
        heading.dir = dir;
        cornerAction("#discard", s.panelGutter, s.compactAction, true);
        cornerAction("#accept", s.panelGutter, s.compactAction);
      }
      heading.removeAttribute("dir");
    } else corners("#apply", "full", "::before");
    const number = "#levels input[type=number]";
    corners(number, s.field);
    $(number).focus();
    corners(number, s.field);
    $(number).blur();
    corners(".rail", "full");
    corners(".rail .knob", "full", "::before");
    corners(".track", "full");
    corners(".track .knob", "full", "::before");
    $("#preview").click();
    corners(".track", "full");
    $("#preview").click();
    $("#adjust").click();
    $("#open").click();
    const radius = s.exportGutter + s.cornerFace / 2;
    corners("[data-air-surface]", innerWidth <= 640 ? [radius, radius, 0, 0] : radius);
    const modal = $("[data-air-surface]");
    for (const dir of ["ltr", "rtl"]) {
      modal.dir = dir;
      cornerAction("#close", s.exportGutter, s.touch);
      if (innerWidth <= 640) {
        modal.style.setProperty("--safe-left", "44px");
        modal.style.setProperty("--safe-right", "22px");
        cornerAction("#close", s.exportGutter, s.touch, false, dir === "rtl" ? 44 : 22);
        modal.style.removeProperty("--safe-left");
        modal.style.removeProperty("--safe-right");
      }
    }
    modal.removeAttribute("dir");
    corners("#thumb", s.row);
    corners("#quality input[type=number]", s.field);
    corners("#download", "full", "::before");
    $("#format").focus();
    corners("#format", s.field);
    $("#format").click();
    corners("#format", s.field);
    corners("#picker", s.popup);
    expect(parseFloat(getComputedStyle($("#picker")).paddingLeft) + s.row, s.popup, "nested row");
    for (const option of $("#picker").children) corners("#" + option.id, s.row);
    $("#jpeg").click();
    $("#close").click();
  }
  document.documentElement.style.removeProperty("font-size");
  return failures;
}

export async function checkCorners(phone, desktop, contract) {
  let count = 0;
  for (const colorScheme of ["light", "dark"]) {
    for (const [width, height] of [
      ...reviewSizes(contract),
      [360, 640],
      [361, 640],
      [767, 720],
      [768, 499],
      [768, 500],
    ]) {
      const page = width <= 1024 ? phone : desktop;
      await page.emulateMedia({ colorScheme });
      await page.setViewportSize({ width, height });
      assert.deepEqual(
        await page.evaluate(inspect, controlScale(width, height, page === phone)),
        [],
      );
      count += 2;
    }
  }
  for (const colorScheme of ["light", "dark"]) {
    await phone.emulateMedia({ colorScheme, forcedColors: "active" });
    for (const [width, height] of [
      [320, 568],
      [844, 390],
      [768, 1024],
    ]) {
      await phone.setViewportSize({ width, height });
      assert.deepEqual(await phone.evaluate(inspect, controlScale(width, height, true)), []);
      count += 2;
    }
  }
  await phone.emulateMedia({ forcedColors: "none" });
  console.log("Verified", count, "corner layouts, including wrapped groups and sheet edges.");
}
