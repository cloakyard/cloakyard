// Compare final pixels underneath the editor's labels and pressed actions.
// Run with the single-file editor built by pack.mjs.
import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
const html = await readFile(process.argv[2], "utf8");
const { chromium } = (await import(process.env.PLAYWRIGHT_MODULE || "playwright")).default;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--disable-background-networking"],
});
const scenes = [
  "black",
  "white",
  "#808080",
  "red",
  "lime",
  "blue",
  "cyan",
  "magenta",
  "yellow",
  "repeating-linear-gradient(45deg,#000 0 3px,#fff 3px 6px)",
];
async function check(colorScheme, css) {
  const page = await browser.newPage({
    offline: true,
    viewport: { width: 1024, height: 680 },
    reducedMotion: "reduce",
    colorScheme,
  });
  if (css)
    await page.evaluate(() => {
      HTMLCanvasElement.prototype.toDataURL = () => "";
    });
  await page.setContent(html);
  await page.waitForSelector("#Exposure");
  if (!css) await page.waitForSelector("#panel[data-regular]", { timeout: 4500 });
  const panel = page.locator("#panel");
  const original = await panel.evaluate((el) => getComputedStyle(el).backdropFilter);
  assert.equal(original.startsWith("url("), !css);
  await page.addStyleTag({
    content: ".art{visibility:hidden} main *{-webkit-text-fill-color:transparent}",
  });
  const probes = await page.evaluate(() => {
    const list = [];
    for (const el of document.querySelectorAll(
      "#panel :is(h1,button,label,.unit),.dock button,#open,#adjust",
    )) {
      if (!el.getClientRects().length) continue;
      for (const node of el.childNodes) {
        if (node.nodeType !== 3 || !node.data.trim()) continue;
        const range = document.createRange();
        range.selectNodeContents(node);
        const r = range.getBoundingClientRect();
        const name = node.data.trim();
        const w = Math.min(16, r.width * 0.8);
        list.push({
          name,
          x: Math.round((r.left + r.right - w) / 2),
          y: Math.round((r.top + r.bottom) / 2) - 6,
          width: Math.floor(w),
          height: 12,
          color: getComputedStyle(el).color,
        });
      }
    }
    return list;
  });
  for (const name of [
    "Adjust",
    "Reset",
    "Light",
    "Color",
    "Exposure",
    "EV",
    "Preview",
    "Apply",
    "Cancel",
    "Export",
    "Mono",
  ])
    assert.ok(
      probes.some((p) => p.name === name),
      name,
    );
  const readings = [];
  for (const scene of [...scenes, "pressed"]) {
    const pressed = scene === "pressed";
    if (pressed) {
      await page.locator("main").evaluate((el) => (el.style.background = "white"));
      await page.evaluate(() =>
        document.querySelectorAll("#apply,#cancel").forEach((b) => b.setAttribute("data-down", "")),
      );
    } else await page.locator("main").evaluate((el, bg) => (el.style.background = bg), scene);
    const frame = await page.screenshot();
    readings.push(
      ...(await page
        .evaluate(
          async ({ frame, probes }) => {
            const image = new Image();
            image.src = "data:image/png;base64," + frame;
            await image.decode();
            const canvas = document.createElement("canvas");
            canvas.width = image.width;
            canvas.height = image.height;
            const ctx = canvas.getContext("2d", { willReadFrequently: true });
            ctx.drawImage(image, 0, 0);
            function y(rgb) {
              const [r, g, b] = Array.from(rgb, (v) => v / 255).map((v) =>
                v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4,
              );
              return 0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05;
            }
            return probes.map(({ name, x, y: top, width, height, color }) => {
              ctx.fillStyle = color;
              ctx.fillRect(0, 0, 1, 1);
              const ink = y(ctx.getImageData(0, 0, 1, 1).data);
              const px = ctx.getImageData(x, top, width, height).data;
              let ratio = Infinity;
              for (let i = 0; i < px.length; i += 4) {
                const bg = y(px.subarray(i, i + 3));
                ratio = Math.min(ratio, Math.max(bg / ink, ink / bg));
              }
              return { name, ratio, red: px[0] };
            });
          },
          {
            frame: frame.toString("base64"),
            probes: pressed ? probes.filter((p) => ["Apply", "Cancel"].includes(p.name)) : probes,
          },
        )
        .then((list) => list.map((item) => ({ ...item, scene })))),
    );
  }
  assert.equal(await panel.evaluate((el) => getComputedStyle(el).backdropFilter), original);
  for (const name of ["Apply", "Cancel"]) {
    const red = (scene) => readings.find((r) => r.name === name && r.scene === scene).red;
    const change = red("pressed") - red("white");
    assert.ok(
      (colorScheme === "light" ? -change : change) >= 7,
      name + " press must change the painted face",
    );
  }
  const worst = readings.sort((a, b) => a.ratio - b.ratio)[0];
  console.log(colorScheme, css ? "CSS" : "lens", readings.length, "samples", worst);
  assert.ok(worst.ratio >= 4.5, "Keep each label above 4.5:1");
  await page.close();
}
try {
  for (const css of [false, true]) for (const theme of ["light", "dark"]) await check(theme, css);
} finally {
  await browser.close();
}
