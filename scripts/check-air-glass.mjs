// The default documentation check needs no product checkout or graphics adapter.
// Pass --family <directory> to include the seven web source trees.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import {
  controlScale,
  exportLayout,
  radii,
  reviewSizes,
} from "../docs/air/evidence/air-glass/layout.mjs";
import { roles } from "../docs/air/evidence/air-glass/typography.mjs";
import { checkViews } from "./check-air-glass-views.mjs";
import { guideData, rows } from "../docs/air/evidence/air-glass/guide/source.mjs";

const read = (name) => readFileSync(new URL("../design/air/" + name, import.meta.url), "utf8");
const coverage = read("glass-coverage.md");
const proposal = read("glass-web.md");
const motion = read("glass-motion.md");
const layers = read("glass-layers.md");
const proportions = read("glass-proportions.md");

const names = (table) => table.map(([name]) => name);
const families = names(rows(read("COMPONENTS.md"), "Component", "Current reference"));
const guide = guideData();
assert.equal(guide.components.length, families.length);
const linked = guide.components.filter((c) => c.study).length;
assert.equal(linked, families.length, "Every family needs a working example");
console.log(
  "Air Glass guide covers",
  guide.components.flatMap((c) => c.examples).length,
  "component states.",
  linked,
  "families link to a working example and",
  families.length - linked,
  "have illustrations only.",
);
const map = rows(proposal, "Component", "Current Air reference");
const checks = rows(coverage, "Family", "Air contract");
assert.deepEqual(names(map), families, "Align the Air Glass map with COMPONENTS.md");
assert.deepEqual(names(checks), families, "Supply a variant check for each Air family");
assert.deepEqual(
  names(rows(proportions, "Component", "Compare with")),
  families,
  "Compare all Air families to the control scale",
);
const cornerRows = rows(proportions, "Shape", "Radius (px)");
assert.deepEqual(
  cornerRows.map(([name, radius]) => [name.toLowerCase(), Number(radius)]),
  Object.entries(radii),
  "Align each visible corner with the Glassloom renderer",
);
const studyCSS = readFileSync(
  new URL("../docs/air/evidence/air-glass/motion/study.css", import.meta.url),
  "utf8",
);
for (const [name, radius] of Object.entries(radii)) {
  assert(studyCSS.includes(`--glass-radius-${name}: ${radius}px;`), "Study corner for " + name);
}
const scales = [
  controlScale(360, 640, true),
  controlScale(390, 844, true),
  controlScale(768, 1024, true),
  controlScale(1280, 720, false),
];
const compact = scales[1];
const headerSizes = [
  [compact.panelGutter, compact.compactAction],
  [controlScale(568, 320, true).exportGutter, compact.touch],
  [compact.exportGutter, compact.touch],
  [scales[3].exportGutter, scales[3].touch],
];
assert.deepEqual(
  guide.headers.map((row) => row.slice(1, 4)),
  headerSizes.map(([gutter, hit]) => [
    `${gutter}px`,
    `${gutter + compact.cornerFace / 2}px`,
    `${hit}×${hit}px`,
  ]),
  "Match the header table to the study and renderer",
);
assert.deepEqual(
  guide.headers.map((row) => row[4]),
  ["Cancel at start, Apply at end", "Close at end", "Close at end", "Close at end"],
  "Apply owns the trailing edge when present. Otherwise Close does.",
);
const dimensions = {
  "Tool group": (s) => s.bar,
  "Selected face": (s) => s.segment,
  "Preset slot width": (s) => s.preset,
  "Field or select": (s) => s.fieldFace,
  "Precision input": (s) => s.numberFace,
  "Footer action": (s) => s.actionFace,
  "Corner action": (s) => s.cornerFace,
  Title: (s) => s.title,
  "Select chevron box": (s) => s.chevron,
  "Selection marker": (s) => [s.marker, s.markerThickness].join("×"),
  "Checkbox or radio": (s) => s.choice,
  "Switch track": (s) => [s.switchWidth, s.switchHeight].join("×"),
  "Resting thumb": (s) => s.thumb,
  "Thumb press / max travel": (s) => [s.pressed, s.travelling].join(" / "),
  "Held with finger / mouse": (s) => [s.pressed, s.held].join(" / "),
  "Slider rail": (s) => s.track,
  "Measured progress": (s) => s.progress,
};
assert.deepEqual(
  rows(proportions, "Visible part", "Small or short"),
  Object.entries(dimensions).map(([part, value]) => [part, ...scales.map((s) => String(value(s)))]),
  "Align the four control scales with the study",
);
const fieldRows = rows(proportions, "At default text size", "Small or short");
for (const [index, profile] of scales.entries()) {
  const height = profile.name === "Pointer" ? profile.normal : profile.touch;
  const inset = (height - profile.fieldFace) / 2;
  assert.deepEqual(
    fieldRows.map((row) => row[index + 1]),
    [profile.fieldFace, height, inset, 8 - inset].map((v) => v + "px"),
    "Keep captions 8px from the painted " + profile.name + " field",
  );
}
for (const s of scales) {
  assert.equal(s.choice, s.thumb, "Choices and thumbs share a diameter");
  assert.equal(s.switchHeight - s.thumb, 6, "Leave 3px around the thumb");
  assert(s.travelling <= s.switchHeight, "The moving thumb must fit at either end");
  assert(s.progress > s.track, "Measured progress needs more weight than a slider rail");
  assert.equal(s.bar - s.segment, 2 * s.inset, "Use matching horizontal and vertical insets");
  assert(s.segment < s.bar && s.segment >= s.title + 10, "Leave room for the label and mark");
}
for (const [width, height, touch, expected] of [
  [361, 640, true, "Compact"],
  [767, 720, false, "Compact"],
  [768, 499, true, "Small or short"],
  [768, 500, false, "Pointer"],
  [1280, 720, true, "Touch"],
])
  assert.equal(controlScale(width, height, touch).name, expected);
assert.deepEqual(
  names(rows(layers, "Component", "Usual owner")),
  families,
  "Identify a layer owner and collision to check for each Air family",
);
assert.deepEqual(
  names(rows(read("glass-layer-audit.md"), "Component", "Evidence from the apps")),
  families,
  "Record layer evidence and outstanding checks for every Air family",
);

const family = process.argv.indexOf("--family");
const root = family === -1 ? undefined : process.argv[family + 1];
assert(family === -1 || root, "Pass the directory containing all seven products after --family");
checkViews({
  coverage,
  rows,
  root,
  scenarios: read("glass-scenarios.md"),
  products: readdirSync(new URL("../design/air/products/", import.meta.url))
    .filter((file) => file.endsWith(".md"))
    .map((file) => file.slice(0, -3)),
});

const typeTable = rows(proposal, "Text role", "Size (rem)");
const typeNames = names(typeTable);
assert.deepEqual(
  typeTable.map((row) => row.slice(0, 5)),
  Object.entries(roles).map(([name, { size, weight, leading, tracking }]) =>
    [name[0].toUpperCase() + name.slice(1), size, weight, leading, tracking].map(String),
  ),
  "Align Air Glass type roles and the reference figures",
);
const used = new Set();
for (const [family, , names] of checks) {
  for (const name of names.split(/,\s*/)) {
    assert(typeNames.includes(name), "Unknown text role " + name + " in " + family);
    used.add(name);
  }
}
assert.deepEqual(used, new Set(typeNames), "Missing text role in component checks");
const foundations = read("air.css");
const levels = rows(layers, "CSS token", "Level");
const tokens = [...foundations.matchAll(/(--air-z-[\w-]+):\s*(\d+);/g)].map(([, token, level]) => [
  token,
  Number(level),
]);
assert.deepEqual(
  levels.map(([token, level]) => [token, Number(level)]),
  tokens.sort((a, b) => a[1] - b[1]).map(([name, value]) => ["`" + name + "`", value]),
  "List the shared stacking levels back to front",
);
const dialog = new Map(tokens).get("--air-z-dialog");
const modalOrder = ["Parent backdrop", "Parent viewport", "Nested backdrop", "Nested viewport"];
assert.deepEqual(
  rows(layers, "Shared CSS surface", "Level").map(([role, level]) => [role, Number(level)]),
  modalOrder.map((role, i) => [role, dialog + i]),
  "Keep the modal pairs in consecutive layers",
);
assert.deepEqual(
  names(rows(motion, "Component", "Motion to review")),
  families,
  "Review motion and stable elements for each Air family",
);
const timing = rows(motion, "Air token", "Duration");
assert.deepEqual(names(timing), [
  "motion-press",
  "motion-hover",
  "motion-popover",
  "motion-dialog",
  "motion-exit",
]);
for (const [token, duration] of timing) {
  const value = foundations.match(new RegExp(`--air-${token}:\\s*([^;]+);`));
  assert.equal(value?.[1], duration, "Align Air Glass timing with " + token);
}
for (const [name, token] of Object.entries({
  action: "body",
  label: "label",
  body: "body",
  editable: "editable",
  note: "label",
  meta: "meta",
})) {
  const size = foundations.match(new RegExp(`--air-text-${token}:\\s*([\\d.]+)rem;`));
  assert.equal(Number(size?.[1]), roles[name].size, "Check Air's relative size for " + name);
}

const contract = names(
  rows(read("contract.md"), "Component", "Required shared behaviour and appearance"),
);
const mapped = checks.flatMap(([, contracts]) => contracts.split(/,\s*/));
assert.deepEqual(new Set(mapped), new Set(contract), "Review Air contract coverage");

// Include native range styling in the gallery and optional landing styles.
const sources = readdirSync(new URL("../design/air/", import.meta.url))
  .filter((name) => /\.(css|html)$/.test(name))
  .map((name) =>
    name.endsWith(".css")
      ? read(name)
      : Array.from(read(name).matchAll(/<style\b[^>]*>([^]*?)<\/style>/gi), ([, css]) => css).join(
          "\n",
        ),
  );
const css = sources.join("\n").replace(/\/\*[^]*?\*\//g, "");
const hooks = new Set(Array.from(css.matchAll(/\.air-([\w-]+)/g), ([, name]) => name));
const recorded = rows(coverage, "Role", "Class suffixes").flatMap(([, classes]) =>
  classes.split(/\s+/),
);
assert.deepEqual(
  recorded.sort(),
  [...hooks].sort(),
  "Assign each shared Air class to one review location",
);
for (const [, reference] of map) {
  for (const [, name] of reference.matchAll(/\.air-([\w-]+)/g)) {
    assert(hooks.has(name), "Unknown Air reference .air-" + name);
  }
}
console.log(
  `Air Glass covers ${families.length} families, ${levels.length} stacking levels, ${timing.length} motion timings, ${typeNames.length} text roles, ${contract.length} contracts and ${hooks.size} Air CSS classes.`,
);

// Test the geometry used by the drawings, independently of the machine's GPU.
const profiles = reviewSizes(read("contract.md"));
assert(profiles.length >= 17, "Missing Air inspection sizes");
let cases = 0;
for (const [width, height] of profiles) {
  const safe =
    width > height
      ? { left: 44, right: 22, top: 0, bottom: 21 }
      : { left: 0, right: 0, top: 47, bottom: 34 };
  for (const coarse of [false, true]) {
    for (const extra of [{}, { safe }, { keyboard: Math.round(height * 0.45) }, { large: true }]) {
      const plan = exportLayout(width, height, { coarse, ...extra });
      const { frame, viewport, bodyHeight, dismiss, cancel, download } = plan;
      const context = JSON.stringify({ width, height, coarse, ...extra });
      const check = (valid, reason) => assert(valid, reason + " at " + context);
      const right = (r) => r.x + r.w,
        bottom = (r) => r.y + r.h;
      const inset = extra.safe;
      const needsSheet = width <= 640;
      check(plan.sheet === needsSheet, "Incorrect presentation");
      check(
        plan.editable === (width < 768 || height < 500 || coarse ? "editable" : "body"),
        "Wrong field type",
      );
      check(plan.textScale === (extra.large ? 2 : 1), "Wrong text scale");
      check(plan.sheet ? frame.w === width : frame.w <= 576, "Incorrect panel width");
      check(frame.y >= (inset?.top ?? 0) + 16, "Missing top clearance");
      check(viewport.h >= 44, "No complete scrolling row");
      check(
        bottom(dismiss) <= viewport.y && bottom(viewport) <= cancel.y,
        "Body overlaps a fixed action",
      );
      check(
        bottom(download) + frame.y <= height - (extra.keyboard ?? inset?.bottom ?? 0),
        "Footer occluded",
      );
      check(dismiss.w === 44 && dismiss.h === 44, "Incorrect dismiss target");
      const gutter = height < 500 ? 16 : needsSheet ? 20 : 24;
      const halo = (dismiss.w - plan.scale.cornerFace) / 2;
      check(
        plan.radius === gutter + plan.scale.cornerFace / 2 &&
          dismiss.y + dismiss.h / 2 === plan.radius &&
          frame.w - right(dismiss) ===
            Math.max(gutter - halo, needsSheet ? (inset?.right ?? 0) : 0) &&
          right(dismiss) - halo === right(viewport),
        "Dismiss action misses its corner, body or safe inset",
      );
      const body = [plan.format, plan.quality, plan.slider, plan.metadata, plan.toggle];
      const fixed = [dismiss, cancel, download];
      for (const r of [...fixed, ...body]) {
        check(
          frame.x + r.x >= (inset?.left ?? 0) && frame.x + right(r) <= width - (inset?.right ?? 0),
          "Outside safe width",
        );
        const target = plan.editable === "editable" ? 44 : r === plan.quality ? 32 : 40;
        check(r.w >= target && r.h >= target, "Target too small");
      }
      for (const r of body) {
        check(
          r.y >= viewport.y && bottom(r) <= viewport.y + bodyHeight,
          "Control outside scrollable content",
        );
        check(r.h <= viewport.h, "Control cannot scroll fully into view");
      }
      for (const group of [fixed, body]) {
        for (const [i, a] of group.entries())
          for (const b of group.slice(i + 1))
            check(
              right(a) <= b.x || right(b) <= a.x || bottom(a) <= b.y || bottom(b) <= a.y,
              "Targets overlap",
            );
      }
      check(cancel.w === download.w && cancel.h === download.h, "Mismatched footer actions");
      check(cancel.w >= (extra.large ? 160 : 100), "Insufficient label space");
      if (coarse) check(cancel.h >= 48, "Touch completion too small");
      cases++;
    }
  }
}
console.log(
  `Checked ${cases} export layouts across ${profiles.length} sizes. These are geometry checks only.`,
);
