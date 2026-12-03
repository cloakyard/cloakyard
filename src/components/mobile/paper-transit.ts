import { Euler } from "three/src/math/Euler.js";
import { Matrix4 } from "three/src/math/Matrix4.js";
import { Vector3 } from "three/src/math/Vector3.js";
import { paperPose } from "./artwork";
import { paperMotionRestriction } from "./motion-preferences";
import { branchCapacity } from "./armature";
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

/** Mount only on the directory. Real images and links remain the static fallback. */
export function mountPaperTransit(root: HTMLElement): () => void {
  const hero = root.querySelector<HTMLElement>("[data-paper-hero]");
  // Shelves are grouped by platform. Hero branches follow registry order.
  const slots = Array.from(root.querySelectorAll<HTMLElement>("[data-paper-slot]")).sort(
    (left, right) => Number(left.dataset.paperIndex) - Number(right.dataset.paperIndex),
  );
  if (!hero || !slots.length || paperMotionRestriction()) return () => {};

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
    clone.style.filter = image.style.filter;
    clone.hidden = true;
    // Reuse the exact file selected by the native, theme-aware artwork.
    // Wait for the native image to load before sharing its cached resource.
    layer.append(clone);
    return [{ slot, slug, image, clone, index }];
  });
  if (!papers.length) {
    layer.remove();
    return () => {};
  }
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
    const heroRect = hero!.getBoundingClientRect();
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
      height: window.innerHeight,
      stacked,
      directoryTop,
      headingTop:
        (root.querySelector(".tool-group-heading")?.getBoundingClientRect().top ?? 0) + scroll,
      railOrder,
      releaseOrder,
      sizes,
      slots: slotBoxes,
    };
  }
  let geometry: ReturnType<typeof measure> | undefined;
  let allDockedAt = Infinity;
  function invalidate() {
    geometry = undefined;
    allDockedAt = Infinity;
    request();
  }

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
    // Once every shelf owns its object, scrolling the lower page needs no draw.
    if (scroll >= allDockedAt) return;
    const scene = (geometry ??= measure());
    const { height } = scene;
    if (!height) return;
    const start = Math.max(
      12,
      scene.heroTop - height * (papers.length > branchCapacity ? 0.14 : 0.4),
    );
    const stagger = Math.min(28, height * 0.034);
    const release = progress(
      scroll,
      start,
      start + (Math.min(papers.length, branchCapacity) - 1) * stagger + height * 0.22,
    );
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
    let lastDock = 0;
    for (const { item, source, sourceBox, dest } of layout) {
      const { slot, image, clone, index } = item;
      if (!image.complete || !image.naturalWidth) {
        lastDock = Infinity;
        clone.hidden = true;
        source?.removeAttribute(travelling);
        image.removeAttribute(travelling);
        slot.removeAttribute("data-paper-away");
        continue;
      }
      const url = image.currentSrc || image.src;
      if (clone.src !== url) {
        clone.src = url;
        clone.style.width = image.naturalWidth + "px";
        clone.style.height = image.naturalHeight + "px";
      }
      const position = scene.releaseOrder.get(item.slug);
      const begin = start + (position ?? index % branchCapacity) * stagger;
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
          ? mix(firstLane, lastLane, order / (branchCapacity - 1))
          : undefined;
      const dock =
        laneY === undefined ? wideDock : Math.max(begin + 1, dest.y + scroll - laneY + settle);
      const arrival = progress(scroll, begin, dock);
      lastDock = Math.max(lastDock, dock);
      source?.toggleAttribute(travelling, arrival > 0);
      const docked = arrival === 1;
      image.toggleAttribute(travelling, !docked);
      slot.toggleAttribute("data-paper-away", !docked);
      // Ownership ends at the real shelf. Only crossing its original dock
      // point in reverse can put this object back in flight.
      const available = Math.min(150, height * 0.24, dock - begin);
      const time = source ? arrival : progress(scroll, dock - available, dock);
      if (docked || time === 0) {
        clone.hidden = true;
        continue;
      }
      const origin = sourceBox ?? { ...dest, y: dest.y - Math.min(80, height * 0.12) };
      const flight = traceArrival(
        origin,
        dest,
        time,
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
        continue;
      }
      rotation.set(0, flight.turn, flight.tilt, "ZXY");
      matrix
        .makeRotationFromEuler(rotation)
        .scale(
          scale.set(flight.width / image.naturalWidth, flight.height / image.naturalHeight, 1),
        );
      matrix.setPosition(flight.x - scene.left, flight.y + scroll - scene.top, 0);
      clone.style.transform = `matrix3d(${matrix.elements.join(",")}) translate(-50%, -50%)`;
      clone.style.opacity = source ? "1" : String(smooth(time));
      clone.hidden = false;
    }
    allDockedAt = scroll >= lastDock ? lastDock : Infinity;
  }

  function request() {
    if (!removed && !document.hidden && !frame) frame = requestAnimationFrame(draw);
  }
  const resize = new ResizeObserver(invalidate);
  resize.observe(root);
  resize.observe(hero);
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
    resize.disconnect();
    hero.parentElement?.style.removeProperty("--paper-rig-opacity");
    for (const source of sources.values()) source.removeAttribute(travelling);
    for (const { image, slot } of papers) {
      image.removeAttribute(travelling);
      slot.removeAttribute("data-paper-away");
    }
    layer.remove();
  };
}
