// Run the packed file on an intercepted origin with network access disabled.
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { guideData } from "./source.mjs";
import { controlScale, inspectionSizes } from "../layout.mjs";
const html = await readFile(process.argv[2], "utf8");
const { components } = guideData();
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
  await page.route("**/*", (route) => {
    if (route.request().url() === origin)
      return route.fulfill({ contentType: "text/html", body: html });
    errors.push("Unexpected request " + route.request().url().slice(0, 80));
    return route.abort();
  });
  await page.goto(origin + "#select/2");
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
              near(box.left - surface.left + box.width / 2, center) &&
              near((title.left + title.right) / 2, (surface.left + surface.right) / 2) &&
              near(box.left + (box.width - scale.cornerFace) / 2, title.left),
            "corner centre",
          );
          check(
            parseFloat(getComputedStyle(close, "::before").width) === scale.cornerFace,
            "corner face",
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
      }
      if (zoom === 100 && rect($("#pill")).width)
        check(
          near(rect($("#pill")).height, scale.segment),
          "state face " + rect($("#pill")).height,
        );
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
    ];
    for (const [name, trigger, result] of trials) {
      const btn = p.locator("#extras").getByRole("button", { name, exact: true });
      await btn.click();
      const study = p.frameLocator("#demo iframe");
      await study.locator(trigger).first().click();
      await study.locator(result).first().waitFor({ state: "attached" });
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
  assert.deepEqual(errors, []);
  console.log(
    "Verified",
    count,
    "illustrations, state navigation, both appearances, solid and forced colours, six isolated studies and zero external requests.",
  );
} finally {
  await browser.close();
}
