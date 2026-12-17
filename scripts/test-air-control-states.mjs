/** Exercise states that a default/hover visual comparison cannot distinguish. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const { chromium, webkit } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const css = await readFile(new URL("../design/air/air.css", import.meta.url), "utf8");
const fixture = `<style>${css}</style>
  <div class="air-segments" role="radiogroup" aria-label="Mode">
    <label class="air-segment"><input type="radio" name="mode" checked>Text</label>
    <label class="air-segment"><input type="radio" name="mode" disabled>Off</label>
    <label class="air-segment"><input type="radio" name="mode">Image</label>
  </div>
  <input class="air-switch" type="checkbox" role="switch" aria-label="Preview" checked>
  <button class="air-button" aria-disabled="true">Unavailable</button>
  <button class="air-icon-button" aria-disabled="true" aria-label="Back">←</button>
  <div class="air-field-group">
    <input class="air-field" aria-label="Search" value="Photo">
    <span class="air-field-actions"><button class="air-icon-button air-field-clear" aria-label="Clear">×</button></span>
  </div>
  <button class="air-button" disabled>Disabled</button>
  <button class="air-button air-button--primary" id="action">
    <span class="air-action-labels"><span data-active>Save</span><span>Working…</span></span>
  </button>
  <button class="air-icon-button" aria-pressed="true" aria-label="Bold">B</button>
  <div class="air-segments"><button aria-pressed="true">Left</button><button aria-pressed="false">Right</button></div>
  <div class="air-segments" role="tablist"><button role="tab" aria-selected="true">Size</button></div>
  <input class="air-check" type="radio" name="empty" aria-label="No selection">
  <input class="air-check" type="checkbox" aria-label="Mixed">
  <label class="air-precision-value"><input class="air-field" type="number" value="-1.5"><span>EV</span></label>`;

async function check(page, touch, forced, font, glass) {
  await page.setContent(fixture);
  if (glass) await page.evaluate(() => document.documentElement.setAttribute("data-air-glass", ""));
  await page.evaluate((size) => {
    document.documentElement.style.fontSize = size + "px";
  }, font);
  const press = (key) => page.keyboard.press(key);
  const style = (selector, property, pseudo) =>
    page
      .locator(selector)
      .evaluate((el, [key, part]) => getComputedStyle(el, part)[key], [property, pseudo]);
  const ring = async (selector, offset, part) => {
    assert.equal(await style(selector, "outlineStyle", part), "solid", selector);
    assert.equal(await style(selector, "outlineWidth", part), "2px", selector);
    assert.equal(await style(selector, "outlineOffset", part), offset, selector);
  };
  const marker = async (selector) => {
    const after = (key) => style(selector, key, "::after");
    assert.equal(await after("width"), glass ? (touch ? "18px" : "20px") : "16px", selector);
    assert.equal(await after("height"), glass && !touch ? "3px" : "2px", selector);
    assert.equal(await after("bottom"), "0px", selector);
    assert.notEqual(
      await after("backgroundColor"),
      await style(selector, "backgroundColor"),
      selector,
    );
  };

  await press("Tab");
  await ring(".air-segment:first-child", "3px");
  await press("ArrowRight");
  assert.equal(await page.locator(".air-segment:last-child input:checked:focus").count(), 1);
  assert.equal(await style(".air-segment:first-child", "content", "::after"), "none");
  await press("Tab");
  await ring(".air-switch", "0px", "::before");
  assert.equal(await style(".air-switch", "backgroundClip", "::before"), "padding-box");
  assert.equal(
    await style(".air-switch", "width", "::after"),
    glass ? (touch ? "20px" : "22px") : "18px",
  );
  if (glass) {
    assert.equal(await style(".air-switch", "width"), touch ? "44px" : "48px");
    assert.equal(await style(".air-field-group", "borderRadius"), "14px");
    assert.equal(await style("#action", "borderRadius"), "999px");
    if (forced)
      assert.notEqual(
        await style(".air-switch", "backgroundColor", "::before"),
        await style(".air-switch", "backgroundColor", "::after"),
      );
  }
  for (const kind of [".air-button", ".air-icon-button"]) {
    await press("Tab");
    const guarded = kind + '[aria-disabled="true"]';
    await ring(guarded, "3px");
    assert.equal(await style(guarded, "opacity"), "1");
  }
  await press("Tab");
  await ring(".air-field-group", "0px");
  assert.equal(await style(".air-field-group input", "outlineStyle"), "none");
  await press("Tab");
  await ring(".air-field-clear", "-4px");
  assert.equal(await style(".air-field-group", "outlineStyle"), "none");

  await marker(".air-segment:last-child");
  await marker('.air-segments [aria-pressed="true"]');
  await marker('[role="tab"]');
  if (forced) assert.equal(await style("[aria-label=Bold]", "borderStyle"), "dashed");
  await page.locator(".air-check[type=checkbox]").evaluate((el) => {
    el.indeterminate = true;
  });
  assert.equal(await style(".air-check[type=radio]", "display", "::after"), "none");
  if (forced) {
    assert.equal(await style(".air-check[type=checkbox]", "appearance"), "auto");
  } else {
    assert.equal(await style(".air-check[type=checkbox]", "height", "::after"), "2px");
    assert.equal(await style(".air-check[type=checkbox]", "display", "::after"), "block");
  }
  assert.equal(await style(".air-precision-value input", "minHeight"), touch ? "44px" : "32px");
  assert.equal(await style(".air-precision-value span", "minInlineSize"), "20px");
  if (touch) {
    for (const control of await page
      .locator("button, .air-segment, .air-switch, .air-field")
      .all()) {
      const { width, height } = await control.boundingBox();
      assert.ok(width >= 44 && height >= 44, await control.evaluate((el) => el.outerHTML));
    }
  }
  assert.equal(await style("button:disabled", "opacity"), "0.5");
  const action = page.locator("#action");
  const before = await action.boundingBox();
  await action.evaluate((button) => {
    button.disabled = true;
    button.setAttribute("aria-busy", "true");
    for (const label of button.querySelectorAll(".air-action-labels > span"))
      label.toggleAttribute("data-active");
  });
  assert.deepEqual(await action.boundingBox(), before);
  assert.equal(await style("#action", "opacity"), "1");
  assert.equal(await style("#action", "cursor"), "progress");
  assert.equal(await page.getByRole("button", { name: "Working…", exact: true }).count(), 1);
}

// Verify the moving surface itself. Equal label widths alone do not
// catch an absolutely positioned grid item stretching to the group edge.
async function checkTracks(page) {
  await page.setContent(`<style>${css}</style><main></main>`);
  await page.evaluate(() => document.documentElement.setAttribute("data-air-glass", ""));
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cases = await page.evaluate(() => {
    const rows = [];
    for (const direction of ["ltr", "rtl"])
      for (const count of [2, 3, 4, 5])
        for (const role of ["radio", "pressed", "selected"]) {
          const group = document.createElement(role === "pressed" ? "fieldset" : "div");
          group.className = "air-segments air-segments--track";
          group.dir = direction;
          if (role === "pressed") {
            const legend = document.createElement("legend");
            legend.style.position = "absolute";
            legend.textContent = "Paper size";
            group.append(legend);
          }
          const choices = Array.from({ length: count }, (_, i) => {
            const el = document.createElement(role === "radio" ? "label" : "button");
            if (role === "radio") {
              el.className = "air-segment";
              const input = document.createElement("input");
              input.type = "radio";
              input.name = "format";
              el.append(input);
            }
            el.append(["JPG", "PNG", "WebP", "AVIF", "HEIC"][i]);
            group.append(el);
            return el;
          });
          document.querySelector("main").replaceChildren(group);
          for (const [i, choice] of choices.entries()) {
            if (role === "radio") choice.firstChild.checked = true;
            else choices.forEach((el, j) => el.setAttribute("aria-" + role, String(i === j)));
            const face = getComputedStyle(group, "::before");
            const travel = new DOMMatrix(face.transform).m41;
            const origin = choices[0].getBoundingClientRect();
            const current = choice.getBoundingClientRect();
            rows.push({
              direction,
              count,
              role,
              i,
              ok:
                Math.abs(parseFloat(face.width) - current.width) < 0.2 &&
                Math.abs(parseFloat(face.height) - current.height) < 0.2 &&
                Math.abs(travel + origin.left - current.left) < 0.2 &&
                group.scrollWidth <= group.clientWidth + 1 &&
                face.transitionDuration === "0s",
            });
          }
        }
    return rows;
  });
  assert.deepEqual(
    cases.filter((row) => !row.ok),
    [],
  );
  await page.emulateMedia({ reducedMotion: "no-preference" });
  assert.equal(
    await page
      .locator("main > div")
      .evaluate((el) => getComputedStyle(el, "::before").transitionDuration),
    "0.18s",
  );
  console.log(cases.length, "segment positions with equal highlights and reduced motion passed");
}
const engine = process.env.AIR_BROWSER === "webkit" ? webkit : chromium;
const browser = await engine.launch(
  engine === chromium ? { executablePath: process.env.CHROME_PATH } : {},
);
try {
  const tracks = await browser.newPage({ viewport: { width: 320, height: 568 } });
  await checkTracks(tracks);
  await tracks.close();
  for (const hasTouch of [false, true]) {
    for (const font of [16, 32]) {
      for (const colorScheme of ["light", "dark"]) {
        for (const forcedColors of ["none", "active"]) {
          for (const glass of [false, true]) {
            const page = await browser.newPage({
              hasTouch,
              colorScheme,
              forcedColors,
              reducedMotion: "reduce",
              viewport: hasTouch ? { width: 320, height: 568 } : { width: 1440, height: 900 },
            });
            await check(page, hasTouch, forcedColors === "active", font, glass);
            await page.close();
            console.log(
              glass ? "Glass" : "Air",
              hasTouch ? "touch" : "mouse",
              font,
              colorScheme,
              forcedColors,
              "passed",
            );
          }
        }
      }
    }
  }
} finally {
  await browser.close();
}
