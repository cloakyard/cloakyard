// Run the packed file on an intercepted origin with network access disabled.
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { guideData } from "./source.mjs";
import { verifyIndex } from "./verify-index.mjs";
import { verifyStudies } from "./verify-studies.mjs";
import { verifyHints } from "./verify-hints.mjs";
import { verifyIntake } from "./verify-intake.mjs";
import { verifyColour } from "./verify-colour.mjs";
import { verifyLanding } from "./verify-landing.mjs";
import { verifyWorkflows } from "./verify-workflows.mjs";
import { controlScale, inspectionSizes } from "../layout.mjs";
const html = await readFile(process.argv[2], "utf8");
const { components, work } = guideData();
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const errors = [];
const origin = "https://guide.test/";
async function open(width, height, theme, options = {}) {
  const page = await browser.newPage({
    viewport: { width, height },
    colorScheme: theme,
    hasTouch: width <= 1024,
    offline: true,
    reducedMotion: "reduce",
    ...options,
  });
  page.setDefaultTimeout(6000);
  page.on("pageerror", (e) => errors.push(e.message));
  await page.addInitScript(() => {
    window.addEventListener("error", (event) => {
      if (event.message.includes("ResizeObserver")) window.resizeWarning = event.message;
    });
  });
  await page.route("**/*", (route) => {
    if (route.request().url() === origin)
      return route.fulfill({ contentType: "text/html", body: html });
    errors.push("Unexpected request " + route.request().url().slice(0, 80));
    return route.abort();
  });
  // Loading the self-contained artwork can outlast a control interaction.
  await page.goto(origin + "#select/2", { timeout: 30000 });
  await page.locator("#surface > *").first().waitFor();
  return page;
}
function inspect({ components, zoom, scale }) {
  const $ = (selector) => document.querySelector(selector);
  const issues = [];
  const root = document.documentElement;
  root.style.fontSize = zoom + "%";
  const links = document.querySelectorAll("#index a");
  const tabs = document.querySelectorAll("#states button");
  const check = (ok, label) => {
    if (!ok) issues.push([innerWidth, innerHeight, zoom, location.hash, label]);
  };
  const rect = (node) => node.getBoundingClientRect();
  const near = (a, b) => Math.abs(a - b) < 0.6;
  // Transparent borders and inset pseudo-elements keep the target large.
  // Their outer boxes alone do not tell us how big the control looks.
  const px = (node, prop, pseudo) => parseFloat(getComputedStyle(node, pseudo)[prop]);
  const target = scale.name === "Pointer" ? scale.normal : scale.touch;
  const face = (height, expected, what) =>
    check(zoom === 100 ? near(height, expected) : height >= expected - 0.6, what + " " + height);
  function controls() {
    const all = (selector) => $("#surface").querySelectorAll(selector);
    for (const input of all(".well, input[type=number]")) {
      const number = input.type === "number";
      const height = rect(input).height;
      const trim = px(input, "borderTopWidth");
      check(height >= (number && target === scale.normal ? scale.dense : target), "field target");
      face(height - 2 * trim, number ? scale.numberFace : scale.fieldFace, "field face");
      const [x, y = x] = getComputedStyle(input).borderTopLeftRadius.split(" ").map(parseFloat);
      check(near(x, scale.field) && near(y - trim, x), "field curve");
      check(getComputedStyle(input).backgroundClip === "padding-box", "exposed hit padding");
      if (!number)
        check(
          near(rect(input).top + trim - rect(input.previousElementSibling).bottom, 8),
          "caption gap",
        );
    }
    for (const button of all(".actions button")) {
      const h = px(button, "height", "::before");
      face(h, scale.actionFace, "footer face");
      check(near(h + 2 * px(button, "top", "::before"), rect(button).height), "footer centre");
    }
    for (const group of all(".mini-tabs")) {
      const slot = rect(group.firstElementChild);
      const lit = group.querySelector(".selection");
      const marker = group.querySelector(".selection-mark");
      for (const item of group.children)
        check(
          near(rect(item).width, slot.width) && near(rect(item).height, slot.height),
          "choice slots",
        );
      const h = px(lit, "height", "::before");
      face(h, scale.segment, "choice face");
      check(near(px(lit, "width", "::before"), slot.width), "choice width");
      check(near((slot.height - h) / 2, px(lit, "top", "::before")), "choice centre");
      check(
        near(slot.left - rect(group).left, scale.inset) &&
          near(
            px(lit, "top", "::before") + slot.top - rect(group).top - px(group, "top", "::before"),
            scale.inset,
          ),
        "choice inset",
      );
      const mark = [px(marker, "width", "::after"), px(marker, "height", "::after")];
      check(
        Math.max(...mark) === scale.marker && Math.min(...mark) === scale.markerThickness,
        "choice mark",
      );
    }
    for (const box of all(".box")) {
      const label = box.nextElementSibling;
      check(rect(box.parentElement).height >= 44, "check target");
      check(
        near(rect(box).top + rect(box).height / 2, rect(label).top + px(label, "lineHeight") / 2),
        "first check line",
      );
      check(rect(box).width === scale.choice && rect(box).height === scale.choice, "check size");
      check(
        near(rect(box.nextElementSibling).left - rect(box).right, scale.choiceGap),
        "check gap",
      );
    }
    for (const rail of all(".rail")) {
      const track = rect(rail),
        thumb = rect(rail.querySelector(".knob"));
      check(track.height === scale.track && thumb.width === scale.thumb, "rail and thumb");
      check(near(track.left - rect(rail.parentElement).left, scale.travelling / 2), "end reserve");
      const signed = rail.matches(".signed");
      check(
        near(thumb.left + thumb.width / 2, track.left + track.width * (signed ? 0.35 : 0.75)),
        signed ? "last valid exposure" : "retained opacity",
      );
      if (signed) check(near(px(rail, "height", "::after"), scale.track + 4), "zero tick");
    }
    for (const bar of all(".bar-fill"))
      check(
        rect(bar).height === scale.progress &&
          near(px(bar, "width", "::before"), rect(bar).width * 0.6),
        "measured progress",
      );
    for (const track of all(".track"))
      check(
        rect(track).width === scale.switchWidth && rect(track).height === scale.switchHeight,
        "switch track",
      );
  }
  check(links.length === components.length, "index");
  for (const [i, component] of components.entries()) {
    links[i].click();
    for (const [j, [name, copy]] of component.examples.entries()) {
      if (j) tabs[j].click();
      check(location.hash === "#" + component.id + "/" + (j + 1), "deep link");
      check(
        $("#name").textContent === component.title && $("#description").textContent === copy,
        "identity",
      );
      check(
        links[i].ariaCurrent === "page" &&
          tabs[j].ariaSelected === "true" &&
          tabs[j].textContent === name,
        "current",
      );
      check($("#surface").childElementCount > 0 && $("#sample").inert, "illustration");
      const surface = rect($("#surface")),
        stage = rect($("#stage"));
      check(
        surface.width > 0 && surface.top >= stage.top - 1 && surface.bottom <= stage.bottom + 1,
        "sample bounds",
      );
      if ($("#surface").matches(".modal")) {
        const close = $("#surface .corner");
        if (close) {
          const box = rect(close);
          const center = scale.exportGutter + scale.cornerFace / 2;
          const title = rect($("#surface h2"));
          check(
            near(box.top + box.height / 2 - surface.top, center) &&
              near(surface.right - box.right + box.width / 2, center) &&
              near((title.left + title.right) / 2, (surface.left + surface.right) / 2) &&
              near(box.right - (box.width - scale.cornerFace) / 2, title.right),
            "corner centre",
          );
          check(
            parseFloat(getComputedStyle(close, "::before").width) === scale.cornerFace,
            "corner face",
          );
        } else {
          const panel = $("#surface");
          check(
            ["paddingTop", "paddingLeft", "paddingRight"].every(
              (k) => px(panel, k) === scale.exportGutter,
            ),
            "plain title gutters",
          );
        }
        check(
          (getComputedStyle($("#surface")).borderBottomLeftRadius === "0px") === innerWidth <= 640,
          "sheet edge",
        );
      }
      for (const t of tabs) {
        check(
          near(rect(t).width, rect(tabs[0]).width) && near(rect(t).height, rect(tabs[0]).height),
          "uniform states",
        );
        check(rect(t).height >= (scale.name === "Pointer" ? 40 : 44), "state target");
        const label = rect(t.querySelector("span"));
        const clearance = $("#states").ariaOrientation === "vertical" ? 20 : 8;
        check(label.width <= rect(t).width - 2 * clearance + 0.6, "state text clearance");
      }
      check($("#launch").hidden === !component.study, "study availability");
      check($("#rules").textContent.includes(component.task), "interaction scope");
      if (!$("#launch").hidden) {
        const action = rect($("#launch"));
        const group = rect($("#states"));
        if ($("#strip").contains($("#launch"))) {
          check(
            action.left >= group.right &&
              near(action.top + action.height / 2, group.top + group.height / 2),
            "action beside tabs",
          );
        } else {
          check(action.top >= rect($("#description")).bottom, "action after caption");
        }
      }
      const pill = rect($("#pill")),
        selected = rect(tabs[j]);
      face(pill.height, scale.segment, "state face");
      check(
        Math.abs(pill.left - selected.left) < 0.05 &&
          near(pill.width, selected.width) &&
          Math.abs(pill.top + pill.height / 2 - (selected.top + selected.height / 2)) < 0.05,
        "moving highlight",
      );
      controls();
      check(root.scrollWidth <= innerWidth + 1, "horizontal overflow");
      for (const el of document.querySelectorAll(
        "#surface,#surface *,#strip button,#rules p,.bar button",
      )) {
        if (!el.clientWidth || el instanceof SVGElement) continue;
        if (el.scrollWidth > el.clientWidth + 1)
          check(
            false,
            "overflow " + el.tagName + " " + el.className + " " + el.textContent.slice(0, 24),
          );
      }
    }
  }
  return issues;
}

// Sample a tap and reversal in one browser task so wall time cannot
// hide a jump. Keyboard focus should get its own stationary mark.
function checkTravel() {
  const $ = (s) => document.querySelector(s);
  const pill = $("#pill");
  const glide = () => pill.getAnimations().find((a) => a.transitionProperty === "transform");
  const tap = (id) => $(id).dispatchEvent(new MouseEvent("click", { detail: 1 }));
  const face = () => pill.getBoundingClientRect();
  const marker = (el) => getComputedStyle(el, "::after");
  glide()?.finish();
  const width = face().width;
  tap("#three");
  const out = glide();
  if (!out || out.effect.getTiming().duration !== 180) throw Error("Tab travel timing");
  out.pause();
  out.currentTime = 60;
  const mid = face();
  if (marker(pill).display === "none" || marker($("#three")).content !== "none")
    throw Error("One moving tap marker");
  if (
    mid.left <= $("#two").getBoundingClientRect().left ||
    mid.left >= $("#three").getBoundingClientRect().left ||
    Math.abs(mid.width - width) > 0.6
  )
    throw Error("Keep one slot in motion");
  tap("#one");
  const back = glide();
  back.pause();
  back.currentTime = 0;
  if (Math.abs(face().left - mid.left) > 0.6) throw Error("Tap reversal jumped");
  back.finish();
  $("#one").focus();
  $("#one").dispatchEvent(new KeyboardEvent("keydown", { key: "End" }));
  if (
    document.activeElement !== $("#three") ||
    marker(pill).display !== "none" ||
    marker($("#three")).content === "none"
  )
    throw Error("Keyboard mark at destination");
  glide()?.finish();
  $("#next").click();
  if (glide()) throw Error("Highlight travelled between unrelated families");
}

// Compare what the renderer actually uses, including the painted pseudo
// elements. A root theme attribute alone doesn't prove agreement.
async function checkStudy(study, p, solid) {
  const host = await p.evaluate(() => ({
    ink: getComputedStyle(document.body).color,
    dark: document.querySelector("#mode").ariaPressed,
    scale: devicePixelRatio,
  }));
  const actual = await study.locator("body").evaluate(async (body) => {
    await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
    const surfaces = [...document.querySelectorAll(".raised, .glass")].filter(
      (el) => el.getClientRects().length,
    );
    return {
      ink: getComputedStyle(body).color,
      dark: document.querySelector("#theme")?.ariaPressed,
      scale: devicePixelRatio,
      filters: surfaces.map(
        (el) => getComputedStyle(el, el.matches(".glass") ? "::before" : null).backdropFilter,
      ),
      maps: document.querySelectorAll("feImage").length,
    };
  });
  assert.equal(actual.ink, host.ink);
  if (actual.dark !== undefined) assert.equal(actual.dark, host.dark);
  assert(actual.filters.length > 0);
  if (solid || Math.abs(actual.scale - host.scale) > 0.001) {
    assert(
      actual.filters.every((f) => f === "none"),
      "Unfiltered opaque surfaces",
    );
    assert.equal(actual.maps, 0, "No displacement maps behind a solid surface");
  } else
    assert(
      actual.filters.every((f) => f !== "none"),
      "Glass at matching scale",
    );
}

async function checkFinish(width, height, deviceScaleFactor) {
  const p = await open(width, height, "dark", { deviceScaleFactor });
  await p.click("#mode");
  await p.locator("#surface[data-regular]").waitFor();
  const box = await p.locator("#surface").boundingBox();
  for (const solid of [true, false]) {
    await p.click("#solid");
    await p.locator("#surface[data-regular]").waitFor({ state: solid ? "detached" : "attached" });
    assert.deepEqual(await p.locator("#surface").boundingBox(), box);
    await p.click("#launch");
    const study = p.frameLocator("#demo iframe");
    await checkStudy(study, p, solid);
    await study.locator("#theme").click();
    assert.equal(await study.locator("#theme").getAttribute("aria-pressed"), "true");
    await p.click("#return");
    await p.locator("#demo iframe").waitFor({ state: "detached" });
    assert.equal(await p.locator("#mode").getAttribute("aria-pressed"), "false");
    assert.equal(await p.locator("#two").getAttribute("aria-selected"), "true");
    assert.equal(await p.evaluate(() => document.activeElement.id), "launch");
  }
  // A privacy panel always stays opaque, even after returning to glass.
  await p.evaluate(() => document.querySelector('#index [href="#privacy/1"]').click());
  await p.locator("#surface.solid").waitFor();
  await p.locator("feImage").waitFor({ state: "detached" });
  assert.equal(
    await p.locator("#surface").evaluate((el) => getComputedStyle(el).backdropFilter),
    "none",
  );
  await p.close();
}
try {
  const contract = await readFile(
    new URL("../../../../../design/air/contract.md", import.meta.url),
    "utf8",
  );
  const sizes = [
    ...inspectionSizes(contract),
    [320, 320],
    [390, 844],
    [640, 720],
    [641, 720],
    [820, 1180],
    [1024, 768],
    [1366, 900],
    [1600, 960],
  ];
  const unique = [...new Map(sizes.map((size) => [size.join(), size])).values()];
  const profiles = process.argv.includes("--sweep")
    ? unique
    : [
        [320, 568],
        [390, 844],
        [820, 1180],
        [1366, 900],
      ];
  let count = 0;
  for (const [w, h] of process.argv.includes("--navigation") ? [] : profiles) {
    for (const theme of ["light", "dark"]) {
      for (const zoom of [100, 200]) {
        const p = await open(w, h, theme);
        const issues = await p.evaluate(inspect, {
          components,
          zoom,
          scale: controlScale(w, h, w <= 1024),
        });
        assert.deepEqual(issues.slice(0, 10), []);
        await p.close();
        count += components.length * 3;
      }
    }
    console.log("Checked", w, h, count, "states so far");
  }
  for (const width of [390, 1280]) {
    const p = await open(width, 860, "light");
    assert.equal(await p.textContent("#name"), "Select");
    await p.locator("#two").focus();
    await p.keyboard.press("ArrowRight");
    assert.equal(await p.locator("#three").getAttribute("aria-selected"), "true");
    await p.keyboard.press("Home");
    await p.keyboard.press("ArrowLeft");
    assert.equal(await p.evaluate(() => document.activeElement.id), "three");
    await p.goBack();
    assert.equal(await p.locator("#one").getAttribute("aria-selected"), "true");
    assert.equal(await p.evaluate(() => document.activeElement.id), "one");
    await p.goForward();
    await p.waitForSelector('#three[aria-selected="true"]');
    assert.equal(await p.evaluate(() => document.activeElement.id), "three");
    await p.goBack();
    await p.waitForSelector('#one[aria-selected="true"]');
    await p.locator("#states").evaluate((e) => (e.dir = "rtl"));
    await p.locator("#one").press("ArrowLeft");
    assert.equal(await p.evaluate(() => document.activeElement.id), "two");
    assert(
      Math.abs(
        (await p.locator("#pill").boundingBox()).x - (await p.locator("#two").boundingBox()).x,
      ) < 0.6,
    );
    await p.keyboard.press("ArrowRight");
    assert.equal(await p.evaluate(() => document.activeElement.id), "one");
    await p.locator("#states").evaluate((e) => e.removeAttribute("dir"));
    if (width === 390) {
      // Keep the same tab focused while the guide reflows at large text.
      await p.focus("#one");
      await p.evaluate(() => (document.documentElement.style.fontSize = "125%"));
      await p.evaluate(
        () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
      );
      assert.equal(await p.getAttribute("#states", "aria-orientation"), "horizontal");
      await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
      await p.waitForSelector('#states[aria-orientation="vertical"]');
      for (const [key, id] of [
        ["ArrowDown", "two"],
        ["ArrowUp", "one"],
        ["ArrowUp", "three"],
      ]) {
        await p.keyboard.press(key);
        assert.equal(await p.evaluate(() => document.activeElement.id), id);
        const pill = await p.locator("#pill").boundingBox();
        const tab = await p.locator("#" + id).boundingBox();
        assert(Math.abs(pill.y + pill.height / 2 - tab.y - tab.height / 2) < 0.6);
      }
      await p.emulateMedia({ reducedMotion: "no-preference" });
      assert(
        await p.evaluate(() => {
          document.querySelector("#one").click();
          return document
            .querySelector("#pill")
            .getAnimations()
            .some((a) => a.transitionProperty === "transform");
        }),
        "Stacked state highlight",
      );
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.evaluate(() => document.documentElement.style.removeProperty("font-size"));
      await p.waitForSelector('#states[aria-orientation="horizontal"]');
      await p.focus("#launch");
      await p.setViewportSize({ width: 820, height: 1180 });
      await p.waitForSelector("#strip > #launch:focus");
      await p.click("#launch");
      await p.setViewportSize({ width: 390, height: 860 });
      await p.waitForSelector("#example > #launch");
      await p.click("#return");
      await p.waitForSelector("#launch:focus");
      assert.equal(await p.evaluate(() => window.resizeWarning), undefined);
    }
    if (width < 800) await p.click("#browse");
    await p.fill("#search", "not-a-family");
    await p.click("#clear");
    await p.fill("#search", "checkbox");
    await p.press("#search", "Enter");
    assert.equal(await p.textContent("#name"), "Checkboxes & radios");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.evaluate(() => {
      document.querySelector("#two").click();
    });
    const transition = await p
      .locator("#pill")
      .evaluate((e) => e.getAnimations().some((a) => a.transitionProperty === "transform"));
    assert(transition, "The selection should glide between equal slots");
    await p.evaluate(checkTravel);
    await p.click("#previous");
    assert.equal(await p.textContent("#name"), "Checkboxes & radios");
    await p.click("#solid");
    await p.click("#mode");
    assert.equal(
      await p.evaluate(() => getComputedStyle(document.querySelector("#surface")).backdropFilter),
      "none",
    );
    await p.click("#next");
    assert.equal(await p.textContent("#name"), "Segmented choices");
    await p.click("#previous");
    assert.equal(await p.textContent("#name"), "Checkboxes & radios");
    for (const detail of ["dimensions", "type", "materials", "priorities"]) {
      await p.locator("#" + detail + " summary").click();
      const tables = p.locator("#" + detail + " .metrics");
      assert((await tables.count()) > 0);
      assert(
        await tables.evaluateAll((tables) =>
          tables.every(
            (t) =>
              t.querySelector("tbody tr") &&
              t.clientWidth <= innerWidth &&
              t.scrollHeight <= t.clientHeight + 1,
          ),
        ),
      );
      assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    const trials = [
      ["Editor", "#open", "dialog[open]"],
      ["Export recovery", "#close", "[data-example=recovery] dialog:not([open])"],
      ["Image review", "#all", "#colour:checked"],
      ["Layers", "#more", "#commands:popover-open"],
      ["Table", "[role=separator]", "dialog[open]"],
      ["Glass", "input[value=lake]", "main[data-scene=lake]"],
      ["File intake", "#expand", "dialog[open]"],
      ["Colour picker", "#sample", "dialog[open]"],
      ["Landing page", "#privacy summary", "#privacy[open]"],
      ["Link editor", "#editLink", "#linkForm:not([hidden])"],
      ["Signature pad", "#erase", "#undo:enabled"],
      ["Template library", "#templates button:last-child", "#applyTemplate:enabled"],
      ["Local editing", "#decline", "#reconsider:not([hidden])"],
      ["App update", "#reviewUpdate", "#upgrade[open]"],
    ];
    assert.deepEqual(
      trials.map(([name]) => name),
      Object.values(work),
    );
    for (const [name, trigger, result] of trials) {
      const btn = p.locator("#extras").getByRole("button", { name, exact: true });
      await btn.click();
      await p.getByRole("button", { name: "Back to guide" }).waitFor();
      const heading = { "Image review": "Alpine lake", Layers: "Alpine postcard" }[name] || name;
      assert.equal(await p.innerText("#demo-title"), heading);
      const study = p.frameLocator("#demo iframe");
      await checkStudy(study, p, true);
      await study.locator(trigger).first().click();
      await study.locator(result).first().waitFor({ state: "attached" });
      if (name === "Editor") {
        const sheet = study.locator("dialog[open] .raised");
        assert.deepEqual(
          await sheet.evaluate((el) => {
            const style = getComputedStyle(el);
            const insetCount = style.boxShadow.match(/inset/g)?.length ?? 0;
            return [style.backdropFilter, style.backgroundImage, insetCount];
          }),
          ["none", "none", width <= 640 ? 1 : 2],
          "Solid sheets light the exposed edge and detached dialogs keep their rim",
        );
      }
      await p.click("#return");
      await p.locator("#demo iframe").waitFor({ state: "detached" });
      assert(await btn.evaluate((b) => b === document.activeElement));
    }
    for (const forcedColors of ["active", "none"]) {
      await p.emulateMedia({ forcedColors, contrast: "more", reducedMotion: "reduce" });
      await p.click("#two");
      assert.equal(await p.locator("#pill").evaluate((el) => el.getAnimations().length), 0);
    }
    await p.close();
  }
  for (const [width, height, scale] of [
    [390, 844, 2],
    [820, 1180, 1],
    [1366, 900, 1],
    [1600, 960, 1],
  ])
    await checkFinish(width, height, scale);
  await verifyIndex(open);
  await verifyStudies(open);
  await verifyHints(open);
  await verifyIntake(open);
  await verifyColour(open);
  await verifyLanding(open);
  await verifyWorkflows(open);
  assert.deepEqual(errors, []);
  console.log(
    "Verified",
    count,
    "illustrations, state navigation, both appearances, solid and forced colours,",
    Object.keys(work).length,
    "isolated studies and zero external requests.",
  );
} finally {
  await browser.close();
}
