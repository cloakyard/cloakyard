import { test } from "node:test";
import assert from "node:assert/strict";
import { auditCorners, expectedCorners } from "./air-radius-contract.mjs";
const row = (overrides = {}) => ({
  origin: "https://example.test",
  class: "air-button",
  tag: "button",
  name: "Apply",
  parent: "",
  viewport: [390, 844],
  radii: ["10px", "10px", "10px", "10px"],
  ...overrides,
});
test("detects a single asymmetric corner and the legacy layer action", () => {
  assert.equal(auditCorners([row()]).failures.length, 0);
  assert.equal(auditCorners([row({ radii: ["10px", "10px", "4px", "10px"] })]).failures.length, 1);
  assert.equal(
    auditCorners([row({ class: "rounded", name: "Hide layer", radii: Array(4).fill("4px") })])
      .failures.length,
    1,
  );
});
test("preserves distinct sheet, attached pane, nested clip and palette roles", () => {
  assert.deepEqual(expectedCorners(row({ class: "cloak-dialog" })), ["20px", "20px", "0px", "0px"]);
  assert.deepEqual(
    expectedCorners(row({ class: "cloak-dialog", viewport: [1440, 900] })),
    Array(4).fill("20px"),
  );
  assert.deepEqual(expectedCorners(row({ class: "editor-mobile-surface" })), Array(4).fill("0px"));
  assert.deepEqual(expectedCorners(row({ class: "resume-template-paper" })), [
    "0px",
    "0px",
    "17px",
    "17px",
  ]);
  assert.deepEqual(expectedCorners(row({ class: "img-colour-swatch" })), Array(4).fill("50%"));
});
test("Glass keeps sheet edges attached and uses control-specific curves", () => {
  const glass = (name, viewport = [390, 844]) =>
    expectedCorners(row({ glass: true, class: name, viewport }));
  for (const name of ["air-modal", "pdf-dialog", "cloak-dialog"])
    assert.deepEqual(glass(name), ["24px", "24px", "0px", "0px"]);
  assert.deepEqual(glass("air-modal", [844, 390]), Array(4).fill("24px"));
  assert.deepEqual(glass("air-modal", [820, 1112]), Array(4).fill("26px"));
  for (const [name, curve] of [
    ["air-button", 999],
    ["air-field", 14],
    ["air-segments", 22],
    ["air-popover", 18],
  ])
    assert.deepEqual(glass(name), Array(4).fill(curve + "px"));
});
test("does not turn unknown artwork or output into a conformance claim", () => {
  const result = auditCorners([
    row({ class: "landscape", radii: Array(4).fill("2px") }),
    row({ output: true }),
  ]);
  assert.equal(result.checked, 0);
  assert.equal(result.unclassified.length, 1);
});
