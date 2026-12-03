import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import {
  paperBranches,
  branchCapacity,
  makeLayout,
  project,
} from "../src/components/mobile/armature.ts";
import { paperImage, paperMaterial } from "../src/components/mobile/paper-material.ts";
import { productivityTools } from "../src/data/tools.ts";

test("adding tools preserves each branch and uses the folded tag for future apps", () => {
  for (const count of [0, 1, 2, 3, 4, 5, 6, 7, 11, 12, 13, 43, 125]) {
    const entries = Array.from(
      { length: count },
      (_, index) =>
        productivityTools[index] ?? { ...productivityTools[0], slug: "future-" + index },
    );
    const branches = paperBranches(entries);
    assert.deepEqual(branches.flat(), entries);
    assert.equal(branches.length, Math.ceil(count / branchCapacity));
    for (const group of branches) {
      assert.ok(group.length <= 6);
      const layout = makeLayout(group.map((tool) => paperMaterial(tool.slug)));
      const pose = project(layout, Array(1 + layout.arms.length + group.length * 2).fill(0));
      assert.equal(pose.pieces.length, group.length);
      assert.ok(pose.pieces.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)));
      assert.ok(Number.isFinite(pose.hook.x));
    }
  }
  assert.equal(paperImage("future-app"), "/paper/tag.webp");
  for (const tool of productivityTools) {
    assert.ok(existsSync(new URL(`../public${paperImage(tool.slug)}`, import.meta.url)), tool.name);
  }
});
