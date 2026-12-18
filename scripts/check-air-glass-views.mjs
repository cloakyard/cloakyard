// The default check uses the reviewed snapshots only. With --family, compare
// the actual web source trees, including controls without an Air class.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import views from "../docs/air/evidence/air-glass/views.json" with { type: "json" };

const registries = {
  "Image tool": "editor/tools.ts",
  "PDF tool": "editor/tools.ts",
  "PDF search action": "editor/tool-search.tsx",
  "PDF utility": "config/tool-registry.ts",
  "PDF format": "editor/ExportModal.tsx",
  "Résumé section": "components/SectionRail.tsx",
  Template: "templates/index.ts",
  "Review tab": "components/AtsReviewContent.tsx",
};

function sourceEntries(dir, family) {
  const text = readFileSync(join(dir, "src", registries[family]), "utf8");
  // Limit these two files to their data tables. Later blocks declare unrelated
  // categories or option labels. A change of syntax requires a fresh review.
  const block =
    family === "Template"
      ? text.split("export const TEMPLATE_CATEGORIES")[0]
      : family === "PDF format"
        ? text.split("const FORMATS:")[1]?.split("];")[0]
        : text;
  assert(block, "Missing " + family + " registry");
  const pattern =
    family === "PDF format"
      ? /\bvalue: "([\w-]+)",\s*icon: \w+,\s*label: "([^"]+)"/g
      : /\bid: "([\w-]+)",\s*(?:name|label|title): "([^"]+)"/g;
  const pairs = Array.from(block.matchAll(pattern), ([, id, name]) => [id, name]);
  const keys = family === "PDF format" ? /\bvalue:\s*["']/g : /\bid:\s*["']/g;
  assert.equal(
    pairs.length,
    Array.from(block.matchAll(keys)).length,
    "Unrecognised entry in " + family + " registry",
  );
  assert(
    pairs.length && new Set(pairs.map(([key]) => key)).size === pairs.length,
    "Missing or duplicate entries for " + family,
  );
  return Object.fromEntries(pairs);
}

function checkSources(dir, product) {
  const inventory = JSON.parse(readFileSync(join(dir, "docs/air/surfaces.json"), "utf8"));
  const web = inventory.surfaces.filter(({ path }) => !path.startsWith("apps/macos/"));
  const paths = web.map(({ path }) => path).sort();
  const incomplete = web.filter(
    (entry) => !entry.sourceReviewed || !entry.airImplemented || !entry.evidence?.length,
  );
  assert.deepEqual(
    incomplete.map(({ path }) => path),
    [],
    "Review web sources and record implementation or preservation evidence in " + dir,
  );
  // A source review cannot establish every input, device and output state.
  const pending = web.filter((entry) => !entry.validated).length;
  console.log(dir, web.length, "web sources reviewed,", pending, "pending validation.");
  assert.equal(paths.length, product.inventoryEntries, "Review changed inventory in " + dir);
  assert.equal(
    createHash("sha256").update(paths.join("\n")).digest("hex"),
    product.pathHash,
    "Review renamed or replaced surfaces in " + dir,
  );
  for (const path of paths) assert(existsSync(join(dir, path)), "Missing " + join(dir, path));

  const src = existsSync(join(dir, "apps/site/src")) ? "apps/site/src" : "src";
  const files = readdirSync(join(dir, src), { recursive: true })
    .map((file) => file.replaceAll("\\", "/"))
    .filter(
      (file) =>
        !file.includes(".test.") &&
        (/\.(astro|css|html|[jt]sx|mdx)$/.test(file) || /^pages\/.*\.md$/.test(file)),
    )
    .map((file) => src + "/" + file);
  for (const file of ["index.html", "404.html", "privacy/index.html"])
    if (existsSync(join(dir, file))) files.push(file);
  assert.deepEqual(
    files.filter((file) => !paths.includes(file)).sort(),
    product.additionalSources,
    "Inspect sources outside the standard inventory in " + dir,
  );
  for (const [family, entries] of Object.entries(product.registry))
    assert.deepEqual(sourceEntries(dir, family), entries, "Reconcile " + family + " in " + dir);
}

// The compact ledger contains only registry identifiers and integer counts.
// Keep the historical measurement separate from the current adoption checks.
function checkLayerLedger(expected) {
  const file = new URL("../docs/air/evidence/air-glass/layer-checks.csv", import.meta.url);
  const [header, ...lines] = readFileSync(file, "utf8").trim().split(/\r?\n/);
  const profiles = views.viewports.flatMap(([width]) => views.themes.map((t) => width + " " + t));
  const columns = [
    "Product",
    "View",
    ...profiles,
    "Modal profiles",
    "Background probes",
    "Background hits",
    "Covered centres",
    "Focus outside",
  ];
  assert.deepEqual(
    header.split(","),
    columns,
    "Align the layer measurements with the review profiles",
  );
  assert.equal(lines.length, expected.length, "Record a layer check for every view");
  let active = 0,
    background = 0;
  for (const [i, line] of lines.entries()) {
    const [repo, key, ...values] = line.split(",");
    assert.deepEqual([repo, key], expected[i], "Check the layer ledger order");
    assert.equal(values.length, columns.length - 2, line);
    assert(
      values.every((x) => /^\d+$/.test(x)),
      line,
    );
    const counts = values.map(Number);
    const targets = counts.slice(0, profiles.length);
    assert(
      targets.every((x) => x > 0),
      "No target measured in " + line,
    );
    const sum = targets.reduce((a, b) => a + b, 0);
    const [modals, probes, hits, covered, focus] = counts.slice(profiles.length);
    assert(modals <= profiles.length && focus <= modals && hits <= probes && covered <= sum, line);
    active += sum;
    background += probes;
  }
  console.log("Recorded layer probes:", active, "active and", background, "behind modals.");
}

export function checkViews({ coverage, scenarios, rows, products, root }) {
  const productNames = products.toSorted();
  assert.deepEqual(Object.keys(views.products).sort(), productNames, "Cover every web product");
  const totals = new Map(
    rows(scenarios, "Product", "Views").map(([name, n]) => [name.toLowerCase(), Number(n)]),
  );
  assert.deepEqual(
    [...totals.keys()].sort(),
    productNames,
    "Align the review evidence with the product list",
  );
  const groups = [];
  const layerViews = [];
  let count = 0;
  for (const [repo, product] of Object.entries(views.products)) {
    assert(
      coverage.includes("/" + repo + "/blob/" + product.revision + "/docs/air/surfaces.json"),
      "Check the snapshot for " + repo,
    );
    for (const page of ["home", "privacy", "404"])
      assert(product.panels.includes(page), repo + " " + page);
    const ids = [...product.panels];
    for (const [family, entries] of Object.entries(product.registry)) {
      groups.push(family);
      ids.push(...Object.keys(entries));
      const labels = Object.values(entries);
      if (["Template", "Review tab", "PDF format"].includes(family)) {
        for (const label of labels)
          assert(scenarios.includes("`" + label + "`"), "Review " + label);
      } else {
        const reviewed = rows(scenarios, family, "Control to examine").map(([name]) => name);
        assert.deepEqual(reviewed, labels, "Reconcile the " + family + " scenarios");
      }
    }
    assert.equal(new Set(ids).size, ids.length, "Duplicate view in " + repo);
    assert.equal(ids.length, totals.get(repo), "Check the view count for " + repo);
    for (const id of ids) layerViews.push([repo, id]);
    count += ids.length;
    if (root) checkSources(join(root, repo), product);
  }
  assert.deepEqual(groups.sort(), Object.keys(registries).sort(), "Check all product registries");
  checkLayerLedger(layerViews);
  // The first three columns use registry IDs without commas. The free-text
  // evidence that follows them can include quoted punctuation.
  const web = readFileSync(
    new URL("../docs/air/evidence/air-glass/web-1.14.csv", import.meta.url),
    "utf8",
  )
    .trim()
    .split(/\r?\n/);
  assert.match(web.shift(), /^Product,Type,View,/);
  assert.deepEqual(
    web.map((line) => {
      const [repo, , id] = line.split(",", 3);
      return [repo, id];
    }),
    layerViews,
    "Record the web checks and limits for each registered view",
  );
  const observations = count * views.viewports.length * views.themes.length;
  assert(
    scenarios.includes(observations.toLocaleString("en-US") + " view and profile combinations"),
    "Recheck the browser review total",
  );
  console.log(`Air Glass ledger covers ${count} views across ${totals.size} web products.`);
  if (root) console.log("Product source inventories and view registries match the review.");
}
