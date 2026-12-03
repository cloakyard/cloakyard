import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
  paperBranches,
  branchCapacity,
  makeLayout,
  project,
} from "../src/components/mobile/armature.ts";
import { markRegistration } from "../src/components/mobile/mark-registration.ts";
import { productivityTools } from "../src/data/tools.ts";

test("adding registered apps preserves each complete or partial branch", () => {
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
      const layout = makeLayout(group.length);
      const pose = project(layout, Array(1 + layout.arms.length + group.length * 2).fill(0));
      assert.equal(pose.pieces.length, group.length);
      assert.ok(pose.pieces.every((p) => Number.isFinite(p.x) && Number.isFinite(p.y)));
    }
  }
});

test("the cord meets each registered circle at its visible top centre in both appearances", () => {
  for (const tool of productivityTools) {
    const registration = markRegistration(tool.logoInset);
    for (const asset of [tool.logo, tool.logo.replace(/\.svg$/, "-dark.svg")]) {
      const svg = readFileSync(new URL(`../public${asset}`, import.meta.url), "utf8");
      const viewBox = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
      const clip = svg.match(
        /<clipPath id="tile-clip">\s*<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/,
      );
      assert.ok(svg.length, `${tool.name} supplies its registered mark`);
      // The family masters expose their circle explicitly. Future brand sources may
      // describe the same edge with a path; those still use the declared inset.
      if (!viewBox || !clip) continue;
      const size = Number(viewBox[1]);
      assert.equal(size, Number(viewBox[2]));
      const [, x, y, radius] = clip.map(Number);
      assert.equal(registration.pinX / registration.size, x / size);
      assert.ok(Math.abs(registration.pinY / registration.size - (y - radius) / size) < 1e-8);
      assert.ok(Math.abs((registration.size * 2 * radius) / size - markRegistration().size) < 1e-8);
    }
  }
});

test("only loaded supports are drawn, from one central cord to a full mobile", () => {
  for (let count = 0; count <= branchCapacity; count++) {
    const layout = makeLayout(count);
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
      const moment = rest.pieces.reduce((sum, piece) => sum + piece.x - rest.pin.x, 0);
      assert.ok(Math.abs(moment) < 1e-8, "A generated branch balances only its real loads");
    }
  }
});
