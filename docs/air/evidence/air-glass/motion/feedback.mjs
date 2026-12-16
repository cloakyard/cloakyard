// Inspect real intermediate CSS frames, without depending on host frame rate.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { controlScale } from "../layout.mjs";

const [editor, review] = await Promise.all(
  process.argv.slice(2).map((path) => readFile(path, "utf8")),
);
assert(editor && review, "Pass the packed editor and --review files");
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const windows = [
  [320, 568, true],
  [390, 844, true],
  [740, 360, true],
  [768, 1024, true],
  [1440, 900, false],
];

async function checkEditor(page) {
  await page.setContent(editor);
  await page.waitForSelector("#Exposure", { state: "attached" });
  if (await page.isHidden("#panel")) await page.click("#adjust");
  await page.evaluate(async () => {
    await Promise.all(document.getAnimations().map((a) => a.finished));
    const $ = (selector) => document.querySelector(selector);
    function check(test, message) {
      if (!test) throw new Error(message);
    }
    function sample(element, time, duration) {
      const effects = element.getAnimations({ subtree: true });
      check(effects.length, "Missing motion on " + element.id);
      for (const effect of effects) {
        check(effect.effect.getTiming().duration <= duration, "Timing");
        effect.pause();
        effect.currentTime = time;
      }
    }
    const track = $(".track"),
      thumb = $(".track .knob");
    const x = () => thumb.getBoundingClientRect().left;
    const edge = () => getComputedStyle(thumb, "::before").borderTopColor;
    const face = () => getComputedStyle(thumb, "::before").backgroundColor;
    const ctx = document.createElement("canvas").getContext("2d");
    function alpha(color) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      return ctx.getImageData(0, 0, 1, 1).data[3] / 255;
    }
    const start = x();
    const initialEdge = edge();
    const initialFace = face();
    $("#preview").click();
    sample(track, 0, 120);
    check(edge() === initialEdge && face() === initialFace, "Switch jumped on first frame");
    // Inspect the centre of travel as well as the endpoints. The glass
    // is translucent here and its edge must still be distinct.
    sample(track, 16, 120);
    const amount = Number(getComputedStyle(track, "::after").opacity);
    check(
      amount > 0.25 &&
        amount < 0.75 &&
        Math.abs(alpha(face()) - 0.38) < 0.01 &&
        alpha(edge()) > 0.75,
      "Switch lost its moving rim",
    );
    sample(track, 24, 120);
    const interruptedEdge = edge();
    const interruptedFace = face();
    const mid = x(),
      tint = Number(getComputedStyle(track, "::after").opacity);
    const travel = track.offsetWidth - track.offsetHeight;
    check(
      $("#preview").ariaChecked === "false" &&
        tint > 0 &&
        tint < 1 &&
        Math.abs(start - mid - (1 - tint) * travel) < 0.1,
      "Switch tint and travel",
    );
    $("#preview").click();
    sample(track, 0, 120);
    check(
      edge() === interruptedEdge && face() === interruptedFace,
      "Switch finish jumped on reversal",
    );
    check($("#preview").ariaChecked === "true" && Math.abs(x() - mid) < 0.1, "Interrupted switch");
    for (const effect of track.getAnimations({ subtree: true })) effect.finish();

    function set(id, value) {
      const slider = $(id);
      slider.value = value;
      slider.dispatchEvent(new Event("input"));
    }
    set("#Exposure", 1.6);
    set("#Contrast", -80);
    const rails = [...document.querySelectorAll("#light-panel .rail")];
    const delta = (rail) =>
      rail.querySelector(".knob").getBoundingClientRect().left +
      rail.querySelector(".knob").offsetWidth / 2 -
      rail.getBoundingClientRect().left -
      rail.getBoundingClientRect().width / 2;
    const initial = rails.map(delta);
    check(!$("#levels").getAnimations({ subtree: true }).length, "Direct input lag");
    $("#reset").click();
    sample($("#levels"), 36, 180);
    for (const [i, rail] of rails.entries()) {
      const fill = getComputedStyle(rail, "::before"),
        d = delta(rail);
      check(
        d / initial[i] > 0 &&
          d / initial[i] < 1 &&
          Math.abs(Math.abs(d) - parseFloat(fill.width)) < 0.1 &&
          Math.abs(
            parseFloat(fill.left) - rail.getBoundingClientRect().width / 2 - Math.min(0, d),
          ) < 0.1,
        "Signed fill",
      );
      check(
        rail.previousElementSibling.value === "0" &&
          Number(rail.closest(".control").querySelector("input").value) === 0,
        "Immediate value",
      );
    }
    set("#Exposure", -2);
    check(
      Math.abs(delta(rails[0]) + rails[0].getBoundingClientRect().width / 2) < 0.1,
      "Input took control",
    );
    $("#Contrast").focus();
    check(Math.abs(delta(rails[1])) < 0.1, "Focus on final value");
    $("#open").click();
    await Promise.all(document.getAnimations().map((a) => a.finished));
    $("#format").click();
    const icon = $("#format svg");
    sample(icon, 24, 120);
    const pose = getComputedStyle(icon).transform;
    check(
      document.activeElement === $("#picker") && Math.abs(new DOMMatrix(pose).d) < 1,
      "Picker mid turn",
    );
    $("#format").click();
    sample(icon, 0, 120);
    check(
      document.activeElement === $("#format") && getComputedStyle(icon).transform === pose,
      "Chevron reversal",
    );
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#close").click();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const rail = page.locator("#Exposure + .rail");
  await rail.scrollIntoViewIfNeeded();
  const bounds = await rail.boundingBox();
  await page.evaluate(() => {
    document.querySelector("#reset").click();
    const motion = document.querySelector("#levels").getAnimations({ subtree: true });
    if (!motion.length) throw new Error("Expected a moving thumb");
    for (const a of motion) {
      a.pause();
      a.currentTime = 24;
    }
  });
  await page.mouse.move(bounds.x + bounds.width * 0.75, bounds.y + bounds.height / 2);
  await page.mouse.down();
  assert.equal(await page.inputValue("#Exposure"), "1");
  const thumb = await rail.locator(".knob").boundingBox();
  assert(Math.abs(thumb.x + thumb.width / 2 - bounds.x - bounds.width * 0.75) < 0.1);
  await page.mouse.up();
  // The lifted slider and switch have the same translucent face and
  // contour. Only the slider bends its backing, only while held.
  await page.mouse.move(thumb.x + thumb.width / 2 + 9, thumb.y + thumb.height / 2);
  await page.mouse.down();
  assert.equal(await page.inputValue("#Exposure"), "1");
  const material = () =>
    page.evaluate(() => {
      const style = getComputedStyle(document.querySelector("#Exposure + .rail .knob"), "::before");
      return [style.backgroundColor, style.borderTopColor, style.backdropFilter];
    });
  await page.waitForSelector(".range[data-contact=hold]");
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
  const held = await material();
  assert(held[2].includes("#air-thumb"));
  await page.mouse.up();
  assert.equal((await material())[2], "none");
  await page.locator("#preview").evaluate((el) => (el.dataset.contact = "hold"));
  await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
  const lifted = await page.locator(".track .knob").evaluate((el) => {
    const style = getComputedStyle(el, "::before");
    return [style.backgroundColor, style.borderTopColor, style.backdropFilter];
  });
  assert.deepEqual(lifted, [held[0], held[1], "none"]);
  await page.locator("#preview").evaluate((el) => delete el.dataset.contact);
}

async function checkReview(page, scale) {
  await page.setContent(review);
  await page.waitForSelector("[aria-valuenow]");
  for (const size of [100, 200]) {
    await page.evaluate(
      ({ scale, size }) => {
        document.documentElement.style.fontSize = size + "%";
        const panel = document.querySelector(".raised");
        if (
          document.documentElement.scrollWidth > innerWidth ||
          panel.scrollWidth > panel.clientWidth ||
          (size === 100 && document.documentElement.scrollHeight > innerHeight)
        )
          throw new Error("Overflow");
        for (const input of document.querySelectorAll("input")) {
          if (
            input.offsetWidth !== scale.choice ||
            input.offsetHeight !== scale.choice ||
            input.parentElement.offsetHeight < scale.touch
          )
            throw new Error("Hit area");
          if (
            input.type === "checkbox" &&
            parseFloat(getComputedStyle(input).borderRadius) !== scale.check
          )
            throw new Error("Check radius");
        }
        if (document.querySelector("[role=progressbar]").offsetHeight !== scale.progress)
          throw new Error("Bar height");
      },
      { scale, size },
    );
  }
  await page.evaluate(() => document.documentElement.style.removeProperty("font-size"));
  await page.evaluate(() => {
    const all = document.querySelector("#all"),
      first = document.querySelector("#framing");
    const bar = document.querySelector("[role=progressbar]"),
      fill = bar.firstElementChild;
    const width = () => fill.getBoundingClientRect().width;
    const mark = (input) => {
      const a = input.getAnimations({ subtree: true })[0];
      if (!a || a.effect.getTiming().duration !== 120) throw new Error("Mark response");
      a.pause();
      a.currentTime = 24;
      const factor = new DOMMatrix(getComputedStyle(input, "::after").transform).a;
      if (!(factor > 0.72 && factor < 1)) throw new Error("Mark scale");
    };
    if (document.getAnimations().length) throw new Error("Motion on load");
    first.click();
    mark(first);
    const grow = fill.getAnimations()[0];
    grow.pause();
    grow.currentTime = 36;
    if (
      grow.effect.getTiming().duration !== 180 ||
      !(width() > 0 && width() < bar.offsetWidth / 3) ||
      bar.ariaValueNow !== "1" ||
      !all.indeterminate
    )
      throw new Error("Measured progress");
    first.click();
    if (width() || bar.ariaValueNow !== "0" || all.indeterminate || document.getAnimations().length)
      throw new Error("Removal lag");
    first.click();
    all.click();
    if (
      !all.checked ||
      all.indeterminate ||
      bar.ariaValueNow !== "3" ||
      document.querySelector("output").value !== "3 of 3"
    )
      throw new Error("Mixed parent");
    const radios = document.querySelectorAll("[name=decision]");
    radios[1].click();
    mark(radios[1]);
    if (
      radios[0].checked ||
      !radios[1].checked ||
      radios[0].getAnimations({ subtree: true }).length
    )
      throw new Error("Stale radio");
  });
  for (const mode of [
    { reducedMotion: "reduce" },
    { reducedMotion: "no-preference", forcedColors: "active" },
  ]) {
    await page.emulateMedia(mode);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
    await page.locator("#all").press("Space");
    await page.locator("#exposure").press("Space");
    await page.locator("input[type=radio]:checked").press("ArrowRight");
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  }
  await page.emulateMedia({ forcedColors: "none" });
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
}

try {
  for (const [width, height, hasTouch] of windows) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport: { width, height }, hasTouch, colorScheme });
      const errors = [];
      page.on("pageerror", (error) => errors.push(error.message));
      page.on("request", (request) => {
        if (/^https?:/.test(request.url())) errors.push(request.url());
      });
      await checkEditor(page);
      await checkReview(page, controlScale(width, height, hasTouch));
      assert.deepEqual(errors, []);
      await page.close();
    }
    console.log("Verified both themes at " + width + "×" + height);
  }
} finally {
  await browser.close();
}
