import { Euler } from "three/src/math/Euler.js";
import { Matrix4 } from "three/src/math/Matrix4.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { paperPose } from "./artwork";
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

function traceDeparture(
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

function traceArrival(
  from: PaperBox,
  to: PaperBox,
  time: number,
  clearY: number,
  lane?: { y: number; release: number; settle: number },
  orientation?: { tilt: number; turn: number },
) {
  const t = smooth(time);
  // On narrow screens the mobile fans into a column. Each object holds its
  // own height until its app reaches it, then eases into the scrolling row.
  let sideways: number;
  let y: number;
  if (lane) {
    const free = mix(from.y, lane.y, smooth(lane.release));
    // Keep each object's release height. As the first heading approaches,
    // complete the horizontal turn before the object can reach its lettering.
    const turn = smooth(Math.min(1, lane.release * 1.4));
    const approachingHeading = smooth(progress(free, from.y, clearY));
    sideways = turn + (1 - turn) * approachingHeading;
    const overlap = Math.max(0, lane.settle - Math.abs(free - to.y));
    y = Math.min(free, to.y) - (overlap * overlap) / (4 * lane.settle);
  } else {
    // Cross above the directory, then descend down the artwork track. Match
    // velocity at the bend to keep the object moving as it turns downward.
    const crossing = Math.max(from.y, Math.min(clearY, to.y));
    const split = 0.64;
    const approach = progress(time, 0, split);
    const descent = progress(time, split, 1);
    const speed = Math.min((crossing - from.y) / split, (to.y - crossing) / (1 - split));
    sideways = smooth(approach);
    y =
      time < split
        ? mix(from.y, crossing, smooth(approach)) - speed * split * approach ** 2 * (1 - approach)
        : mix(crossing, to.y, smooth(descent)) + speed * (1 - split) * descent * (1 - descent) ** 2;
  }
  const lean = Math.sin(Math.PI * t) * Math.sign(to.x - from.x);
  return {
    x: mix(from.x, to.x, sideways),
    y,
    width: mix(from.width, to.width, t),
    height: mix(from.height, to.height, t),
    turn: (orientation?.turn ?? 0) * (1 - t) + lean * 0.22,
    tilt: (orientation?.tilt ?? 0) * (1 - t) + lean * 0.085,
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
  root.append(layer);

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
  let rigOpacity = -1;

  // Cache page-space landmarks. Scrolling moves the entire drawing with the
  // document, so a stationary paper never needs to catch up with the viewport.
  function measure() {
    const scroll = window.scrollY;
    const bounds = root.getBoundingClientRect();
    const heroRect = hero!.getBoundingClientRect(),
      closeRect = close!.getBoundingClientRect();
    const sizes = new Map(
      Array.from(sources.values(), (source) => {
        const style = getComputedStyle(source);
        return [
          source,
          { width: parseFloat(style.width), height: parseFloat(style.height) },
        ] as const;
      }),
    );
    const list = papers[0].slot.closest(".tool-list");
    const stacked = !!list && getComputedStyle(list).gridTemplateColumns.split(" ").length === 1;
    const slotBoxes = papers.map(({ slot, image }) => {
      // The artwork is centered in its shelf. A nudge rotates the glass, so
      // measure the resting frame independently of that temporary transform.
      const center = centered(slot.getBoundingClientRect());
      const style = getComputedStyle(image);
      return {
        x: center.x,
        y: center.y + scroll,
        width: parseFloat(style.width),
        height: parseFloat(style.height),
      };
    });
    const directory = root.querySelector<HTMLElement>("#tools");
    const directoryTop = directory
      ? directory.getBoundingClientRect().top +
        scroll -
        parseFloat(getComputedStyle(directory).scrollMarginTop)
      : slotBoxes[0].y;
    const shown = papers
      .map(({ slug }, i) => ({ slug, top: slotBoxes[i].y }))
      .filter(({ slug }) => sources.has(slug));
    const railOrder = new Map(shown.sort((a, b) => a.top - b.top).map(({ slug }, i) => [slug, i]));
    // Send the pieces with farther to go first, so the nearer ones can settle
    // behind them without being overtaken in the same narrow artwork track.
    const releaseOrder = new Map(
      shown.sort((a, b) => b.top - a.top).map(({ slug }, i) => [slug, i]),
    );
    return {
      left: bounds.left,
      top: bounds.top + scroll,
      heroTop: heroRect.top + scroll,
      close: new DOMRect(closeRect.x, closeRect.y + scroll, closeRect.width, closeRect.height),
      width: document.documentElement.clientWidth,
      height: window.innerHeight,
      stacked,
      directoryTop,
      headingTop:
        (root.querySelector(".tool-group-heading")?.getBoundingClientRect().top ?? 0) + scroll,
      railOrder,
      releaseOrder,
      sizes,
      maximum: Math.max(0, document.documentElement.scrollHeight - innerHeight),
      slots: slotBoxes,
    };
  }
  let geometry: ReturnType<typeof measure> | undefined;
  function invalidate() {
    geometry = undefined;
    request();
  }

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
    invalidate();
  }

  function draw() {
    frame = 0;
    if (removed || document.hidden) return;
    const scroll = window.scrollY;
    const scene = (geometry ??= measure());
    const { width, height, maximum } = scene;
    const closeRect = new DOMRect(
      scene.close.x,
      scene.close.y - scroll,
      scene.close.width,
      scene.close.height,
    );
    if (!closeRect.width || !width || !height) return;
    const start = Math.max(12, scene.heroTop - height * (papers.length > solidCells ? 0.14 : 0.4));
    const text =
      scroll >= scene.slots[0].y - height * 0.15
        ? Array.from(nearby, (node) => node.getBoundingClientRect())
        : [];
    const closeVisible = closeRect.top < height + 140 && closeRect.bottom > -140;
    const stagger = Math.min(28, height * 0.034);
    const release = progress(
      scroll,
      start,
      start + (Math.min(papers.length, solidCells) - 1) * stagger + height * 0.22,
    );
    let lastFold = 1,
      drawingMark = false;

    // Read all geometry before changing any fallback state or overlay transform.
    const layout = papers.map((item, i) => {
      const source = sources.get(item.slug);
      const sourceSize = source && scene.sizes.get(source);
      const sourceBox =
        source && sourceSize && scroll < scene.slots[i].y
          ? { ...centered(source.getBoundingClientRect()), ...sourceSize }
          : null;
      return {
        item,
        source,
        sourceBox,
        dest: { ...scene.slots[i], y: scene.slots[i].y - scroll },
      };
    });
    const nextOpacity = 1 - smooth(release);
    if (nextOpacity !== rigOpacity) {
      hero!.parentElement?.style.setProperty("--paper-rig-opacity", String(nextOpacity));
      rigOpacity = nextOpacity;
    }
    for (const { item, source, sourceBox, dest } of layout) {
      const { slot, image, clone, cube, index } = item;
      if (!image.complete || !image.naturalWidth) {
        clone.hidden = true;
        if (cube) cube.node.hidden = true;
        source?.removeAttribute(travelling);
        image.removeAttribute(travelling);
        slot.removeAttribute("data-paper-away");
        if (cube) lastFold = 0;
        continue;
      }
      const url = image.currentSrc || image.src;
      if (clone.src !== url) {
        clone.src = url;
        clone.style.width = image.naturalWidth + "px";
        clone.style.height = image.naturalHeight + "px";
      }
      const side = dest.x < width / 2 ? -1 : 1;
      const position = scene.releaseOrder.get(item.slug);
      const begin = start + (position ?? index % solidCells) * stagger;
      const wideDock = Math.max(
        begin + 1,
        Math.min(
          dest.y + scroll - height * 0.26,
          Math.max(begin + Math.min(520, height * 0.52), dest.y + scroll - height * 0.67),
        ),
      );
      const order = scene.railOrder.get(item.slug);
      const settle = Math.min(56, height * 0.075);
      // At the tools anchor the first ornament must already be on its button.
      // Its header wraps on small phones and when the user increases text size.
      const firstLane = Math.max(
        height * 0.31,
        scene.slots[0].y - scene.directoryTop + settle + 12,
      );
      const lastLane = Math.max(firstLane, height * 0.835);
      // Open the whole fan before the first shelf arrives. Giving each piece
      // a separate deadline would bring several through the same point together.
      const fanEnd = Math.min(start + height * 0.48, scene.slots[0].y - firstLane);
      const laneY =
        scene.stacked && order !== undefined
          ? mix(firstLane, lastLane, order / (solidCells - 1))
          : undefined;
      const dock =
        laneY === undefined ? wideDock : Math.max(begin + 1, dest.y + scroll - laneY + settle);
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
      source?.toggleAttribute(travelling, arrival > 0);
      const docked = arrival === 1 && departure === 0;
      image.toggleAttribute(travelling, !docked);
      slot.toggleAttribute("data-paper-away", !docked);
      if (!underway && !(cube && fold > 0 && closeVisible)) {
        clone.hidden = true;
        if (cube) cube.node.hidden = true;
        continue;
      }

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
        if (!t) {
          clone.hidden = true;
          continue;
        }
        origin = sourceBox ?? {
          ...dest,
          y: dest.y - Math.min(80, height * 0.12),
        };
        destination = dest;
        span = source ? dock - begin : available;
        if (!source) alpha = smooth(t);
      }
      const flight =
        departure > 0
          ? traceDeparture(origin, destination, t, span, width, height, side)
          : traceArrival(
              origin,
              destination,
              t,
              scene.headingTop - scroll - Math.max(origin.height, dest.height) * 0.65 - 6,
              laneY === undefined
                ? undefined
                : {
                    y: laneY,
                    release: progress(scroll, begin, Math.min(dock - settle, fanEnd)),
                    settle,
                  },
              source && paperPose(source),
            );
      if (flight.y < -150 || flight.y > height + 150) {
        clone.hidden = true;
        if (cube) cube.node.hidden = true;
        continue;
      }
      rotation.set(
        departure > 0 ? -0.1 * Math.sin(flight.turn) : 0,
        flight.turn + fold * 1.45,
        flight.tilt,
        "ZXY",
      );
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
      const clearance =
        departure > 0 && underway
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
        matrix.setPosition(flight.x - scene.left, flight.y + scroll - scene.top, 0);
        clone.style.transform = `matrix3d(${m.join(",")}) translate(-50%, -50%)`;
        clone.style.opacity = String(paperOpacity);
        clone.hidden = false;
      } else clone.hidden = true;
      if (cube && fold > 0.035) {
        const amount = smooth(progress(fold, 0.1, 0.97));
        const edge = closingCell(closeRect, index).width * mix(0.55, 1, amount);
        cube.place(
          flight.x - scene.left,
          flight.y + scroll - scene.top,
          edge,
          amount,
          smooth(progress(fold, 0.035, 0.46)) * clearance,
        );
        drawingMark = true;
      } else if (cube) cube.node.hidden = true;
    }
    vacant.node.hidden = true;
    if (drawingMark && lastFold > 0.7) {
      const cell = closingCell(closeRect, Math.min(papers.length, solidCells));
      vacant.place(
        cell.x - scene.left,
        cell.y + scroll - scene.top,
        cell.width,
        1,
        0.62 * smooth(progress(lastFold, 0.7, 1)),
      );
    }
    close!.toggleAttribute(travelling, drawingMark);
  }

  function request() {
    if (!removed && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(invalidate);
  resize.observe(root);
  resize.observe(hero);
  resize.observe(close);
  for (const paper of papers) resize.observe(paper.slot);
  const events = new AbortController();
  const { signal } = events;
  window.addEventListener("scroll", request, { passive: true, signal });
  window.addEventListener("resize", invalidate, { signal });
  window.addEventListener("pageshow", invalidate, { signal });
  document.addEventListener("visibilitychange", request, { signal });
  root.addEventListener(
    "load",
    (event) => {
      if (!layer.contains(event.target as Node)) invalidate();
    },
    { capture: true, signal },
  );
  root.addEventListener("toggle", invalidate, { capture: true, signal });
  document.fonts?.addEventListener("loadingdone", invalidate, { signal });
  hero.addEventListener("paper-branch-change", refreshSources, { signal });
  hero.addEventListener("paper-pose-change", request, { signal });
  refreshSources();

  return () => {
    removed = true;
    cancelAnimationFrame(frame);
    events.abort();
    viewport.disconnect();
    resize.disconnect();
    hero.parentElement?.style.removeProperty("--paper-rig-opacity");
    close.removeAttribute(travelling);
    for (const source of sources.values()) source.removeAttribute(travelling);
    for (const { image, slot } of papers) {
      image.removeAttribute(travelling);
      slot.removeAttribute("data-paper-away");
    }
    layer.remove();
  };
}
