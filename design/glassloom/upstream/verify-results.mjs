import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const baseline = read(process.argv[2] || "evidence/baseline.json");
const candidate = read(process.argv[3] || "evidence/candidate.json");
assert.equal(baseline.version, candidate.version);
for (const result of [baseline, candidate]) {
  const blocked = result === candidate;
  assert.equal(result.disabledForward, blocked ? 0 : 1);
  assert.equal(result.staleForward, blocked ? 0 : 1);
  assert.equal(result.enabledForward, 1);
  assert.equal(result.menu.find((x) => x[0] === "Undo")[1], blocked);
  assert.equal(result.menu.find((x) => x[0] === "Redo")[1], true);
  assert.equal(result.matched, 26);
  assert.equal(result.rendered, 8);
  assert.deepEqual(result.opaqueCallbacksAtMountUpdateDestroy, [1, 2, 2]);
  assert.equal(result.outputHidden, true);
  const { initial, preview, restored, cancelCommits, commits, final } = result.touch;
  assert.notEqual(initial, preview);
  assert.equal(initial, restored);
  assert.equal(cancelCommits, 0);
  assert.notEqual(initial, final);
  assert.deepEqual(commits, [final]);
}
console.log(
  "Confirmed both unavailable command fixes, enabled dispatch, suggestion count, opaque callback lifecycle and touch behavior.",
);
