import { type HangingPaper, project } from "./armature";

type PaperPose = ReturnType<typeof project>;
type PaperOrientation = { tilt: number; turn: number };
const orientations = new WeakMap<HTMLImageElement, PaperOrientation>();

/** The applied CSS rotations, in radians, before a sheet leaves the armature. */
export function paperPose(image: HTMLImageElement): PaperOrientation | undefined {
  return orientations.get(image);
}

export function setPaperPose(image: HTMLImageElement, orientation?: PaperOrientation) {
  if (orientation) orientations.set(image, orientation);
  else orientations.delete(image);
}

export const drawingBounds = { x: -35, y: 57, width: 1606, height: 900 };
const { x: xMin, y: yMin, width, height } = drawingBounds;
export const stageViewBox = `${xMin} ${yMin} ${width} ${height}`;
const format = (n: number) => String(Math.round(n * 10) / 10);
const coords = (p: { x: number; y: number }) => `${format(p.x)} ${format(p.y)}`;
const ring = (p: { x: number; y: number }, radius: number) =>
  `M${format(p.x - radius)} ${format(p.y)}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 -${2 * radius} 0`;

export function hardwarePaths(pose: PaperPose) {
  const { hook } = pose;
  return {
    cords: pose.cords.map((c) => `M${coords(c.a)}L${coords(c.b)}`).join(" "),
    rods: pose.rods.map((r) => `M${coords(r.a)}Q${coords(r.control)} ${coords(r.b)}`).join(" "),
    joints: [
      ring(pose.pin, 6.5),
      ...pose.rods.flatMap((r) => [ring(r.pivot, 5.5), ring(r.a, 4.1), ring(r.b, 4.1)]),
    ].join(" "),
    hook: `M${coords(hook)}v8c0 12 14 12 14 -4`,
  };
}
export function anchorStyle(p: HangingPaper) {
  return { left: `${((p.x - xMin) / width) * 100}%`, top: `${((p.y - yMin) / height) * 100}%` };
}
