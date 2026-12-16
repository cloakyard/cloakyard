// Extra browser checks for split views, rotation and short desktop windows.
import assert from "node:assert/strict";
import { inspectionSizes } from "../layout.mjs";

function windows(contract) {
  const cases = new Map();
  const add = (width, height) => cases.set(width + "×" + height, { width, height });
  for (const [width, height] of inspectionSizes(contract)) add(width, height);
  for (const width of [320, 375, 480, 535, 536, 640, 767, 768, 940, 1024, 1280]) {
    for (const height of [320, 480, 490, 499, 500, 540, 567, 588, 589, 625, 626, 627])
      add(width, height);
  }
  for (const offset of [-1, 0, 1]) {
    for (const width of [360, 536, 640, 768, 860, 1024, 1280]) {
      for (const height of [375, 720]) add(width + offset, height);
    }
    for (const width of [360, 600, 768, 1024]) add(width, 500 + offset);
    for (const height of [366, 500, 567, 627]) add(568, height + offset);
    add(320, 490 + offset);
    add(768, 588 + offset);
  }
  for (const [width, height] of [
    [375, 667],
    [360, 640],
    [393, 852],
    [820, 1180],
    [900, 520],
    [912, 650],
    [2560, 1440],
    [3440, 1440],
  ])
    add(width, height);
  return cases.values();
}

// Executed in the packed study. Motion is reduced so a click settles synchronously.
async function inspect() {
  const $ = (selector) => document.querySelector(selector);
  const rect = (selector) => $(selector).getBoundingClientRect();
  const errors = [];
  await new Promise(requestAnimationFrame);
  for (const scale of [100, 200]) {
    document.documentElement.style.fontSize = scale + "%";
    const check = (ok, detail) => {
      if (!ok) errors.push([innerWidth, innerHeight, scale, detail]);
    };
    function visible(selector, inset = 0) {
      const r = rect(selector);
      check(
        r.width > 0 &&
          r.left >= inset - 1 &&
          r.top >= inset - 1 &&
          r.right <= innerWidth - inset + 1 &&
          r.bottom <= innerHeight - inset + 1 &&
          getComputedStyle($(selector)).visibility === "visible",
        selector,
      );
    }
    function separate(first, second) {
      const a = rect(first),
        b = rect(second);
      check(
        !a.width ||
          !b.width ||
          a.right <= b.left ||
          b.right <= a.left ||
          a.bottom <= b.top ||
          b.bottom <= a.top,
        first + " overlaps " + second,
      );
    }
    function scrollable(selector) {
      const el = $(selector);
      check(el.clientHeight >= 44 && el.scrollWidth <= el.clientWidth + 1, selector);
    }
    function hit(selector, owner = selector) {
      const r = rect(selector);
      const target = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      check($(owner).contains(target), selector + " centre should hit " + owner);
    }
    visible(".dock");
    separate("header", ".dock");
    $("#adjust").click();
    visible("#panel");
    visible("#open");
    if (rect("#accept").width) {
      for (const action of ["#discard", "#accept"]) {
        visible(action);
        hit(action);
        separate(action, "#heading");
        separate(action, "#reset");
        separate(action, ".tools");
      }
    }
    for (const selector of [".toolbar", "#open", ".dock"]) separate("#panel", selector);
    scrollable(".tools");
    if (scale === 100 && (innerWidth >= 536 || innerHeight >= 480))
      check($(".tools").scrollHeight <= $(".tools").clientHeight + 1, "Preview below fold");
    const field = $("#levels input[type=number]");
    field.value = "2.5";
    $(rect("#accept").width ? "#accept" : "#apply").click();
    check(field === document.activeElement && field.value === "2.5", "Invalid draft");
    check(!$("#Exposure-error").hidden, "Missing correction");
    scrollable(".tools");
    $("#adjust").click();
    hit("#open");
    $("#open").focus();
    $("#open").click();
    check($("dialog").matches(":modal"), "Export is outside the top layer");
    check(document.activeElement === $("#close"), "Export lost initial focus");
    hit("#open", "dialog");
    visible("[data-air-surface]");
    visible("#close");
    hit("#close");
    separate("#close", "#title");
    separate("#close", ".options");
    visible("#download");
    hit("#download");
    scrollable(".options");
    $("#format").scrollIntoView({ block: "nearest" });
    hit("#format");
    $("#format").click();
    visible("#picker", 16);
    check(rect("#picker").height >= rect("#jpeg").height, "No complete option");
    const before = rect("#format");
    const selected = $("#picker [aria-selected=true]");
    hit("#" + selected.id);
    $("#picker").dispatchEvent(new KeyboardEvent("keydown", { key: "End", cancelable: true }));
    hit("#png");
    $("#png").click();
    const after = rect("#format");
    check(before.x === after.x && before.y === after.y, "Format moved on PNG selection");
    hit("#format");
    $("#format").click();
    hit("#png");
    selected.click();
    $("#close").click();
    check(document.activeElement === $("#open"), "Export lost return focus");
    hit("#open");
  }
  document.documentElement.style.removeProperty("font-size");
  return errors;
}

export async function sweep(pages, contract) {
  let count = 0;
  for (const page of pages) {
    for (const size of windows(contract)) {
      await page.setViewportSize(size);
      assert.deepEqual(await page.evaluate(inspect), []);
      count += 2;
    }
  }
  console.log("Verified", count, "viewport, input and text-size combinations.");
}
