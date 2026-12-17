// Read the same tables as the design contract check. Match by family, never by row offset.
import { frame, icons } from "./frames.mjs";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

export const read = (path, encoding = "utf8") =>
  readFileSync(new URL(path, import.meta.url), encoding);
export const air = "../../../../../design/air/";
export const work = {
  editor: "Editor",
  recovery: "Export recovery",
  review: "Image review",
  layers: "Layers",
  table: "Table",
  optics: "Glass",
  intake: "File intake",
  colour: "Colour picker",
  landing: "Landing page",
  writing: "Link editor",
  drawing: "Signature pad",
  search: "Template library",
  privacy: "Local editing",
  update: "App update",
};
export function rows(doc, first, second) {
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

export function guideData() {
  const table = (doc, second, first = "Component") => rows(read(air + doc + ".md"), first, second);
  const families = table("COMPONENTS", "Current reference").map(([name]) => name);
  const source = (doc, second, first) => {
    const entries = table("glass-" + doc, second, first);
    assert.deepEqual(
      entries.map(([name]) => name),
      families,
      "Check the component order in " + doc,
    );
    return new Map(entries.map(([name, ...cells]) => [name, cells]));
  };
  const states = source("states", "Key");
  const routes = table("glass-coverage", "Study", "Guide name");
  assert.deepEqual(
    routes.map(([title]) => title),
    Array.from(states.values(), ([, title]) => title),
    "Give every guide family an example",
  );
  const examplesByTitle = new Map(
    routes.map(([title, name, task]) => {
      const study = Object.keys(work).find((id) => work[id] === name);
      assert(study, "Unknown study for " + title);
      return [title, { study, task }];
    }),
  );
  const web = source("web", "Current Air reference");
  const coverage = source("coverage", "Air contract", "Family");
  const motion = source("motion", "Motion to review");
  const geometry = source("proportions", "Compare with");
  const layers = source("layers", "Usual owner");
  const type = table("glass-web", "Size (rem)", "Text role");
  const components = families.map((family) => {
    const [id, title, ...frames] = states.get(family);
    assert.match(id, /^[a-z][a-z-]+$/);
    const examples = frames.map((text) => {
      const match = /^\*\*([^*]+)\*\* (.+)$/.exec(text);
      assert(match, "Missing state name or description for " + family);
      return match.slice(1);
    });
    assert.equal(examples.length, 3);
    assert(icons[id], "Missing component icon for " + id);
    for (const [number] of examples.entries()) {
      const { content } = frame(id, number);
      assert(content && !content.includes("undefined"), "Incomplete illustration for " + id);
    }
    assert.equal(new Set(examples.map(([name]) => name)).size, 3);
    const [, roles, check] = coverage.get(family);
    const [compare, shape, measure] = geometry.get(family);
    const [owner, overlap] = layers.get(family);
    const [move, stable] = motion.get(family);
    return {
      family,
      id,
      title,
      ...examplesByTitle.get(title),
      examples,
      summary: web.get(family)[1],
      check,
      roles,
      compare,
      shape,
      measure,
      owner,
      overlap,
      move,
      stable,
    };
  });
  for (const key of ["id", "title"])
    assert.equal(
      new Set(components.map((c) => c[key])).size,
      families.length,
      "Duplicate guide " + key,
    );
  return {
    work,
    components,
    type,
    scale: table("glass-proportions", "Small or short", "Visible part"),
    profiles: table("glass-proportions", "When to use it", "Profile"),
    radii: table("glass-proportions", "Radius (px)", "Shape"),
    headers: table("glass-proportions", "Gutter", "Surface"),
    materials: table("glass-rendering", "Light", "Surface"),
    levels: table("glass-layers", "Level", "CSS token"),
    priorities: table("glass-states", "Behaviour", "Decision"),
    timing: table("glass-motion", "Duration", "Air token"),
  };
}
