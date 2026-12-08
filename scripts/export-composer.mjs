/** Export the Icon Composer collection with Xcode 27 and local Chrome. */
import assert from "node:assert/strict";
import { execFile, execFileSync } from "node:child_process";
import { cp, mkdir, mkdtemp, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import cubes from "../src/cube-motion.json" with { type: "json" };
import { folio, prepareFolio, sequence } from "./folio-motion.mjs";
import { samplePoses, positionLayer } from "./composer-motion.mjs";

const root = fileURLToPath(new URL("../artwork/icon-composer/", import.meta.url));
const developer = execFileSync("/usr/bin/xcode-select", ["-p"], { encoding: "utf8" }).trim();
const composer = resolve(
  developer,
  "../Applications/Icon Composer.app/Contents/Executables/ictool",
);
const { default: puppeteer } = await import(process.env.PUPPETEER_MODULE || "puppeteer-core");
const contract = await readFile(join(root, "../../design/air/contract.md"), "utf8");
const pigments = new Map(
  Array.from(
    contract.matchAll(/^\|\s*(Cloak\w+)\s*\|\s*`(#[\da-f]{6})`\s*\|\s*`(#[\da-f]{6})`/gim),
    ([, app, light, dark]) => [app, { light, dark }],
  ),
);

function checkMaterial(document, bundle, appearance, masks) {
  const label = `${bundle} (${appearance})`;
  const pigment = pigments.get(bundle.split(/[.-]/)[0])?.[appearance];
  assert.ok(pigment, `${label} has no Air pigment`);
  const paint = new RegExp(`\\b(?:fill|stroke|stop-color)="${pigment}"`, "i");
  assert.ok(
    masks.some((svg) => paint.test(svg)),
    `${label} is missing ${pigment}`,
  );

  const glass = document.groups.filter((group) => group.layers.some((layer) => layer.glass));
  assert.equal(glass.length, 1, `${label} needs one glass group`);
  const [surface] = glass;
  assert.equal(surface.specular, "inside", label);
  assert.ok(surface.translucency?.enabled && surface.translucency.value > 0, label);
  const refraction = surface.refractivity;
  assert.ok(
    refraction?.enabled && Math.abs(refraction.strength) > 0 && refraction.depth > 0,
    `${label} needs native refraction`,
  );
}

// The circular target renders Default even when asked for Dark. Resolve the
// appearance in a temporary copy so Composer lights the intended SVGs and field.
function selectAppearance(document, appearance) {
  const layers = document.groups.flatMap((group) => group.layers);
  for (const item of [document, ...document.groups, ...layers]) {
    for (const key of Object.keys(item)) {
      if (!key.endsWith("-specializations")) continue;
      const variants = item[key];
      const selected =
        variants.find((entry) => entry.appearance === appearance) ??
        variants.find((entry) => !entry.appearance);
      if (selected) item[key.replace("-specializations", "")] = selected.value;
      delete item[key];
    }
  }
  return layers;
}

async function encode({ png, masks, illustration }) {
  async function decode(src) {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  }
  const image = await decode(png);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const layers = await Promise.all(
    masks.map((mask) => decode("data:image/svg+xml;charset=utf-8," + encodeURIComponent(mask))),
  );
  function bounds() {
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let left = canvas.width,
      top = canvas.height,
      right = -1,
      bottom = -1;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 48) continue;
      const x = (i / 4) % canvas.width;
      const y = Math.floor(i / (canvas.width * 4));
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
    }
    const width = right - left + 1;
    const height = bottom - top + 1;
    return { left, top, width, height };
  }
  if (illustration) {
    // Crop the 512-unit Composer canvas to a 400 × 300 scene at 3x.
    // The union of the SVG silhouettes removes Composer's opaque background.
    canvas.width = 1200;
    canvas.height = 900;
    const x = -58 * 3;
    const y = -97 * 3;
    for (const layer of layers) ctx.drawImage(layer, x, y, image.width, image.height);
    ctx.globalCompositeOperation = "source-in";
    ctx.drawImage(image, x, y);
  } else {
    // Measure the drawing before Composer adds the circular field and shadows.
    canvas.width = canvas.height = 1024;
    for (const layer of layers) ctx.drawImage(layer, 0, 0, 1024, 1024);
    const { width, height } = bounds();
    if (width <= 0 || height <= 0 || Math.abs(width / height - 1) > 0.01) {
      throw new Error(`Expected a square foreground, measured ${width} × ${height}`);
    }
    canvas.width = canvas.height = 512;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image, 0, 0, 512, 512);
  }
  const url = canvas.toDataURL("image/webp", 0.96);
  const result = await decode(url);
  ctx.globalCompositeOperation = "copy";
  ctx.drawImage(result, 0, 0);
  const pixel = (x, y) => ctx.getImageData(x, y, 1, 1).data;
  if (illustration) {
    // Measure visible pixels after WebP encoding. The frame alone cannot ensure
    // the same visual scale for a tall document and a wide work tray.
    const { left, top, width, height } = bounds();
    if (
      Math.abs(width - 344 * 3) > 6 ||
      Math.abs(height - 258 * 3) > 6 ||
      Math.abs(width / height / (4 / 3) - 1) > 0.005 ||
      Math.abs(left + width / 2 - canvas.width / 2) > 6 ||
      Math.abs(top + height / 2 - canvas.height / 2) > 6
    ) {
      throw new Error(
        `Expected centred 4:3 artwork, measured ${width} × ${height} at ${left}, ${top}`,
      );
    }
  } else if (pixel(0, 0)[3] || pixel(canvas.width / 2, canvas.height / 2)[3] < 250) {
    throw new Error("Expected transparent corners and a solid centre");
  }
  return { url, field: pixel(256, 40)[0] };
}

const runFile = promisify(execFile);
const airStyles = await readFile(join(root, "../../src/styles/air.css"), "utf8");

async function nativeRender(project, appearance, platform, size) {
  const output = project + ".png";
  await rm(output, { force: true });
  await runFile(composer, [
    project,
    "--export-image",
    "--output-file",
    output,
    "--platform",
    platform,
    "--rendition",
    appearance === "dark" ? "Dark" : "Default",
    "--width",
    String(size),
    "--height",
    String(size),
    "--scale",
    "1",
    "--design-generation",
    "27",
  ]);
  return "data:image/png;base64," + (await readFile(output)).toString("base64");
}

async function drawFrame(sheet, { png, masks, index, columns }) {
  async function decode(src) {
    const image = new Image();
    image.src = src;
    await image.decode();
    return image;
  }
  const [image, ...layers] = await Promise.all([
    decode(png),
    ...masks.map((svg) => decode("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg))),
  ]);
  const frame = document.createElement("canvas");
  frame.width = 800;
  frame.height = 600;
  const ctx = frame.getContext("2d");
  for (const layer of layers) ctx.drawImage(layer, -116, -194, 1024, 1024);
  ctx.globalCompositeOperation = "source-in";
  ctx.drawImage(image, -116, -194);
  const output = sheet.getContext("2d");
  output.imageSmoothingQuality = "high";
  output.drawImage(frame, (index % columns) * 512, Math.floor(index / columns) * 384, 512, 384);
}

async function drawBadge(sheet, { png, index, columns, size }) {
  const image = new Image();
  image.src = png;
  await image.decode();
  const ctx = sheet.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(image, (index % columns) * size, Math.floor(index / columns) * size, size, size);
}

async function exportMotion(page, work, bundle, appearance, layers, scenes, pose, outputs) {
  const files = layers.map((layer) => layer["image-name"]);
  const names = files.map((file) => file.replace(/(-dark)?\.svg$/, ""));
  const source = join(work, bundle);
  const assets = await Promise.all(
    files.map((file) => readFile(join(source, "Assets", file), "utf8")),
  );
  const assembly = bundle === "Cloakyard.icon" ? cubes : undefined;
  const { poses, duration } = pose
    ? sequence
    : await page.evaluate(samplePoses, bundle, names, airStyles, assembly);
  const frames = poses.length;
  const columns = assembly?.columns ?? 8;
  const rows = Math.ceil(frames / columns);
  assert.ok(frames > 1 && rows * (assembly?.size ?? 384) <= 4096, bundle);
  if (!assembly) scenes[bundle] = { columns, rows, frames, duration };
  const sheet = await page.evaluateHandle(
    (columns, rows, size) => {
      const canvas = document.createElement("canvas");
      canvas.width = columns * (size ?? 512);
      canvas.height = rows * (size ?? 384);
      return canvas;
    },
    columns,
    rows,
    assembly?.size,
  );
  // Each worker gets a private project so ictool always sees one complete pose.
  const workers = 5;
  try {
    await Promise.all(
      Array.from({ length: workers }, async (_, slot) => {
        const project = join(work, "pose-" + slot + ".icon");
        await rm(project, { force: true, recursive: true });
        await cp(source, project, { recursive: true });
        for (let index = slot; index < frames; index += workers) {
          const layersForFrame = assets.map((svg, i) =>
            (pose?.layer ?? positionLayer)(svg, names[i], poses[index]),
          );
          await Promise.all(
            layersForFrame.map((svg, i) => writeFile(join(project, "Assets", files[i]), svg)),
          );
          const metadata = pose?.metadata(index);
          if (metadata) await writeFile(join(project, "icon.json"), metadata);
          const png = await nativeRender(project, appearance, assembly ? "watchOS" : "macOS", 1024);
          if (assembly) {
            await page.evaluate(drawBadge, sheet, { png, index, columns, size: assembly.size });
            continue;
          }
          const masks = layersForFrame.map(silhouette);
          await page.evaluate(drawFrame, sheet, { png, masks, index, columns });
        }
      }),
    );
    const url = await sheet.evaluate((canvas) => canvas.toDataURL("image/webp", 0.88));
    assert.ok(url.startsWith("data:image/webp;base64,"));
    const file = bundle
      .replace(".icon", (assembly ? "-assembly-motion-" : "-motion-") + appearance + ".webp")
      .toLowerCase();
    await writeFile(join(work, file), Buffer.from(url.split(",")[1], "base64"));
    console.log(bundle, appearance, frames, "native frames");
    outputs.push(file);
    if (pose) {
      const preview = await sheet.evaluate((canvas) => {
        const tile = document.createElement("canvas");
        tile.width = 512;
        tile.height = 384;
        tile.getContext("2d").drawImage(canvas, 0, 0);
        return tile.toDataURL("image/webp", 0.88);
      });
      const closed = file.replace("-motion-", "-closed-");
      await writeFile(join(work, closed), Buffer.from(preview.split(",")[1], "base64"));
      outputs.push(closed);
    }
  } finally {
    await sheet.dispose();
  }
}

function silhouette(svg) {
  return svg.replaceAll(/ stop-opacity="[^"]*"/g, "");
}

async function render(page, work, bundle, appearance, scenes, files, variant) {
  const project = join(work, bundle);
  const source = join(root, bundle);
  const document = JSON.parse(await readFile(join(source, "icon.json"), "utf8"));
  const pose = bundle === folio ? await prepareFolio(root, project, document, variant) : undefined;
  const layers = selectAppearance(document, appearance);
  await writeFile(join(project, "icon.json"), JSON.stringify(document));
  const illustration = /-(Opening|Folio)\.icon$/.test(bundle);
  const masks = [];
  for (const layer of layers) {
    const svg = await readFile(join(project, "Assets", layer["image-name"]), "utf8");
    masks.push(illustration ? silhouette(svg) : svg);
  }
  checkMaterial(document, bundle, appearance, masks);
  const png = await nativeRender(
    project,
    appearance,
    illustration ? "macOS" : "watchOS",
    illustration ? 1536 : 1024,
  );
  if ((illustration && !(pose && variant)) || bundle === "Cloakyard.icon")
    await exportMotion(page, work, bundle, appearance, layers, scenes, pose, files);
  const { url, field } = await page.evaluate(encode, { png, masks, illustration });
  assert.ok(url.startsWith("data:image/webp;base64,"));
  if (!illustration) assert.ok(appearance === "dark" ? field < 100 : field > 200, bundle);
  return Buffer.from(url.split(",")[1], "base64");
}

const only = process.argv.includes("--folio-only")
  ? folio
  : process.argv.includes("--assembly-only")
    ? "Cloakyard.icon"
    : null;
const browser = await puppeteer.launch({
  executablePath:
    process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const work = await mkdtemp(join(tmpdir(), "cloak-composer-"));
try {
  const page = await browser.newPage();
  const destination = join(root, "web");
  const files = [];
  const scenes = {};
  // Alternate pages inherit the same glass, lighting, crop and mask as the opening.
  for (const [bundle, variants] of [
    ["CloakResume-Opening.icon", ["2018", "2021"]],
    [folio, ["open", "care"]],
  ]) {
    if (only && bundle !== only) continue;
    const project = join(work, bundle);
    for (const variant of variants) {
      await cp(join(root, bundle), project, { recursive: true });
      await cp(join(root, "variants", variant), join(project, "Assets"), { recursive: true });
      for (const theme of ["light", "dark"]) {
        const sheets = [];
        const bytes = await render(page, work, bundle, theme, scenes, sheets, variant);
        if (sheets.length) {
          const motion = sheets[0].replace("-motion-", "-" + variant + "-motion-");
          await rename(join(work, sheets[0]), join(work, motion));
          files.push(motion);
        }
        const file = bundle.replace(".icon", "-" + variant + "-" + theme + ".webp").toLowerCase();
        await writeFile(join(work, file), bytes);
        files.push(file);
      }
    }
  }
  if (process.argv.includes("--variants-only")) {
    await mkdir(destination, { recursive: true });
    for (const file of files) await rename(join(work, file), join(destination, file));
  } else {
    for (const bundle of (await readdir(root)).filter((name) => name.endsWith(".icon"))) {
      if (only && bundle !== only) continue;
      await cp(join(root, bundle), join(work, bundle), { recursive: true });
      const light = await render(page, work, bundle, "light", scenes, files);
      const dark = await render(page, work, bundle, "dark", scenes, files);
      assert.ok(!light.equals(dark), bundle + " needs distinct appearances");
      if (only === "Cloakyard.icon") continue;
      for (const [theme, bytes] of [
        ["light", light],
        ["dark", dark],
      ]) {
        const file = bundle.replace(".icon", "-" + theme + ".webp").toLowerCase();
        await writeFile(join(work, file), bytes);
        files.push(file);
      }
    }
    // The study opens directly from Finder. Local file URLs cannot import ES
    // modules, so expose the shared replay lifecycle in a classic script.
    const lifecycle = await readFile(join(root, "../../docs/air/artwork.mjs"), "utf8");
    assert.match(lifecycle, /^export function mountAirArtwork\(/m);
    const replay =
      "// Generated by scripts/export-composer.mjs from docs/air/artwork.mjs and the .icon projects.\n" +
      lifecycle.replace("export function mountAirArtwork", "window.mountAirArtwork = function") +
      "\nwindow.composerMotion = " +
      JSON.stringify(scenes, null, 2) +
      ";\n";
    await writeFile(
      join(work, "replay.js"),
      execFileSync("vp", ["fmt", "--stdin-filepath=replay.js"], { input: replay }),
    );
    await mkdir(destination, { recursive: true });
    if (!only) await rename(join(work, "replay.js"), join(destination, "replay.js"));
    for (const file of files) await rename(join(work, file), join(destination, file));
    console.log(`Exported ${files.length} images to ${destination}`);
  }
} finally {
  await browser.close();
  await rm(work, { recursive: true, force: true });
}
