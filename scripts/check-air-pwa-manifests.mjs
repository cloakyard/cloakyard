/** Check the install resources emitted by production builds of the family PWAs. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const family = resolve(process.argv[2] || resolve(import.meta.dirname, "../.."));
const pngSignature = Buffer.from("89504e470d0a1a0a", "hex");
for (const app of ["cloakpdf", "cloakimg", "cloakresume"]) {
  const dist = resolve(family, app, "dist");
  const manifest = JSON.parse(await readFile(resolve(dist, "manifest.webmanifest"), "utf8"));
  const origin = new URL("https://example.test");
  const scope = new URL(manifest.scope, origin);
  const launch = new URL(manifest.start_url, origin);
  assert.ok(
    manifest.id && manifest.scope && manifest.start_url,
    app + " needs explicit identity and launch scope",
  );
  assert.equal(
    new URL(manifest.id, origin).href,
    scope.href,
    app + " changed its original installed identity",
  );
  assert.equal(launch.origin, scope.origin);
  assert.ok(launch.pathname.startsWith(scope.pathname));
  assert.equal(manifest.display, "standalone");
  assert.equal(manifest.orientation, "any");
  assert.equal(manifest.lang, "en");
  assert.equal(manifest.theme_color, "#fafbfc");
  assert.equal(manifest.background_color, "#fafbfc");

  const icons = new Set(manifest.icons.map((icon) => `${icon.sizes}:${icon.purpose || "any"}`));
  for (const required of ["64x64:any", "192x192:any", "512x512:any", "512x512:maskable"])
    assert.ok(icons.has(required), app + " is missing " + required);

  const appearances = new Set();
  const ratios = new Map();
  for (const resource of [...manifest.icons, ...manifest.screenshots]) {
    assert.equal(resource.type, "image/png");
    const url = new URL(resource.src, scope);
    assert.equal(url.origin, scope.origin);
    assert.ok(url.pathname.startsWith(scope.pathname), resource.src);
    const bytes = await readFile(resolve(dist, url.pathname.slice(scope.pathname.length)));
    assert.ok(bytes.subarray(0, 8).equals(pngSignature), resource.src);
    const width = bytes.readUInt32BE(16),
      height = bytes.readUInt32BE(20);
    assert.equal(resource.sizes, `${width}x${height}`, resource.src);
    if (!manifest.screenshots.includes(resource)) continue;
    const factor = resource.form_factor;
    assert.equal(factor, width > height ? "wide" : "narrow", resource.src);
    assert.ok(Math.min(width, height) >= 320 && Math.max(width, height) <= 3840, resource.src);
    assert.ok(Math.max(width, height) <= 2.3 * Math.min(width, height), resource.src);
    const ratio = width / height;
    assert.equal(ratio, ratios.get(factor) ?? ratio, app + " screenshot aspect ratios differ");
    ratios.set(factor, ratio);
    const theme = resource.label?.match(/\b(light|dark)\b/i)?.[1].toLowerCase();
    assert.ok(theme, resource.src + " needs a descriptive appearance label");
    appearances.add(factor + ":" + theme);
  }
  assert.deepEqual(
    appearances,
    new Set(["narrow:light", "narrow:dark", "wide:light", "wide:dark"]),
  );
  const worker = await readFile(resolve(dist, "sw.js"), "utf8");
  for (const image of [...manifest.screenshots.map((shot) => shot.src), "icons/og-image.png"])
    assert.ok(!worker.includes(image), `${app} precaches install-only resource ${image}`);
  console.log(
    `${app}: identity, launch settings, ${manifest.icons.length} icons and ${manifest.screenshots.length} screenshots passed.`,
  );
}
