// Documentation guard only. No product checkout or graphics adapter required.
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const read = (name) => readFileSync(new URL("../design/air/" + name, import.meta.url), "utf8");
const coverage = read("glass-coverage.md");
const proposal = read("glass-web.md");

// These tables use plain names in their first two columns, without inline pipes.
function rows(doc, first, second) {
  const lines = doc.split("\n");
  const cells = (line) =>
    line
      .split("|")
      .slice(1, -1)
      .map((s) => s.trim());
  const start = lines.findIndex((line) => {
    const [a, b] = cells(line);
    return a === first && b === second;
  });
  assert(start >= 0, "Missing Air table with headers " + first + " and " + second);
  const result = [];
  for (let i = start + 2; lines[i]?.startsWith("|"); i++) {
    const values = cells(lines[i]);
    assert(
      values.length === cells(lines[start]).length && values.every(Boolean),
      "Incomplete row " + lines[i],
    );
    result.push(values);
  }
  assert(result.length, "Empty " + first + " table");
  return result;
}

const names = (table) => table.map(([name]) => name);
const families = names(rows(read("COMPONENTS.md"), "Component", "Current reference"));
const map = rows(proposal, "Component", "Current Air reference");
const checks = rows(coverage, "Family", "Air contract");
assert.deepEqual(names(map), families, "Align the Air Glass map with COMPONENTS.md");
assert.deepEqual(names(checks), families, "Supply a variant check for each Air family");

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
  `Air Glass covers ${families.length} families, ${contract.length} contracts and ${hooks.size} Air CSS classes.`,
);
