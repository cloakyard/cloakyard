import { Euler } from "three/src/math/Euler.js";
import { Vector3 } from "three/src/math/Vector3.js";

// Centres of the six cells and the open cell in the circular family mark,
// measured in the mark's 128-unit artwork coordinates.
const cells = [
  [64, 65.45],
  [42.8, 76.05],
  [85.2, 76.05],
  [64, 86.65],
  [64, 40.95],
  [42.8, 51.55],
  [85.2, 51.55],
] as const;

export const solidCells = cells.length - 1;
const svgNamespace = "http://www.w3.org/2000/svg";
let paintSequence = 0;

export function closingCell(rect: DOMRect, index: number) {
  const unit = (Math.min(rect.width, rect.height) * 0.86) / 89.6;
  const [x, y] = cells[index];
  return {
    x: rect.left + rect.width / 2 + (x - 64) * unit,
    y: rect.top + rect.height / 2 + (y - 63.8) * unit,
    width: 29.14 * unit,
    height: 29.14 * unit,
  };
}

export function createPaperFold(layer: HTMLElement, index: number, outlined = false) {
  const node = document.createElement("div");
  node.className = "paper-fold";
  node.dataset.paperCell = outlined ? "open" : String(index);
  // Nearer cells paint over the rear faces in the same order as the brand artwork.
  node.style.zIndex = String(index + 1);
  const svg = document.createElementNS(svgNamespace, "svg");
  svg.setAttribute("viewBox", "-64 -64 128 128");
  const paints = document.createElementNS(svgNamespace, "defs");
  const paintId = ++paintSequence;
  svg.append(paints);
  const faces = ["front", "right", "top"].map((name) => {
    const face = document.createElementNS(svgNamespace, "polygon");
    face.setAttribute("class", `paper-fold-${name}`);
    if (!outlined) {
      // Keep each paint inside its own cell so it also works when neighbouring
      // cells are hidden or have not yet started folding.
      const gradient = document.createElementNS(svgNamespace, "linearGradient");
      gradient.id = `yard-satin-${paintId}-${name}`;
      gradient.setAttribute("class", `paper-fold-paint-${name}`);
      gradient.setAttribute("x2", "85%");
      gradient.setAttribute("y2", "100%");
      for (const [offset, tone] of [
        ["0", "light"],
        [".44", "satin"],
        ["1", "depth"],
      ]) {
        const stop = document.createElementNS(svgNamespace, "stop");
        stop.setAttribute("offset", offset);
        stop.setAttribute("stop-color", `var(--fold-${tone})`);
        gradient.append(stop);
      }
      paints.append(gradient);
      face.setAttribute("fill", `url(#${gradient.id})`);
    }
    svg.append(face);
    return face;
  });
  node.append(svg);
  const rotation = new Euler();
  const point = new Vector3();
  let previousFold = -1;
  function crease(amount: number) {
    // Work in screen coordinates (+Y down). The right and top squares share
    // crease lines with the front. A single orthographic projection keeps the
    // folds identical in WebKit and Chromium, including transparent edges.
    rotation.set((-Math.PI * amount) / 6, ((16 - 61 * amount) * Math.PI) / 180, 0);
    const hinge = (Math.PI * amount) / 2;
    const edge = 32 + 64 * Math.cos(hinge);
    const depth = 32 - 64 * Math.sin(hinge);
    const corners = [
      [
        [-32, -32, 32],
        [32, -32, 32],
        [32, 32, 32],
        [-32, 32, 32],
      ],
      [
        [32, -32, 32],
        [edge, -32, depth],
        [edge, 32, depth],
        [32, 32, 32],
      ],
      [
        [-32, -32, 32],
        [-32, -edge, depth],
        [32, -edge, depth],
        [32, -32, 32],
      ],
    ];
    corners.forEach((vertices, i) => {
      faces[i].setAttribute(
        "points",
        vertices
          .map(([x, y, z]) => {
            point.set(x, y, z).applyEuler(rotation);
            return `${point.x.toFixed(2)},${point.y.toFixed(2)}`;
          })
          .join(" "),
      );
    });
  }
  node.hidden = true;
  layer.append(node);
  return {
    node,
    place(x: number, y: number, side: number, fold: number, opacity: number) {
      node.hidden = opacity <= 0;
      if (node.hidden) return;
      node.style.opacity = String(opacity);
      node.style.transform = `translate3d(${x}px,${y}px,0) scale(${side / 64})`;
      if (fold !== previousFold) {
        crease(fold);
        previousFold = fold;
      }
    },
  };
}
