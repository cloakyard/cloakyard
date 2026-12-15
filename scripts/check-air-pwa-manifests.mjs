/** Check the install resources emitted by production builds of the family PWAs. */
import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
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
  const captures = new Map();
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
    const path = url.pathname.slice(scope.pathname.length);
    assert.match(path, /^screenshots\/[a-z0-9-]+\.png$/, resource.src);
    const source = await readFile(resolve(family, app, "public", path));
    assert.ok(source.equals(bytes), app + " build is stale for " + path);
    // A repeat capture in the same environment can detect a UI change even
    // when the file name, theme label and dimensions are still correct.
    if (process.env.AIR_CAPTURE_ROOT) {
      const fresh = await readFile(resolve(process.env.AIR_CAPTURE_ROOT, app, path));
      assert.ok(fresh.equals(bytes), app + " current editor differs from " + path);
    }
    for (const [name, previous] of captures) {
      assert.ok(!previous.equals(bytes), app + " duplicates " + name + " as " + path);
    }
    captures.set(path, bytes);
    const factor = resource.form_factor;
    assert.equal(factor, width > height ? "wide" : "narrow", resource.src);
    assert.ok(Math.min(width, height) >= 320 && Math.max(width, height) <= 3840, resource.src);
    assert.ok(Math.max(width, height) <= 2.3 * Math.min(width, height), resource.src);
    const ratio = width / height;
    assert.equal(ratio, ratios.get(factor) ?? ratio, app + " screenshot aspect ratios differ");
    ratios.set(factor, ratio);
    const theme = resource.label?.match(/\b(light|dark)\b/i)?.[1].toLowerCase();
    assert.ok(theme, resource.src + " needs a descriptive appearance label");
    assert.ok(path.endsWith("-" + theme + ".png"), app + " appearance label differs from " + path);
    appearances.add(factor + ":" + theme);
  }
  assert.deepEqual(
    appearances,
    new Set(["narrow:light", "narrow:dark", "wide:light", "wide:dark"]),
  );
  assert.equal(captures.size, appearances.size, app + " repeated a screenshot role");
  for (const folder of [dist, resolve(family, app, "public")]) {
    const files = await readdir(resolve(folder, "screenshots"));
    for (const file of files.filter((file) => file.endsWith(".png")))
      assert.ok(captures.has("screenshots/" + file), app + " unlisted screenshot " + file);
  }
  const worker = await readFile(resolve(dist, "sw.js"), "utf8");
  for (const image of [...manifest.screenshots.map((shot) => shot.src), "icons/og-image.png"])
    assert.ok(!worker.includes(image), `${app} precaches install-only resource ${image}`);
  console.log(
    `${app}: identity, launch settings, ${manifest.icons.length} icons and ${manifest.screenshots.length} screenshots passed.`,
  );
}
