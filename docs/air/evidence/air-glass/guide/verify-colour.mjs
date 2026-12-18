import assert from "node:assert/strict";

const sizes = [
  [320, 320],
  [320, 568],
  [390, 844],
  [536, 320],
  [640, 320],
  [667, 375],
  [740, 360],
  [768, 1024],
  [820, 1180],
  [1024, 768],
  [1366, 900],
  [1600, 960],
];

async function launch(page) {
  await page.evaluate(() => document.querySelector('#index [href="#colour/1"]').click());
  await page.click("#launch");
  const frame = page.frameLocator("#demo iframe");
  await frame.locator("#sample:enabled").waitFor();
  return frame;
}

async function measure(root, { zoom, sampling }) {
  root.style.fontSize = zoom + "%";
  await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
  const $ = (selector) => document.querySelector(selector);
  const box = (selector) => $(selector).getBoundingClientRect();
  function check(ok, what) {
    if (!ok) throw Error([innerWidth, innerHeight, zoom, what].join(" · "));
  }
  function inside(a, b) {
    return (
      a.left >= b.left - 1 &&
      a.right <= b.right + 1 &&
      a.top >= b.top - 1 &&
      a.bottom <= b.bottom + 1
    );
  }
  check(root.scrollWidth <= innerWidth && root.scrollHeight <= innerHeight + 1, "page fit");
  check(!window.resizeWarning, "stable resize");
  const screen = box("main");
  if (sampling) {
    const area = box("#viewport");
    check(inside(box("#pixels"), area) && inside(box("#loupe"), area), "pixel plane");
    check(area.top >= box("#bar").bottom, "clear of commands");
    const aim = box("#aim");
    const lens = box("#loupe");
    check(aim.bottom <= lens.top || aim.top >= lens.bottom, "visible target");
    check(
      box("#cancel").right <= box("#reading").left && box("#reading").right <= box("#apply").left,
      "Cancel, reading, Apply",
    );
    for (const name of ["#cancel", "#apply"]) {
      const rect = box(name);
      const face = getComputedStyle($(name), "::before");
      check(rect.width === 44 && rect.height === 44, "target");
      check(face.width === "32px" && face.height === "32px", "corner action");
    }
    check($("#reading").scrollWidth <= $("#reading").clientWidth + 1, "readout");
    return;
  }
  const area = box("#controls");
  const sample = box("#sample");
  const panel = box("#inspector");
  check(inside(screen, box(".art")), "edge to edge artwork");
  check(inside(sample, screen) && inside(panel, screen), "inspector and sampler");
  check(sample.right <= panel.left || sample.bottom <= panel.top, "separate surfaces");
  check(getComputedStyle($("#inspector")).backdropFilter === "none", "solid controls");
  check($("#controls").scrollWidth <= $("#controls").clientWidth, "controls fit");
  check(inside(box(".air-colour-wheel"), area), "entire wheel");
  check(box("#hex").width >= 7 * parseFloat(getComputedStyle($("#hex")).fontSize) * 0.65, "hex");
  if (zoom === 100 && (innerWidth >= 640 || innerHeight >= 500))
    check(inside(box("#hex"), area), "visible hex entry");
  const min = matchMedia("(any-pointer: coarse)").matches ? 44 : 40;
  for (const selector of ["#undo", "#redo", ".well", ".range", "summary"])
    check(box(selector).height >= min && box(selector).width >= min, "target " + selector);
}

async function layouts(open, theme) {
  const page = await open(390, 844, theme);
  if (theme === "dark") await page.click("#solid");
  const frame = await launch(page);
  for (const sampling of [false, true]) {
    if (sampling) {
      await frame.locator("#sample").tap();
      await frame.locator("dialog[open]").waitFor();
    }
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      for (const zoom of [100, 200]) {
        await page.locator("html").evaluate((root, z) => (root.style.fontSize = z + "%"), zoom);
        await frame.locator("html").evaluate(measure, { zoom, sampling });
      }
    }
  }
  await page.close();
}

async function controls(open) {
  const page = await open(1366, 900, "light", { deviceScaleFactor: 2 });
  const frame = await launch(page);
  const el = (selector) => frame.locator(selector);
  const hex = el("#hex");
  const colour = () => hex.inputValue();
  const brightness = el("#brightness");
  const opacity = el("#opacity");
  const committed = () => el("#controls").evaluate((node) => node.style.getPropertyValue("--ink"));
  const enter = async (value) => {
    await hex.fill(value);
    await hex.press("Enter");
  };
  await opacity.press("Home");
  await opacity.press("PageUp");
  const alpha = await opacity.inputValue();
  assert.equal(alpha, "10");
  const field = await hex.boundingBox();
  await enter("#20");
  assert.equal(await hex.getAttribute("aria-invalid"), "true");
  assert.deepEqual(await hex.boundingBox(), field, "a correction fits beside the caption");
  assert.equal(await committed(), "#3058AD");
  await page.keyboard.press("Escape");
  assert.equal(await colour(), "#3058AD");
  await enter("207461");
  assert.equal(await colour(), "#207461");
  assert.equal(await opacity.inputValue(), alpha);
  await el("#undo").click();
  assert.equal(await colour(), "#3058AD");
  await el("#redo").click();
  assert.equal(await colour(), "#207461");
  await enter("#FF0000");
  await brightness.press("Home");
  assert.equal(await colour(), "#000000");
  await brightness.press("End");
  assert.equal(await colour(), "#FF0000");

  const wheel = await el(".air-colour-wheel").boundingBox();
  const x = wheel.x + wheel.width / 2;
  const y = wheel.y + wheel.height / 2;
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, wheel.y + wheel.height + 6, { steps: 5 });
  assert.equal(await colour(), "#00FFFF");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  assert.equal(await colour(), "#FF0000");
  await brightness.press("Home");
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x, wheel.y + wheel.height + 6, { steps: 6 });
  await page.mouse.up();
  assert.equal(await colour(), "#00FFFF");
  await el("#undo").click();
  assert.equal(await colour(), "#000000", "one drag, one undo");
  await el("summary").click();
  await el("#hue").press("Home");
  await el("#saturation").press("End");
  await brightness.press("End");
  assert.equal(await colour(), "#FF0000");
  await page.close();
}

// Compare against an independent decode, not the displayed canvas or a
// screenshot. The modal may be reduced, letterboxed or in forced colours.
async function samplePixels(open) {
  const page = await open(390, 844, "dark");
  const frame = await launch(page);
  const el = (selector) => frame.locator(selector);
  const read = () => el("#reading").textContent();
  const button = el("#sample");
  await el("#opacity").press("ArrowLeft");
  await button.tap();
  const pixels = el("#pixels");
  const reference = (point) =>
    pixels.evaluate((canvas, [x, y]) => {
      const copy = document.createElement("canvas");
      const image = document.querySelector(".art");
      copy.width = image.naturalWidth;
      copy.height = image.naturalHeight;
      const ctx = copy.getContext("2d");
      ctx.drawImage(image, 0, 0);
      if (canvas.width !== copy.width || canvas.height !== copy.height) throw Error("source scale");
      const rgb = ctx.getImageData(x, y, 1, 1).data;
      return (
        "#" +
        Array.from(rgb.slice(0, 3), (n) => n.toString(16).padStart(2, "0"))
          .join("")
          .toUpperCase()
      );
    }, point);
  await pixels.waitFor();
  assert.equal(await read(), await reference([900, 600]));
  await page.keyboard.press("Shift+ArrowUp");
  await page.keyboard.press("ArrowRight");
  assert.equal(await read(), await reference([901, 590]));
  await page.keyboard.press("Escape");
  assert(await button.evaluate((node) => document.activeElement === node));
  assert.equal(await el("#hex").inputValue(), "#3058AD");
  await button.tap();
  const centre = await reference([900, 600]);
  assert.equal(await read(), centre);
  const box = await pixels.boundingBox();
  await page.touchscreen.tap(box.x + 54, box.y + 42);
  const picked = await read();
  assert.notEqual(picked, centre);
  await page.setViewportSize({ width: 740, height: 360 });
  assert.equal(await read(), picked);
  await el("#apply").tap();
  assert.equal(await el("#hex").inputValue(), picked);
  assert.equal(await el("#opacity").inputValue(), "99");
  await el("#undo").tap();
  assert.equal(await el("#hex").inputValue(), "#3058AD");
  await page.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
  await button.tap();
  assert.equal(await read(), picked);
  assert.equal(await el("dialog").evaluate((node) => node.getAnimations().length), 0);
  const image = await pixels.boundingBox();
  await page.mouse.move(image.x + 12, image.y + 12);
  await page.mouse.down();
  for (const [dx, dy] of [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ]) {
    await page.mouse.move(
      image.x + (dx ? image.width + 4 : -4),
      image.y + (dy ? image.height + 4 : -4),
    );
    assert.equal(await read(), await reference([1799 * dx, 1199 * dy]));
    await frame.locator("html").evaluate(measure, { zoom: 100, sampling: true });
  }
  await page.keyboard.press("Escape");
  await page.mouse.up();
  assert.equal(await read(), picked, "Escape cancels only the active contact");
  await el("#cancel").tap();
  await page.keyboard.press("Escape");
  await page.locator("#demo iframe").waitFor({ state: "detached" });
  assert(await page.locator("#launch").evaluate((node) => node === document.activeElement));
  await page.close();
}

export async function verifyColour(open) {
  await controls(open);
  await samplePixels(open);
  for (const theme of ["light", "dark"]) await layouts(open, theme);
  console.log(
    "Verified",
    sizes.length * 8,
    "colour layouts, source pixels, draft, opacity and history.",
  );
}
