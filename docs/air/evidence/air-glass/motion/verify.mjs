// Headless checks for the standalone study. No network, GPU or app server.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { controlScale, exportLayout, inspectionSizes, sizes } from "../layout.mjs";
import { roles } from "../typography.mjs";
import { checkRecovery } from "./recovery.mjs";
import { sweep } from "./viewports.mjs";
import { checkCorners } from "./corners.mjs";

const html = await readFile(process.argv[2], "utf8");
const contract = await readFile(
  new URL("../../../../../design/air/contract.md", import.meta.url),
  "utf8",
);
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const errors = [];
async function specimen(touch, deviceScaleFactor = 1, css = false) {
  const p = await browser.newPage({
    hasTouch: touch,
    deviceScaleFactor,
    viewport: { width: touch ? 375 : 1024, height: touch ? 812 : 680 },
    colorScheme: touch ? "dark" : "light",
  });
  p.setDefaultTimeout(5000);
  p.on("pageerror", (e) => errors.push(String(e)));
  p.on("request", (r) => {
    if (/^https?:/.test(r.url())) errors.push(r.url());
  });
  if (css)
    await p.evaluate(() => {
      HTMLCanvasElement.prototype.toDataURL = () => "";
    });
  await p.setContent(html);
  await p.waitForSelector("#Exposure", { state: "attached" });
  return p;
}
async function settle(p) {
  await p.evaluate(async () => {
    await Promise.allSettled(document.getAnimations().map((a) => a.finished));
  });
}
async function point(p, selector, fraction = 0.5) {
  const r = await p.locator(selector).boundingBox();
  assert(r, selector);
  return [r.x + r.width * fraction, r.y + r.height / 2];
}
// Freeze the moving glass between cells and retarget while it is in flight.
async function checkSelection(p, selector) {
  await settle(p);
  const result = await p.locator(selector).evaluate((group) => {
    const marker = group.querySelector(".selection");
    const buttons = [...group.querySelectorAll("button")];
    const checked = () => group.querySelector('[aria-selected="true"],[aria-checked="true"]');
    const start = checked(),
      end = buttons.at(-1);
    const before = buttons.map((el) => el.getBoundingClientRect().left);
    const position = () => marker.getBoundingClientRect().left;
    const x = position();
    end.click();
    const move = marker.getAnimations()[0];
    if (!move) return { missing: group.className };
    move.pause();
    move.currentTime = move.effect.getTiming().duration * 0.22;
    const mid = position();
    const active =
      checked() === end &&
      (!end.hasAttribute("aria-controls") ||
        !document.getElementById(end.getAttribute("aria-controls")).hidden);
    const width = marker.getBoundingClientRect().width;
    start.click();
    const reverse = marker.getAnimations()[0];
    reverse.pause();
    reverse.currentTime = 0;
    const resume = position();
    reverse.finish();
    return {
      active,
      moving: x < mid && mid < before.at(-1),
      stable: buttons.every(
        (el, i) =>
          Math.abs(el.getBoundingClientRect().width - width) < 0.05 &&
          el.getBoundingClientRect().left === before[i],
      ),
      continuous: Math.abs(resume - mid) < 0.05,
      returned: checked() === start && Math.abs(position() - x) < 0.05,
    };
  });
  assert.deepEqual(result, {
    active: true,
    moving: true,
    stable: true,
    continuous: true,
    returned: true,
  });
}

// Exercise both layers of the live tint against the extremes of an unknown scene.
async function checkMaterial(width, height, touch, colorScheme, css = false) {
  const p = await specimen(touch, touch ? 2 : 1, css);
  await p.emulateMedia({ reducedMotion: "reduce", colorScheme });
  await p.setViewportSize({ width, height });
  const session = await p.context().newCDPSession(p);
  const preset = p.locator('.dock [aria-checked="false"]').last();
  await p.addStyleTag({ content: ".art { visibility: hidden }" });
  const hideLabel = (el) => {
    el.style.webkitTextFillColor = "transparent";
    return getComputedStyle(el).color.match(/\d+/g).map(Number);
  };
  const ink = await preset.evaluate(hideLabel);
  const box = await preset.boundingBox();
  const clip = {
    x: Math.round(box.x + box.width / 2) - 16,
    y: Math.round(box.y + box.height / 2) - 8,
    width: 32,
    height: 16,
  };
  async function sample(background) {
    await p.locator("main").evaluate((el, value) => (el.style.background = value), background);
    // Clipping Chromium's paint to the label can discard the source
    // pixels sampled by the lens. Crop after the full composite instead.
    return (await p.screenshot()).toString("base64");
  }
  const measure = async (clip) => {
    const black = await sample("black");
    const white = await sample("white");
    assert.notEqual(black, white, "Floating tools must transmit scene colour");
    return p.evaluate(
      async ({ ink, black, white, clip }) => {
        const luminance = (rgb) => {
          const [r, g, b] = Array.from(rgb, (v) => v / 255).map((v) =>
            v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
          );
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const text = luminance(ink) + 0.05;
        let min = Infinity;
        const d = devicePixelRatio;
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(clip.width * d);
        canvas.height = Math.round(clip.height * d);
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        const readings = [];
        for (const data of [black, white]) {
          const img = new Image();
          img.src = "data:image/png;base64," + data;
          await img.decode();
          ctx.drawImage(img, -Math.round(clip.x * d), -Math.round(clip.y * d));
          const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
          readings.push(luminance(pixels.slice(0, 3)));
          for (let i = 0; i < pixels.length; i += 4) {
            const surface = luminance(pixels.subarray(i, i + 3)) + 0.05;
            min = Math.min(min, Math.max(text / surface, surface / text));
          }
        }
        if (Math.abs(readings[0] - readings[1]) < 0.01) throw new Error("Opaque label backing");
        return min;
      },
      { ink, black, white, clip },
    );
  };
  const minimum = await measure(clip);
  if (css)
    assert.match(
      await p.locator(".dock").evaluate((el) => getComputedStyle(el, "::before").backdropFilter),
      /^blur\(2px\) contrast/,
    );
  assert(minimum >= 4.5, "Preset label contrast");
  if (touch) {
    // At halfway the curved ends of the moving glass cross two labels.
    // Test the actual backing on both extremes, including the seam.
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.addStyleTag({ content: ".dock button { -webkit-text-fill-color:transparent }" });
    const [left, cy] = await point(p, ".dock button:nth-child(2)");
    const [right] = await point(p, ".dock button:nth-child(3)");
    const finger = (type, x) =>
      session.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: x === undefined ? [] : [{ x, y: cy }],
      });
    await finger("touchStart", left);
    await finger("touchMove", (left + right) / 2);
    await p.waitForSelector('.dock[data-gliding][data-lifted="right"]');
    await settle(p);
    const moving = await measure({ x: left - 22, y: cy - 8, width: right - left + 44, height: 16 });
    console.log(width, colorScheme, "mid-drag label minimum", moving.toFixed(2));
    assert(moving >= 4.5, "Moving rim across the labels");
    await finger("touchCancel");
    await p.waitForSelector(".dock[data-gliding]", { state: "detached" });
    await p.emulateMedia({ reducedMotion: "reduce" });
  }
  const open = p.locator("#open");
  assert.deepEqual(await open.evaluate(hideLabel), ink);
  const [x, y] = await point(p, "#open", 0.65);
  await p.mouse.move(x, y);
  await p.mouse.down();
  assert(await open.evaluate((el) => el.hasAttribute("data-down")));
  const held = await measure({
    x: Math.round(x) - 10,
    y: Math.round(y) - 8,
    width: 20,
    height: 16,
  });
  assert(held >= 4.5, "Pressed Export label contrast");
  await p.mouse.up();
  await p.waitForSelector("dialog[open]");
  const read = () =>
    p.evaluate(() => {
      const panel = document.querySelector("dialog .raised");
      const toolbar = document.querySelector(".toolbar");
      return [
        getComputedStyle(toolbar, "::before").backdropFilter !== "none",
        getComputedStyle(toolbar, "::after").content !== "none",
        getComputedStyle(panel).backdropFilter !== "none",
        getComputedStyle(panel, "::before").content !== "none",
      ];
    });
  assert.deepEqual(
    await read(),
    [true, true, true, width > 640],
    "Only detached panels have a wraparound rim",
  );
  for (const [name, value] of [
    ["prefers-reduced-transparency", "reduce"],
    ["prefers-contrast", "more"],
    ["forced-colors", "active"],
  ]) {
    await session.send("Emulation.setEmulatedMedia", { features: [{ name, value }] });
    assert.deepEqual(await read(), [false, false, false, false], name);
  }
  await p.close();
  console.log(
    width,
    colorScheme,
    css ? "CSS preset minimum on black and white" : "preset minimum on black and white",
    minimum.toFixed(2),
    "pressed Export",
    held.toFixed(2),
  );
}

// Sample the painted face, including any accidental overlay, away from rim and text.
async function checkPress(scale) {
  const p = await specimen(false, scale);
  // The original fixed-colour plate remains exact in the opaque mode.
  const session = await p.context().newCDPSession(p);
  const plate = await readFile(new URL("../press.png", import.meta.url), "base64");
  await settle(p);
  for (const colorScheme of ["light", "dark"]) {
    await session.send("Emulation.setEmulatedMedia", {
      features: [
        { name: "prefers-reduced-transparency", value: "reduce" },
        { name: "prefers-color-scheme", value: colorScheme },
      ],
    });
    await settle(p);
    for (const [index, button] of ["#cancel", "#apply"].entries()) {
      const box = await p.locator(button).boundingBox();
      const x = box.x + 16,
        y = box.y + box.height / 2;
      const sample = async () =>
        (await p.screenshot({ clip: { x, y, width: 2, height: 2 } })).toString("base64");
      const rest = await sample();
      await p.mouse.move(x, y);
      await p.mouse.down();
      await settle(p);
      const held = await sample();
      assert.deepEqual(await p.locator(button).boundingBox(), box);
      await p.mouse.move(1, 1);
      assert.equal(await sample(), rest, "Leave must restore the face before release");
      await p.mouse.up();
      const [reference, actual] = await p.evaluate(
        async ({ plate, rest, held, index, colorScheme }) => {
          async function rgb(data, x = 0, y = 0) {
            const img = new Image();
            img.src = "data:image/png;base64," + data;
            await img.decode();
            const ctx = document.createElement("canvas").getContext("2d");
            ctx.drawImage(img, x, y, 1, 1, 0, 0, 1, 1);
            return [...ctx.getImageData(0, 0, 1, 1).data];
          }
          // pressStudy draws three 312px pairs at 2×. Cancel is held in the second, Apply in the third.
          const x = (index ? 162 : 24) + 16,
            y = colorScheme === "light" ? 38 : 114;
          return [
            [await rgb(plate, 2 * x, 2 * y), await rgb(plate, 2 * (x + 312 * (1 + index)), 2 * y)],
            [await rgb(rest), await rgb(held)],
          ];
        },
        { plate, rest, held, index, colorScheme },
      );
      assert.deepEqual(actual, reference, [scale, colorScheme, button].join(" "));
    }
  }
  await p.close();
}

// Compare the study's real controls to the roles used for the rendered plates.
async function checkType(p, surface) {
  const { width, height } = p.viewportSize();
  const coarse = await p.evaluate(() => matchMedia("(any-pointer: coarse)").matches);
  const differences = await p.evaluate(
    ({ roles, surface, scale }) => {
      const root = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const family = getComputedStyle(document.body).fontFamily;
      const field = scale.name !== "Pointer" ? "editable" : "body";
      const errors = [];
      const selectors = {
        title: "h1, h2",
        action: "#adjust, #open, #reset, [role=radio], [role=tab], .actions button",
        body: ".row label, #preview, .file, #lossless, #message, [role=option]",
        label: "#format-label",
        note: ".unit, small, .correction",
        field: ".reading input, #value",
      };
      for (const [name, selector] of Object.entries(selectors)) {
        const role = roles[name === "field" ? field : name];
        const px = root * (name === "title" ? scale.title / 16 : role.size);
        for (const node of document.querySelector(surface).querySelectorAll(selector)) {
          if (!node.getClientRects().length) continue;
          const style = getComputedStyle(node);
          if (
            style.fontFamily !== family ||
            +style.fontWeight !== role.weight ||
            Math.abs(parseFloat(style.fontSize) - px) > 0.05 ||
            Math.abs(parseFloat(style.lineHeight) - role.leading * px) > 0.05 ||
            Math.abs((parseFloat(style.letterSpacing) || 0) - role.tracking * px) > 0.05 ||
            (node.matches(".reading input, small") &&
              !style.fontVariantNumeric.includes("tabular-nums"))
          )
            errors.push([
              node.id || node.textContent.trim(),
              name,
              style.font,
              style.letterSpacing,
              style.fontVariantNumeric,
            ]);
        }
      }
      return errors;
    },
    { roles, surface, scale: controlScale(width, height, coarse) },
  );
  assert.deepEqual(differences, []);
}

// Measure the painted shape independently of the input that receives the hit.
async function checkProportions(s) {
  const $ = (selector) => document.querySelector(selector);
  const rect = (selector) => $(selector).getBoundingClientRect();
  const failures = [];
  const target = s.name === "Pointer" ? s.normal : s.touch;
  const face = (selector) => parseFloat(getComputedStyle($(selector), "::before").height);
  const well = (selector) =>
    rect(selector).height - 2 * parseFloat(getComputedStyle($(selector)).borderTopWidth);
  const check = (ok, name) => {
    if (!ok)
      failures.push([innerWidth, innerHeight, document.documentElement.style.fontSize, name]);
  };
  const frame = () =>
    new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  if ($("#panel").hidden) $("#adjust").click();
  for (const scale of [100, 200]) {
    document.documentElement.style.fontSize = scale + "%";
    await frame();
    if (scale === 100) {
      check(face(".segments") === s.bar && face(".toolbar") === s.bar, "glass bands");
      check(face(".segments .selection") === s.segment, "selection face");
      check(well("#levels input[type=number]") === s.numberFace, "number face");
      check(
        s.applyFace ? face("#accept") === s.applyFace : face("#apply") === s.actionFace,
        "apply face",
      );
    }
    const track = rect(".track");
    const marker = getComputedStyle($(".segments .selection-mark"), "::after");
    check(
      parseFloat(marker.width) === s.marker && parseFloat(marker.height) === s.markerThickness,
      "segment",
    );
    check(track.width === s.switchWidth && track.height === s.switchHeight, "switch track");
    check(rect("#preview").height >= s.touch, "switch row");
    for (const side of ["right", "left"]) {
      const knob = rect(".track .knob");
      check(
        knob.width === s.thumb &&
          Math.abs(knob[side] - track[side]) === (track.height - s.thumb) / 2,
        "switch " + side,
      );
      $("#preview").click();
    }
    const input = rect("#Exposure");
    const rail = rect("#Exposure + .rail");
    const thumb = rect("#Exposure + .rail .knob");
    check(rail.height === s.track && input.height >= target, "slider and hit area");
    check(
      input.width - rail.width === s.travelling && rail.left - input.left === s.travelling / 2,
      "end stops",
    );
    check(
      thumb.width === s.thumb &&
        thumb.height === s.thumb &&
        Math.abs(thumb.y + thumb.height / 2 - rail.y - rail.height / 2) < 0.1,
      "thumb",
    );
    check(
      rect("#levels input[type=number]").height >= (target === s.touch ? target : s.dense),
      "numeric input",
    );
  }
  document.documentElement.style.fontSize = "100%";
  $("#open").click();
  $("#format").scrollIntoView({ block: "nearest" });
  $("#format").click();
  $("#picker").dispatchEvent(new KeyboardEvent("keydown", { key: "End" }));
  // Leave the list open while text grows, without a window resize.
  for (const scale of [100, 200]) {
    document.documentElement.style.fontSize = scale + "%";
    await frame();
    const field = rect("#format"),
      menu = rect("#picker"),
      active = rect("#png");
    if (scale === 100) {
      check(well("#format") === s.fieldFace, "select face");
      check(face("#download") === s.actionFace, "action face");
    }
    check(field.height >= target && rect("#format svg").width === s.chevron, "select");
    check(
      Math.abs(
        field.top +
          parseFloat(getComputedStyle($("#format")).borderTopWidth) -
          rect("#format-label").bottom -
          8,
      ) < 0.1,
      "format caption",
    );
    check(
      document.activeElement === $("#picker") && menu.width >= field.width - 1,
      "picker width or focus",
    );
    check(menu.top >= field.bottom + 7 || menu.bottom <= field.top - 7, "anchor clearance");
    check(
      active.height >= target && active.y >= menu.y - 1 && active.bottom <= menu.bottom + 1,
      "visible option",
    );
  }
  $("#jpeg").click();
  $("#close").click();
  $("#adjust").click();
  document.documentElement.style.removeProperty("font-size");
  return failures;
}

// Run with motion reduced so each layout can be measured on the same event.
function checkReflow() {
  const $ = (selector) => document.querySelector(selector);
  const sheet = document.head.appendChild(document.createElement("style"));
  const samples = new Map([
    ["#heading", "Anpassen"],
    ["#reset", "Zurücksetzen"],
    ["#title span:first-child", "Bild exportieren"],
    ["#title span:last-child", ""],
    ["#back [data-active]", "Abbrechen"],
    ["#download [data-active]", "Herunterladen"],
    ["label[for=Exposure]", "Belichtung"],
  ]);
  const originals = new Map([...samples.keys()].map((key) => [key, $(key).textContent]));
  const failures = [];
  const cases = [
    ...[100, 125, 150, 175, 200].map((size) => [size, "native"]),
    [100, "spacing"],
    [200, "spacing"],
    [100, "Liberation Sans"],
    [200, "DejaVu Sans"],
    [100, "de"],
    [150, "de"],
    [200, "de"],
  ];
  for (const [size, mode] of cases) {
    let override = "";
    if (mode === "spacing")
      override =
        "* { line-height:1.5 !important; letter-spacing:.12em !important; word-spacing:.16em !important }";
    if (mode.endsWith("Sans")) override = `body { font-family:"${mode}", sans-serif }`;
    if (mode === "de") for (const [key, text] of samples) $(key).textContent = text;
    sheet.textContent = `:root { font-size:${size}% } ${override}`;
    function inspect(surface) {
      const box = $(surface).getBoundingClientRect();
      const report = (reason) =>
        failures.push([innerWidth, innerHeight, size, mode, surface, reason]);
      if (
        !box.width ||
        box.x < -1 ||
        box.y < -1 ||
        box.right > innerWidth + 1 ||
        box.bottom > innerHeight + 1
      )
        report("outside viewport");
      for (const el of $(surface).querySelectorAll(
        "button, .row, .correction, .options, .tools, .actions, .file, dialog .heading, h1, h2, [role=option]",
      )) {
        if (!el.offsetWidth) continue;
        if (el.scrollWidth > el.clientWidth + 1) report(el.id || el.className || el.textContent);
        if (el.matches(".options,.tools") && el.clientHeight < 44) report("no complete row");
      }
      if ($(surface).scrollWidth > $(surface).clientWidth + 1) report("horizontal overflow");
    }
    inspect("header");
    inspect(".dock");
    $("#adjust").click();
    inspect("#panel");
    const dock = $(".dock").getBoundingClientRect();
    const panel = $("#panel").getBoundingClientRect();
    if (dock.width && dock.right > panel.left && dock.top < panel.bottom)
      failures.push([innerWidth, innerHeight, size, mode, "presets overlap settings"]);
    $(".segments button:last-of-type").click();
    inspect("#panel");
    $(".segments button").click();
    $("#levels input[type=number]").value = "2.5";
    $("#apply").click();
    inspect("#panel");
    $("#adjust").click();
    $("#open").click();
    inspect("[data-air-surface]");
    $("#format").scrollIntoView({ block: "nearest" });
    $("#format").click();
    inspect("#picker");
    const selected = $("#picker [aria-selected=true]");
    $("#png").click();
    inspect("[data-air-surface]");
    $("#format").click();
    selected.click();
    $("#close").click();
  }
  sheet.remove();
  for (const [key, text] of originals) $(key).textContent = text;
  return { failures, count: cases.length };
}

// Use coordinates so an exposed parent action gets the same tap a user would give it.
async function checkPicker(p, touch) {
  const hit = (selector) => (touch ? p.tap(selector) : p.click(selector));
  await hit("#open");
  await p.fill("#quality input[type=number]", "73");
  const geometry = () =>
    p.evaluate(() =>
      ["#title", "#thumb", "#format", "#back", "#download"].map((selector) =>
        document.querySelector(selector).getBoundingClientRect().toJSON(),
      ),
    );
  const original = await geometry();
  const label = await p.locator("label[for=Quality]").boundingBox();
  const selected = await p.locator("#picker [aria-selected=true]").getAttribute("id");
  const unexpectedDownload = () => errors.push("Dismissal reached Download");
  p.on("download", unexpectedDownload);
  for (const target of ["#close", "backdrop", "#download"]) {
    await hit("#format");
    await p.keyboard.press("End");
    const [x, y] = target === "backdrop" ? [3, 3] : await point(p, target);
    // On compact sheets the picker may cover the entire Download button.
    const covered = await p.evaluate(
      ([x, y]) => document.querySelector("#picker").contains(document.elementFromPoint(x, y)),
      [x, y],
    );
    if (covered) {
      assert.equal(target, "#download");
      await p.keyboard.press("Escape");
    } else if (touch) await p.touchscreen.tap(x, y);
    else await p.mouse.click(x, y);
    assert(await p.isVisible("dialog"), target);
    assert.equal(await p.evaluate(() => document.activeElement.id), "format", target);
    assert.equal(await p.getAttribute("#" + selected, "aria-selected"), "true");
  }
  await hit("#format");
  const menu = await p.locator("#picker").boundingBox();
  const capture = await p.evaluateHandle(() => {
    const clicks = [];
    const dialog = document.querySelector("dialog");
    const record = (e) => {
      if (!document.querySelector("#picker").contains(e.target))
        clicks.push(e.target.id || e.target.tagName);
    };
    dialog.addEventListener("click", record, true);
    return () => {
      dialog.removeEventListener("click", record, true);
      return clicks;
    };
  });
  await hit("#png");
  const clicks = await capture.evaluate((stop) => stop());
  await capture.dispose();
  assert.deepEqual(clicks, [], "A picker tap leaked to the parent");
  assert.equal(await p.evaluate(() => document.activeElement.id), "format");
  assert.deepEqual(await geometry(), original);
  assert.equal((await p.locator("#lossless").boundingBox()).y, label.y);
  assert.equal(await p.getAttribute("#format", "aria-describedby"), "lossless");
  assert(!(await p.isVisible("#Quality")));
  await checkType(p, "dialog");
  await p.keyboard.press("Tab");
  assert.equal(await p.evaluate(() => document.activeElement.id), "back");
  await hit("#format");
  assert.deepEqual(await p.locator("#picker").boundingBox(), menu);
  await hit("#" + selected);
  assert.equal(await p.inputValue("#Quality"), "73");
  assert.equal(await p.getAttribute("#format", "aria-describedby"), null);
  await hit("#close");
  p.off("download", unexpectedDownload);
}

// Exercise the shared CSS independently of the study's native top layer.
async function checkLayers(p) {
  const order = await p.evaluate(() => {
    const host = document.createElement("div");
    document.body.append(host);
    function plane(name, className, parent = host) {
      const el = document.createElement("div");
      el.className = className;
      el.dataset.plane = name;
      if (name.startsWith("nested")) el.dataset.airLayer = "nested";
      if (className === "air-floating-positioner") el.style.cssText = "position:fixed;inset:0";
      parent.append(el);
      return el;
    }
    // Reverse DOM order so a missing level cannot pass by coincidence.
    plane("nested", "air-modal-viewport");
    plane("nested scrim", "air-modal-backdrop");
    const parent = plane("parent", "air-modal-viewport");
    plane("picker", "air-floating-positioner", parent);
    plane("scrim", "air-modal-backdrop");
    const notice = plane("notice", "air-update");
    notice.style.inset = "0";
    const hits = document
      .elementsFromPoint(40, 40)
      .map((el) => el.dataset.plane)
      .filter(Boolean);
    host.remove();
    return hits;
  });
  assert.deepEqual(order, ["nested", "nested scrim", "picker", "parent", "scrim", "notice"]);

  await p.click("#adjust");
  await p.locator("#levels input[type=number]").first().fill("1.5");
  await p.locator("#open").press("Enter");
  assert.deepEqual(
    await p.evaluate(() => {
      const probe = document.createElement("button");
      probe.style.cssText = "position:fixed;inset:0;z-index:var(--air-z-recovery)";
      document.body.append(probe);
      probe.focus();
      const result = {
        modal: document.querySelector("dialog").matches(":modal"),
        focus: document.activeElement.id,
        hit: document.elementFromPoint(4, 4).matches("[data-air-backdrop]"),
      };
      probe.remove();
      return result;
    }),
    { modal: true, focus: "close", hit: true },
    "Document content reached through the native modal",
  );
  await p.click("#format");
  await p.keyboard.press("End");
  for (let i = 0; i < 3; i++) await p.keyboard.down("Escape");
  await p.keyboard.up("Escape");
  assert.equal(await p.evaluate(() => document.activeElement.id), "format");
  assert(await p.isVisible("dialog"));
  assert(!(await p.isVisible("#picker")));
  await p.keyboard.press("Escape");
  assert.equal(await p.evaluate(() => document.activeElement.id), "open");
  assert(await p.isVisible("#panel"));
  assert.equal(await p.inputValue("#Exposure"), "1.5");
  // A second keypress during a closing modal must not cancel the draft below.
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.locator("#open").press("Enter");
  await settle(p);
  assert(
    await p.evaluate(() => {
      document.querySelector("#close").click();
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", cancelable: true }));
      return document.querySelector("dialog").open && !document.querySelector("#panel").inert;
    }),
  );
  await settle(p);
  await p.emulateMedia({ reducedMotion: "reduce" });
  assert(await p.isVisible("#panel"));
  await p.keyboard.press("Escape");
}

async function checkCorrections(p, touch) {
  const hit = (selector) => (touch ? p.tap(selector) : p.click(selector));
  await p.setViewportSize(touch ? { width: 360, height: 760 } : { width: 1280, height: 720 });
  await hit("#adjust");
  const apply = touch ? "#accept" : "#apply";
  const field = p.locator("#levels input[type=number]").first();
  const focused = (locator) => locator.evaluate((el) => el === document.activeElement);
  await field.fill("-0.6");
  await field.blur();
  const preview = () => p.locator(".art").evaluate((image) => image.style.filter);
  const last = await preview();
  // Tap without blurring first. The error must not move the button before release.
  await field.fill("2.5");
  await hit(apply);
  assert(await focused(field));
  assert.equal(await field.inputValue(), "2.5");
  assert.equal(await field.getAttribute("aria-invalid"), "true");
  assert.equal(await field.getAttribute("aria-describedby"), "Exposure-error");
  assert(await p.isVisible("#Exposure-error"));
  assert.equal(await p.getAttribute("#Exposure", "aria-valuetext"), "-0.6 EV");
  assert.equal(await preview(), last);
  await checkType(p, "#panel");
  await hit(".segments button:last-of-type");
  assert(!(await field.isVisible()));
  await hit(apply);
  assert(await focused(field));
  await hit("#open");
  assert(!(await p.isVisible("dialog")));
  assert(await focused(field));
  await field.press("Escape");
  assert.equal(await field.inputValue(), "-0.6");
  assert.equal(await field.getAttribute("aria-invalid"), null);
  await field.fill("1.23");
  for (const signal of [{ isComposing: true }, { keyCode: 229 }]) {
    await field.dispatchEvent("keydown", { key: "Enter", ...signal });
    await field.dispatchEvent("keydown", { key: "Escape", ...signal });
    assert.equal(await field.inputValue(), "1.23");
    assert(!(await p.isVisible("#Exposure-error")));
  }
  await field.press("Enter");
  assert.match(await p.textContent("#Exposure-error"), /0\.1 EV/);
  await field.fill("");
  await field.press("Tab");
  assert.equal(await field.inputValue(), "");
  assert.match(await p.textContent("#Exposure-error"), /−2 to 2 EV/);
  await field.fill("0");
  await hit(apply);
  assert(!(await p.isVisible("#panel")));
  await hit("#open");
  const quality = p.locator("#quality input[type=number]");
  const original = await p.inputValue("#Quality");
  await quality.fill("105");
  await hit("#download");
  assert(await focused(quality));
  assert(await p.isVisible("#Quality-error"));
  assert.equal(await p.inputValue("#Quality"), original);
  await checkType(p, "dialog");
  await hit("#format");
  await hit("#png");
  assert(!(await p.isVisible("#Quality-error")));
  await hit("#format");
  await hit("#webp");
  assert.equal(await quality.inputValue(), "105");
  await quality.press("Escape");
  assert.equal(await quality.inputValue(), original);
  assert(await p.isVisible("dialog"));
  await quality.fill("50.5");
  await hit("#format");
  assert(await p.isVisible("#picker"));
  assert.match(await p.textContent("#Quality-error"), /whole number/);
  await p.keyboard.press("Escape");
  await quality.press("Escape");
  await p.keyboard.press("Escape");
}

async function checkAppearance(p, touch) {
  const initial = touch ? "dark" : "light";
  await p.emulateMedia({ colorScheme: touch ? "light" : "dark" });
  await p.waitForSelector(`#theme[aria-pressed="${!touch}"]`);
  await p.click("#theme");
  assert.equal(await p.getAttribute("html", "data-air-theme"), initial);
  await p.emulateMedia({ colorScheme: initial });
  const geometry = () =>
    p.evaluate(() =>
      ["#panel", ".tools", ".segments", ".reading", ".rail", "#preview", ".track"].map(
        (selector) => {
          const el = document.querySelector(selector);
          const { x, y, width, height } = el.getBoundingClientRect();
          return [x, y, width, height, el.scrollHeight];
        },
      ),
    );
  for (const [width, height] of [
    [536, 320],
    [320, 568],
    [820, 1180],
    [1280, 720],
  ]) {
    await p.setViewportSize({ width, height });
    await p.click("#adjust");
    const before = await geometry();
    await p.emulateMedia({ forcedColors: "active" });
    assert.deepEqual(await geometry(), before);
    await p.locator("#preview").press("Space");
    assert.equal(await p.getAttribute("#preview", "aria-checked"), "false");
    assert.deepEqual(await geometry(), before);
    await p.keyboard.press("Escape");
    await p.emulateMedia({ forcedColors: "none" });
  }
}

// Exercise the same draft while the visible completion buttons change.
async function checkResize(p) {
  async function resize(width, height) {
    await p.setViewportSize({ width, height });
    await p.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
  }
  await resize(1024, 768);
  await p.click("#adjust");
  await p.locator("#Exposure").press("ArrowRight");
  const draft = await p.inputValue("#Exposure");
  for (const [button, width, height, next] of [
    ["apply", 767, 720, "accept"],
    ["discard", 768, 720, "cancel"],
    ["cancel", 768, 499, "discard"],
    ["accept", 768, 500, "apply"],
    ["reset", 390, 844, "reset"],
    ["reset", 820, 1180, "reset"],
  ]) {
    await p.focus("#" + button);
    await resize(width, height);
    assert.equal(await p.evaluate(() => document.activeElement.id), next);
    assert.equal(await p.inputValue("#Exposure"), draft);
    if (button === "reset") {
      const parent = width < 768 ? ".utilities" : ".heading";
      assert(await p.isVisible("#panel " + parent + " #reset"));
    }
  }
  for (const [width, height] of [
    [320, 480],
    [536, 320],
    [568, 365],
    [568, 366],
    [600, 499],
    [600, 500],
    [600, 566],
    [600, 567],
    [600, 626],
    [600, 627],
    [768, 587],
    [768, 588],
    [1023, 375],
    [1024, 375],
    [1280, 500],
  ]) {
    await resize(width, height);
    const fits = await p.evaluate(() => {
      const tools = document.querySelector(".tools");
      const button = document.querySelector("#open");
      const box = button.getBoundingClientRect();
      return (
        tools.scrollHeight <= tools.clientHeight + 1 &&
        document
          .elementFromPoint(box.x + box.width / 2, box.y + box.height / 2)
          ?.closest("button") === button
      );
    });
    assert(fits, "Preview and Export at " + width + "×" + height);
  }
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await resize(1024, 950);
  await p.focus("#Contrast");
  await resize(900, 520);
  const dock = await p.locator(".dock").boundingBox();
  const panel = await p.locator("#panel").boundingBox();
  assert(dock.x + dock.width + 12 <= panel.x);
  async function focusedInside(field, region) {
    const target = await p.locator(field).boundingBox();
    const frame = await p.locator(region).boundingBox();
    assert(await p.locator(field).evaluate((el) => el === document.activeElement));
    assert(
      target.y >= frame.y - 1 && target.y + target.height <= frame.y + frame.height + 1,
      field,
    );
  }
  await focusedInside("#Contrast", ".tools");
  await p.click("#open");
  await p.focus("#Quality");
  await resize(536, 320);
  await focusedInside("#Quality", ".options");
  await resize(320, 320);
  await focusedInside("#Quality", ".options");
  await p.keyboard.press("Escape");
  await p.keyboard.press("Escape");
  await p.evaluate(() => document.documentElement.style.removeProperty("font-size"));
}
try {
  for (const [width, height, touch] of [
    [320, 568, true],
    [375, 812, true],
    [390, 844, true],
    [820, 1180, true],
    [1280, 800, false],
    [1600, 960, false],
  ])
    for (const mode of ["light", "dark"]) await checkMaterial(width, height, touch, mode);
  for (const mode of ["light", "dark"]) await checkMaterial(390, 844, true, mode, true);
  for (const scale of [1, 2]) await checkPress(scale);
  console.log("Verified resting and pressed face samples against press.png at 1× and 2×.");
  const desktop = await specimen(false),
    phone = await specimen(true);
  for (const p of [desktop, phone]) {
    const small = p === phone;
    await settle(p);
    if (small) await p.tap("#adjust");
    await settle(p);
    // Switching sections must never fade the field names or their units.
    const opacity = await p.evaluate(() => {
      const levels = document.querySelector("#levels");
      document.querySelector(".segments button:last-of-type").click();
      const value = getComputedStyle(levels).opacity;
      document.querySelector(".segments button").click();
      return value;
    });
    assert.equal(opacity, "1");
    await checkSelection(p, ".segments");
    const range = "#Exposure + .rail";
    // Resolve each contact shape without relying on wall-clock animation timing.
    const widths = await p.locator("#Exposure").evaluate((input) => {
      const box = input.closest(".range");
      const knob = box.querySelector(".knob");
      const result = ["press", "move", "hold"].map((phase) => {
        box.dataset.contact = phase;
        void getComputedStyle(knob, "::before").transform;
        for (const a of knob.getAnimations({ subtree: true })) a.finish();
        const style = getComputedStyle(knob, "::before");
        const matrix = new DOMMatrix(style.transform);
        // A contact grows in width while retaining circular end caps.
        for (const corner of ["TopLeft", "TopRight", "BottomRight", "BottomLeft"]) {
          const [x, y = x] = style["border" + corner + "Radius"].split(" ").map(parseFloat);
          if (Math.abs(x * matrix.a - 50) > 0.05 || y !== 50)
            throw new Error("Distorted thumb during " + phase);
        }
        return Math.round(matrix.a * knob.offsetWidth);
      });
      delete box.dataset.contact;
      return result;
    });
    const profile = controlScale(p.viewportSize().width, p.viewportSize().height, small);
    assert.deepEqual(widths, [profile.pressed, profile.travelling, profile.held]);
    const slider = p.locator("#Exposure");
    const original = await slider.inputValue();
    const reading = p.locator("#levels input[type=number]").first();
    const bounds = await reading.boundingBox();
    async function checkReading(value) {
      assert.equal(await reading.inputValue(), value);
      assert.equal(await slider.getAttribute("aria-valuetext"), value + " EV");
      assert.deepEqual(await reading.boundingBox(), bounds);
    }
    await checkReading("0.0");
    const mouse = p.mouse;
    await mouse.move(...(await point(p, range)));
    await mouse.down();
    await mouse.move(...(await point(p, range, 0.75)));
    assert.equal(await slider.inputValue(), "1");
    await checkReading("1.0");
    await mouse.move(...(await point(p, range, 0.25)));
    assert.equal(await slider.inputValue(), "-1");
    await checkReading("-1.0");
    await p.keyboard.press("Escape");
    await mouse.up();
    assert.equal(await slider.inputValue(), original);
    await checkReading("0.0");
    await slider.press("ArrowRight");
    assert.equal(await slider.inputValue(), "0.1");
    await checkReading("0.1");
    await reading.fill("1");
    assert.equal(await reading.inputValue(), "1");
    await reading.blur();
    await checkReading("1.0");
    const toggle = p.locator("#preview");
    await mouse.move(...(await point(p, ".track", 0.75)));
    await mouse.down();
    await mouse.move(...(await point(p, ".track", 0.25)));
    assert.equal(await toggle.getAttribute("aria-checked"), "true");
    await mouse.move(...(await point(p, ".track", 0.75)));
    await mouse.up();
    assert.equal(await toggle.getAttribute("aria-checked"), "true");
    await mouse.move(...(await point(p, ".track", 0.75)));
    await mouse.down();
    await mouse.move(...(await point(p, ".track", 0.25)));
    await mouse.up();
    assert.equal(await toggle.getAttribute("aria-checked"), "false");
    for (const state of ["true", "false"]) {
      await toggle.press("Space");
      assert.equal(await toggle.getAttribute("aria-checked"), state);
      assert.deepEqual(
        await p.locator(".track").evaluate((el) => {
          const style = getComputedStyle(el);
          return [style.outlineStyle, style.outlineWidth, style.outlineOffset];
        }),
        ["solid", "2px", "3px"],
      );
    }
    await p.click(small ? "#discard" : "#cancel");
    await settle(p);
    await checkSelection(p, ".dock");
    await mouse.move(...(await point(p, ".dock button:nth-child(2)")));
    await mouse.down();
    await mouse.move(...(await point(p, ".dock button:nth-child(4)")));
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Vivid");
    await mouse.move(4, 4);
    await mouse.up();
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Vivid");
    await p.locator(".dock [aria-checked=true]").press("ArrowRight");
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Warm");
    await mouse.move(...(await point(p, ".dock button:nth-child(3)")));
    await mouse.down();
    await mouse.move(...(await point(p, ".dock button:nth-child(4)")));
    await mouse.up();
    await p.keyboard.press("Space");
    assert.equal(await p.textContent(".dock [aria-checked=true]"), "Cool");

    // Freeze an opening partway, then inspect the first exit keyframe.
    const motion = await p.evaluate(() => {
      const el = document.querySelector("[data-air-surface]");
      document.querySelector("#open").focus();
      document.querySelector("#open").click();
      const a = el.getAnimations()[0];
      a.pause();
      a.currentTime = 60;
      const pose = getComputedStyle(el).transform;
      const focused = document.activeElement.id;
      document.querySelector("#close").click();
      const b = el.getAnimations()[0];
      b.pause();
      b.currentTime = 0;
      const start = getComputedStyle(el).transform;
      document.querySelector("#close").click();
      const same = b === el.getAnimations()[0];
      return {
        pose,
        start,
        focused,
        same,
        enter: a.effect.getTiming().duration,
        exit: b.effect.getTiming().duration,
      };
    });
    assert.equal(motion.enter, 240);
    assert.equal(motion.exit, 160);
    assert.equal(motion.focused, "close");
    assert(motion.same);
    const coords = (s) =>
      s
        .slice(s.indexOf("(") + 1, -1)
        .split(",")
        .map(Number);
    const start = coords(motion.start);
    assert(
      coords(motion.pose).every((v, i) => Math.abs(v - start[i]) < 0.01),
      JSON.stringify(motion),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForSelector("dialog", { state: "hidden" });
    assert.equal(await p.evaluate(() => document.activeElement.id), "open");
    await p.emulateMedia({ reducedMotion: "no-preference" });
    await p.locator("#open").press("Enter");
    await settle(p);
    const duration = await p.evaluate(() => {
      document.querySelector("#format").click();
      return document.querySelector("#picker").getAnimations()[0].effect.getTiming().duration;
    });
    assert.equal(duration, 180);
    await p.keyboard.press("ArrowDown");
    assert.equal(await p.textContent("#value"), "JPEG");
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => document.activeElement.id), "format");
    await p.keyboard.press("Escape");
    await settle(p);
    assert.equal(await p.locator("dialog").isVisible(), false);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.click("#open");
    await p.click("#format");
    await p.keyboard.press("ArrowDown");
    await p.keyboard.down("Enter");
    await p.keyboard.down("Enter");
    await p.keyboard.up("Enter");
    assert.equal(await p.getAttribute("#format", "aria-expanded"), "false");
    assert.equal(await p.textContent("#value"), "WebP");
    await p.mouse.move(...(await point(p, "#close")));
    await p.mouse.down();
    await p.keyboard.press("Escape");
    await p.mouse.up();
    assert(await p.locator("dialog").isVisible(), "Cancelled close fired on release");
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    if (small) await p.keyboard.press("Escape");
    else {
      const download = p.waitForEvent("download");
      await p.click("#download");
      const file = await download;
      assert.equal(file.suggestedFilename(), "Alpine lake.webp");
      assert.equal((await readFile(await file.path())).toString("ascii", 8, 12), "WEBP");
      await file.delete();
    }
    console.log(
      small ? "Phone" : "Desktop",
      "passed input, reversal, focus and live motion preference checks",
    );
  }
  let cases = 0;
  for (const [width, height] of inspectionSizes(contract)) {
    const p = width <= 1024 ? phone : desktop;
    await p.setViewportSize({ width, height });

    const hit = (selector) => (p === phone ? p.tap(selector) : p.click(selector));
    const fit = async (selector) => {
      const r = await p.locator(selector).boundingBox();
      assert(
        r && r.x >= -1 && r.x + r.width <= width + 1 && r.y >= -1 && r.y + r.height <= height + 1,
        selector + " at " + width + "×" + height + " " + JSON.stringify(r),
      );
    };
    await fit(".dock");
    await hit("#adjust");
    await fit("#panel");
    await checkType(p, "main");
    const tools = await p.locator("#panel .tools").boundingBox();
    const preview = await p.locator("#preview").boundingBox();
    assert(preview.y + preview.height <= tools.y + tools.height + 1, "Preview at " + width);
    const apply = width < 768 || height < 500 ? "#accept" : "#apply";
    if (apply === "#accept") {
      for (const selector of ["#discard", "#accept"]) {
        const box = await p.locator(selector).boundingBox();
        assert(box.width >= sizes.compactAction && box.height >= sizes.compactAction, selector);
      }
    }
    await fit(apply);
    await hit(apply);
    await hit("#open");
    await fit("[data-air-surface]");
    await fit("#download");
    const plan = exportLayout(width, height, { coarse: p === phone });
    const surface = await p.locator("[data-air-surface]").boundingBox();
    assert.equal(surface.width, plan.frame.w);
    const thumb = await p.locator("#thumb").boundingBox();
    const field = await p.locator("#format").boundingBox();
    assert(thumb && thumb.width >= plan.preview.w, "Missing export preview at " + width);
    if (plan.inline || plan.short) assert(thumb.x + thumb.width < field.x);
    else assert(thumb.y + thumb.height < field.y);
    assert(
      await p.locator(".options").evaluate((el) => el.scrollHeight <= el.clientHeight + 1),
      "Export scroll at " + width,
    );
    await hit("#format");
    await fit("#picker");
    const menu = await p.locator("#picker").boundingBox();
    assert(menu.y >= 16 && menu.y + menu.height <= height - 16, "Menu inset at " + width);
    await checkType(p, "dialog");
    await p.keyboard.press("Escape");
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => document.getAnimations().length), 0);
    const result = await p.evaluate(checkReflow);
    assert.deepEqual(result.failures, []);
    cases += result.count;
  }
  console.log("Verified", cases, "text reflow cases.");
  await checkCorners(phone, desktop, contract);
  let proportions = 0;
  for (const colorScheme of ["light", "dark"]) {
    for (const [width, height] of inspectionSizes(contract)) {
      const p = width <= 1024 ? phone : desktop;
      await p.emulateMedia({ colorScheme });
      await p.setViewportSize({ width, height });
      assert.deepEqual(
        await p.evaluate(checkProportions, controlScale(width, height, p === phone)),
        [],
      );
      proportions += 2;
    }
  }
  await desktop.emulateMedia({ colorScheme: "light" });
  console.log("Verified", proportions, "control proportions and live text changes.");
  for (const [p, width, height] of [
    [desktop, 1280, 720],
    [phone, 390, 844],
    [phone, 820, 1180],
    [phone, 568, 320],
  ]) {
    await p.setViewportSize({ width, height });
    await checkPicker(p, p === phone);
  }
  console.log("Verified picker dismissal, PNG geometry and quality restoration.");
  for (const p of [desktop, phone]) await checkResize(p);
  console.log("Verified focus, draft and action visibility during resizing.");
  for (const p of [desktop, phone]) {
    await checkCorrections(p, p === phone);
    await checkAppearance(p, p === phone);
  }
  console.log("Verified correction, draft recovery, system appearance and forced-colour layout.");
  for (const p of [desktop, phone]) {
    await p.setViewportSize(
      p === phone ? { width: 390, height: 844 } : { width: 1280, height: 720 },
    );
    await checkLayers(p);
  }
  console.log("Verified custom layer order, native modality and held Escape.");
  for (const touch of [false, true]) await checkRecovery(await specimen(touch), touch, contract);
  if (process.argv.includes("--sweep")) await sweep([phone, desktop], contract);
  // Move between a tablet dialog, split view and landscape while choosing a format.
  await phone.setViewportSize({ width: 1024, height: 768 });
  await phone.tap("#open");
  await phone.tap("#format");
  await phone.keyboard.press("End");
  for (const [width, height] of [
    [641, 720],
    [640, 720],
    [536, 320],
    [768, 1024],
  ]) {
    await phone.setViewportSize({ width, height });
    await phone.waitForFunction(() => {
      const picker = document.querySelector("#picker").getBoundingClientRect();
      const field = document.querySelector("#format").getBoundingClientRect();
      return Math.abs(picker.x - field.x) < 1 && Math.abs(picker.width - field.width) < 1;
    });
    assert.equal(await phone.evaluate(() => document.activeElement.id), "picker");
    assert.equal(await phone.locator("#picker").getAttribute("aria-activedescendant"), "png");
    assert.equal(await phone.textContent("#value"), "WebP");
    const menu = await phone.locator("#picker").boundingBox();
    const row = await phone.locator("#png").boundingBox();
    assert(row.y >= menu.y && row.y + row.height <= menu.y + menu.height);
  }
  await phone.keyboard.press("Escape");
  await phone.keyboard.press("Escape");
  // Check computed roles and actual taps on the compact enlarged sheet as well.
  await phone.setViewportSize({ width: 320, height: 568 });
  await phone.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  await phone.tap("#adjust");
  await checkType(phone, "main");
  await phone.tap("#discard");
  await phone.tap("#open");
  await phone.tap("#format");
  await checkType(phone, "dialog");
  await phone.keyboard.press("Escape");
  await phone.keyboard.press("Escape");
  await phone.evaluate(() => document.documentElement.style.removeProperty("font-size"));
  await phone.tap("#adjust");
  const session = await phone.context().newCDPSession(phone);
  const touch = (type, x, y) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x === undefined ? [] : [{ x, y }],
    });
  const track = "#Exposure + .rail";
  await session.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-transparency", value: "reduce" }],
  });
  await touch("touchStart", ...(await point(phone, track)));
  await touch("touchMove", ...(await point(phone, track, 0.75)));
  // CDP may acknowledge the compositor before pointermove or pointercancel
  // reaches the page. Observe contact first, then assert the exact values.
  await phone.waitForSelector(".range:is([data-contact=move],[data-contact=hold])");
  const opaque = await phone.locator(track + " .knob").evaluate((el) => {
    const thumb = getComputedStyle(el, "::before");
    const panel = getComputedStyle(document.querySelector("#panel"));
    return thumb.transform === "none" && thumb.backgroundColor === panel.backgroundColor;
  });
  assert(opaque, "Reduced transparency keeps the travelling thumb opaque");
  assert.equal(await phone.inputValue("#Exposure"), "1");
  await touch("touchCancel");
  await phone.waitForSelector(".range[data-contact]", { state: "detached" });
  assert.equal(await phone.inputValue("#Exposure"), "0");
  await phone.tap("#discard");
  await phone.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
  await phone.tap("#open");
  assert.equal(await phone.evaluate(() => document.getAnimations().length), 0);
  assert.deepEqual(errors, []);
  console.log("Verified all Air inspection sizes, forced colours and no external requests.");
} finally {
  await browser.close();
}
