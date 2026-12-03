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

test("adding tools preserves each branch and uses the glass tag for future apps", () => {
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
    }
  }
  assert.equal(paperImage("future-app"), "/glass/tag.webp");
  for (const tool of productivityTools) {
    assert.ok(existsSync(new URL(`../public${paperImage(tool.slug)}`, import.meta.url)), tool.name);
  }
});

test("only loaded supports are drawn, from one central cord to a full mobile", () => {
  for (let count = 0; count <= branchCapacity; count++) {
    const materials = productivityTools.slice(0, count).map((tool) => paperMaterial(tool.slug));
    const layout = makeLayout(materials);
    const angles = Array(1 + layout.arms.length + count * 2).fill(0);
    assert.equal(layout.arms.length, Math.max(0, count - 1));
    for (const pose of [
      project(layout, angles),
      project(
        layout,
        angles.map((_, index) => 0.16 * Math.cos(index)),
      ),
    ]) {
      const starts = pose.cords.map((cord) => cord.a);
      const actualEnds = pose.cords.map((cord) => cord.b);
      const supports = count ? [pose.pin, ...pose.rods.flatMap((rod) => [rod.a, rod.b])] : [];
      assert.equal(starts.length, supports.length);
      for (const support of supports) {
        assert.equal(
          starts.filter((end) => end.x === support.x && end.y === support.y).length,
          1,
          "Each rod end or ceiling pin must carry exactly one occupied cord",
        );
      }
      assert.deepEqual(actualEnds, [
        ...pose.rods.map((rod) => rod.pivot),
        ...pose.pieces.map(({ x, y }) => ({ x, y })),
      ]);
    }
    if (count > 0 && count < branchCapacity) {
      const rest = project(layout, angles);
      const moment = rest.pieces.reduce(
        (sum, piece, i) => sum + (piece.x - rest.pin.x) * materials[i].mass,
        0,
      );
      assert.ok(Math.abs(moment) < 1e-8, "A generated branch balances only its real loads");
    }
  }
});
