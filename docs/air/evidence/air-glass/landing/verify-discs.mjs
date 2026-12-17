// Check the light on the actual swinging, travelling and resting pictures.
import assert from "node:assert/strict";
import { browser, errors, open } from "./review-browser.mjs";

async function sample(page, y) {
  return page.evaluate(async (top) => {
    scrollTo({ top, behavior: "instant" });
    for (let i = 0; i < 3; i++) await new Promise(requestAnimationFrame);
    const visible = [];
    for (const picture of document.querySelectorAll(".app-disc")) {
      const img = picture.querySelector("img");
      const bay = picture.closest("[data-paper-slot]");
      const { paperPiece, paperTransit } = img.dataset;
      const slug = paperPiece || paperTransit || bay?.dataset.paperSlot;
      if (!slug) continue;
      const front = getComputedStyle(picture, "::after");
      const back = getComputedStyle(picture, "::before");
      const shown = img.offsetWidth > 0 && getComputedStyle(img).opacity !== "0";
      for (const layer of [front, back]) {
        if (
          shown !==
          (picture.offsetWidth > 0 && layer.content !== "none" && layer.display !== "none")
        )
          throw Error("Detached reflection on " + slug);
        if (shown && layer.pointerEvents !== "none") throw Error("Blocked target on " + slug);
      }
      if (!shown) continue;
      const image = img.getBoundingClientRect();
      const box = picture.getBoundingClientRect();
      if (["x", "y", "width", "height"].some((k) => Math.abs(image[k] - box[k]) > 0.1))
        throw Error("Image moved inside " + slug);
      const rotation = new DOMMatrixReadOnly(front.transform);
      visible.push({
        slug,
        stage: paperPiece ? "wire" : paperTransit ? "flight" : "shelf",
        angle: Math.round(1000 * Math.atan2(rotation.b, rotation.a)),
      });
    }
    return visible.sort((a, b) => a.slug.localeCompare(b.slug));
  }, y);
}

async function check(width, height, theme) {
  const p = await open(width, height, theme);
  await p.waitForSelector("[data-paper-interactive]");
  await p.waitForSelector(".paper-grip:enabled");
  const start = await sample(p, 0);
  assert.equal(new Set(start.map((d) => d.slug)).size, 6);
  assert.equal(new Set(start.map((d) => d.angle)).size, 6);
  assert.ok(start.every((d) => d.stage === "wire"));
  const end = await p
    .locator("#tools")
    .evaluate((n) => Math.round(n.getBoundingClientRect().bottom));
  const path = [];
  for (let y = 0; y < end; y += 75) {
    const state = await sample(p, y);
    assert.deepEqual(
      state.map((d) => d.slug),
      start.map((d) => d.slug),
    );
    path.push({ y, state });
  }
  for (const { slug, angle } of start) {
    const flight = path.flatMap((s) =>
      s.state.filter((d) => d.slug === slug && d.stage === "flight"),
    );
    assert.ok(
      flight.some((d) => Math.abs(d.angle - angle) > 50),
      "No sweep for " + slug,
    );
  }
  assert.ok(path.at(-1).state.every((d) => d.stage === "shelf" && !d.angle));
  const halfway = path.find((s) => s.state.every((d) => d.stage === "flight"));
  assert.ok(halfway);
  assert.deepEqual(await sample(p, halfway.y), halfway.state);
  assert.deepEqual(await sample(p, 0), start);
  console.log(width, height, theme, path.length, "positions, six reflections and reverse passed");
  await p.close();
}

async function preferences() {
  const p = await open(390, 844, "light");
  await p.waitForSelector(".paper-grip:enabled");
  const cd = await p.context().newCDPSession(p);
  const grip = p.locator(".paper-grip").first();
  const box = await grip.boundingBox();
  const x = box.x + box.width / 2,
    y = box.y + box.height / 2;
  const mark = p.locator("[data-paper-piece=pdf]");
  const angle = await mark.evaluate((n) =>
    getComputedStyle(n, "").getPropertyValue("--reflection"),
  );
  for (const dx of [0, 12, 24, 42]) {
    await cd.send("Input.dispatchTouchEvent", {
      type: dx ? "touchMove" : "touchStart",
      touchPoints: [{ x: x + dx, y }],
    });
  }
  await p.waitForFunction(
    (a) =>
      getComputedStyle(document.querySelector("[data-paper-piece=pdf]")).getPropertyValue(
        "--reflection",
      ) !== a,
    angle,
  );
  await cd.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await p.waitForSelector('.destination a[href="#visit-pdf"]');
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector(".still-grip");
  assert.equal(await p.locator(".paper-transit-layer").count(), 0);
  const still = await sample(p, 0);
  assert.equal(still.length, 12);
  assert.ok(still.every((d) => !d.angle));
  await p.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await p.waitForFunction(() =>
    Array.from(document.querySelectorAll(".app-disc img")).every(
      (i) => i.complete && i.currentSrc !== i.src,
    ),
  );
  assert.deepEqual(await sample(p, 0), still);
  for (const [name, value] of [
    ["prefers-reduced-transparency", "reduce"],
    ["prefers-contrast", "more"],
    ["forced-colors", "active"],
  ]) {
    await cd.send("Emulation.setEmulatedMedia", { features: [{ name, value }] });
    assert.ok(await p.evaluate((q) => matchMedia(q).matches, "(" + name + ":" + value + ")"));
    assert.ok(
      await mark.evaluate((n) =>
        ["::before", "::after"].every(
          (face) => getComputedStyle(n.parentElement, face).display === "none",
        ),
      ),
    );
  }
  await cd.detach();
  await p.close();
  console.log(
    "Touch pull, stills, live theme, reduced transparency, contrast and forced colours passed",
  );
}

try {
  for (const [w, h] of [
    [390, 844],
    [820, 1112],
    [1280, 800],
    [1440, 900],
  ]) {
    for (const theme of ["light", "dark"]) await check(w, h, theme);
  }
  await preferences();
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
