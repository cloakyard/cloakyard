import assert from "node:assert/strict";

// Measure the host while the real recovery document is mounted. Its name
// can wrap at large type, unlike the shorter editor title.
function inspectBar() {
  const bar = document.querySelector(".study-bar");
  const back = document.querySelector("#return");
  const title = document.querySelector("#demo-title");
  const frame = document.querySelector("#demo iframe");
  const near = (a, b) => Math.abs(a - b) < 0.6;
  let count = 0;
  for (const zoom of [100, 200]) {
    document.documentElement.style.fontSize = zoom + "%";
    for (const dir of ["ltr", "rtl"]) {
      bar.dir = dir;
      const inset = dir === "rtl" ? 30 : 0;
      bar.style.setProperty("--safe-right", inset + "px");
      const box = back.getBoundingClientRect();
      const face = getComputedStyle(back, "::before");
      const heading = title.getBoundingClientRect();
      const type = getComputedStyle(title);
      const first = heading.top + parseFloat(type.paddingTop) + parseFloat(type.lineHeight) / 2;
      const gap = innerHeight < 500 ? 12 : innerWidth < 768 ? 16 : 24;
      const shift = Math.max(0, inset + 6 - gap);
      const edge = dir === "rtl" ? innerWidth - box.right : box.left;
      const check = (ok, message) => {
        if (!ok) throw Error([innerWidth, innerHeight, zoom, dir, message].join(" · "));
      };
      check(box.width === 44 && box.height === 44, "return target");
      check(face.width === "32px" && face.height === "32px", "return face");
      check(near(edge + 6, gap + shift), "leading gutter");
      check(near(heading.left + heading.right, innerWidth - shift), "safe title centre");
      check(near(box.top + box.height / 2, first), "first line");
      check(title.scrollWidth <= title.clientWidth && bar.scrollHeight <= bar.clientHeight, "fit");
      check(near(bar.getBoundingClientRect().bottom, frame.getBoundingClientRect().top), "seam");
      check(near(frame.getBoundingClientRect().bottom, innerHeight), "workspace");
      count++;
    }
  }
  return count;
}

function interrupt() {
  const demo = document.querySelector("#demo");
  document.querySelector("#launch").click();
  const [opening] = demo.getAnimations();
  opening.pause();
  opening.currentTime = 60;
  const before = getComputedStyle(demo).opacity;
  document.querySelector("#return").click();
  const [closing] = demo.getAnimations();
  closing.pause();
  closing.currentTime = 0;
  return [
    opening.effect.getTiming().duration,
    closing.effect.getTiming().duration,
    before === getComputedStyle(demo).opacity,
    demo.matches(":modal") && demo.inert && !!demo.querySelector("iframe"),
  ];
}

async function checkRecovery(p) {
  await p.evaluate(() => (document.documentElement.style.fontSize = "200%"));
  const frame = p.frameLocator("#demo iframe");
  for (const [width, height] of [
    [740, 360],
    [640, 320],
    [320, 568],
    [390, 844],
  ]) {
    await p.setViewportSize({ width, height });
    await p.locator("#extras button").nth(1).click();
    await frame.locator("dialog[open]").waitFor();
    await frame.locator("html").evaluate(async (root) => {
      root.style.fontSize = "200%";
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    });
    const bounds = (selector) => frame.locator(selector).boundingBox();
    const back = await bounds("#back");
    const retry = await bounds("#download");
    const visible = async (selector) => {
      const options = await bounds(".options");
      const item = await bounds(selector);
      assert(item.y >= options.y - 1 && item.y + item.height <= options.y + options.height + 1);
      assert(options.y + options.height <= back.y && back.y + back.height <= height);
    };
    // The status grid reserves the same space as Quality. Its text can
    // extend past that reserved box, so check the actual copy.
    await visible("#message > div");
    await frame.locator("#close").focus();
    await p.keyboard.press("Tab");
    await frame.locator("#format:focus").waitFor();
    await visible("#format");
    await frame.locator(".options").evaluate((el) => (el.scrollTop = el.scrollHeight));
    await visible("#message > div");
    assert.deepEqual(await bounds("#back"), back);
    assert.deepEqual(await bounds("#download"), retry);
    await p.click("#return");
    await p.locator("#demo iframe").waitFor({ state: "detached" });
  }
}

export async function verifyStudies(open) {
  let count = 0;
  for (const theme of ["light", "dark"]) {
    for (const hasTouch of [true, false]) {
      const p = await open(390, 844, theme, { hasTouch });
      await p.locator("#extras button").nth(1).click();
      await p.frameLocator("#demo iframe").locator("dialog[open]").waitFor();
      for (const [width, height] of [
        [320, 320],
        [320, 568],
        [390, 844],
        [640, 320],
        [740, 360],
        [820, 1180],
        [1024, 768],
        [1366, 900],
        [1600, 960],
      ]) {
        await p.setViewportSize({ width, height });
        count += await p.evaluate(inspectBar);
      }
      await p.close();
    }
  }

  const p = await open(390, 844, "light");
  await p.tap("#launch");
  const study = p.frameLocator("#demo iframe");
  await study.locator("#open").tap();
  await study.locator("#format").tap();
  await p.keyboard.down("Escape");
  await p.keyboard.down("Escape");
  await p.keyboard.up("Escape");
  await study.locator("#format:focus").waitFor();
  await p.keyboard.press("Escape");
  await study.locator("#open:focus").waitFor();
  await p.keyboard.press("Escape");
  await p.waitForSelector("#launch:focus");
  assert.equal(await p.evaluate(() => location.hash), "#select/2");

  await p.emulateMedia({ reducedMotion: "no-preference" });
  assert.deepEqual(await p.evaluate(interrupt), [180, 160, true, true]);
  await p.emulateMedia({ reducedMotion: "reduce" });
  await p.waitForSelector("#demo iframe", { state: "detached" });
  // A late close event from an old session must not remove the new document.
  assert.deepEqual(
    await p.evaluate(async () => {
      const launch = document.querySelector("#launch");
      launch.click();
      document.querySelector("#return").click();
      launch.click();
      const frames = document.querySelectorAll("#demo iframe");
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      return [frames.length, frames[0] === document.querySelector("#demo iframe")];
    }),
    [1, true],
  );
  await p.keyboard.press("Escape");
  await p.waitForSelector("#launch:focus");
  await checkRecovery(p);
  await p.emulateMedia({ forcedColors: "active", reducedMotion: "no-preference" });
  await p.click("#launch");
  assert.equal(await p.locator("#demo").evaluate((d) => d.getAnimations().length), 0);
  await p.click("#return");
  await p.waitForSelector("#launch:focus");
  await p.close();
  console.log("Verified", count, "study headers, nested Escape, return, reopening and recovery.");
}
