// Exercise the packed study with the browser encoder held at its callback.
// Queue a completion even after Stop, as a real canvas encoder can do.
import assert from "node:assert/strict";
import { reviewSizes } from "../layout.mjs";

function holdEncoder() {
  window.jobs = [];
  HTMLCanvasElement.prototype.toBlob = (finish, type, quality) => {
    jobs.push({ type, quality, finish: (ok) => finish(ok ? new Blob(["old"], { type }) : null) });
  };
}

async function inspect() {
  const $ = (selector) => document.querySelector(selector);
  const rect = (selector) => $(selector).getBoundingClientRect();
  const controls = ["#close", "#back", "#download"];
  const errors = [];
  const geometry = () =>
    controls.map((selector) => {
      const { x, y, width, height } = rect(selector);
      const hit = document.elementFromPoint(x + width / 2, y + height / 2);
      if (!$(selector).contains(hit) || $(selector).scrollWidth > width + 1)
        errors.push(selector + " covered or overflowing");
      return [x, y, width, height];
    });
  await new Promise(requestAnimationFrame);
  for (const size of [100, 200]) {
    document.documentElement.style.fontSize = size + "%";
    $("#open").click();
    const original = JSON.stringify(geometry());
    $("#download").focus();
    $("#download").click();
    if (original !== JSON.stringify(geometry())) errors.push(size + " busy moved");
    jobs.pop().finish(false);
    await Promise.resolve();
    if ($("dialog").dataset.export !== "failed" || document.activeElement !== $("#download"))
      errors.push(size + " failure lost focus");
    if (original !== JSON.stringify(geometry())) errors.push(size + " failure moved");
    const port = rect(".options");
    const copy = rect("#message > div");
    if (copy.top < port.top - 1 || copy.bottom > port.bottom + 1)
      errors.push(size + " hidden recovery");
    if ($(".options").scrollWidth > $(".options").clientWidth + 1) errors.push(size + " overflow");
    $("#back").click();
    if (
      document.activeElement !== $("#format") ||
      rect("#format").top < port.top - 1 ||
      rect("#format").bottom > port.bottom + 1
    )
      errors.push(size + " Back lost Format");
    $("#close").click();
  }
  document.documentElement.style.removeProperty("font-size");
  return errors;
}

export async function checkRecovery(page, touch, contract) {
  try {
    const downloads = [];
    page.on("download", (d) => downloads.push(d.suggestedFilename()));
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.evaluate(holdEncoder);
    const sizes = [...reviewSizes(contract), [320, 320], [320, 480], [360, 640]];
    const failures = [];
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const errors = await page.evaluate(inspect);
      if (errors.length) failures.push({ width, height, errors });
    }
    assert.deepEqual(failures, []);
    await page.setViewportSize(touch ? { width: 390, height: 844 } : { width: 1280, height: 720 });
    const press = (selector) => (touch ? page.tap(selector) : page.click(selector));
    const state = async (expected, focus) => {
      assert.equal(await page.getAttribute("dialog", "data-export"), expected);
      if (focus) assert.equal(await page.evaluate(() => document.activeElement.id), focus);
    };
    const finish = (index, ok = false) =>
      page.evaluate(([index, ok]) => jobs[index].finish(ok), [index, ok]);
    await press("#open");
    await page.locator("#quality input[type=number]").fill("72");
    await press("#download");
    await state("busy", "download");
    assert.equal(await page.getAttribute("#download", "aria-busy"), "true");
    assert.equal(await page.getAttribute("#download", "aria-disabled"), "true");
    assert.equal(await page.getByRole("button", { name: "Preparing…" }).count(), 1);
    assert.match(await page.getByRole("status").innerText(), /Preparing JPEG/);
    // A locator waits for aria-disabled to clear. Press the actual point.
    const box = await page.locator("#download").boundingBox();
    const x = box.x + box.width / 2,
      y = box.y + box.height / 2;
    if (touch) await page.touchscreen.tap(x, y);
    else await page.mouse.click(x, y);
    await page.keyboard.press("Enter");
    await page.keyboard.press("Space");
    await page.evaluate(() => {
      document.querySelector("#download").click();
      document.querySelector("#format").click();
    });
    assert.equal(await page.evaluate(() => jobs.length), 1);
    assert.equal(await page.getAttribute("#format", "aria-expanded"), "false");
    await page.keyboard.press("Shift+Tab");
    await state("busy", "back");
    await page.keyboard.press("Shift+Tab");
    await state("busy", "close");
    await page.keyboard.press("Tab");
    await state("busy", "back");
    if (touch) await page.touchscreen.tap(3, 3);
    else await page.mouse.click(3, 3);
    await state("busy");
    await page.keyboard.down("Escape");
    await page.keyboard.down("Escape");
    await page.keyboard.up("Escape");
    await state("ready");
    assert(
      await page.evaluate(() =>
        document.querySelector("[data-air-surface]").contains(document.activeElement),
      ),
    );
    assert(await page.isVisible("dialog"));
    await press("#download");
    await finish(0, true);
    await state("busy", "download");
    await press("#close");
    await press("#open");
    await state("ready", "close");
    await press("#download");
    await finish(1);
    await state("busy", "download");
    await finish(2);
    await state("failed", "download");
    assert.equal(await page.getByRole("button", { name: "Retry" }).count(), 1);
    await press("#download");
    await state("busy");
    await press("#back");
    await state("ready");
    await finish(3);
    await state("ready");
    assert.deepEqual(
      await page.evaluate(() => jobs.map((job) => job.quality)),
      [0.72, 0.72, 0.72, 0.72],
    );
    await press("#download");
    await finish(4);
    await press("#format");
    await page.keyboard.press("End");
    for (const signal of [{ isComposing: true }, { keyCode: 229 }]) {
      for (const key of ["Home", "Enter", "Escape"])
        await page.locator("#picker").dispatchEvent("keydown", { key, ...signal });
      await state("failed", "picker");
      assert.equal(await page.getAttribute("#picker", "aria-activedescendant"), "png");
    }
    await page.keyboard.press("Enter");
    await state("ready", "format");
    assert(await page.isVisible("#lossless"));
    await press("#format");
    await press("#webp");
    assert.equal(await page.inputValue("#Quality"), "72");
    // Resolve a failure between the two halves of a single activation.
    // No hold or release on Preparing may activate the newly visible Retry.
    await page.locator("#download").focus();
    await page.keyboard.down("Enter");
    await finish(5);
    await page.keyboard.down("Enter");
    await page.keyboard.up("Enter");
    await state("failed", "download");
    await page.keyboard.press("Enter");
    await page.keyboard.down("Space");
    await finish(6);
    await page.keyboard.up("Space");
    await state("failed", "download");
    await page.keyboard.press("Enter");
    if (touch) {
      const session = await page.context().newCDPSession(page);
      await session.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x, y }],
      });
      await finish(7);
      await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
      await session.detach();
    } else {
      await page.mouse.move(x, y);
      await page.mouse.down();
      await finish(7);
      await page.mouse.up();
    }
    await state("failed");
    assert.equal(await page.evaluate(() => jobs.length), 8);
    assert.deepEqual(downloads, []);
    console.log(
      touch ? "Touch" : "Mouse",
      "verified",
      sizes.length * 2,
      "recovery layouts, cancellation, stale results and retry.",
    );
  } finally {
    await page.close();
  }
}
