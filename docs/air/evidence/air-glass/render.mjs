// Offline study only. See design/air/glass-rendering.md for the revision and fixtures.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { exportLayout, inspectionSizes, reviewSizes, sizes } from "./layout.mjs";
import { roles, measureType } from "./typography.mjs";

const [source, output] = process.argv.slice(2);
const calibrate = process.argv.includes("--calibrate");
assert(source && output, "Pass the Glassloom source directory and a separate output directory.");
async function pinned(path, hash) {
  const data = await readFile(resolve(source, path));
  assert.equal(
    createHash("sha256").update(data).digest("hex"),
    hash,
    "Wrong Glassloom revision for " + path,
  );
  return data.toString("utf8");
}
const glass = await pinned(
  "shaders/glass.wgsl",
  "1fe0b87783e752aafb95424567e44716637570735e3f4b80f24b6f9bdfb4225c",
);
const copy = await pinned(
  "ports/linux/renderer/copy.wgsl",
  "bae92f12e4f057248115b8a4cdd5834feb70a0d381ab5d7893d72edb85ad0953",
);
const playwright = await import(process.env.PLAYWRIGHT_MODULE || "playwright");
const { chromium } = playwright.default ?? playwright;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: [
    "--enable-unsafe-webgpu",
    "--enable-unsafe-swiftshader",
    "--use-angle=swiftshader",
    "--disable-background-networking",
  ],
});
try {
  const page = await browser.newPage({ deviceScaleFactor: 2, serviceWorkers: "block" });
  // Intercept the local origin to provide WebGPU with a secure context. No server is required.
  await page.route("**/*", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<!doctype html><title>Air Glass reference</title>",
    }),
  );
  await page.goto("http://localhost/air-glass");
  await page.addStyleTag({ path: resolve(import.meta.dirname, "../../../../design/air/air.css") });
  const illustration = await readFile(resolve(import.meta.dirname, "alpine.webp"));
  const contract = await readFile(
    resolve(import.meta.dirname, "../../../../design/air/contract.md"),
    "utf8",
  );
  const plans = reviewSizes(contract).flatMap(([w, h]) =>
    [false, true].flatMap((coarse) =>
      [false, true].map((large) => ({ plan: exportLayout(w, h, { coarse, large }), large })),
    ),
  );
  const typography = await page.evaluate(measureType, { roles, plans, sizes });
  assert.equal(typography.cases, plans.length * 2);
  assert.equal(typography.reflow, 32, "Missing translated samples");
  const { data, ...plates } = await page.evaluate(
    async ({ glass, copy, illustration, layouts, sizes, roles, typography, calibrate }) => {
      const adapter =
        (await navigator.gpu?.requestAdapter({ forceFallbackAdapter: true })) ||
        (await navigator.gpu?.requestAdapter());
      if (!adapter) throw new Error("This study requires a WebGPU adapter.");
      const d = await adapter.requestDevice();
      d.pushErrorScope("validation");
      const format = "rgba8unorm";
      const pipeline = async (code, entryPoint = "fragment") => {
        const module = d.createShaderModule({ code });
        return d.createRenderPipelineAsync({
          layout: "auto",
          vertex: { module, entryPoint: "vertex" },
          fragment: { module, entryPoint, targets: [{ format }] },
          primitive: { topology: "triangle-list" },
        });
      };
      const main = await pipeline(glass),
        down = await pipeline(copy);
      // The raw pass stays unmodified. A separate entry point uses the same
      // continuous contour for the tint (red) and solid coverage (green).
      const masks = await pipeline(
        glass +
          `
        @fragment fn airMasks(@builtin(position) pos: vec4f) -> @location(0) vec4f {
          let local = pos.xy - material.center;
          let halfSize = material.half_size;
          let radius = material.radius;
          let circle = glass_member(local, halfSize, radius);
          let depth = -continuous_member(local, halfSize, radius, circle).z;
          let tint = smoothstep(1.0, 4.0, depth / material.scale);
          let shoulder = smoothstep(1.0, 16.0, depth / material.scale);
          return vec4f(tint, saturate(0.5 + depth), shoulder, 1.0);
        }
      `,
        "airMasks",
      );
      const sampler = d.createSampler({
        magFilter: "linear",
        minFilter: "linear",
        mipmapFilter: "linear",
      });
      const usage = GPUTextureUsage,
        buff = GPUBufferUsage;
      const make = (w, h) => {
        const can = document.createElement("canvas");
        can.width = w;
        can.height = h;
        return can.getContext("2d", { willReadFrequently: true });
      };
      const ratio = (bg, fg) => {
        const L = (arr) =>
          Array.from(arr)
            .slice(0, 3)
            .map((n) => n / 255)
            .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
            .reduce((res, n, i) => res + n * [0.2126, 0.7152, 0.0722][i], 0);
        const [a, b] = [L(bg), L(fg)];
        return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      };
      const W = 512,
        H = 256;
      const source = make(W, H);
      const scene = (kind, x = 128) => {
        if (kind === "silk") {
          source.save();
          source.scale(2, 2);
          const sweep = (a, b, c, e, stops) => {
            const g = source.createLinearGradient(a, b, c, e);
            for (const [i, k] of stops) g.addColorStop(i, k);
            source.fillStyle = g;
          };
          sweep(30, 0, 193, 138, [
            [0, "#163e68"],
            [0.39, "#3f89b8"],
            [0.77, "#9ed6df"],
            [1, "#def8f4"],
          ]);
          source.fillRect(0, 0, 256, 128);
          const shape = (path) => source.fill(new Path2D(path));
          sweep(45, 20, 161, 143, [
            [0, "#0c2145"],
            [0.34, "#105074"],
            [0.68, "#43c1d0"],
            [0.95, "#c0edec"],
          ]);
          shape("M-10 23 C60 27 67 84 161 75 S217 12 260 70 V130 H-10Z");
          sweep(0, 88, 93, 150, [
            [0, "#105178"],
            [0.65, "#2fa7b5"],
            [1, "#78c9cd"],
          ]);
          shape("M-10 37 C56 57 53 106 141 100 L138 140 H-10Z");
          sweep(88, 17, 202, 106, [
            [0.08, "#fff5e3"],
            [0.38, "#ffeac8"],
            [0.57, "#ffbe8b"],
            [1, "#ef705d"],
          ]);
          shape("M32 138 C84 81 137 104 175 -10 H262 V133Z");
          sweep(100, 24, 212, 132, [
            [0, "#ffaf7a"],
            [0.4, "#ff8267"],
            [0.74, "#e44a51"],
            [1, "#9d214f"],
          ]);
          shape("M45 138 C121 95 141 98 202 -14 H268 V140Z");
          sweep(173, 67, 241, 147, [
            [0, "#ffdca9"],
            [0.4, "#ff986f"],
            [0.73, "#eb5673"],
            [1, "#da527d"],
          ]);
          shape("M85 140 C162 104 192 83 275 2 V133Z");
          source.restore();
        } else {
          source.fillStyle = kind === "grey" ? "#808080" : kind === "split" ? "#14666f" : "#202834";
          source.fillRect(0, 0, W, H);
          if (kind === "split") {
            source.fillStyle = "#ffdeb0";
            source.fillRect(x * 2, 0, W, H);
          }
        }
        return source.getImageData(0, 0, W, H).data;
      };
      async function render(
        pixels,
        {
          dark = 0,
          strength = 0.5,
          width = 256,
          height = 128,
          scale = 2,
          x = width / 2,
          y = height / 2,
          w = 180,
          h = 52,
          radius = Math.min(w, h) / 2,
          button = false,
          bend = 45,
          finish = false,
          includeMask = false,
        } = {},
      ) {
        const W = width * scale,
          H = height * scale;
        if (W % 64 || pixels.length !== W * H * 4) throw new Error("Invalid texture dimensions");
        const dims = [W, H],
          src = d.createTexture({
            size: dims,
            mipLevelCount: 5,
            format,
            usage: usage.TEXTURE_BINDING | usage.RENDER_ATTACHMENT | usage.COPY_DST,
          });
        d.queue.writeTexture({ texture: src }, pixels, { bytesPerRow: W * 4 }, dims);
        const dest = d.createTexture({
          size: dims,
          format,
          usage: usage.RENDER_ATTACHMENT | usage.COPY_SRC,
        });
        const enc = d.createCommandEncoder();
        function pass(pipeline, texture, view, params) {
          const entries = texture
            ? [
                { binding: 0, resource: texture },
                { binding: 1, resource: sampler },
              ]
            : [];
          if (params) entries.push({ binding: 2, resource: { buffer: params } });
          const group = d.createBindGroup({ layout: pipeline.getBindGroupLayout(0), entries });
          const pass = enc.beginRenderPass({
            colorAttachments: [
              { view, loadOp: "clear", clearValue: [0, 0, 0, 0], storeOp: "store" },
            ],
          });
          pass.setPipeline(pipeline);
          pass.setBindGroup(0, group);
          pass.draw(3);
          pass.end();
        }
        const level = (m) => src.createView({ baseMipLevel: m, mipLevelCount: 1 });
        for (let m = 1; m < 5; m++) pass(down, level(m - 1), level(m));
        const frost = [0.45, 8, 30][strength * 2];
        // Glassloom 100ba76, ports/web/glass.mjs lensParameters. Negative
        // spacing selects continuous corners. Layout bit 1 selects a button.
        // Keep untuned calibration passes at Glassloom's unit defaults.
        const material = new Float32Array([
          x * scale,
          y * scale,
          (w * scale) / 2,
          (h * scale) / 2,
          radius * scale,
          scale,
          bend * scale,
          frost * scale,
          strength,
          dark,
          0,
          0,
          0,
          0,
          -scale,
          1,
          0,
          0,
          0,
          Number(button) * 2,
          0,
          finish ? 1.06 : 1,
          finish ? 1.04 : 1,
          finish ? 0.72 : 1,
          finish ? 1.08 : 1,
          0,
          0,
          0,
        ]);
        if (material.length !== 28) throw new Error("Glassloom uniform layout drift");
        const params = d.createBuffer({
          size: material.byteLength,
          usage: buff.UNIFORM | buff.COPY_DST,
        });
        d.queue.writeBuffer(params, 0, material);
        pass(main, src.createView(), dest.createView(), params);
        const byteLength = W * H * 4;
        const buf = d.createBuffer({
          size: byteLength * (includeMask ? 2 : 1),
          usage: buff.COPY_DST | buff.MAP_READ,
        });
        enc.copyTextureToBuffer({ texture: dest }, { buffer: buf, bytesPerRow: W * 4 }, dims);
        if (includeMask) {
          pass(masks, null, dest.createView(), params);
          enc.copyTextureToBuffer(
            { texture: dest },
            { buffer: buf, bytesPerRow: W * 4, offset: byteLength },
            dims,
          );
        }
        d.queue.submit([enc.finish()]);
        await buf.mapAsync(GPUMapMode.READ);
        const bytes = buf.getMappedRange();
        const data = new Uint8ClampedArray(bytes.slice(0, byteLength));
        const mask = includeMask ? new Uint8Array(bytes.slice(byteLength)) : null;
        buf.unmap();
        buf.destroy();
        params.destroy();
        src.destroy();
        dest.destroy();
        const ctx = make(W, H);
        ctx.putImageData(new ImageData(data, W, H), 0, 0);
        return {
          canvas: ctx.canvas,
          mask,
          pixel: (x, y) => Array.from(data.slice((y * W + x) * 4, (y * W + x) * 4 + 3)),
        };
      }
      // Match the product action colour used by the interactive image study.
      document.documentElement.dataset.airGlass = "cloakimg";
      const themes = ["light", "dark"].map((scheme) => {
        const sample = document.createElement("div");
        document.body.append(sample);
        sample.style.colorScheme = scheme;
        const tones = {};
        for (const key of [
          "surface",
          "surface-soft",
          "surface-hover",
          "ink",
          "ink-secondary",
          "action",
          "on-action",
          "accent",
          "line",
          "line-control",
          "danger",
          "scrim",
        ]) {
          if (!getComputedStyle(sample).getPropertyValue("--air-" + key))
            throw new Error("Missing Air colour " + key);
          sample.style.color = "var(--air-" + key + ")";
          tones[key] = getComputedStyle(sample).color;
        }
        sample.remove();
        return tones;
      });
      const rgb = (color) => {
        if (!color.startsWith("rgb(")) throw new Error("Expected opaque sRGB, got " + color);
        return color.match(/\d+/g).map(Number);
      };
      const palette = (dark) => ({
        surface: rgb(themes[dark].surface),
        ink: rgb(themes[dark].ink),
        mix: dark ? 0.68 : 0.6,
      });
      // Only an offline, fully known image can qualify for a lighter veil.
      // Use a single mix for the whole group, including its unused slots.
      function applyFace(ctx, mask, dark, opaque = false, fixed = false) {
        const { mix: ceiling, surface, ink } = palette(dark);
        const frame = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
        let percent = dark ? 50 : 40;
        // Review 43 compares the live, fixed coat with the same coat on
        // Glassloom Regular. Retain the original adaptive print plates.
        const limit = fixed ? (dark ? 58 : 40) : Math.round(100 * ceiling);
        if (fixed) percent = limit;
        const blend = (value, target, alpha) => Math.round(value + (target - value) * alpha);
        const sample = [0, 0, 0];
        for (let j = 0; !opaque && j < mask.length && percent < limit; j += 4) {
          if (mask[j] !== 255) continue;
          while (percent < limit) {
            for (let k = 0; k < 3; k++) {
              sample[k] = blend(frame.data[j + k], surface[k], percent / 100);
            }
            if (ratio(sample, ink) >= 7) break;
            percent += 2;
          }
        }
        const mix = percent / 100;
        let interior = Infinity;
        for (let j = 0; j < mask.length; j += 4) {
          const alpha = opaque ? mask[j + 1] / 255 : mix * (mask[j] / 255);
          if (!alpha) continue;
          for (let k = 0; k < 3; k++)
            frame.data[j + k] = blend(frame.data[j + k], surface[k], alpha);
          if (!opaque && mask[j] === 255) {
            interior = Math.min(interior, ratio(frame.data.subarray(j, j + 3), ink));
          }
        }
        ctx.putImageData(frame, 0, 0);
        if (opaque) return;
        if (!Number.isFinite(interior) || interior < (percent === limit ? 4.5 : 7))
          throw new Error("Tint did not protect the full interior");
        return { tint: percent, interior };
      }
      const data = { typography },
        out = { data };
      // The browser handles unknown content. Use its fixed Air tint rather
      // than the per-illustration minimum, and omit all ink from the target.
      if (calibrate) {
        const art = new Image();
        art.src = "data:image/webp;base64," + illustration;
        await art.decode();
        const boards = ["backdrops", "light", "dark"].map(() => make(W * 2, H * 2));
        for (const [i, kind] of ["silk", "split", "grey", "lake"].entries()) {
          if (kind === "lake") source.drawImage(art, 0, 0, W, H);
          else scene(kind);
          const x = (i % 2) * W,
            y = Math.floor(i / 2) * H;
          boards[0].drawImage(source.canvas, x, y);
          const pixels = source.getImageData(0, 0, W, H).data;
          for (const dark of [0, 1]) {
            const ref = await render(pixels, { dark, finish: true, includeMask: true });
            applyFace(ref.canvas.getContext("2d"), ref.mask, dark, false, true);
            boards[dark + 1].drawImage(ref.canvas, x, y);
          }
        }
        const error = await d.popErrorScope();
        if (error) throw new Error(error.message);
        d.destroy();
        return {
          data: {},
          backdrops: boards[0].canvas.toDataURL(),
          light: boards[1].canvas.toDataURL(),
          dark: boards[2].canvas.toDataURL(),
        };
      }
      const { family } = typography;
      // Canvas has no font-variant-numeric. Only accept fixtures that already
      // have equal digit advances. Check again for a different host font.
      const metrics = make(1, 1);
      function face(role, factor = 1) {
        const { size, weight, tracking } = roles[role];
        const px = size * 16 * factor;
        return { font: `${weight} ${px}px ${family}`, letterSpacing: tracking * px + "px" };
      }
      const baselines = {};
      for (const [name, role] of Object.entries(roles)) {
        baselines[name] = {};
        for (const factor of [1, 2]) {
          Object.assign(metrics, face(name, factor));
          const sample = metrics.measureText("Hg");
          baselines[name][factor] = Math.round(
            (sample.fontBoundingBoxAscent - sample.fontBoundingBoxDescent) / 2,
          );
          const digits = [..."0123456789"].map((d) => metrics.measureText(d).width);
          if (Math.max(...digits) - Math.min(...digits) > 0.01)
            throw new Error("Need tabular digits for " + name);
          if (
            sample.actualBoundingBoxAscent + sample.actualBoundingBoxDescent >
            role.size * 16 * factor * role.leading
          )
            throw new Error("Check leading for " + name);
        }
      }
      const sheet = make(1856, 728);
      sheet.scale(2, 2);
      sheet.fillStyle = "#fafbfc";
      sheet.fillRect(0, 0, 928, 364);
      const type = (text, x, y, font, ink, align = "center") => {
        sheet.fillStyle = ink;
        sheet.textAlign = align;
        sheet.font = font + "px " + family;
        sheet.fillText(text, x, y);
      };
      const input = scene("silk");

      const study = make(1856, 728);
      study.scale(2, 2);
      study.fillStyle = "#fafbfc";
      study.fillRect(0, 0, 928, 364);
      for (const [i, title] of ["Glassloom Regular", "Air Glass", "Opaque"].entries()) {
        study.textAlign = "center";
        study.font = "18px " + family;
        study.fillStyle = "#202329";
        study.fillText(title, 224 + i * 272, 38);
      }
      const overlay = (dark, reg, air) => {
        const { surface, ink, mix } = palette(dark);
        const y = 56 + 144 * dark;
        study.fillStyle = "#525b68";
        study.font = "16px " + family;
        study.textAlign = "left";
        study.fillText(dark ? "Dark" : "Light", 24, y + 69);
        const v = dark ? "dark" : "light";
        const tone = themes[dark],
          accent = rgb(tone.accent);
        data[v].preview = ratio(rgb(tone["surface-hover"]), ink);
        data[v].marker = ratio(surface, accent);
        data[v].progress = ratio(rgb(tone.line), accent);
        data[v].check = ratio(rgb(tone["surface-soft"]), accent);
        data[v].bound = ratio(
          surface.map((c) => Math.round(c * mix + (dark ? 255 : 0) * (1 - mix))),
          ink,
        );
        for (let i = 0; i < 3; i++) {
          const x = 96 + i * 272,
            ctx = make(W, H);
          ctx.drawImage([reg.canvas, air.canvas, source.canvas][i], 0, 0);
          if (i === 1) Object.assign(data[v], applyFace(ctx, air.mask, dark));
          if (i === 2) applyFace(ctx, air.mask, dark, true);
          const b = ctx.getImageData(136, 108, 240, 40).data;
          let min = Infinity;
          for (let j = 0; j < b.length; j += 4) min = Math.min(min, ratio(b.slice(j, j + 3), ink));
          data[v][["raw", "air", "solid"][i]] = min;
          ctx.fillStyle = themes[dark].ink;
          Object.assign(ctx, face("action", 2));
          ctx.textAlign = "center";
          ctx.fillText("Exposure", 256, 128 + baselines.action[2]);
          study.save();
          study.beginPath();
          study.roundRect(x, y, 256, 128, 14);
          study.clip();
          study.drawImage(ctx.canvas, x, y, 256, 128);
          study.restore();
        }
      };
      for (let i = 0; i < 3; i++) {
        const x = 96 + i * 272;
        type(["Clear", "Regular", "Frosted"][i], x + 128, 38, 18, "#202329");
        for (const dark of [0, 1]) {
          const y = 56 + dark * 144;
          if (!i) type(dark ? "Dark" : "Light", 24, y + 69, 16, "#525b68", "left");
          const ref = await render(input, { strength: i * 0.5, dark, includeMask: i === 1 });
          sheet.save();
          sheet.beginPath();
          sheet.roundRect(x, y, 256, 128, 14);
          sheet.clip();
          sheet.drawImage(ref.canvas, x, y, 256, 128);
          sheet.restore();
          if (i === 1) {
            data[dark ? "dark" : "light"] = { center: ref.pixel(256, 128) };
            overlay(dark, ref, await render(input, { dark, finish: true, includeMask: true }));
          }
        }
      }
      out.material = sheet.canvas.toDataURL();
      out.labels = study.canvas.toDataURL();
      const test = make(1648, 680);
      test.scale(2, 2);
      test.fillStyle = "#fafbfc";
      test.fillRect(0, 0, 824, 340);
      for (let j = 0; j < 3; j++) {
        const x = [88, 128, 168][j],
          image = scene("split", x);
        test.fillStyle = "#525b68";
        test.font = "16px " + family;
        test.textAlign = "center";
        test.fillText(["−40 px", "Centred", "+40 px"][j], 148 + 264 * j, 36);
        for (let dark = 0; dark <= 1; dark++) {
          const r = await render(image, { dark });
          data[dark + "-" + x] = r.pixel(256, 128);
          test.save();
          test.beginPath();
          test.roundRect(20 + 264 * j, 52 + dark * 136, 256, 128, 12);
          test.clip();
          test.drawImage(r.canvas, 20 + 264 * j, 52 + dark * 136, 256, 128);
          test.restore();
        }
      }
      out.split = test.canvas.toDataURL();
      const grey = scene("grey");
      for (const dark of [0, 1]) {
        for (const finish of [false, true]) {
          const g = await render(grey, { dark, finish });
          data[(finish ? "finish-" : "grey-") + dark] = [75, 76, 77, 78, 80, 84, 128].map((y) =>
            g.pixel(256, y),
          );
        }
      }
      // The reference drawings use one contour and one light direction.
      const blend = (a, b, t) => a.map((n, i) => Math.round(n + (b[i] - n) * t));
      const mix = (a, b, t) => blend(rgb(a), rgb(b), t);
      const wash = 0.08;
      const press = (base, dark) =>
        base.map((v) => Math.max(0, Math.min(255, v + (dark ? 20 : -20))));
      const finishes = themes.map((colors, dark) => {
        const panel = mix(colors.surface, colors["surface-soft"], 0.5);
        const line = mix(colors["line-control"], colors.ink, 0.18);
        // A full black or white wash bounds every sample outside the decorative edge.
        const worst = blend(panel, Array(3).fill(dark ? 255 : 0), wash);
        data[dark ? "dark" : "light"].panel = {
          line: ratio(worst, line),
          label: ratio(worst, rgb(colors["ink-secondary"])),
          accent: ratio(worst, rgb(colors.accent)),
          pressedPrimary: ratio(press(rgb(colors.action), dark), rgb(colors["on-action"])),
          pressedSecondary: ratio(press(rgb(colors.surface), dark), rgb(colors.ink)),
        };
        return { panel, line };
      });
      // Matched pairs must keep the content, state and drawing coordinates.
      // Exclude paint colours so a palette change alone always passes.
      const traces = new Map();
      function drawingTools(ctx, colors, scale, pair, textScale = 1, profile = sizes) {
        const sizes = profile;
        const commands = pair ? [] : null;
        function verifyPair() {
          const trace = JSON.stringify(commands);
          if (!traces.has(pair)) traces.set(pair, trace);
          else {
            if (trace !== traces.get(pair))
              throw new Error("Theme changes geometry or state in " + pair);
            traces.delete(pair);
          }
        }
        const dark = Number(colors === themes[1]);
        const css = (channels) => "rgb(" + channels.join(",") + ")";
        const { panel, line } = finishes[dark];
        const boundary = css(line);
        const shadow = dark ? "#00000040" : "#14213724";
        function box(x, y, w, h, r, fill, stroke, lineWidth = 1) {
          commands?.push(["box", x, y, w, h, r, lineWidth]);
          ctx.beginPath();
          ctx.roundRect(x, y, w, h, r);
          if (fill) {
            ctx.fillStyle = fill;
            ctx.fill();
          }
          if (stroke) {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = lineWidth;
            ctx.stroke();
          }
        }
        function label(
          value,
          x,
          y,
          role = "action",
          fill = colors.ink,
          align = "center",
          baseline = role,
        ) {
          const factor = role === "title" ? sizes.title / (roles.title.size * 16) : 1;
          const line = y + Math.round(baselines[baseline][textScale] * factor);
          commands?.push(["label", value, x, line, role, align]);
          Object.assign(ctx, face(role, textScale * factor));
          ctx.textBaseline = "alphabetic";
          ctx.textAlign = align;
          ctx.fillStyle = fill;
          ctx.fillText(value, x, line);
        }
        function rule(x, y, x2, y2, stroke = colors.ink, lineWidth = 1.6) {
          commands?.push(["rule", x, y, x2, y2, lineWidth]);
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = stroke;
          ctx.lineWidth = lineWidth;
          ctx.stroke();
        }
        // Generate the perimeter from a fresh texture. Buttons use a constant
        // local backing, so a control in a popup cannot refract its neighbours.
        async function edge(x, y, w, h, r, face, role) {
          commands?.push([role, x, y, w, h, r]);
          const button = role === "button";
          const lens = role === "thumb";
          const alignment = 64 / scale;
          const width = Math.ceil((w + 16) / alignment) * alignment,
            height = h + 16;
          const layer = make(width * scale, height * scale);
          layer.fillStyle = css(face);
          layer.fillRect(0, 0, width * scale, height * scale);
          if (!button && role !== "menu") {
            const { e, f } = ctx.getTransform();
            layer.drawImage(ctx.canvas, (8 - x) * scale - e, (8 - y) * scale - f);
          }
          const frame = layer.getImageData(0, 0, width * scale, height * scale);
          // A single coarse colour sample, taken from the clean scene, gives
          // the panel a cast without repeating the picture beneath the text.
          let ambient = null;
          if (role === "dialog" || role === "panel") {
            const swatches = make(4, 4);
            swatches.imageSmoothingQuality = "high";
            swatches.drawImage(layer.canvas, 0, 0, 4, 4);
            layer.drawImage(swatches.canvas, 0, 0, width * scale, height * scale);
            ambient = layer.getImageData(0, 0, width * scale, height * scale).data;
          }
          const ref = await render(frame.data, {
            dark,
            width,
            height,
            w,
            h,
            x: 8 + w / 2,
            y: 8 + h / 2,
            radius: r,
            button,
            scale,
            finish: !lens,
            includeMask: true,
            bend: lens ? -3 : 45,
            strength: lens ? 0 : 0.5,
          });
          const image = ref.canvas
            .getContext("2d")
            .getImageData(0, 0, width * scale, height * scale);
          const pixels = image.data;
          for (let i = 0; i < pixels.length; i += 4) {
            const coverage = ref.mask[i + 1];
            pixels[i + 3] = coverage;
            if (!coverage) continue;
            const crest = 1 - ref.mask[i] / 255,
              shoulder = 1 - ref.mask[i + 2] / 255;
            const amount = lens ? 0.8 : button ? 0.55 * crest : 0.74 * crest + 0.26 * shoulder;
            for (let k = 0; k < 3; k++) {
              const v = ambient
                ? Math.round(face[k] * (1 - wash) + wash * ambient[i + k])
                : face[k];
              pixels[i + k] = Math.round(v + amount * (pixels[i + k] - v));
            }
          }
          layer.putImageData(image, 0, 0);
          return () => ctx.drawImage(layer.canvas, x - 8, y - 8, width, height);
        }
        async function button(x, y, w, h, primary = false, pressed = false) {
          commands?.push(["action", primary, pressed]);
          const base = primary ? rgb(colors.action) : rgb(colors.surface);
          const face = pressed ? press(base, dark) : base;
          const radius = Math.min(w, h) / 2;
          const draw = await edge(x, y, w, h, radius, face, "button");
          ctx.save();
          ctx.shadowColor = shadow;
          ctx.shadowBlur = scale * (pressed ? 2 : 6);
          ctx.shadowOffsetY = scale * (pressed ? 1 : 2);
          draw();
          ctx.restore();
          if (!primary)
            box(
              x + 0.5,
              y + 0.5,
              w - 1,
              h - 1,
              radius - 0.5,
              null,
              dark ? "#eef6ff36" : "#24345030",
            );
        }
        async function actions(x, y, w, h, verb, held, stacked = false) {
          const half = stacked ? w : (w - 12) / 2;
          await button(x, y, half, h, false, held === "secondary");
          label("Cancel", x + half / 2, y + h / 2);
          const lastY = stacked ? y + h + 12 : y;
          await button(x + w - half, lastY, half, h, true, held === "primary");
          label(verb, x + w - half / 2, lastY + h / 2, "action", colors["on-action"]);
        }
        async function raised(
          x,
          y,
          w,
          h,
          role,
          radius = role === "menu" ? sizes.popup : sizes[role],
        ) {
          // Contact and diffuse shadows from the Air elevation table.
          const draw = await edge(x, y, w, h, radius, panel, role);
          const shadows = {
            panel: [
              [2, 6, "#18223404", "#00000012"],
              [12, 32, "#18223408", "#00000020"],
            ],
            menu: [
              [2, 4, "#10182806", "#00000020"],
              [12, 32, "#10182814", "#00000040"],
            ],
            dialog: [
              [2, 8, "#10182808", "#00000024"],
              [24, 64, "#10182824", "#00000060"],
            ],
          };
          ctx.save();
          for (const [offset, blur, lightInk, darkInk] of shadows[role]) {
            ctx.shadowColor = dark ? darkInk : lightInk;
            ctx.shadowBlur = scale * blur;
            ctx.shadowOffsetY = scale * offset;
            draw();
          }
          ctx.restore();
        }
        // A recessed face has the opposite falloff. Keep the centre and the
        // required contour opaque. Focus replaces that contour in place.
        function well(x, y, w, h, { focus = false, group = false } = {}) {
          const radius = group ? h / 2 : Math.min(sizes.field, h / 2);
          const fill = ctx.createLinearGradient(0, y, 0, y + h);
          fill.addColorStop(0, colors.line);
          fill.addColorStop(Math.min(0.5, 5 / h), group ? colors["surface-soft"] : colors.surface);
          fill.addColorStop(1, group ? colors["surface-soft"] : colors.surface);
          const b = focus ? 2 : 1;
          box(
            x + b / 2,
            y + b / 2,
            w - b,
            h - b,
            radius - b / 2,
            fill,
            focus ? colors.accent : group ? colors.line : boundary,
            b,
          );
        }
        async function thumb(
          cx,
          cy,
          { width = sizes.thumb, fill = colors.surface, outline = colors.accent } = {},
        ) {
          const r = sizes.thumb / 2;
          const contour = (face) =>
            box(
              cx - width / 2 + 0.75,
              cy - r + 0.75,
              width - 1.5,
              sizes.thumb - 1.5,
              r - 0.75,
              face,
              outline,
              1.5,
            );
          if (width > sizes.thumb) {
            const draw = await edge(
              cx - width / 2,
              cy - r,
              width,
              sizes.thumb,
              r,
              rgb(fill),
              "thumb",
            );
            draw();
            contour(null);
            return;
          }
          const face = ctx.createLinearGradient(0, cy - r, 0, cy + r);
          face.addColorStop(0, css(mix(fill, "rgb(255,255,255)", 0.42)));
          face.addColorStop(0.2, fill);
          face.addColorStop(0.68, fill);
          face.addColorStop(1, css(mix(fill, outline, 0.24)));
          ctx.save();
          ctx.shadowColor = shadow;
          ctx.shadowBlur = 4 * scale;
          ctx.shadowOffsetY = 1.5 * scale;
          contour(face);
          ctx.restore();
        }
        async function toggle(x, y, on) {
          const track = on ? colors.accent : colors["surface-soft"];
          const { switchWidth: w, switchHeight: h } = sizes;
          const recess = ctx.createLinearGradient(0, y, 0, y + 5);
          recess.addColorStop(0, css(mix(track, boundary, 0.28)));
          recess.addColorStop(1, track);
          box(x + 0.5, y + 0.5, w - 1, h - 1, (h - 1) / 2, recess, on ? track : boundary);
          await thumb(x + (on ? w - h / 2 : h / 2), y + h / 2, {
            fill: on ? colors.surface : colors["ink-secondary"],
            outline: on ? colors.surface : colors["ink-secondary"],
          });
        }
        function marker(x, y) {
          box(
            x - sizes.marker / 2,
            y - (sizes.markerGap ?? sizes.inset) - sizes.markerThickness,
            sizes.marker,
            sizes.markerThickness,
            sizes.markerThickness / 2,
            colors.accent,
          );
        }
        function choice(cx, cy, kind, selected) {
          const radio = kind === "radio",
            accent = colors.accent;
          const r = (sizes.choice - 1) / 2;
          box(
            cx - r,
            cy - r,
            r * 2,
            r * 2,
            radio ? r : sizes.check - 0.5,
            selected ? accent : colors.surface,
            selected ? accent : boundary,
          );
          if (!selected) return;
          if (radio) box(cx - 5, cy - 5, 10, 10, 5, colors.surface);
          else if (selected === "mixed") {
            const half = Math.floor(sizes.choice / 4);
            box(cx - half, cy - 1, half * 2, 2, 1, colors.surface);
          } else {
            rule(cx - 6, cy, cx - 2, cy + 4, colors.surface, 2);
            rule(cx - 2, cy + 4, cx + 6, cy - 4, colors.surface, 2);
          }
        }
        function metadata(x, y, state = true) {
          choice(x + sizes.choice / 2, y, "checkbox", state);
          label("Keep metadata", x + sizes.choice + sizes.choiceGap, y, "body", colors.ink, "left");
        }
        async function previewSwitch(x, y, w, on = true) {
          label("Preview", x, y, "body", colors.ink, "left");
          await toggle(x + w - sizes.switchWidth, y - sizes.switchHeight / 2, on);
        }
        async function range(x, y, w, fraction, origin = 0, moving = false) {
          const h = sizes.track;
          const from = x + w * origin,
            to = x + w * fraction;
          box(x, y - h / 2, w, h, h / 2, boundary);
          box(Math.min(from, to), y - h / 2, Math.abs(to - from), h, h / 2, colors.accent);
          if (origin) rule(from, y - h / 2 - 2, from, y + h / 2 + 2, colors.ink, 1);
          await thumb(to, y, { width: moving ? sizes.travelling : sizes.thumb });
        }
        function progress(x, cy, width, fraction, outlined = true) {
          const h = sizes.progress;
          box(x, cy - h / 2, width, h, h / 2, colors.line);
          if (outlined)
            box(x + 0.5, cy - (h - 1) / 2, width - 1, h - 1, (h - 1) / 2, null, boundary);
          // Clip the original cap at the true value. Short fills need no minimum.
          ctx.save();
          ctx.beginPath();
          ctx.rect(x, cy - h / 2, width * fraction, h);
          ctx.clip();
          box(x, cy - h / 2, Math.max(h, width * fraction), h, h / 2, colors.accent);
          ctx.restore();
        }
        async function selection(x, y, w, h) {
          await button(x, y, w, h);
          marker(x + w / 2, y + h);
        }
        async function segments(x, y, w, names, current, h = sizes.normal, pad = sizes.inset) {
          const { inset, gap } = sizes;
          well(x, y, w, h + 2 * pad, { group: true });
          const pitch = (w - 2 * inset + gap) / names.length;
          for (const [i, name] of names.entries()) {
            const start = x + inset + Math.round(pitch * i);
            const end = x + inset + Math.round(pitch * (i + 1)) - gap;
            if (i === current) await selection(start, y + pad, end - start, h);
            label(name, (start + end) / 2, y + pad + h / 2);
          }
        }
        async function dialogTitle(name, x, cy, closeX) {
          const lines = name.split("\n");
          const lineHeight = sizes.title * textScale * roles.title.leading;
          for (const [i, line] of lines.entries())
            label(line, x, cy + i * lineHeight, "title", colors.ink, "center");
          const { cornerFace: face } = sizes;
          await button(closeX - face / 2, cy - face / 2, face, face);
          for (const s of [-1, 1])
            rule(closeX - 6, cy + s * 6, closeX + 6, cy - s * 6, colors.ink, 1.8);
        }
        return {
          verifyPair,
          box,
          label,
          rule,
          actions,
          raised,
          button,
          well,
          thumb,
          metadata,
          previewSwitch,
          selection,
          choice,
          range,
          progress,
          segments,
          dialogTitle,
        };
      }
      async function pressStudy() {
        const plate = make(936 * 2, 152 * 2);
        plate.scale(2, 2);
        for (const [index, colors] of themes.entries()) {
          const top = index * 76;
          const { box, actions } = drawingTools(plate, colors, 2);
          box(0, top, 936, 76, 0, colors["surface-soft"]);
          for (const [i, held] of ["rest", "secondary", "primary"].entries())
            await actions(24 + i * 312, top + 18, 264, 40, "Apply", held);
        }
        return plate.canvas.toDataURL();
      }
      async function proportionStudy(adaptive = false) {
        // Freeze the previous study for a like-for-like comparison. Both
        // columns have the same text, row centres, field and selection.
        const previous = {
          ...sizes,
          marker: 16,
          markerThickness: 2,
          choice: 18,
          track: 4,
          progress: 6,
          thumb: 18,
          switchWidth: 40,
          switchHeight: 24,
        };
        const profiles = adaptive
          ? [layouts.small, layouts.portrait, layouts.tablet, layouts.desktop].map((p) => p.scale)
          : [previous, sizes];
        const height = adaptive ? 412 : 352;
        const plate = make(profiles.length * 720, height * 4);
        for (const [index, colors] of themes.entries()) {
          for (const [column, profile] of profiles.entries()) {
            const ctx = make(360 * 2, height * 2);
            ctx.scale(2, 2);
            ctx.lineCap = "round";
            const {
              box,
              label,
              rule,
              well,
              metadata,
              previewSwitch,
              segments,
              range,
              progress,
              verifyPair,
              actions,
            } = drawingTools(ctx, colors, 2, "proportions" + column, 1, profile);
            const text = (s, y, role = "body") => label(s, 24, y, role, colors.ink, "left");
            box(0, 0, 360, height, 0, colors.surface);
            if (column) rule(0.5, 24, 0.5, height - 24, colors.line, 1);
            if (adaptive) text(profile.name, 29, "title");
            else text(column ? "Revised" : "Previous", 29, "action");
            const group = adaptive ? profile.bar : 52;
            const selected = adaptive ? profile.segment : sizes.touch;
            const field = adaptive ? profile.numberFace : sizes.touch;
            const editable = profile.name === "Pointer" ? "body" : "editable";
            await segments(
              24,
              78 - group / 2,
              312,
              ["JPEG", "WebP", "PNG"],
              0,
              selected,
              (group - selected) / 2,
            );
            text("Quality", 142);
            well(244, 142 - field / 2, 68, field);
            label("85", 300, 142, editable, colors.ink, "right");
            label("%", 320, 142, "note", colors["ink-secondary"], "left", editable);
            const travel = adaptive ? profile.travelling : 28;
            await range(24 + travel / 2, 190, 312 - travel, 0.85);
            metadata(24, 242, "mixed");
            await previewSwitch(220, 242, 116);
            text("Preparing images", 296);
            label("3 of 5", 336, 296, "body", colors["ink-secondary"], "right");
            progress(24, 324, 312, 3 / 5, adaptive || column === 1);
            if (adaptive)
              await actions(24, 366 - profile.actionFace / 2, 312, profile.actionFace, "Download");
            verifyPair();
            plate.drawImage(ctx.canvas, column * 720, index * height * 2);
          }
        }
        return plate.canvas.toDataURL();
      }
      // Independent 320px-wide samples on solid surfaces.
      async function detailStudy() {
        const result = make(960 * 2, 312 * 2);
        for (const [index, colors] of themes.entries()) {
          const ctx = make(960 * 2, 156 * 2);
          ctx.scale(2, 2);
          ctx.lineCap = "round";
          const {
            box,
            rule,
            label,
            well,
            range,
            metadata,
            previewSwitch,
            button,
            progress,
            verifyPair,
          } = drawingTools(ctx, colors, 2, "details");
          const left = (text, x, y, role = "label") => label(text, x, y, role, colors.ink, "left");
          box(0, 0, 960, 156, 0, colors.surface);
          for (const x of [320, 640]) rule(x + 0.5, 24, x + 0.5, 132, colors.line, 1);
          left("File name", 24, 33);
          well(24, 54, 272, 44, { focus: true });
          label("Alpine/Lake", 38, 76, "editable", colors.ink, "left");
          label(".jpg", 282, 76, "note", colors["ink-secondary"], "right", "editable");
          box(24, 113, 14, 14, 7, null, colors.danger, 1.5);
          rule(31, 116.5, 31, 120.5, colors.danger);
          box(30, 122.4, 2, 2, 1, colors.danger);
          label("Remove the slash from the name.", 46, 120, "note", colors.danger, "left");
          metadata(344, 33, "mixed");
          await previewSwitch(500, 33, 116, false);
          label("Quality", 344, 82, "body", colors.ink, "left", "editable");
          well(520, 60, 68, 44);
          label("85", 576, 82, "editable", colors.ink, "right");
          label("%", 596, 82, "note", colors["ink-secondary"], "left", "editable");
          await range(358, 130, 244, 0.85, 0, true);
          left("Preparing images", 664, 33, "body");
          label("3 of 5", 936, 33, "body", colors["ink-secondary"], "right");
          progress(664, 60, 272, 3 / 5);
          label("Cancel", 754, 110);
          await button(816, 88, 120, 44);
          label("Pause", 876, 110);
          verifyPair();
          result.drawImage(ctx.canvas, 0, index * 312);
        }
        return result.canvas.toDataURL();
      }
      // Matched layouts show which parts can change during interaction.
      async function familyStudy() {
        const plate = make(976 * 2, 544 * 2);
        for (const dark of [0, 1]) {
          const ctx = make(480 * 2, 544 * 2);
          const colors = themes[dark];
          const {
            label,
            rule,
            box,
            raised,
            actions,
            well,
            metadata,
            previewSwitch,
            choice,
            verifyPair,
            range,
            segments,
            dialogTitle,
          } = drawingTools(ctx, colors, 2, "family");
          ctx.scale(2, 2);
          ctx.lineCap = "round";
          ctx.drawImage(art, -168, 0, 816, 544);
          box(0, 0, 480, 544, 0, colors.scrim);
          ctx.translate(48, 32);
          const radius = 24 + sizes.cornerFace / 2;
          await raised(0, 0, 384, 480, "dialog", radius);
          const left = (text, x, y, role = "label") => label(text, x, y, role, colors.ink, "left");
          await dialogTitle("Export options", 192, radius, 384 - radius);
          left("File name", 24, 88);
          well(24, 106, 336, 40);
          left("Alpine lake", 38, 126, "body");
          label(".jpg", 346, 126, "note", colors["ink-secondary"], "right", "body");
          await segments(24, 166, 336, ["JPEG", "WebP", "PNG"], 0);
          left("Quality", 24, 242, "body");
          well(264, 226, 68, 32);
          label("85", 320, 242, "body", colors.ink, "right");
          label("%", 340, 242, "note", colors["ink-secondary"], "left", "body");
          await range(38, 278, 308, 0.85);
          left("Size", 24, 314, "body");
          for (const [i, name] of ["Original", "Half"].entries()) {
            choice(179 + 107 * i, 314, "radio", !i);
            left(name, 202 + 107 * i, 314, "body");
          }
          metadata(24, 366);
          await previewSwitch(244, 366, 116);
          rule(24, 402.5, 360, 402.5, colors.line, 1);
          await actions(24, 416, 336, 40, "Download");
          verifyPair();
          plate.drawImage(ctx.canvas, dark * 992, 0);
        }
        return plate.canvas.toDataURL("image/webp", 0.97);
      }
      // Draw the same draft at the actual viewport size before taking a crop.
      async function exportScene(plan, dark, state = "rest", scale = 2) {
        const {
          width,
          height,
          frame,
          viewport,
          preview,
          format,
          quality,
          slider,
          toggle: setting,
          cancel,
          download,
        } = plan;
        const sizes = plan.scale;
        const enlarged = plan.textScale === 2;
        if (!enlarged && viewport.h < plan.bodyHeight)
          throw new Error("A still image must expose all settings");
        const colors = themes[dark];
        const ctx = make(width * scale, height * scale);
        const pair =
          scale === 1 ? width + "×" + height : plan === layouts.landscape ? "landscape" : null;
        const {
          box,
          rule,
          label,
          actions,
          raised,
          well,
          range,
          metadata,
          previewSwitch,
          dialogTitle,
          verifyPair,
        } = drawingTools(ctx, colors, scale, pair, plan.textScale, sizes);
        ctx.scale(scale, scale);
        ctx.lineCap = "round";
        const artWidth = Math.max(width, height * 1.5);
        ctx.drawImage(
          art,
          (width - artWidth) / 2,
          (height - artWidth / 1.5) / 2,
          artWidth,
          artWidth / 1.5,
        );
        box(0, 0, width, height, 0, colors.scrim);
        ctx.translate(frame.x, frame.y);
        await raised(
          0,
          0,
          frame.w,
          frame.h + (plan.sheet ? plan.radius : 0),
          "dialog",
          plan.radius,
        );
        await dialogTitle(
          enlarged ? "Export\nimage" : "Export image",
          viewport.x + viewport.w / 2,
          plan.radius,
          plan.dismiss.x + plan.dismiss.w / 2,
        );
        ctx.save();
        if (enlarged) {
          ctx.beginPath();
          ctx.rect(0, viewport.y, width, viewport.h);
          ctx.clip();
          if (state === "end") ctx.translate(0, viewport.h - plan.bodyHeight);
        }
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(preview.x, preview.y, preview.w, preview.h, sizes.row);
        ctx.clip();
        ctx.drawImage(art, preview.x, preview.y, preview.w, preview.h);
        ctx.restore();
        const nameX = plan.inline ? preview.x : preview.x + preview.w + 12;
        const nameY = enlarged
          ? preview.y + 21
          : plan.inline
            ? preview.y + preview.h + 22
            : preview.y + preview.h / 2 - 11;
        label("Alpine lake", nameX, nameY, "body", colors.ink, "left");
        if (enlarged) {
          label("1800 ×", nameX, nameY + 44, "note", colors["ink-secondary"], "left");
          label("1200 px", nameX, nameY + 83, "note", colors["ink-secondary"], "left");
        } else label("1800 × 1200 px", nameX, nameY + 22, "note", colors["ink-secondary"], "left");
        const { x, y, w, h } = format;
        label("Format", x, y - (enlarged ? 30 : 18), "label", colors.ink, "left");
        const fieldFace = enlarged ? h : sizes.fieldFace;
        well(x, y + (h - fieldFace) / 2, w, fieldFace, { focus: state === "focus" });
        const cy = y + h / 2;
        label("JPEG", x + 12, cy, plan.editable, colors.ink, "left");
        const rise = ((state === "open" ? -1 : 1) * sizes.chevron) / 8;
        for (const s of [-1, 1])
          rule(x + w - 22 + (sizes.chevron / 4) * s, cy - rise, x + w - 22, cy + rise);
        const qy = quality.y + quality.h / 2;
        label("Quality", x, qy, "body", colors.ink, "left", plan.editable);
        const numberFace = enlarged ? quality.h : sizes.numberFace;
        well(quality.x, qy - numberFace / 2, quality.w - plan.suffix, numberFace);
        label("85", x + w - plan.suffix - 12, qy, plan.editable, colors.ink, "right");
        label(
          "%",
          x + w - plan.suffix + 8,
          qy,
          "note",
          colors["ink-secondary"],
          "left",
          plan.editable,
        );
        await range(
          slider.x + sizes.travelling / 2,
          slider.y + slider.h / 2,
          slider.w - sizes.travelling,
          0.85,
        );
        metadata(plan.metadata.x, plan.metadata.y + plan.metadata.h / 2);
        await previewSwitch(setting.x, setting.y + setting.h / 2, setting.w);
        ctx.restore();
        const actionFace = enlarged ? cancel.h : sizes.actionFace;
        await actions(
          cancel.x,
          cancel.y + (cancel.h - actionFace) / 2,
          download.x + download.w - cancel.x,
          actionFace,
          "Download",
          undefined,
          plan.stacked,
        );
        if (state === "open") {
          const top = y + h + 8;
          const pad = sizes.popup - sizes.row;
          await raised(x, top, w, 3 * h + 2 * pad, "menu");
          box(x + pad, top + pad, w - 2 * pad, h, sizes.row, colors["surface-soft"]);
          const tick = x + w - 28,
            ty = top + pad + h / 2;
          rule(tick - 6, ty, tick - 2, ty + 4, colors.accent, 2);
          rule(tick - 2, ty + 4, tick + 6, ty - 4, colors.accent, 2);
          box(
            x + pad + 1,
            top + pad + 1 + h,
            w - 2 * (pad + 1),
            h - 2,
            sizes.row - 1,
            null,
            colors.accent,
            2,
          );
          for (const [i, name] of ["JPEG", "WebP", "PNG"].entries())
            label(name, x + 20, ty + i * h, "body", colors.ink, "left");
        }
        if (pair) verifyPair();
        return ctx.canvas;
      }
      async function exportStudies() {
        const { desktop, small, portrait, tablet, landscape } = layouts;
        // Same narrow sheet, then both ends of its scrolling body at 200% text.
        const { normal, enlarged } = layouts.reading;
        const fold = enlarged.viewport.y + enlarged.viewport.h;
        if (
          fold < enlarged.format.y + enlarged.format.h ||
          fold > enlarged.quality.y ||
          enlarged.viewport.y + enlarged.bodyHeight - enlarged.viewport.h > enlarged.quality.y
        )
          throw new Error("The two text samples must show every field in full");
        const reading = make((normal.width * 3 + 32) * 2, normal.height * 2);
        reading.drawImage(await exportScene(normal, 0), 0, 0);
        for (const [i, state] of ["start", "end"].entries())
          reading.drawImage(
            await exportScene(enlarged, 1, state),
            (i + 1) * (normal.width + 16) * 2,
            0,
          );
        out.typography = reading.canvas.toDataURL("image/webp", 0.98);
        const picker = make(992 * 2, 568 * 2);
        const open = await exportScene(desktop, 0, "open");
        picker.drawImage(open, 656 - desktop.width, 568 - desktop.height);
        picker.drawImage(await exportScene(small, 0, "focus"), 672 * 2, 0);
        out.export = picker.canvas.toDataURL("image/webp", 0.95);

        const devices = make((portrait.width + 16 + tablet.width) * 2, portrait.height * 2);
        devices.drawImage(await exportScene(portrait, 1), 0, 0);
        devices.drawImage(
          await exportScene(tablet, 1),
          (portrait.width + 16) * 2,
          portrait.height - tablet.height,
        );
        out.touch = devices.canvas.toDataURL("image/webp", 0.95);

        const short = make((landscape.width * 2 + 16) * 2, landscape.height * 2);
        for (const dark of [0, 1])
          short.drawImage(await exportScene(landscape, dark), dark * (landscape.width + 16) * 2, 0);
        out.landscape = short.canvas.toDataURL("image/webp", 0.96);

        // Fit complete images only after drawing each one at its inspection size.
        const grid = make(1680, 320 * Math.ceil(layouts.profiles.length / 2));
        grid.fillStyle = themes[0]["surface-soft"];
        grid.fillRect(0, 0, grid.canvas.width, grid.canvas.height);
        grid.imageSmoothingQuality = "high";
        grid.fillStyle = themes[0].ink;
        grid.font = "500 18px " + family;
        grid.textAlign = "center";
        for (const [index, plan] of layouts.profiles.entries()) {
          const { width, height } = plan;
          const ratio = Math.min(396 / width, 248 / height);
          const col = (index % 2) * 840,
            row = Math.floor(index / 2) * 320;
          grid.fillText(
            width + " × " + height + "   ·   " + (plan.coarse ? "Touch" : "Fine pointer"),
            col + 420,
            row + 32,
          );
          for (const dark of [0, 1]) {
            const scene = await exportScene(plan, dark, "rest", 1);
            const x = col + 420 + (dark ? 8 : -8 - width * ratio);
            grid.drawImage(
              scene,
              x,
              row + 176 - (height * ratio) / 2,
              width * ratio,
              height * ratio,
            );
          }
        }
        out.viewports = grid.canvas.toDataURL("image/webp", 0.94);
      }
      async function composeScenes() {
        data.controls = [];
        async function sceneAt(scale, dark, compact) {
          const [width, height] = compact ? [320, 160] : [1024, 544];
          const ctx = make(width * scale, height * scale);
          const colors = themes[dark];
          const {
            box,
            label,
            rule,
            actions,
            raised,
            selection,
            previewSwitch,
            well,
            segments,
            range,
          } = drawingTools(ctx, colors, scale, undefined, 1, compact ? layouts.small.scale : sizes);
          ctx.scale(scale, scale);
          ctx.drawImage(art, 0, compact ? -46 : -60, width, (width * 2) / 3);
          const pixels = ctx.getImageData(0, 0, width * scale, height * scale).data;
          async function surface(left, top, w, h, regions) {
            const glass = await render(pixels, {
              finish: true,
              width,
              height,
              scale,
              dark,
              w,
              h,
              x: left + w / 2,
              y: top + h / 2,
              includeMask: true,
            });
            const layer = glass.canvas.getContext("2d");
            const finish = applyFace(layer, glass.mask, dark);
            // Preserve the outer antialiased edge without overwriting the other group.
            const x = (left - 2) * scale,
              y = (top - 2) * scale;
            ctx.putImageData(layer.getImageData(x, y, (w + 4) * scale, (h + 4) * scale), x, y);
            let minimum = Infinity;
            for (const [centre, span] of regions) {
              const a = (left + centre - span / 2) * scale,
                b = (top + h / 2 - 10) * scale;
              const region = layer.getImageData(a, b, span * scale, 20 * scale).data;
              const { ink } = palette(dark);
              for (let j = 0; j < region.length; j += 4) {
                const index = j / 4;
                const p =
                  (b + Math.floor(index / (span * scale))) * width * scale +
                  a +
                  (index % (span * scale));
                if (glass.mask[p * 4] !== 255)
                  throw new Error("Foreground crosses the reflective edge");
                minimum = Math.min(minimum, ratio(region.subarray(j, j + 3), ink));
              }
            }
            data.controls.push({ scale, dark, w, h, minimum, ...finish });
          }
          if (!compact) {
            await surface(24, 24, 208, 48, [
              [24, 20],
              [72, 20],
              [128, 44],
              [184, 20],
            ]);
            ctx.lineCap = "round";
            box(41, 41, 14, 14, 2, null, colors.ink, 1.6);
            rule(48, 41, 48, 55);
            rule(72.5, 40, 72.5, 56, colors["line-control"], 1);
            for (const x of [96, 208]) rule(x - 6, 48, x + 6, 48);
            rule(208, 42, 208, 54);
            label("100%", 152, 48, "body");
          }

          const options = ["None", "Vivid", "Warm", "Cool", "Mono"];
          const profile = compact ? layouts.small.scale : sizes;
          const widths = options.map(() => profile.preset);
          const target = profile.segment;
          let groupWidth = profile.inset;
          const cells = widths.map((cell) => {
            const centre = groupWidth + cell / 2;
            groupWidth += cell + sizes.gap;
            return [centre, compact ? cell - 10 : 52];
          });
          groupWidth += profile.inset - sizes.gap;
          const left = compact ? (width - groupWidth) / 2 : 24;
          const top = height - (compact ? 16 : 24) - profile.bar;
          await surface(left, top, groupWidth, profile.bar, cells);
          if (scale === 2 && !compact && !dark) {
            await presets("rest");
            await inspector();
            out.editor = ctx.canvas.toDataURL("image/webp", 0.95);
          }
          if (scale === 2 && compact && dark) {
            // Keep the backdrop identical across the three states.
            const backing = ctx.getImageData(0, 0, width * scale, height * scale);
            const gap = 16 * scale;
            const states = make(3 * ctx.canvas.width + 2 * gap, ctx.canvas.height);
            for (const [i, state] of ["rest", "preview", "focus"].entries()) {
              ctx.putImageData(backing, 0, 0);
              await presets(state);
              states.drawImage(ctx.canvas, i * (ctx.canvas.width + gap), 0);
            }
            out.states = states.canvas.toDataURL();
          }

          async function presets(state) {
            const active = state === "focus" ? 2 : 1;
            for (const [i, option] of options.entries()) {
              const cell = widths[i],
                [centre, span] = cells[i];
              const x = left + centre - cell / 2,
                y = top + (profile.bar - target) / 2;
              if (state === "focus" && i === active) {
                box(x - 6, y - 6, cell + 12, target + 12, target / 2 + 6, colors.surface);
                box(x - 4, y - 4, cell + 8, target + 8, target / 2 + 4, null, colors.accent, 2);
              }
              if (i === active) {
                await selection(x, y, cell, target);
              } else if (state === "preview" && i === 2) {
                box(x, y, cell, target, target / 2, colors["surface-hover"]);
              }
              label(option, left + centre, y + target / 2);
              const m = ctx.measureText(option);
              if (
                Math.max(m.width, 2 * m.actualBoundingBoxLeft, 2 * m.actualBoundingBoxRight) >
                  span ||
                m.actualBoundingBoxAscent - baselines.action[1] > 10 ||
                m.actualBoundingBoxDescent + baselines.action[1] > 10
              )
                throw new Error("Unmeasured label pixels for " + option + " in " + span);
            }
          }

          async function inspector() {
            ctx.save();
            ctx.translate(696, 72);
            await raised(0, 0, 304, 400, "panel");
            label("Adjust", 24, 38, "title", colors.ink, "left");
            label("Reset", 280, 38, "action", colors["ink-secondary"], "right");
            await segments(24, 66, 256, ["Light", "Color"], 0);
            const measure = async (title, y, value, unit, amount) => {
              label(title, 24, y, "body", colors.ink, "left");
              well(172, y - 16, 80, 32);
              label(value, 242, y, "body", colors.ink, "right");
              label(unit, 260, y, "note", colors["ink-secondary"], "left", "body");
              await range(38, y + 36, 228, (amount + 1) / 2, 0.5);
            };
            await measure("Exposure", 146, "−0.6", "EV", -0.3);
            await measure("Contrast", 226, "24", "%", 0.24);
            await previewSwitch(24, 306, 256);
            await actions(24, 340, 256, 40, "Apply");
            ctx.restore();
          }
        }
        for (const scale of [1, 2]) {
          for (const dark of [0, 1]) {
            await sceneAt(scale, dark, false);
            await sceneAt(scale, dark, true);
          }
        }
      }
      const art = new Image();
      art.src = "data:image/webp;base64," + illustration;
      await art.decode();
      out.details = await detailStudy();
      out.proportions = await proportionStudy();
      out.scales = await proportionStudy(true);
      out.press = await pressStudy();
      out.family = await familyStudy();
      await exportStudies();
      await composeScenes();
      if (traces.size) throw new Error("Missing paired figure");
      const error = await d.popErrorScope();
      if (error) throw new Error(error.message);
      data.adapter = adapter.info.vendor + " " + adapter.info.architecture;
      d.destroy();
      return out;
    },
    {
      glass,
      copy,
      illustration: illustration.toString("base64"),
      calibrate,
      sizes,
      roles,
      typography,
      layouts: {
        reading: {
          normal: exportLayout(320, 614),
          enlarged: exportLayout(320, 614, { large: true }),
        },
        profiles: inspectionSizes(contract).map(([w, h]) =>
          exportLayout(w, h, { coarse: w <= 1024 }),
        ),
        desktop: exportLayout(1280, 720, { coarse: false }),
        small: exportLayout(320, 568),
        portrait: exportLayout(375, 812),
        tablet: exportLayout(1024, 768),
        landscape: exportLayout(536, 320),
      },
    },
  );
  if (!calibrate) verifyPlates(data);
  await mkdir(output, { recursive: true });
  for (const [key, uri] of Object.entries(plates)) {
    const extension = uri.startsWith("data:image/webp;") ? ".webp" : ".png";
    await writeFile(resolve(output, key + extension), Buffer.from(uri.split(",")[1], "base64"));
  }
  console.log(JSON.stringify({ chromium: browser.version(), ...data }, null, 2));
} finally {
  await browser.close();
}

function verifyPlates(data) {
  for (const [index, mode] of ["light", "dark"].entries()) {
    const panel = data[mode].panel;
    assert(
      Math.min(panel.line, panel.accent) >= 3,
      "Panel boundary or indicator contrast in " + mode,
    );
    assert(
      Math.min(panel.label, panel.pressedPrimary, panel.pressedSecondary) >= 4.5,
      "Panel text contrast in " + mode,
    );
    const [left, mid, right] = [88, 128, 168].map((x) => data[index + "-" + x][0]);
    assert(left > mid && mid > right, "The face must follow the moving colour boundary");
    const samples = data["grey-" + index];
    assert(samples[1][0] > samples[2][0] && samples[2][0] > samples.at(-1)[0], "Missing crest");
    const finish = data["finish-" + index];
    assert(finish[1][0] > finish[2][0] && finish[2][0] > finish.at(-1)[0], "Missing Air crest");
    assert.deepEqual(finish.at(-1), samples.at(-1), "The finish must preserve neutral grey");
    assert(
      data[mode].marker >= 3 && data[mode].check >= 3 && data[mode].progress >= 3,
      "Insufficient indicator contrast in " + mode,
    );
    assert(
      data[mode].air >= 4.5 &&
        data[mode].solid >= 4.5 &&
        data[mode].bound >= 4.5 &&
        data[mode].preview >= 4.5,
      "Insufficient text contrast in " + mode,
    );
  }
  assert.equal(data.controls.length, 12, "Expected three groups in both themes at both scales");
  for (const { minimum } of data.controls)
    assert(
      Number.isFinite(minimum) && minimum >= 4.5,
      "Insufficient ink contrast in floating tools",
    );
}
