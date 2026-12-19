// Run against a built Glassloom standalone web directory. No product CSS or server required.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { resolve, basename } from "node:path";
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const root = resolve(process.argv[2]);
const dir = resolve(root, readdirSync(root).find((x) => /^glassloom-[0-9a-f]{16}$/.test(x)) || ".");
const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
const p = await b.newPage({ hasTouch: true, viewport: { width: 960, height: 720 } });
const html = `<!doctype html><html lang="en"><title>Glassloom control checks</title>
<style>#bar{width:800px;box-sizing:border-box}canvas{width:240px;height:130px}button{border-radius:25px}#sample{position:absolute;top:20px;left:20px}#art{display:block}input{width:230px}</style>
<canvas id="art"></canvas><canvas id="output" hidden></canvas><button id="sample">Apply</button>
<div id="bar"><span data-toolbar-title>Photo</span><div class="gl-control-group" data-priority="0"><button aria-disabled="true" id="undo">Undo</button></div><div class="gl-control-group" data-priority="0"><button disabled id="redo">Redo</button></div><div class="gl-control-group" data-priority="4"><button>Export</button></div><button data-more>More</button></div>
<div id="tools"><input role="combobox" aria-label="Tools"><div id="list" role="listbox" aria-label="Tool list"></div></div>
<input type="range" min="0" max="100" value="40" aria-label="Amount" id="range">`;
await p.route("**/*", (r) => {
  const u = new URL(r.request().url());
  if (u.origin !== "http://localhost") return r.abort();
  if (u.pathname === "/") return r.fulfill({ body: html, contentType: "text/html" });
  if (!/^\/[\w.-]+\.mjs$/.test(u.pathname)) return r.abort();
  return r.fulfill({
    body: readFileSync(resolve(dir, basename(u.pathname))),
    contentType: "text/javascript",
  });
});
try {
  await p.goto("http://localhost/");
  const observations = await p.evaluate(async () => {
    const { mountSurface, shapeLayer, mountToolbar, mountSearch, mountTouchSlider, loadShader } =
      await import("/index.mjs");
    const $ = (id) => document.getElementById(id);
    const wait = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    let rev = 0,
      calls = 0;
    const s = mountSurface({
      art: $("art"),
      canvas: $("output"),
      layers: [shapeLayer($("sample"))],
      shader: loadShader,
      opaque: () => true,
      backdropKey: () => rev,
      paintBackdrop: () => calls++,
    });
    await wait();
    const reads = [calls];
    rev++;
    s.invalidate();
    await wait();
    reads.push(calls);
    s.destroy();
    rev++;
    s.invalidate();
    await wait();
    reads.push(calls);
    const toolbar = mountToolbar($("bar"), { titleWidth: 120, metrics: { diameter: 44 } });
    $("bar").style.width = "284px";
    toolbar.refresh();
    await wait();
    window.forward = 0;
    $("undo").onclick = () => window.forward++;
    $("bar").querySelector("[data-more]").click();
    await wait();
    const entries = [...document.querySelectorAll("[role=menu] button")];
    const menu = entries.map((e) => [e.textContent, e.disabled, e.getAttribute("aria-disabled")]);
    const unavailable = entries.find((e) => e.textContent === "Undo");
    if (!unavailable) throw Error("Expected Undo in overflow");
    unavailable.click();
    const disabledForward = window.forward;
    const more = $("bar").querySelector("[data-more]");
    const hide = async () => {
      if (document.querySelector("dialog[open]")) {
        document.querySelector("dialog[open]").close();
        await wait();
      }
    };
    await hide();
    const proxy = async () => {
      more.click();
      await wait();
      return [...document.querySelectorAll("[role=menu] button")].find(
        (e) => e.textContent === "Undo",
      );
    };
    $("undo").setAttribute("aria-disabled", "false");
    const held = await proxy();
    $("undo").setAttribute("aria-disabled", "true");
    held.click();
    const staleForward = window.forward - disabledForward;
    await hide();
    $("undo").removeAttribute("aria-disabled");
    const original = window.forward;
    const active = await proxy();
    active.click();
    const enabledForward = window.forward - original;
    toolbar.destroy();
    const items = Array.from({ length: 26 }, (_, id) => ({ id, name: "Tool " + id }));
    let matched = 0;
    const search = mountSearch($("tools"), {
      matches: (q) => items.filter((i) => i.name.startsWith(q)),
      onChange: ({ results }) => (matched = results.length),
    });
    const field = document.querySelector("#tools input");
    field.focus();
    field.value = "Tool";
    field.dispatchEvent(new Event("input", { bubbles: true }));
    const rendered = $("list").childElementCount;
    search.destroy();
    const slider = mountTouchSlider($("range"));
    window.changes = [];
    $("range").addEventListener("change", (e) => window.changes.push(e.target.value));
    window.dispose = () => slider.destroy();
    return {
      opaqueCallbacksAtMountUpdateDestroy: reads,
      outputHidden: $("output").hidden,
      menu,
      disabledForward,
      staleForward,
      enabledForward,
      matched,
      rendered,
    };
  });
  const cdp = await p.context().newCDPSession(p);
  const box = await p.locator("#range").boundingBox();
  const touch = (type, x) =>
    cdp.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: x === undefined ? [] : [{ x: box.x + x * box.width, y: box.y + box.height / 2 }],
    });
  const value = () => p.locator("#range").inputValue();
  const initial = await value();
  await touch("touchStart", 0.4);
  await touch("touchMove", 0.74);
  const preview = await value();
  await touch("touchCancel");
  await p.waitForTimeout(100);
  const restored = await value(),
    cancelCommits = await p.evaluate(() => window.changes.length);
  await touch("touchStart", 0.4);
  await touch("touchMove", 0.8);
  await touch("touchEnd");
  await p.waitForTimeout(100);
  const final = await value();
  const commits = await p.evaluate(() => {
    window.dispose();
    return window.changes;
  });
  const result = {
    bundle: basename(dir),
    version: b.version(),
    ...observations,
    touch: { initial, preview, restored, cancelCommits, final, commits },
  };
  console.log(result);
  if (process.argv[3]) writeFileSync(process.argv[3], JSON.stringify(result, null, 2));
} finally {
  await b.close();
}
