import type { PaperMaterial } from "./paper-material";

export interface Point {
  x: number;
  y: number;
}
interface Wire {
  a: Point;
  b: Point;
}
interface Rod extends Wire {
  pivot: Point;
  control: Point;
}
interface Arm extends Rod {
  parent: number;
  slot: number;
}
interface Load {
  arm: number;
  slot: number;
  anchor: Point;
}
export interface Layout {
  arms: Arm[];
  papers: Load[];
  hook: Load;
}
export interface HangingPaper extends Point {
  angle: number;
  turn: number;
}
export const branchCapacity = 6;
export function paperBranches<T>(items: readonly T[]): T[][] {
  const branches: T[][] = [];
  for (let i = 0; i < items.length; i += branchCapacity)
    branches.push(items.slice(i, i + branchCapacity));
  return branches;
}
const point = (x: number, y: number): Point => ({ x, y });
const pin = point(763, 85);

function bentRod(parent: number, slot: number, pivot: Point, a: Point, b: Point): Arm {
  // Place one continuous bent wire through its asymmetrical balance point.
  const t = (pivot.x - a.x) / (b.x - a.x),
    u = 1 - t;
  const middleY = (pivot.y - u * u * a.y - t * t * b.y) / (2 * t * u);
  return { parent, slot, pivot, a, b, control: point((a.x + b.x) / 2, middleY) };
}
function hang(arm: number, slot: number, x: number, y: number): Load {
  return { arm, slot, anchor: point(x, y) };
}
function rodPoint(rod: Rod, t: number): Point {
  const u = 1 - t;
  return point(
    u * u * rod.a.x + 2 * u * t * rod.control.x + t * t * rod.b.x,
    u * u * rod.a.y + 2 * u * t * rod.control.y + t * t * rod.b.y,
  );
}

// The six-piece pose follows the original full-scale paper maquette. All
// branches use the same joints, projection and spring solver.
function galleryLayout(): Layout {
  return {
    arms: [
      bentRod(-1, 0, point(763, 170), point(330, 211), point(1030, 250)),
      bentRod(0, 0, point(330, 280), point(149, 302), point(418, 334)),
      bentRod(0, 1, point(1030, 344), point(765, 373), point(1098, 407)),
      bentRod(2, 1, point(1098, 477), point(1023, 498), point(1402, 519)),
      bentRod(3, 0, point(1023, 528), point(932, 555), point(1148, 543)),
    ],
    papers: [
      hang(1, 0, 146, 376),
      hang(1, 1, 418, 451),
      hang(2, 0, 760, 449),
      hang(4, 0, 932, 696),
      hang(4, 1, 1148, 624),
      hang(3, 0.84, 1341, 583),
    ],
    hook: hang(3, 1, 1402, 555),
  };
}

export function makeLayout(materials: PaperMaterial[]): Layout {
  if (materials.length === branchCapacity) return galleryLayout();
  const arms: Arm[] = [],
    papers: Load[] = [];
  let hook = hang(-1, 0, pin.x, 172);
  if (!materials.length) return { arms, papers, hook };
  const span = materials.length >= 4 ? 249 : 279;
  const loads = materials.map((material, i) => ({ x: i * span, mass: material.mass, i }));
  loads.push({
    x: (materials.length - 1) * span + (materials.length === 1 ? 235 : 168),
    mass: 0.43,
    i: materials.length,
  });
  const center = (group: typeof loads) =>
    group.reduce((sum, o) => sum + o.x * o.mass, 0) / group.reduce((sum, o) => sum + o.mass, 0);
  const offset = pin.x - center(loads);
  loads.forEach((load) => {
    load.x += offset;
  });
  function balance(group: typeof loads, parent: number, slot: number, y: number) {
    const mid = Math.ceil(group.length / 2);
    const sides = [group.slice(0, mid), group.slice(mid)];
    const x = center(group),
      left = center(sides[0]),
      right = center(sides[1]);
    const arm = bentRod(
      parent,
      slot,
      point(x, y),
      point(left, y + 15 + 0.07 * (x - left)),
      point(right, y + 18 + 0.09 * (right - x)),
    );
    const index = arms.push(arm) - 1;
    sides.forEach((side, s) => {
      const end = s === 0 ? arm.a : arm.b;
      if (side.length > 1) {
        balance(side, index, s, end.y + 67 + (index % 2) * 14);
      } else if (side[0].i === materials.length) {
        hook = hang(index, s, end.x, end.y + 52);
      } else {
        const i = side[0].i;
        papers[i] = hang(index, s, end.x, end.y + 139 + (i % 3) * 16);
      }
    });
  }
  balance(loads, -1, 0, 201);
  return { arms, papers, hook };
}

export function rotate(p: Point, x: number, y: number, angle: number): Point {
  const c = Math.cos(angle),
    s = Math.sin(angle);
  return point(p.x + x * c - y * s, p.y + x * s + y * c);
}

export function project(layout: Layout, angles: number[]) {
  const rods: Rod[] = [],
    cords: Wire[] = [],
    armAngles: number[] = [];
  const paperStart = 1 + layout.arms.length,
    turnStart = paperStart + layout.papers.length;
  function support(arm: number, slot: number) {
    return arm < 0
      ? { at: pin, rest: pin, tilt: angles[0] }
      : {
          at: rodPoint(rods[arm], slot),
          rest: rodPoint(layout.arms[arm], slot),
          tilt: armAngles[arm],
        };
  }
  for (const [i, arm] of layout.arms.entries()) {
    const parent = support(arm.parent, arm.slot);
    const pivot = rotate(
      parent.at,
      arm.pivot.x - parent.rest.x,
      arm.pivot.y - parent.rest.y,
      parent.tilt * (arm.parent < 0 ? 1 : 0.16),
    );
    const tilt = angles[1 + i] + parent.tilt * 0.09;
    const move = (p: Point) => rotate(pivot, p.x - arm.pivot.x, p.y - arm.pivot.y, tilt);
    armAngles.push(tilt);
    rods.push({ pivot, a: move(arm.a), control: move(arm.control), b: move(arm.b) });
    cords.push({ a: parent.at, b: pivot });
  }
  const pieces: HangingPaper[] = layout.papers.map((load, i) => {
    const parent = support(load.arm, load.slot);
    const angle = angles[paperStart + i] + 0.15 * parent.tilt;
    const anchor = rotate(
      parent.at,
      load.anchor.x - parent.rest.x,
      load.anchor.y - parent.rest.y,
      angle,
    );
    cords.push({ a: parent.at, b: anchor });
    return {
      ...anchor,
      angle: 0.82 * angle - 0.11 * parent.tilt,
      turn: angles[turnStart + i] + 0.22 * angles[paperStart + i],
    };
  });
  const supportHook = support(layout.hook.arm, layout.hook.slot);
  const hook = rotate(
    supportHook.at,
    layout.hook.anchor.x - supportHook.rest.x,
    layout.hook.anchor.y - supportHook.rest.y,
    supportHook.tilt * 0.24,
  );
  cords.push({ a: supportHook.at, b: hook });
  return { rods, cords, pieces, hook, pin };
}
