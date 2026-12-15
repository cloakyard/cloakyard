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
  const { data, ...plates } = await page.evaluate(
    async ({ glass, copy }) => {
      const adapter =
        (await navigator.gpu?.requestAdapter({ forceFallbackAdapter: true })) ||
        (await navigator.gpu?.requestAdapter());
      if (!adapter) throw new Error("This study requires a WebGPU adapter.");
      const d = await adapter.requestDevice();
      d.pushErrorScope("validation");
      const format = "rgba8unorm";
      const pipeline = async (code) => {
        const module = d.createShaderModule({ code });
        return d.createRenderPipelineAsync({
          layout: "auto",
          vertex: { module, entryPoint: "vertex" },
          fragment: { module, entryPoint: "fragment", targets: [{ format }] },
          primitive: { topology: "triangle-list" },
        });
      };
      const main = await pipeline(glass),
        down = await pipeline(copy);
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
        H = 256,
        scale = 2;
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
          bend = 45,
          radius = 26,
          w = 180,
          button = 0,
          continuous = 1,
        } = {},
      ) {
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
          const entries = [
            { binding: 0, resource: texture },
            { binding: 1, resource: sampler },
          ];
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
          W / 2,
          H / 2,
          (w * scale) / 2,
          radius * scale,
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
          continuous ? -scale : 0,
          1,
          0,
          0,
          0,
          0,
          button,
          0,
          0,
          0,
        ]);
        d.queue.writeBuffer(params, 0, material);
        pass(main, src.createView(), dest.createView(), params);
        const buf = d.createBuffer({ size: W * H * 4, usage: buff.COPY_DST | buff.MAP_READ });
        enc.copyTextureToBuffer({ texture: dest }, { buffer: buf, bytesPerRow: W * 4 }, dims);
        d.queue.submit([enc.finish()]);
        await buf.mapAsync(GPUMapMode.READ);
        const data = new Uint8ClampedArray(buf.getMappedRange().slice(0));
        buf.unmap();
        buf.destroy();
        params.destroy();
        src.destroy();
        dest.destroy();
        const ctx = make(W, H);
        ctx.putImageData(new ImageData(data, W, H), 0, 0);
        return {
          canvas: ctx.canvas,
          pixel: (x, y) => Array.from(data.slice((y * W + x) * 4, (y * W + x) * 4 + 3)),
        };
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
        const surface = dark ? [26, 29, 35] : [255, 255, 255],
          ink = dark ? [241, 243, 247] : [32, 35, 41],
          mix = dark ? 0.68 : 0.6;
        const y = 56 + 144 * dark;
        study.fillStyle = "#525b68";
        study.font = '16px "Liberation Sans",sans-serif';
        study.textAlign = "left";
        study.fillText(dark ? "Dark" : "Light", 24, y + 69);
        const v = dark ? "dark" : "light";
        data[v].bound = ratio(
          surface.map((c) => Math.round(c * mix + (dark ? 255 : 0) * (1 - mix))),
          ink,
        );
        for (let i = 0; i < 3; i++) {
          const x = 96 + i * 272,
            ctx = make(W, H);
          ctx.drawImage(i === 2 ? source.canvas : reg.canvas, 0, 0);
          const frame = ctx.getImageData(0, 0, W, H),
            b = frame.data;
          let min = Infinity;
          for (let row = 0; row < H; row++)
            for (let col = 0; col < W; col++) {
              const j = 4 * (row * W + col);
              // The Air wash uses an inset capsule over the unmodified shader output.
              const dx = Math.max(0, Math.abs((col + 0.5) / 2 - 128) - 64),
                dy = (row + 0.5) / 2 - 64;
              const depth = 26 - Math.sqrt(dx * dx + dy * dy);
              const t = Math.max(0, Math.min(1, (depth - 1) / 3));
              const alpha =
                i === 0
                  ? 0
                  : i === 1
                    ? mix * t * t * (3 - 2 * t)
                    : Math.max(0, Math.min(1, depth * 2 + 0.5));
              for (let k = 0; k < 3; k++)
                b[j + k] = Math.round(b[j + k] * (1 - alpha) + surface[k] * alpha);
              if (row >= 108 && row < 148 && col >= 136 && col < 376)
                min = Math.min(min, ratio(b.slice(j, j + 3), ink));
            }
          data[v][["raw", "air", "solid"][i]] = min;
          ctx.putImageData(frame, 0, 0);
          ctx.fillStyle = dark ? "#f1f3f7" : "#202329";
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
          const ref = await render(input, { strength: i * 0.5, dark });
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
      const error = await d.popErrorScope();
      if (error) throw new Error(error.message);
      data.adapter = adapter.info.vendor + " " + adapter.info.architecture;
      d.destroy();
      return out;
    },
    { glass, copy },
  );
  for (const [index, mode] of ["light", "dark"].entries()) {
    const [left, mid, right] = [88, 128, 168].map((x) => data[index + "-" + x][0]);
    assert(left > mid && mid > right, "The face must follow the moving colour boundary");
    const samples = data["grey-" + index];
    assert(samples[1][0] > samples[2][0] && samples[2][0] > samples.at(-1)[0], "Missing crest");
    assert(
      data[mode].air >= 4.5 && data[mode].solid >= 4.5 && data[mode].bound >= 4.5,
      "Insufficient text contrast in " + mode,
    );
  }
  await mkdir(output, { recursive: true });
  for (const [key, uri] of Object.entries(plates))
    await writeFile(resolve(output, key + ".png"), Buffer.from(uri.split(",")[1], "base64"));
  console.log(JSON.stringify({ chromium: browser.version(), ...data }, null, 2));
} finally {
  await browser.close();
}
