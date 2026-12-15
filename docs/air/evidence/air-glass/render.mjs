// Offline study only. See design/air/glass-rendering.md for the revision and fixtures.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";

const [source, output] = process.argv.slice(2);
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
  "00ee5f4a13f77986157ffdfa34b7d1aa6165187c769822fbfc92f51c0e2d65dc",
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
  const { data, ...plates } = await page.evaluate(
    async ({ glass, copy, illustration }) => {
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
        // Mirror the 24-float uniform in ports/linux/renderer/liquid_glass.rs. Negative spacing selects continuous corners.
        const params = d.createBuffer({ size: 96, usage: buff.UNIFORM | buff.COPY_DST });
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
          0,
          Number(button),
          0,
          0,
          0,
        ]);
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
      // Use the same foreground and surface colours as the Air baseline.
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
      function applyFace(ctx, mask, dark, opaque = false) {
        const { mix, surface } = palette(dark);
        const frame = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
        for (let j = 0; j < mask.length; j += 4) {
          const alpha = opaque ? mask[j + 1] / 255 : (mix * mask[j]) / 255;
          if (!alpha) continue;
          for (let k = 0; k < 3; k++)
            frame.data[j + k] = Math.round(frame.data[j + k] * (1 - alpha) + surface[k] * alpha);
        }
        ctx.putImageData(frame, 0, 0);
      }
      const data = {},
        out = { data };
      const sheet = make(1856, 728);
      sheet.scale(2, 2);
      sheet.fillStyle = "#fafbfc";
      sheet.fillRect(0, 0, 928, 364);
      const type = (text, x, y, font, ink, align = "center") => {
        sheet.fillStyle = ink;
        sheet.textAlign = align;
        sheet.font = font + 'px "Liberation Sans",sans-serif';
        sheet.fillText(text, x, y);
      };
      const input = scene("silk");

      const study = make(1856, 728);
      study.scale(2, 2);
      study.fillStyle = "#fafbfc";
      study.fillRect(0, 0, 928, 364);
      for (const [i, title] of ["Glassloom Regular", "Air Glass", "Opaque"].entries()) {
        study.textAlign = "center";
        study.font = '18px "Liberation Sans", sans-serif';
        study.fillStyle = "#202329";
        study.fillText(title, 224 + i * 272, 38);
      }
      const overlay = (dark, reg) => {
        const { surface, ink, mix } = palette(dark);
        const y = 56 + 144 * dark;
        study.fillStyle = "#525b68";
        study.font = '16px "Liberation Sans",sans-serif';
        study.textAlign = "left";
        study.fillText(dark ? "Dark" : "Light", 24, y + 69);
        const v = dark ? "dark" : "light";
        const tone = themes[dark],
          accent = rgb(tone.accent);
        data[v].preview = ratio(rgb(tone["surface-hover"]), ink);
        data[v].marker = ratio(surface, accent);
        data[v].check = ratio(rgb(tone["surface-soft"]), accent);
        data[v].bound = ratio(
          surface.map((c) => Math.round(c * mix + (dark ? 255 : 0) * (1 - mix))),
          ink,
        );
        for (let i = 0; i < 3; i++) {
          const x = 96 + i * 272,
            ctx = make(W, H);
          ctx.drawImage(i === 2 ? source.canvas : reg.canvas, 0, 0);
          if (i) applyFace(ctx, reg.mask, dark, i === 2);
          const b = ctx.getImageData(136, 108, 240, 40).data;
          let min = Infinity;
          for (let j = 0; j < b.length; j += 4) min = Math.min(min, ratio(b.slice(j, j + 3), ink));
          data[v][["raw", "air", "solid"][i]] = min;
          ctx.fillStyle = themes[dark].ink;
          ctx.font = '500 28px "Liberation Sans",sans-serif';
          ctx.textAlign = "center";
          ctx.fillText("Exposure", 256, 138);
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
            overlay(dark, ref);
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
        test.font = '16px "Liberation Sans"';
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
        const g = await render(grey, { dark });
        data["grey-" + dark] = [75, 76, 77, 78, 80, 84, 128].map((y) => g.pixel(256, y));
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
      function drawingTools(ctx, colors, scale) {
        const dark = Number(colors === themes[1]);
        const css = (channels) => "rgb(" + channels.join(",") + ")";
        const { panel, line } = finishes[dark];
        const boundary = css(line);
        const shadow = dark ? "#00000040" : "#14213724";
        function box(x, y, w, h, r, fill, stroke, lineWidth = 1) {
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
        function label(value, x, y, size = 14, fill = colors.ink, align = "center") {
          ctx.font = `500 ${size}px "Liberation Sans",sans-serif`;
          ctx.textBaseline = "middle";
          ctx.textAlign = align;
          ctx.fillStyle = fill;
          ctx.fillText(value, x, y + 0.5);
        }
        function rule(x, y, x2, y2, stroke = colors.ink, lineWidth = 1.6) {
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
          const button = role === "button";
          const lens = role === "thumb";
          const width = Math.ceil((w + 16) / 32) * 32,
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
          const base = primary ? rgb(colors.action) : rgb(colors.surface);
          const face = pressed ? press(base, dark) : base;
          const draw = await edge(x, y, w, h, h / 2, face, "button");
          ctx.save();
          ctx.shadowColor = shadow;
          ctx.shadowBlur = scale * (pressed ? 2 : 6);
          ctx.shadowOffsetY = scale * (pressed ? 1 : 2);
          draw();
          ctx.restore();
          if (!primary)
            box(x + 0.5, y + 0.5, w - 1, h - 1, h / 2, null, dark ? "#eef6ff36" : "#24345030");
        }
        async function actions(x, y, w, h, verb, held) {
          const half = (w - 12) / 2;
          await button(x, y, half, h, false, held === "secondary");
          label("Cancel", x + half / 2, y + h / 2);
          await button(x + half + 12, y, half, h, true, held === "primary");
          label(verb, x + w - half / 2, y + h / 2, 14, colors["on-action"]);
        }
        async function raised(x, y, w, h, r, role) {
          // Contact and diffuse shadows from the Air elevation table.
          const draw = await edge(x, y, w, h, r, panel, role);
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
          const radius = group ? h / 2 : Math.min(14, h / 2);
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
          { width = 18, fill = colors.surface, outline = colors.accent } = {},
        ) {
          if (width > 18) {
            const draw = await edge(cx - width / 2, cy - 9, width, 18, 9, rgb(fill), "thumb");
            draw();
            box(cx - width / 2 + 0.75, cy - 8.25, width - 1.5, 16.5, 8.25, null, outline, 1.5);
            return;
          }
          const face = ctx.createLinearGradient(0, cy - 9, 0, cy + 9);
          face.addColorStop(0, css(mix(fill, "rgb(255,255,255)", 0.42)));
          face.addColorStop(0.2, fill);
          face.addColorStop(0.68, fill);
          face.addColorStop(1, css(mix(fill, outline, 0.24)));
          ctx.save();
          ctx.shadowColor = shadow;
          ctx.shadowBlur = 4 * scale;
          ctx.shadowOffsetY = 1.5 * scale;
          box(cx - width / 2 + 0.75, cy - 8.25, width - 1.5, 16.5, 8.25, face, outline, 1.5);
          ctx.restore();
        }
        async function toggle(x, y, on) {
          const track = on ? colors.accent : colors["surface-soft"];
          box(x + 0.5, y + 0.5, 39, 23, 11.5, track, on ? track : boundary);
          await thumb(x + (on ? 28 : 12), y + 12, {
            fill: on ? colors.surface : colors["ink-secondary"],
            outline: on ? colors.surface : colors["ink-secondary"],
          });
        }
        function marker(x, y) {
          box(x - 8, y - 6, 16, 2, 1, colors.accent);
        }
        function choice(cx, cy, kind, selected) {
          const radio = kind === "radio",
            accent = colors.accent;
          box(
            cx - 8.25,
            cy - 8.25,
            16.5,
            16.5,
            radio ? 8.25 : 5,
            selected && !radio ? accent : colors.surface,
            selected ? accent : boundary,
            1.5,
          );
          if (!selected) return;
          if (radio) box(cx - 4.5, cy - 4.5, 9, 9, 4.5, accent);
          else if (selected === "mixed") rule(cx - 4, cy, cx + 4, cy, colors.surface, 2);
          else {
            rule(cx - 4.5, cy, cx - 1.5, cy + 3, colors.surface, 2);
            rule(cx - 1.5, cy + 3, cx + 4.5, cy - 3, colors.surface, 2);
          }
        }
        function track(x, y, w) {
          box(x, y - 2, w, 4, 2, boundary);
        }
        return {
          box,
          label,
          rule,
          actions,
          raised,
          button,
          well,
          thumb,
          toggle,
          marker,
          choice,
          track,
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
            button,
            thumb,
            toggle,
            marker,
            choice,
            track,
          } = drawingTools(ctx, colors, 2);
          ctx.scale(2, 2);
          ctx.lineCap = "round";
          ctx.drawImage(art, -168, 0, 816, 544);
          box(0, 0, 480, 544, 0, colors.scrim);
          ctx.translate(48, 32);
          await raised(0, 0, 384, 480, 26, "dialog");
          const left = (text, x, y) => label(text, x, y, 14, colors.ink, "left");
          label("Export options", 24, 40, 21, colors.ink, "left");
          await button(328, 24, 32, 32);
          for (const s of [-1, 1]) rule(338, 40 + s * 6, 350, 40 - s * 6);
          left("File name", 24, 88);
          well(24, 106, 336, 40);
          left("Alpine lake", 38, 126);
          label(".jpg", 346, 126, 14, colors["ink-secondary"], "right");
          well(24, 166, 336, 44, { group: true });
          await button(28, 170, 108, 36);
          marker(82, 206);
          ["JPEG", "WebP", "PNG"].forEach((name, i) => label(name, 82 + i * 110, 188));
          left("Quality", 24, 242);
          label("85%", 360, 242, 14, colors.ink, "right");
          track(36, 272, 312);
          box(36, 270, 265, 4, 2, colors.accent);
          await thumb(301, 272, { width: dark ? 24 : 18 });
          left("Size", 24, 314);
          for (const [i, name] of ["Original", "Half"].entries()) {
            choice(181 + 107 * i, 314, "radio", !i);
            left(name, 202 + 107 * i, 314);
          }
          choice(33, 366, "checkbox", dark ? "mixed" : true);
          left("Keep metadata", 54, 366);
          left("Preview", 248, 366);
          await toggle(320, 354, !dark);
          rule(24, 402.5, 360, 402.5, colors.line, 1);
          await actions(24, 416, 336, 40, "Download");
          plate.drawImage(ctx.canvas, dark * 992, 0);
        }
        return plate.canvas.toDataURL("image/webp", 0.97);
      }
      // Both crops use the same export draft. Only the open list has the active outline.
      async function exportStudy() {
        const plate = make(992 * 2, 444 * 2);
        for (const compact of [false, true]) {
          const colors = themes[Number(compact)];
          const width = compact ? 320 : 656;
          const ctx = make(width * 2, 444 * 2);
          const { box, rule, label, actions, raised, button, thumb, well, track } = drawingTools(
            ctx,
            colors,
            2,
          );
          ctx.scale(2, 2);
          ctx.lineCap = "round";
          ctx.drawImage(art, (width - 666) / 2, 0, 666, 444);
          box(0, 0, width, 444, 0, colors.scrim);
          ctx.translate(compact ? 0 : 40, compact ? 60 : 28);
          // Extend the sheet past the crop so that only its top corners round.
          const w = compact ? 320 : 576;
          await raised(0, 0, w, compact ? 410 : 388, 26, "dialog");
          label("Export image", 24, 38, 21, colors.ink, "left");
          await button(w - 54, 22, 32, 32);
          for (const sign of [-1, 1]) rule(w - 44, 38 - sign * 6, w - 32, 38 + sign * 6);
          const size = compact ? 84 : 252;
          ctx.save();
          ctx.beginPath();
          ctx.roundRect(24, 76, size, (size * 2) / 3, 10);
          ctx.clip();
          ctx.drawImage(art, 24, 76, size, (size * 2) / 3);
          ctx.restore();
          const nameX = compact ? 120 : 24,
            nameY = compact ? 93 : 266;
          label("Alpine lake", nameX, nameY, 14, colors.ink, "left");
          label("1800 × 1200 px", nameX, nameY + 21, 13, colors["ink-secondary"], "left");

          const x = compact ? 24 : 300,
            y = compact ? 180 : 108,
            field = w - x - 24;
          label("Format", x, y - 18, 14, colors.ink, "left");
          const height = compact ? 44 : 40;
          well(x, y, field, height, { focus: compact });
          const cy = y + height / 2;
          label("JPEG", x + 12, cy, compact ? 16 : 14, colors.ink, "left");
          const rise = compact ? 2 : -2;
          for (const sign of [-1, 1]) rule(w - 44 + 4 * sign, cy - rise, w - 44, cy + rise);
          if (compact) {
            label("Quality", 24, 256, 14, colors.ink, "left");
            label("85%", w - 24, 256, 14, colors.ink, "right");
            const value = (w - 72) * 0.85;
            track(36, 284, w - 72);
            box(36, 282, value, 4, 2, colors.accent);
            await thumb(36 + value, 284);
            await actions(24, 312, 272, 48, "Download");
          } else {
            await actions(300, 324, 252, 40, "Download");
            const top = y + height + 8;
            await raised(x, top, field, 136, 18, "menu");
            box(x + 8, top + 8, field - 16, 40, 10, colors["surface-soft"]);
            const tick = x + field - 28;
            rule(tick - 6, top + 28, tick - 2, top + 32, colors.accent, 2);
            rule(tick - 2, top + 32, tick + 6, top + 24, colors.accent, 2);
            box(x + 9, top + 49, field - 18, 38, 9, null, colors.accent, 2);
            for (const [i, format] of ["JPEG", "WebP", "PNG"].entries()) {
              label(format, x + 20, top + 28 + i * 40, 14, colors.ink, "left");
            }
          }
          plate.drawImage(ctx.canvas, compact ? 672 * 2 : 0, 0);
        }
        return plate.canvas.toDataURL("image/webp", 0.95);
      }
      async function composeScenes() {
        data.controls = [];
        async function sceneAt(scale, dark, compact) {
          const [width, height] = compact ? [320, 160] : [1024, 544];
          const ctx = make(width * scale, height * scale);
          const colors = themes[dark];
          const { box, label, rule, actions, raised, button, thumb, toggle, well, marker, track } =
            drawingTools(ctx, colors, scale);
          ctx.scale(scale, scale);
          ctx.drawImage(art, 0, compact ? -46 : -60, width, (width * 2) / 3);
          const pixels = ctx.getImageData(0, 0, width * scale, height * scale).data;
          async function surface(left, top, w, h, regions) {
            const glass = await render(pixels, {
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
            applyFace(layer, glass.mask, dark);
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
            data.controls.push({ scale, dark, w, h, minimum });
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
            label("100%", 152, 48);
          }

          const options = ["Natural", "Vivid", "Warm", "Cool", "Mono"];
          const cell = compact ? 52 : 76,
            target = compact ? 44 : 40,
            groupWidth = 4 + options.length * (cell + 4);
          const left = compact ? (width - groupWidth) / 2 : 24;
          const top = height - (compact ? 16 : 24) - target - 8;
          const step = cell + 4;
          const span = compact ? 46 : 48;
          await surface(
            left,
            top,
            groupWidth,
            target + 8,
            options.map((_, i) => [4 + step * i + cell / 2, span]),
          );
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
              const x = left + 4 + step * i,
                y = top + 4;
              if (state === "focus" && i === active) {
                box(x - 6, y - 6, cell + 12, target + 12, target / 2 + 6, colors.surface);
                box(x - 4, y - 4, cell + 8, target + 8, target / 2 + 4, null, colors.accent, 2);
              }
              if (i === active) {
                await button(x, y, cell, target);
                marker(x + cell / 2, y + target);
              } else if (state === "preview" && i === 2) {
                box(x, y, cell, target, target / 2, colors["surface-hover"]);
              }
              label(option, x + cell / 2, y + target / 2);
              if (ctx.measureText(option).width > span)
                throw new Error("Unmeasured label pixels for " + option);
            }
          }

          async function inspector() {
            ctx.save();
            ctx.translate(696, 72);
            await raised(0, 0, 304, 400, 24, "panel");
            label("Adjust", 24, 38, 21, colors.ink, "left");
            label("Reset", 280, 38, 14, colors["ink-secondary"], "right");
            well(24, 72, 256, 40, { group: true });
            await button(28, 76, 122, 32);
            label("Light", 89, 92, 13);
            marker(89, 108);
            label("Color", 215, 92, 13, colors["ink-secondary"]);
            const measure = async (title, y, value, unit, amount) => {
              label(title, 24, y, 14, colors.ink, "left");
              well(172, y - 16, 80, 32);
              label(value, 242, y, 14, colors.ink, "right");
              label(unit, 260, y, 13, colors["ink-secondary"], "left");
              const cy = y + 36,
                cx = 152 + amount * 116;
              track(36, cy, 232);
              box(Math.min(cx, 152), cy - 2, Math.abs(cx - 152), 4, 2, colors.accent);
              rule(152, cy - 4, 152, cy + 4, colors.ink, 1);
              await thumb(cx, cy);
            };
            await measure("Exposure", 146, "−0.6", "EV", -0.3);
            await measure("Contrast", 226, "24", "%", 0.24);
            label("Preview", 24, 306, 14, colors.ink, "left");
            await toggle(240, 294, true);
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
      out.press = await pressStudy();
      out.family = await familyStudy();
      out.export = await exportStudy();
      await composeScenes();
      const error = await d.popErrorScope();
      if (error) throw new Error(error.message);
      data.adapter = adapter.info.vendor + " " + adapter.info.architecture;
      d.destroy();
      return out;
    },
    { glass, copy, illustration: illustration.toString("base64") },
  );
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
    assert(
      data[mode].marker >= 3 && data[mode].check >= 3,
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
  await mkdir(output, { recursive: true });
  for (const [key, uri] of Object.entries(plates)) {
    const extension = uri.startsWith("data:image/webp;") ? ".webp" : ".png";
    await writeFile(resolve(output, key + extension), Buffer.from(uri.split(",")[1], "base64"));
  }
  console.log(JSON.stringify({ chromium: browser.version(), ...data }, null, 2));
} finally {
  await browser.close();
}
