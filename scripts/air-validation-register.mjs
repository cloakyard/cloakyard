// This is an index of evidence and remaining work. Only a product's own
// inventory can record acceptance. Never infer it from a test or file name.
import assert from "node:assert/strict";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve, relative } from "node:path";
import views from "../docs/air/evidence/air-glass/views.json" with { type: "json" };

function review(product, entry) {
  const file = entry.path;
  if (
    entry.kind === "output-preservation" ||
    /PaginatedCanvas|richText|FinalPdfPreview|ExportModal|PdfOutput|PrintPreview/.test(file)
  ) {
    return product === "cloakresume"
      ? "Résumé output"
      : product === "cloakimg"
        ? "Image output"
        : "PDF output";
  }
  if (/ReloadPrompt|UpdateNotice|ServiceWorker|Offline/.test(file)) return "Installed app";
  if (/404|Privacy|privacy|recovery|ErrorBoundary/.test(file)) return "Reading and recovery";
  if (
    ["cloakyard", "cloakdrop", "cloakroll", "cloaktools"].includes(product) ||
    /\/home\/|\/landing\/(?!StartModal)|PublicShell|WorkbenchLanding|BrandLogo|storyline/.test(file)
  )
    return "Public navigation";
  if (/\/standalone\/|BatchView|FileQueue|DropZone|StartModal|EncryptedPdfNotice/.test(file))
    return "Intake and batch";
  if (/\/ai\/|Model|AiConsent|Ocr|AutoFill|Chat|AtsReview|ReviewProgress/.test(file))
    return "Consent and review";
  if (/Modal|Dialog|Popover|Picker|Select|Menu|Palette|Overlay|Confirm/.test(file))
    return "Overlays";
  if (/\.css$|\/App\.tsx|\/main\.tsx/.test(file)) return "Shared interface";
  return product === "cloakresume"
    ? "Writing and preview"
    : product === "cloakpdf"
      ? "PDF tools"
      : "Image tools";
}

const flag = process.argv.indexOf("--family");
assert(
  flag >= 0 && process.argv[flag + 1],
  "Supply --family <directory containing the seven repositories>",
);
const family = resolve(process.argv[flag + 1]);
const out = resolve(import.meta.dirname, "../docs/air/evidence/air-glass/validation-register.csv");
const rows = [
  [
    "product",
    "source",
    "review",
    "recorded_states",
    "recorded_viewports",
    "evidence_files_or_directories",
    "inventory",
    "checked_scope",
    "remaining_check",
  ],
];
for (const product of Object.keys(views.products)) {
  const root = join(family, product);
  const inventory = "docs/air/surfaces.json";
  const { surfaces } = JSON.parse(readFileSync(join(root, inventory), "utf8"));
  const reports = new Map();
  for (const entry of surfaces) {
    if (entry.path.startsWith("apps/macos/")) continue;
    const reference = entry.evidence?.findLast((label) =>
      /^docs\/air\/evidence\/validation-[0-9.]+\.json#/.test(label),
    );
    if (entry.validated && !reference) continue;
    let scope = "",
      remaining = "";
    if (reference) {
      const [report, section] = reference.split("#");
      if (!reports.has(report))
        reports.set(report, JSON.parse(readFileSync(join(root, report), "utf8")));
      const data = reports.get(report);
      assert.equal(data.product, product, report);
      const group = data.groups[section];
      assert(group?.checked?.trim(), product + " " + entry.path + " missing review scope");
      scope = group.checked;
      remaining = group.remaining ?? "";
      if (!entry.validated)
        assert(remaining.trim(), product + " " + entry.path + " needs a remaining check");
    }
    const refs = entry.evidence.map((label) => {
      const name = label.split(" — ")[0].split("#")[0];
      const file = [root, join(root, "docs/air")]
        .map((base) => resolve(base, name))
        .find((path) => existsSync(path) && !relative(root, path).startsWith(".."));
      assert(file, product + " " + entry.path + " missing evidence " + name);
      return relative(root, file);
    });
    assert(refs.length, product + " " + entry.path + " has no recorded evidence");
    assert(entry.states?.length, product + " " + entry.path + " has no recorded states");
    assert(entry.viewports?.length, product + " " + entry.path + " has no recorded viewports");
    if (entry.validated) continue;
    rows.push([
      product,
      entry.path,
      review(product, entry),
      entry.states.join(" | "),
      entry.viewports.join(" | "),
      [...new Set(refs)].join(" | "),
      inventory,
      scope,
      remaining,
    ]);
  }
}
const csv =
  rows
    .map((row) => row.map((cell) => '"' + String(cell).replaceAll('"', '""') + '"').join(","))
    .join("\n") + "\n";
if (process.argv.includes("--write")) writeFileSync(out, csv);
else
  assert.equal(
    readFileSync(out, "utf8") === csv,
    true,
    "Refresh the validation register with --write after reviewing changed evidence",
  );
console.log(rows.length - 1, "open web entries linked to local evidence. Acceptance is unchanged.");
