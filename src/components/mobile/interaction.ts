import { hardwarePaths, drawingBounds, setPaperPose } from "./artwork";
import { createSprings } from "./physics";
import type { Layout } from "./armature";
import type { PaperMaterial } from "./paper-material";
const { x: xMin, y: yMin, width, height } = drawingBounds;

/** Animation updates the hanging pieces and their supports without React renders. */
export function mountMobile(
  stage: HTMLDivElement,
  layout: Layout,
  materials: PaperMaterial[],
  describe: (i: number) => void,
) {
  const springs = createSprings(layout, materials),
    rest = springs.pose();
  const sheets = [...stage.querySelectorAll<HTMLDivElement>(".paper-leaf")];
  const grips = [...stage.querySelectorAll<HTMLButtonElement>(".paper-grip")];
  const papers = [...stage.querySelectorAll<HTMLImageElement>("img[data-paper-piece]")];
  const hardware = [...stage.querySelectorAll<SVGPathElement>("[data-wire]")];
  const coarse = window.matchMedia("(any-pointer: coarse)");
  const controller = new AbortController(),
    opts = { signal: controller.signal };
  let frame = 0,
    previous = 0,
    visible = false,
    pageHidden = false;
  let sw = stage.clientWidth,
    sh = stage.clientHeight;
  let dragging: { id: number; index: number; x: number; y: number; moved: boolean } | null = null;
  let ignoreClick = false;
  function paint() {
    const sx = sw / width,
      sy = sh / height,
      pose = springs.pose(),
      paths = hardwarePaths(pose);
    for (const path of hardware)
      path.setAttribute("d", paths[path.dataset.wire as keyof typeof paths]);
    const touch = coarse.matches;
    const paperScale = sx * (sw <= 510 ? 1.18 : 1);
    const boxes = pose.pieces.map((p, i) => {
      const material = materials[i],
        begin = rest.pieces[i];
      const dx = (p.x - begin.x) * sx,
        dy = (p.y - begin.y) * sy;
      const tilt = p.angle,
        turn = p.turn * 1.65;
      setPaperPose(papers[i], { tilt, turn });
      sheets[i].style.transform =
        `translate(${dx}px,${dy}px) rotate(${tilt}rad) rotateY(${turn}rad)`;
      const cx = (material.width / 2 - material.pinX) * paperScale,
        cy = (material.height / 2 - material.pinY) * paperScale;
      const halfW = Math.max(
        touch ? 22 : 14,
        (material.width * paperScale * Math.max(0.5, Math.abs(Math.cos(p.turn * 1.65)))) / 2,
      );
      const halfH = Math.max(touch ? 22 : 14, (material.height * paperScale) / 2);
      const x = (p.x - xMin) * sx + cx * Math.cos(p.angle) - cy * Math.sin(p.angle);
      const y = (p.y - yMin) * sy + cy * Math.cos(p.angle) + cx * Math.sin(p.angle);
      return { x, y, halfW, halfH };
    });
    // On a narrow phone, enlarge the touch targets outwards along the arm.
    // Preserve the actual silhouettes and keep adjacent hit areas disjoint.
    if (touch && sw < 385 && boxes.length && sw >= 44 * boxes.length) {
      boxes.forEach((b, i) => {
        b.halfW = 22;
        b.x = Math.max(b.x, i ? boxes[i - 1].x + 44 : 22);
      });
      for (let i = boxes.length - 1; i >= 0; i--)
        boxes[i].x = Math.min(boxes[i].x, i === boxes.length - 1 ? sw - 22 : boxes[i + 1].x - 44);
    }
    boxes.forEach((b, i) => {
      const style = grips[i].style;
      style.width = `${2 * b.halfW}px`;
      style.height = `${2 * b.halfH}px`;
      style.transform = `translate(${b.x - b.halfW}px,${b.y - b.halfH}px)`;
    });
    stage.dataset.paperReady = "";
  }
  function render(time: number) {
    frame = 0;
    const active = springs.step(previous ? (time - previous) / 1000 : 1 / 60);
    previous = time;
    paint();
    if (papers.some((paper) => paper.hasAttribute("data-paper-travelling"))) {
      stage.dispatchEvent(new Event("paper-pose-change"));
    }
    if (active) wake();
    else previous = 0;
  }
  function wake() {
    if (!frame && visible && !document.hidden && !pageHidden) frame = requestAnimationFrame(render);
  }
  function release() {
    if (!dragging) return;
    const { index, id } = dragging;
    dragging = null;
    springs.release();
    grips[index].removeAttribute("data-held");
    if (grips[index].hasPointerCapture(id)) grips[index].releasePointerCapture(id);
  }
  function syncGrips() {
    // Transfer the individual handle at the same handoff as its visible sheet.
    if (dragging && papers[dragging.index].hasAttribute("data-paper-travelling")) {
      release();
      ignoreClick = true;
      wake();
    }
    papers.forEach((paper, i) => {
      grips[i].disabled = paper.hasAttribute("data-paper-travelling");
    });
  }
  const handoff = new MutationObserver(syncGrips);
  for (const paper of papers)
    handoff.observe(paper, { attributeFilter: ["data-paper-travelling"] });
  syncGrips();
  function settle() {
    release();
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    springs.reset();
    paint();
  }
  const onVisibility = () => {
    if (!visible || document.hidden || pageHidden) settle();
  };
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    onVisibility();
  });
  observer.observe(stage);
  const size = new ResizeObserver(() => {
    sw = stage.clientWidth;
    sh = stage.clientHeight;
    paint();
  });
  size.observe(stage);
  coarse.addEventListener("change", paint, opts);
  document.addEventListener("visibilitychange", onVisibility, opts);
  window.addEventListener(
    "pagehide",
    () => {
      pageHidden = true;
      onVisibility();
    },
    opts,
  );
  window.addEventListener(
    "pageshow",
    () => {
      pageHidden = false;
    },
    opts,
  );
  for (const [i, handle] of grips.entries()) {
    handle.addEventListener(
      "pointerdown",
      (e) => {
        if (dragging || !e.isPrimary || e.button !== 0) return;
        ignoreClick = false;
        describe(i);
        handle.setPointerCapture(e.pointerId);
        handle.dataset.held = "";
        dragging = { id: e.pointerId, index: i, x: e.clientX, y: e.clientY, moved: false };
        springs.grab(i);
      },
      opts,
    );
    handle.addEventListener(
      "pointermove",
      (e) => {
        if (!dragging || dragging.id !== e.pointerId) return;
        const dx = e.clientX - dragging.x,
          dy = e.clientY - dragging.y;
        if (Math.hypot(dx, dy) > 3) dragging.moved = true;
        if (dragging.moved && sw && sh) {
          springs.pull((dx * width) / sw, (dy * height) / sh);
          wake();
        }
      },
      opts,
    );
    handle.addEventListener(
      "pointerup",
      (e) => {
        if (dragging?.id !== e.pointerId) return;
        ignoreClick = dragging.moved;
        release();
        wake();
      },
      opts,
    );
    const cancel = (e: PointerEvent) => {
      if (dragging?.id === e.pointerId) {
        ignoreClick = true;
        release();
        wake();
      }
    };
    handle.addEventListener("pointercancel", cancel, opts);
    handle.addEventListener("lostpointercapture", cancel, opts);
    handle.addEventListener(
      "click",
      (e) => {
        if (e.detail === 0 || !ignoreClick) {
          describe(i);
          springs.nudge(i);
          wake();
        }
        ignoreClick = false;
      },
      opts,
    );
    handle.addEventListener(
      "keydown",
      (e) => {
        if (e.repeat && (e.key === "Enter" || e.key === " ")) e.preventDefault();
      },
      opts,
    );
    handle.addEventListener("focus", () => describe(i), opts);
  }
  paint();
  return () => {
    controller.abort();
    observer.disconnect();
    size.disconnect();
    handoff.disconnect();
    cancelAnimationFrame(frame);
    release();
    for (const paper of papers) setPaperPose(paper);
    delete stage.dataset.paperReady;
  };
}
