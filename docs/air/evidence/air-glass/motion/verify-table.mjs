// Run against the self-contained --table example in local Chromium.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { controlScale, inspectionSizes } from "../layout.mjs";
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const html = await readFile(process.argv[2], "utf8");
const contract = await readFile(
  new URL("../../../../../design/air/contract.md", import.meta.url),
  "utf8",
);
const sizes = [
  ...inspectionSizes(contract),
  [320, 320],
  [639, 499],
  [640, 500],
  [641, 501],
  [767, 640],
  [769, 640],
];
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const errors = [];
const separator = '[role="separator"]';
const frames = (p) =>
  p.evaluate(
    () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))),
  );
async function pageFor(width, height, colorScheme, touch) {
  const p = await browser.newPage({
    viewport: { width, height },
    colorScheme,
    hasTouch: touch,
    isMobile: touch,
    offline: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(6000);
  p.on("pageerror", (error) => errors.push(error.message));
  p.on("request", (r) => {
    if (/^https?:/.test(r.url())) errors.push(r.url());
  });
  await p.setContent(html);
  await p.waitForSelector("tbody button");
  return p;
}
async function inspect(p, scale) {
  await p.evaluate((n) => (document.documentElement.style.fontSize = n + "%"), scale);
  await frames(p);
  await p.evaluate((selector) => {
    const $ = (s) => document.querySelector(s);
    const box = (e) => e.getBoundingClientRect();
    const check = (v, name) => {
      if (!v)
        throw new Error(
          [name, innerWidth, innerHeight, getComputedStyle(document.documentElement).fontSize].join(
            " ",
          ),
        );
    };
    const panel = $(".schedule .raised"),
      view = $(".viewport"),
      row = $("tbody tr");
    check(
      document.documentElement.scrollWidth <= innerWidth &&
        document.documentElement.scrollHeight <= innerHeight &&
        panel.scrollHeight <= panel.clientHeight,
      "panel overflow",
    );
    check(
      box($("#copy")).y === box($("#reset-widths")).y &&
        box($("#name")).right < box($("#reset-widths")).left,
      "toolbar",
    );
    const target = parseInt(getComputedStyle(view).getPropertyValue("--target"));
    check(view.clientHeight >= box(row).height + box($("th")).height, "one complete row");
    check(
      view.scrollWidth <= view.clientWidth ||
        getComputedStyle(document.documentElement).fontSize !== "16px",
      "unnecessary scrolling",
    );
    for (const [i, head] of [...$("thead tr").cells].entries()) {
      const handle = head.querySelector(selector);
      check(
        box(head).width === box(row.cells[i]).width &&
          box(row.cells[i].firstChild).height >= target,
        "alignment",
      );
      if (!handle) continue;
      const b = box(handle);
      check(
        b.width >= target &&
          b.height >= target &&
          Math.abs(b.x + b.width / 2 - box(head).right) < 1,
        "divider target",
      );
      if (b.right <= box(view).right)
        for (const x of [b.left + 1, b.right - 1])
          check(document.elementFromPoint(x, b.top + b.height / 2) === handle, "edge blocked");
    }
    const first = $("tbody button");
    first.focus();
    for (const key of ["End", ...Array(5).fill("ArrowDown")])
      document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key }));
    const last = $("tbody tr:last-child td:last-child button");
    check(
      document.activeElement === last &&
        box(last).bottom <= box(view).bottom + 1 &&
        box(last).right <= box(view).right + 1 &&
        box(last).top >= box($("th")).bottom - 1,
      "end navigation",
    );
    first.focus({ preventScroll: true });
    check(
      box(first).top >= box($("th")).bottom - 1 && box(first).left >= box(view).left - 1,
      "sticky header hides focus",
    );
  }, separator);
  const { width, height } = p.viewportSize();
  const profile = controlScale(
    width,
    height,
    await p.evaluate(() => matchMedia("(any-pointer: coarse)").matches),
  );
  for (const trigger of [separator, "tbody button"]) {
    await p
      .locator(trigger)
      .first()
      .evaluate((el) => el.click());
    const field = await p.locator("#draft").evaluate((el) => {
      const label = el.labels[0],
        target = el.getBoundingClientRect();
      const trim = parseFloat(getComputedStyle(el).borderTopWidth);
      const panel = getComputedStyle(el.form);
      return {
        gutter: [panel.paddingTop, panel.paddingLeft, panel.paddingRight],
        target: target.height,
        face: target.height - 2 * trim,
        gap: target.top + trim - label.getBoundingClientRect().bottom,
        focused: document.activeElement === el,
        forced: matchMedia("(forced-colors: active)").matches,
      };
    });
    assert.deepEqual(field.gutter, Array(3).fill(profile.exportGutter + "px"));
    assert(
      field.focused &&
        field.target >= (profile.name === "Pointer" ? profile.normal : profile.touch),
    );
    if (!field.forced) {
      assert(Math.abs(field.gap - 8) < 0.1);
      assert(scale === 100 ? field.face === profile.fieldFace : field.face >= profile.fieldFace);
    }
    await p.locator("#dismiss").evaluate((el) => el.click());
    await p.locator("dialog").waitFor({ state: "hidden" });
  }
}
const widths = (p) => p.locator("th").evaluateAll((cells) => cells.map((cell) => cell.offsetWidth));
const centre = async (el) => {
  const b = await el.boundingBox();
  return { x: b.x + b.width / 2, y: b.y + b.height / 2 };
};
async function interactions(p, touch) {
  const handle = p.locator(separator).first();
  const modal = p.locator("dialog");
  const close = async () => {
    await modal.waitFor({ state: "hidden" });
    await frames(p);
  };
  const activate = (el) => (touch ? el.tap() : el.click());
  const [a, b, c] = await widths(p);
  await p.evaluate(() => {
    window.changes = 0;
    document.addEventListener("change", (e) => {
      if (e.target.role === "separator") window.changes++;
    });
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          window.tsv = text;
        },
      },
    });
  });
  const changes = () => p.evaluate(() => window.changes);
  const copy = async () => {
    await activate(p.locator("#copy"));
    return p.evaluate(() => window.tsv);
  };
  const initial = await copy();
  assert.match(initial, /^Pier\tArrive\tLeave\nNorth Pier\t\t08:20\n/);
  assert.ok(initial.endsWith("09:40\t"));
  const session = await p.context().newCDPSession(p);
  const contacts = (type, ...points) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints: points });
  const { x, y } = await centre(handle);
  const start = async () => {
    if (touch) await contacts("touchStart", { x: x + 9, y });
    else {
      await p.mouse.move(x + 9, y);
      await p.mouse.down();
    }
  };
  const move = (dx, dy = 0) =>
    touch ? contacts("touchMove", { x: x + 9 + dx, y: y + dy }) : p.mouse.move(x + 9 + dx, y + dy);
  const end = () => (touch ? contacts("touchEnd") : p.mouse.up());
  const original = [a, b, c];
  await start();
  await move(-23);
  await frames(p);
  assert.deepEqual(await widths(p), [a - 23, b + 23, c]);
  assert.equal(await changes(), 0);
  assert.equal((await centre(handle)).y, y);
  await p.keyboard.press("Escape");
  await end();
  assert.deepEqual(await widths(p), original);
  if (touch) {
    await start();
    await move(-23);
    await contacts("touchCancel");
    assert.deepEqual(await widths(p), original);
    await start();
    await move(-23);
    await contacts("touchStart", { x: x - 14, y, id: 0 }, { x: x + 52, y, id: 1 });
    await contacts("touchEnd");
    await frames(p);
    assert.deepEqual(await widths(p), original);
    await start();
    await move(1, -32);
    await end();
    await frames(p);
    assert.deepEqual(await widths(p), original);
  }
  assert.equal(await changes(), 0);
  assert.equal(await modal.isVisible(), false);
  await start();
  await move(-23);
  await move(0);
  await end();
  assert.deepEqual(await widths(p), original);
  assert.equal(await changes(), 0);
  assert.equal(await modal.isVisible(), false);
  await start();
  await move(-28);
  await move(-19);
  await end();
  await frames(p);
  assert.deepEqual(await widths(p), [a - 19, b + 19, c]);
  assert.equal(await changes(), 1);
  await activate(handle);
  await modal.waitFor();
  const input = p.locator("#draft");
  assert.equal(await input.inputValue(), String(a - 19));
  assert.ok(
    await input.evaluate((e) => {
      const selection = getComputedStyle(e, "::selection");
      const s = getComputedStyle(document.documentElement);
      const colours = ["--air-surface", "--air-accent"].map((token) => {
        const probe = document.createElement("div");
        probe.style.color = s.getPropertyValue(token);
        document.body.append(probe);
        const value = getComputedStyle(probe).color;
        probe.remove();
        return value;
      });
      return selection.color === colours[0] && selection.backgroundColor === colours[1];
    }),
  );
  await input.fill("0");
  await p.keyboard.press("Enter");
  assert.ok(await modal.isVisible());
  await input.fill(String(a - 5));
  const originalSize = p.viewportSize();
  await p.setViewportSize({ width: 320, height: 320 });
  await frames(p);
  assert.equal(await input.inputValue(), String(a - 5));
  assert.ok(await input.evaluate((e) => e === document.activeElement && e.validity.rangeOverflow));
  await p.setViewportSize(originalSize);
  await frames(p);
  assert.equal(await input.inputValue(), String(a - 5));
  assert.ok(await input.evaluate((e) => e.validity.valid));
  await p.locator("form .primary").click();
  await close();
  assert.deepEqual(await widths(p), [a - 5, b + 5, c]);
  assert.equal(await changes(), 2);
  assert.ok(await handle.evaluate((e) => e === document.activeElement));
  await handle.press("Shift+ArrowLeft");
  await handle.press("ArrowRight");
  assert.deepEqual(await widths(p), [a - 14, b + 14, c]);
  await handle.press("Home");
  assert.equal((await widths(p))[0], Number(await handle.getAttribute("aria-valuemin")));
  await handle.press("End");
  assert.equal((await widths(p))[0], Number(await handle.getAttribute("aria-valuemax")));
  await handle.press("Enter");
  await modal.waitFor();
  await p.keyboard.press("Escape");
  await close();
  assert.equal(await copy(), initial);
  await activate(p.locator("#reset-widths"));
  assert.deepEqual(await widths(p), original);
  const second = p.locator(separator).nth(1);
  await second.press("Shift+ArrowRight");
  assert.deepEqual(await widths(p), [a, b + 10, c - 10]);
  await second.press("Space");
  await modal.waitFor();
  await activate(p.locator("#dismiss"));
  await close();
  assert.ok(await second.evaluate((e) => e === document.activeElement));
  await activate(p.locator("#reset-widths"));
  const cell = p.locator("tbody button").nth(1);
  await activate(cell);
  await input.fill("08:12");
  await p.keyboard.press("Enter");
  await close();
  assert.ok(
    await cell.evaluate((e) => e === document.activeElement && e.hasAttribute("data-corrected")),
  );
  assert.equal(await copy(), initial.replace("Pier\t\t", "Pier\t08:12\t"));
  await p.evaluate(() => (navigator.clipboard.writeText = () => Promise.reject()));
  await activate(p.locator("#copy"));
  await modal.waitFor();
  assert.equal(await p.locator("#manual").inputValue(), await p.evaluate(() => window.tsv));
  assert(
    await p
      .locator("#manual")
      .evaluate((el) => el.labels[0]?.textContent === "Select the text and copy it."),
  );
  await p.locator("#dismiss").click();
  await close();
  if (touch) {
    await p.setViewportSize({ width: 536, height: 320 });
    await frames(p);
    const { x, y } = await centre(handle);
    await contacts("touchStart", { x, y });
    await contacts("touchMove", { x, y: y - 22 });
    await contacts("touchMove", { x, y: y - 42 });
    await contacts("touchEnd");
    await p.waitForFunction(() => document.querySelector(".viewport").scrollTop > 0);
    assert.equal(await modal.isVisible(), false);
    assert.equal((await centre(handle)).y, y);
  }
}
try {
  for (const touch of [true, false]) {
    const p = await pageFor(touch ? 390 : 1280, touch ? 844 : 720, touch ? "light" : "dark", touch);
    await interactions(p, touch);
    await p.emulateMedia({ forcedColors: "active" });
    await inspect(p, 200);
    await p.close();
  }
  console.log("Touch, mouse, keyboard, cancellation, editing, copy and forced colors passed");
  for (const [width, height] of sizes) {
    for (const theme of ["light", "dark"]) {
      for (const touch of [true, false]) {
        const p = await pageFor(width, height, theme, touch);
        for (const scale of [100, 200]) await inspect(p, scale);
        await p.close();
      }
    }
  }
  assert.deepEqual(errors, []);
  console.log(sizes.length * 8, "layout checks passed");
} finally {
  await browser.close();
}
