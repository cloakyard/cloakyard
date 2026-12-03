import { project, rotate, type Layout, type Point } from "./armature";
import type { PaperMaterial } from "./paper-material";

const clamp = (v: number, low: number, high: number) => Math.max(low, Math.min(high, v));
interface Grip {
  index: number;
  start: Point;
  base: number[];
  target: number[];
  joints: number[];
  weights: number[];
}

/** A spring for the hanging cord, each bearing, and each sheet's swing and twist. */
export function createSprings(layout: Layout, materials: PaperMaterial[]) {
  const leaf = 1 + layout.arms.length,
    twist = leaf + materials.length;
  const angle: number[] = Array(twist + materials.length).fill(0);
  const velocity = angle.slice();
  const limits = angle.map((_, joint) =>
    joint === 0 ? 0.4 : joint < leaf ? 0.38 : joint < twist ? 0.87 : 1,
  );
  let held: Grip | null = null;
  let direction = 1;
  function pointOnSheet(q: number[], i: number) {
    const p = project(layout, q).pieces[i];
    return rotate(p, 0, materials[i].height * 0.48, p.angle);
  }
  function grab(i: number) {
    if (!layout.papers[i]) return;
    const joints = [0, leaf + i],
      weights = [0.23, 1 / materials[i].mass];
    let arm = layout.papers[i].arm,
      weight = 0.72;
    while (arm >= 0) {
      joints.push(arm + 1);
      weights.push(weight);
      weight *= 0.66;
      arm = layout.arms[arm].parent;
    }
    held = {
      index: i,
      joints,
      weights,
      start: pointOnSheet(angle, i),
      base: angle.slice(),
      target: angle.slice(),
    };
  }
  function pull(dx: number, dy: number) {
    if (!held || !Number.isFinite(dx) || !Number.isFinite(dy)) return;
    const { index: i, base, joints, weights, start, target } = held;
    const q = base.slice();
    const x = start.x + 190 * Math.tanh(dx / 190),
      y = start.y + 136 * Math.tanh(dy / 136);
    // A damped two-axis inverse solve shares the pull between its parent
    // bearings. The paper follows the finger and its counterweight rises.
    for (let iteration = 0; iteration < 5; iteration++) {
      const grip = pointOnSheet(q, i);
      const ex = x - grip.x,
        ey = y - grip.y;
      if (Math.hypot(ex, ey) < 0.65) break;
      let xx = 14,
        xy = 0,
        yy = 14;
      const jacobian = joints.map((joint, j) => {
        q[joint] += 0.001;
        const next = pointOnSheet(q, i);
        q[joint] -= 0.001;
        const ax = (next.x - grip.x) * 1000,
          ay = (next.y - grip.y) * 1000,
          w = weights[j];
        xx += w * ax * ax;
        xy += w * ax * ay;
        yy += w * ay * ay;
        return { ax, ay, w };
      });
      const determinant = xx * yy - xy * xy;
      const fx = (yy * ex - xy * ey) / determinant,
        fy = (xx * ey - xy * ex) / determinant;
      joints.forEach((joint, j) => {
        const { ax, ay, w } = jacobian[j];
        const delta = clamp(w * (ax * fx + ay * fy), -0.34, 0.34);
        q[joint] = clamp(q[joint] + delta, -limits[joint], limits[joint]);
      });
    }
    target.fill(0);
    for (const joint of joints) target[joint] = q[joint];
    target[twist + i] = clamp(base[twist + i] + dx * 0.0043 - dy * 0.0008, -1, 1);
  }
  function nudge(i: number) {
    if (!materials[i]) return;
    grab(i);
    const grip = held;
    if (!grip) return;
    pull((direction * 70) / materials[i].mass, 57);
    direction *= -1;
    for (const joint of [...grip.joints, twist + i]) {
      velocity[joint] = clamp(
        velocity[joint] * 0.6 + (grip.target[joint] - angle[joint]) * 8.8,
        -6,
        6,
      );
    }
    held = null;
  }
  function step(seconds: number) {
    const dt = clamp(seconds, 0, 1 / 15),
      samples = Math.max(1, Math.ceil(dt * 150)),
      h = dt / samples;
    for (let s = 0; s < samples; s++) {
      for (let j = 0; j < angle.length; j++) {
        const controlled = held && (held.joints.includes(j) || j === twist + held.index);
        const atRest = held?.target[j] ?? 0;
        const isPaper = j >= leaf && j < twist;
        const mass = isPaper ? materials[j - leaf].mass : 1;
        const spring = controlled ? 630 : j < leaf ? 49 : 54 / mass;
        const damping = controlled ? 41 : j >= twist ? 6.5 : 7;
        let force = spring * (atRest - angle[j]) - damping * velocity[j];
        if (!controlled && isPaper)
          force += (1.55 * velocity[layout.papers[j - leaf].arm + 1]) / mass;
        if (!controlled && j >= twist) force += 1.75 * velocity[leaf + j - twist];
        velocity[j] = clamp(velocity[j] + force * h, -8, 8);
        angle[j] = clamp(angle[j] + velocity[j] * h, -limits[j], limits[j]);
      }
    }
    const active = velocity.some(
      (v, j) => Math.abs(v) > 0.004 || Math.abs(angle[j] - (held?.target[j] ?? 0)) > 0.00055,
    );
    if (!active) {
      for (let j = 0; j < angle.length; j++) angle[j] = held?.target[j] ?? 0;
      velocity.fill(0);
    }
    return active;
  }
  return {
    pose: () => project(layout, angle),
    grab,
    pull,
    nudge,
    step,
    release() {
      held = null;
    },
    reset() {
      held = null;
      angle.fill(0);
      velocity.fill(0);
      direction = 1;
    },
  };
}
