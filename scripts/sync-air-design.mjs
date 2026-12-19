import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repository = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const roots = resolve(repository, "..");
const check = process.argv.includes("--check");
const bundle = process.argv.includes("--bundle");
const sourceRepository = "https://github.com/cloakyard/cloakyard";
const nativeProducts = new Set(["cloakdrop", "cloakroll", "cloaktools"]);
const installer = resolve(repository, "design/air/installer");
const installerGuidance = (await readFile(resolve(installer, "guidance.md"), "utf8")).trim();
const products = [
  ["cloakyard", "Cloakyard", ["DESIGN.md"]],
  ["cloakpdf", "CloakPDF", ["DESIGN.md"]],
  ["cloakimg", "CloakIMG", ["DESIGN.md"]],
  ["cloakresume", "CloakResume", ["DESIGN.md"]],
  ["cloakdrop", "CloakDrop website", ["DESIGN.md", "apps/site/DESIGN.md"]],
  ["cloakroll", "CloakRoll website", ["DESIGN.md", "apps/site/DESIGN.md"]],
  ["cloaktools", "CloakTools website", ["DESIGN.md", "apps/site/DESIGN.md"]],
];
const contract = (await readFile(resolve(repository, "design/air/contract.md"), "utf8")).trim();
const revision = contract.match(
  /^Version: \*\*(\d+\.\d+\.\d+) — [^\n]+?Updated: \*\*(\d{4}-\d{2}-\d{2})\*\*$/m,
);
if (!revision) throw new Error("The canonical Air contract requires a version and update date.");
const [, version, date] = revision;
const css = await readFile(resolve(repository, "design/air/air.css"), "utf8");
if (!css.startsWith(`/* Cloakyard Air ${version} —`))
  throw new Error(`Update the air.css banner to match Air ${version} before syncing.`);
const hash = createHash("sha256").update(contract).digest("hex");
let failures = 0;
async function sync(path, content) {
  if (check) {
    const actual = await readFile(path).catch(() => null);
    if (!actual?.equals(Buffer.from(content))) {
      console.error(`Drift: ${path.slice(roots.length + 1)}`);
      failures++;
    }
  } else {
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, content);
  }
}
for (const [slug, name, destinations] of products) {
  // A linked worktree can have any directory name. Never write into a
  // neighbouring checkout of another branch of Cloakyard.
  const product = slug === "cloakyard" ? repository : resolve(roots, slug);
  const appendix = (
    await readFile(resolve(repository, `design/air/products/${slug}.md`), "utf8")
  ).trim();
  const content = `---
name: ${name} — Cloakyard Air
version: ${version}
status: approved
date: ${date}
scope: complete-web-product
source-repository: ${sourceRepository}
source-directory: design/air
family-contract-sha256: ${hash}
---

<!-- BEGIN CLOAKYARD AIR CONTRACT -->

${contract}

<!-- END CLOAKYARD AIR CONTRACT -->

${appendix}${nativeProducts.has(slug) ? `\n\n${installerGuidance}` : ""}
`;
  for (const destination of destinations) {
    await sync(resolve(product, destination), content);
  }
  if (bundle) {
    // Keep the release assets local to each standalone checkout. Only the
    // directory needs all seven marks. No product ships another site's sheet.
    const web = resolve(repository, "artwork/icon-composer/web");
    const site = nativeProducts.has(slug) ? "apps/site" : ".";
    for (const name of await readdir(web)) {
      const mark = /^\w+-(light|dark)\.webp$/.test(name);
      if (
        !name.endsWith(".webp") ||
        !(name.startsWith(slug + "-") || (slug === "cloakyard" && mark))
      )
        continue;
      await sync(
        resolve(product, site, "public/composer", name),
        await readFile(resolve(web, name)),
      );
    }
    if (nativeProducts.has(slug)) {
      const dmg = resolve(product, "apps/macos/scripts/dmg");
      const badge = "cloakyard-light.webp";
      await sync(resolve(dmg, badge), await readFile(resolve(web, badge)));
      for (const file of [
        "background.swift",
        "finder.svg",
        "guide-icon.swift",
        "install-guide.svg",
      ]) {
        await sync(resolve(dmg, file), await readFile(resolve(installer, file), "utf8"));
      }
    }
    if (["cloakyard", "cloakpdf", "cloakresume"].includes(slug)) {
      for (const [file, destination] of [
        ["privacy-build.ts", "scripts"],
        ["privacy-worker.js", "scripts"],
        ["privacy-navigation.ts", "src"],
      ]) {
        const text = await readFile(resolve(repository, "design/air", file), "utf8");
        await sync(
          resolve(product, destination, file),
          file === "privacy-navigation.ts"
            ? text.replace('from "./motion.mjs"', 'from "../docs/air/motion.mjs"')
            : text,
        );
      }
    }
    const cssHash = createHash("sha256").update(css).digest("hex");
    const pagesHash = createHash("sha256")
      .update(await readFile(resolve(repository, "design/air/pages.mjs")))
      .digest("hex");
    const filesHash = createHash("sha256")
      .update(await readFile(resolve(repository, "design/air/files.mjs")))
      .digest("hex");
    const cssPath = `${nativeProducts.has(slug) ? "apps/site/" : ""}src/styles/air.css`;
    const overlayHash = createHash("sha256")
      .update(await readFile(resolve(repository, "design/air/assets/air-overlays.js")))
      .digest("hex");
    const collectionHash = createHash("sha256")
      .update(await readFile(resolve(repository, "design/air/assets/air-collections.js")))
      .digest("hex");
    const loader = (await readFile(resolve(repository, "design/air/overlays-loader.mjs"), "utf8"))
      .replace("__AIR_OVERLAY_REVISION__", overlayHash.slice(0, 12))
      .replace("__AIR_COLLECTION_REVISION__", collectionHash.slice(0, 12));
    const loaderHash = createHash("sha256").update(loader).digest("hex");
    const gallery = (await readFile(resolve(repository, "design/air/components.html"), "utf8"))
      .replace("__AIR_STYLESHEET__", `../../${cssPath}?air=${cssHash.slice(0, 12)}`)
      .replace("__AIR_OVERLAY_LOADER_REVISION__", loaderHash.slice(0, 12));
    await sync(resolve(product, cssPath), css);
    await sync(resolve(product, "docs/air/components.html"), gallery);
    for (const script of [
      "check-air-design.mjs",
      "check-air-portability.mjs",
      "test-air-links.mjs",
    ]) {
      await sync(
        resolve(product, "scripts", script),
        await readFile(resolve(repository, "scripts", script), "utf8"),
      );
    }
    const studyAssets = { "components.html": createHash("sha256").update(gallery).digest("hex") };
    for (const asset of [
      "social.html",
      "render-social.mjs",
      "check-social.mjs",
      "social-previews.md",
      "reading.html",
      "recovery.html",
      "pages.mjs",
      "files.html",
      "collections.html",
      "files.mjs",
      "motion.mjs",
      "motion.d.mts",
      "presence.mjs",
      "presence.d.mts",
      "presence.tsx",
      "visible-viewport.ts",
      "dismiss.ts",
      "artwork.mjs",
      "artwork.d.mts",
      "composer.mjs",
      "composer.d.mts",
      "landing-reveal.css",
      "landing-reveal.mjs",
      "landing-reveal.d.mts",
      "update-notice.tsx",
      "pwa-updates.ts",
      "privacy.tsx",
      "colour.mjs",
      "colour.d.mts",
      "light-controller.mjs",
      "light-runtime.mjs",
      "light-runtime.d.mts",
      "assets/air-light-shader.js",
      "assets/THIRD_PARTY_LICENSES.txt",
      "overlays-loader.mjs",
      "assets/air-overlays.js",
      "assets/air-collections.js",
      "assets/OVERLAY_LICENSES.txt",
    ]) {
      let content = await readFile(resolve(repository, "design/air", asset), "utf8");
      if (asset.endsWith(".html"))
        content = content
          .replace("__AIR_STYLESHEET__", `../../${cssPath}?air=${cssHash.slice(0, 12)}`)
          .replace("__AIR_PAGES_REVISION__", pagesHash.slice(0, 12))
          .replace("__AIR_FILES_REVISION__", filesHash.slice(0, 12))
          .replace("__AIR_OVERLAY_LOADER_REVISION__", loaderHash.slice(0, 12));
      if (asset === "overlays-loader.mjs")
        content = content
          .replace("__AIR_OVERLAY_REVISION__", overlayHash.slice(0, 12))
          .replace("__AIR_COLLECTION_REVISION__", collectionHash.slice(0, 12));
      await sync(resolve(product, "docs/air", asset), content);
      studyAssets[asset] = createHash("sha256").update(content).digest("hex");
    }
    const manifest = {
      version,
      source: {
        repository: sourceRepository,
        directory: "design/air",
        status: "approved",
        contractSha256: hash,
      },
      stylesheet: cssPath,
      studyAssets,
      sha256: cssHash,
      note: "Pinned family bundle. Runtime migration is tracked separately in surfaces.json.",
    };
    await sync(resolve(product, "docs/air/bundle.json"), JSON.stringify(manifest, null, 2) + "\n");
  }
}
if (failures) process.exitCode = 1;
else
  console.log(
    `${check ? "Verified" : "Updated"} ${products.reduce((count, product) => count + product[2].length, 0)} portable Air specifications (${hash.slice(0, 12)}).`,
  );
