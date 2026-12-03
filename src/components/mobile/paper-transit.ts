import { Euler } from "three/src/math/Euler.js";
import { Matrix4 } from "three/src/math/Matrix4.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { paperMotionRestriction } from "./motion-preferences";
import { closingCell, createPaperFold, solidCells } from "./paper-fold";
import "./paper-transit.css";

type PaperBox = { x: number; y: number; width: number; height: number };
const travelling = "data-paper-travelling";
const unit = (value: number) => Math.max(0, Math.min(1, value));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const progress = (value: number, from: number, to: number) =>
  unit((value - from) / Math.max(0.0001, to - from));
const smooth = (t: number) => t * t * (3 - 2 * t);
const centered = (rect: DOMRect): PaperBox => ({
  x: rect.left + rect.width / 2,
  y: rect.top + rect.height / 2,
  width: rect.width,
  height: rect.height,
});

function trace(
  from: PaperBox,
  to: PaperBox,
  time: number,
  span: number,
  width: number,
  height: number,
  side: number,
) {
  const t = smooth(time);
  const arc = Math.sin(Math.PI * t);
  // Long transfers pass outside the reading column and return from that edge.
  const long = smooth(progress(span, height * 0.6, height * 1.35));
  const edge = long * smooth(Math.min(unit(t / 0.25), unit((1 - t) / 0.23)));
  const shrink = 1 - arc * (0.1 + 0.46 * long);
  return {
    x: mix(
      mix(from.x, to.x, t) + side * arc * Math.min(36, width * 0.06),
      side < 0 ? -40 : width + 40,
      edge,
    ),
    y: mix(from.y, to.y, t) - 16 * arc,
    width: mix(from.width, to.width, t) * shrink,
    height: mix(from.height, to.height, t) * shrink,
    turn: side * Math.sin(2 * Math.PI * t) * (0.32 + long * 0.56),
    tilt: side * arc * 0.18,
  };
}

function textClearance(x: number, y: number, radiusX: number, radiusY: number, boxes: DOMRect[]) {
  let distance = 20;
  for (const box of boxes) {
    // Include the paper's soft shadow and begin fading before any type is covered.
    const gap = Math.max(
      box.left - x - radiusX - 8,
      x - radiusX - box.right - 4,
      box.top - y - radiusY - 9,
      y - radiusY - box.bottom - 4,
    );
    distance = Math.min(distance, gap);
    if (distance <= 0) return 0;
  }
  return smooth(unit(distance / 20));
}

/** Mount only on the directory. Real images and links remain the static fallback. */
export function mountPaperTransit(root: HTMLElement): () => void {
  const hero = root.querySelector<HTMLElement>("[data-paper-hero]");
  const close = root.querySelector<HTMLElement>("[data-paper-close]");
  // Product lists are grouped by platform. Keep branch and brand-cell ownership
  // in registry order when a new web app is listed ahead of the macOS tools.
  const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-paper-slot]")).sort(
    (left, right) => Number(left.dataset.paperIndex) - Number(right.dataset.paperIndex),
  );
  if (!hero || !close || !slots.length || paperMotionRestriction()) return () => {};

  const layer = document.createElement("div");
  layer.className = "paper-transit-layer";
  layer.setAttribute("aria-hidden", "true");
  layer.inert = true;
  document.body.append(layer);

  const papers = slots.flatMap((slot, index) => {
    const image = slot.querySelector("img");
    const slug = slot.dataset.paperSlot;
    if (!image || !slug) return [];
    const clone = document.createElement("img");
    clone.alt = "";
    clone.draggable = false;
    clone.className = "paper-transit-sheet";
    clone.dataset.paperTransit = slug;
    clone.hidden = true;
    // Reuse the exact file selected by the native, theme-aware artwork.
    // Wait for the native image to load before sharing its cached resource.
    layer.append(clone);
    return [
      {
        slot,
        slug,
        image,
        clone,
        index,
        cube: index < solidCells ? createPaperFold(layer, index) : null,
      },
    ];
  });
  if (!papers.length) {
    layer.remove();
    return () => {};
  }
  const vacant = createPaperFold(layer, Math.min(papers.length, solidCells), true);
  const rotation = new Euler(0, 0, 0, "ZXY");
  const matrix = new Matrix4();
  const scale = new Vector3();
  let frame = 0,
    removed = false;
  let sources = new Map<string, HTMLImageElement>();

  // Only nearby copy needs collision tests, even for a large tool registry.
  const nearby = new Set<Element>();
  const copy = Array.from(
    root.querySelectorAll(
      "header, h1, h2, h3, p, a, button, summary, .tool-info, .tool-group-heading, .curiosity-inner, .principle, [data-paper-protect]",
    ),
  ).filter((node) => !node.closest("[data-paper-hero],[data-paper-slot],[data-paper-close]"));
  const viewport = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) nearby.add(entry.target);
        else nearby.delete(entry.target);
      }
      request();
    },
    { rootMargin: "180px" },
  );
  for (const node of copy) viewport.observe(node);

  function refreshSources() {
    for (const source of sources.values()) source.removeAttribute(travelling);
    sources = new Map(
      Array.from(hero!.querySelectorAll<HTMLImageElement>("img[data-paper-piece]"), (image) => [
        image.dataset.paperPiece!,
        image,
      ]),
    );
    request();
  }

  function draw() {
    frame = 0;
    if (removed || document.hidden) return;
    const scroll = window.scrollY;
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const heroRect = hero!.getBoundingClientRect();
    const closeRect = close!.getBoundingClientRect();
    if (!heroRect.width || !closeRect.width || !width || !height) return;
    const maximum = Math.max(0, document.documentElement.scrollHeight - height);
    const start = Math.max(
      12,
      heroRect.top + scroll - height * (papers.length > solidCells ? 0.14 : 0.4),
    );
    const text = Array.from(nearby, (node) => node.getBoundingClientRect());
    const closeVisible = closeRect.top < height + 140 && closeRect.bottom > -140;
    let lastFold = 1,
      drawingMark = false,
      leavingHero = false;

    // Read all geometry before changing any fallback state or overlay transform.
    const layout = papers.map((item) => {
      const source = sources.get(item.slug);
      return {
        item,
        source,
        sourceBox: source ? centered(source.getBoundingClientRect()) : null,
        dest: centered(item.image.getBoundingClientRect()),
      };
    });
    for (const { item, source, sourceBox, dest } of layout) {
      const { slot, image, clone, cube, index } = item;
      clone.hidden = true;
      if (cube) cube.node.hidden = true;
      if (!image.complete || !image.naturalWidth) {
        source?.removeAttribute(travelling);
        image.removeAttribute(travelling);
        slot.removeAttribute("data-paper-away");
        if (cube) lastFold = 0;
        continue;
      }
      const url = image.currentSrc || image.src;
      if (clone.src !== url) clone.src = url;
      const side = dest.x < width / 2 ? -1 : 1;
      const begin = start + (index % solidCells) * Math.min(7, height * 0.01);
      const dock = Math.max(begin + Math.min(190, height * 0.28), dest.y + scroll - height * 0.78);
      const leave = Math.max(
        dock + height * 0.15,
        dest.y + scroll + dest.height / 2 - Math.min(24, height * 0.02),
      );
      const end = Math.max(
        leave + 1,
        Math.min(
          maximum,
          cube
            ? closeRect.top + scroll + closeRect.height / 2 - height * (0.51 - 0.017 * index)
            : leave + Math.min(160, height * 0.23),
        ),
      );
      const arrival = progress(scroll, begin, dock);
      const departure = progress(scroll, leave, end);
      const underway = (arrival > 0 && arrival < 1) || (departure > 0 && departure < 1);
      const foldLength = Math.min(end - leave, Math.max(120, Math.min(285, height * 0.43)));
      const fold = cube ? smooth(progress(scroll, end - foldLength, end)) : 0;
      if (cube) lastFold = Math.min(lastFold, fold);
      leavingHero ||= !!source && arrival > 0.18;
      source?.toggleAttribute(travelling, arrival > 0);
      const docked = arrival === 1 && departure === 0;
      image.toggleAttribute(travelling, !docked);
      slot.toggleAttribute("data-paper-away", !docked);
      if (!underway && !(cube && fold > 0 && closeVisible)) continue;

      let origin: PaperBox,
        destination: PaperBox,
        t: number,
        span: number,
        alpha = 1;
      if (departure > 0) {
        origin = dest;
        destination = cube
          ? closingCell(closeRect, index)
          : {
              ...dest,
              x: dest.x + side * 30,
              y: dest.y - 30,
              width: dest.width * 0.7,
              height: dest.height * 0.7,
            };
        t = departure;
        span = end - leave;
        if (!cube) alpha = 1 - smooth(t);
      } else {
        // Pieces from an unshown branch arrive at their shelf from its outer margin.
        const available = Math.min(150, height * 0.24, dock - begin);
        t = source ? arrival : progress(scroll, dock - available, dock);
        if (!t) continue;
        origin = sourceBox ?? {
          ...dest,
          x: side < 0 ? -dest.width : width + dest.width,
          y: dest.y - 40,
        };
        destination = dest;
        span = source ? dock - begin : available;
        if (!source) alpha = smooth(t);
      }
      const flight = trace(origin, destination, t, span, width, height, side);
      if (flight.y < -150 || flight.y > height + 150) continue;
      rotation.set(-0.1 * Math.sin(flight.turn), flight.turn + fold * 1.45, flight.tilt, "ZXY");
      matrix
        .makeRotationFromEuler(rotation)
        .scale(
          scale.set(flight.width / image.naturalWidth, flight.height / image.naturalHeight, 1),
        );
      const m = matrix.elements;
      const radiusX =
        (Math.abs(m[0]) * image.naturalWidth + Math.abs(m[4]) * image.naturalHeight) / 2;
      const radiusY =
        (Math.abs(m[1]) * image.naturalWidth + Math.abs(m[5]) * image.naturalHeight) / 2;
      const clearance = underway
        ? textClearance(
            flight.x,
            flight.y,
            Math.max(radiusX, fold * flight.width),
            Math.max(radiusY, fold * flight.height),
            text,
          )
        : 1;
      const paperOpacity = (1 - smooth(progress(fold, 0.04, 0.58))) * clearance * alpha;
      if (paperOpacity > 0.001 && underway) {
        clone.style.width = image.naturalWidth + "px";
        clone.style.height = image.naturalHeight + "px";
        matrix.setPosition(flight.x, flight.y, 0);
        clone.style.transform = `matrix3d(${m.join(",")}) translate(-50%, -50%)`;
        clone.style.opacity = String(paperOpacity);
        clone.hidden = false;
      }
      if (cube && fold > 0.035) {
        const amount = smooth(progress(fold, 0.1, 0.97));
        const edge = closingCell(closeRect, index).width * mix(0.55, 1, amount);
        cube.place(
          flight.x,
          flight.y,
          edge,
          amount,
          smooth(progress(fold, 0.035, 0.46)) * clearance,
        );
        drawingMark = true;
      }
    }
    vacant.node.hidden = true;
    if (drawingMark && lastFold > 0.7) {
      const cell = closingCell(closeRect, Math.min(papers.length, solidCells));
      vacant.place(cell.x, cell.y, cell.width, 1, 0.62 * smooth(progress(lastFold, 0.7, 1)));
    }
    close!.toggleAttribute(travelling, drawingMark);
    hero!.toggleAttribute(travelling, leavingHero);
  }

  function request() {
    if (!removed && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(request);
  resize.observe(root);
  resize.observe(hero);
  resize.observe(close);
  const events = new AbortController();
  const { signal } = events;
  window.addEventListener("scroll", request, { passive: true, signal });
  window.addEventListener("resize", request, { signal });
  window.addEventListener("pageshow", request, { signal });
  document.addEventListener("visibilitychange", request, { signal });
  root.addEventListener("load", request, { capture: true, signal });
  hero.addEventListener("paper-branch-change", refreshSources, { signal });
  refreshSources();

  return () => {
    removed = true;
    cancelAnimationFrame(frame);
    events.abort();
    viewport.disconnect();
    resize.disconnect();
    hero.removeAttribute(travelling);
    close.removeAttribute(travelling);
    for (const source of sources.values()) source.removeAttribute(travelling);
    for (const { image, slot } of papers) {
      image.removeAttribute(travelling);
      slot.removeAttribute("data-paper-away");
    }
    layer.remove();
  };
}
