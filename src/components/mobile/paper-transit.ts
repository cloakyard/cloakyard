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
  wide: {
    laterRow: boolean;
    roundCopy: boolean;
    aisleX: number;
    aisleWidth: number;
    bayHeight: number;
  },
  lane?: { y: number; turnY: number; release: number; settle: number },
  orientation?: { tilt: number; turn: number },
) {
  const t = smooth(time);
  // On narrow screens each object turns into the art column before descending
  // to its own shelf. Distant objects can continue beyond the viewport.
  let sideways: number;
  let y: number;
  if (lane) {
    const free =
      mix(from.y, lane.turnY, smooth(lane.release)) +
      (lane.y - lane.turnY) * smooth(progress(lane.release, 0.5, 1));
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
    // The lower row crosses over the empty display bays. Give it vertical
    // separation from the discs heading to the front row.
    const crossingY = clearY + (wide.laterRow ? wide.bayHeight * 0.65 : 0);
    const crossing = Math.max(from.y, Math.min(crossingY, to.y));
    const split = wide.laterRow ? 0.41 : 0.68;
    const approach = progress(time, 0, split);
    const descent = progress(time, split, 1);
    const speed = Math.min((crossing - from.y) / split, (to.y - crossing) / (1 - split));
    const across = smooth(approach);
    // The nearest shelf can begin under the hero copy. Descend below its
    // last line before turning left into that track.
    sideways = wide.roundCopy ? across ** 2.5 : across;
    const down = wide.roundCopy ? 1 - (1 - across) ** 3 : across;
    y =
      time < split
        ? mix(from.y, crossing, down) -
          speed * split * approach ** (wide.roundCopy ? 7 : 2) * (1 - approach)
        : mix(crossing, to.y, smooth(descent)) + speed * (1 - split) * descent * (1 - descent) ** 2;
  }
  let x = mix(from.x, to.x, sideways);
  let width = mix(from.width, to.width, t);
  if (!lane && wide.aisleWidth > 0) {
    // Descend through the empty strip after the caption. Approach the actual
    // object at full size only once the lower display bay is clear of text.
    const dock = smooth(progress(y, to.y - wide.bayHeight * 0.48, to.y));
    x = mix(mix(from.x, wide.aisleX, sideways), to.x, dock);
    const travellingWidth = Math.min(from.width, wide.aisleWidth * 0.9);
    width = mix(mix(from.width, travellingWidth, sideways), to.width, dock);
  }
  const lean = Math.sin(Math.PI * t) * Math.sign(to.x - from.x);
  return {
    x,
    y,
    width,
    height: width * mix(from.height / from.width, to.height / to.width, t),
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
    const picture = slot.querySelector("picture");
    const image = picture?.querySelector("img");
    const slug = slot.dataset.paperSlot;
    if (!picture || !image || !slug) return [];
    // The same native sources follow a live theme change even midway through a flight.
    const flyingPicture = picture.cloneNode(true) as HTMLPictureElement;
    const clone = flyingPicture.querySelector("img")!;
    clone.className = "paper-transit-sheet";
    clone.dataset.paperTransit = slug;
    // A hidden image may report its intrinsic width instead of its laid-out size.
    // Keep one basis across the release frame and every subsequent transform.
    const basis = image.naturalWidth || 128;
    clone.width = clone.height = basis;
    clone.hidden = true;
    layer.append(flyingPicture);
    return [{ slot, slug, image, clone, index, basis }];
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
      // Layout offsets keep the resting edge on its shelf while a nudge
      // temporarily rotates the painted glass around its attachment.
      const bay = slot.getBoundingClientRect();
      const room = slot.closest(".tool-entry")!.getBoundingClientRect();
      const aisleWidth = room.right - bay.right;
      const style = getComputedStyle(image);
      return {
        x: bay.left + image.offsetLeft + parseFloat(style.width) / 2,
        y: bay.top + image.offsetTop + parseFloat(style.height) / 2 + scroll,
        aisleWidth,
        aisleX: bay.right + aisleWidth / 2,
        bayHeight: bay.height,
        width: parseFloat(style.width),
        height: parseFloat(style.height),
      };
    });
    const copy = root.querySelector(".hero-copy")?.getBoundingClientRect();
    const heading = root.querySelector(".tool-group-heading");
    const headingRight = Math.max(
      0,
      ...Array.from(heading?.children ?? [], (child) => child.getBoundingClientRect().right),
    );
    const directory = root.querySelector<HTMLElement>("#tools");
    // Anchor navigation stops below both the sticky header and the section
    // margin. Short windows use normal flow and report "auto" for padding.
    const headerInset =
      parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const directoryTop = directory
      ? directory.getBoundingClientRect().top +
        scroll -
        parseFloat(getComputedStyle(directory).scrollMarginTop) -
        headerInset
      : slotBoxes[0].y;
    const height = window.innerHeight;
    const settle = Math.min(56, height * 0.075);
    // By the tools anchor the first ornament already belongs to its real button.
    const firstLane = Math.max(height * 0.31, slotBoxes[0].y - directoryTop + settle + 12);
    // A short landscape viewport cannot display all six full-size pieces in
    // one column at once. Continue the rail below the fold without stacking.
    const minimumStep =
      height < window.innerWidth ? Math.max(...slotBoxes.map((box) => box.height)) + 6 : 0;
    const laneStep = Math.max((height * 0.835 - firstLane) / (branchCapacity - 1), minimumStep);
    const shown = papers
      .map(({ slug }, i) => ({ slug, top: slotBoxes[i].y, halfHeight: slotBoxes[i].height / 2 }))
      .filter(({ slug }) => sources.has(slug));
    const lanes = new Map(
      shown
        .sort((a, b) => a.top - b.top)
        .map(({ slug, top, halfHeight }, i) => {
          // Follow the measured spacing between shelves. A distant branch may
          // start many screens away; it can await its shelf entirely below the fold.
          const shelfY = firstLane + top - slotBoxes[0].y;
          const y = Math.min(shelfY, height + settle + (2 * i + 1) * halfHeight);
          return [slug, { y, turnY: Math.min(y, firstLane + i * laneStep) }];
        }),
    );
    // Send the pieces with farther to go first, so the nearer ones can settle
    // behind them without being overtaken in the same narrow artwork track.
    const releaseOrder = new Map(
      shown.sort((a, b) => b.top - a.top).map(({ slug }, i) => [slug, i]),
    );
    return {
      left: bounds.left,
      top: bounds.top + scroll,
      heroTop: heroRect.top + scroll,
      height,
      stacked,
      copyRight: copy?.right ?? 0,
      besideCopy: !!copy && heroRect.left >= copy.right,
      settle,
      firstLane,
      fanTravel: Math.max(height * 0.48, heroRect.width * 0.43),
      headingTop: (heading?.getBoundingClientRect().top ?? 0) + scroll,
      headingRight,
      lanes,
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
    const stagger = Math.min(28, height * (scene.stacked && scene.besideCopy ? 0.018 : 0.034));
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
      const position = scene.releaseOrder.get(item.slug);
      const begin = start + (position ?? index % branchCapacity) * stagger;
      const rowGap = dest.y + scroll - scene.slots[0].y;
      const laterRow = rowGap > dest.height;
      // When both rows cannot fit comfortably together, send the farther
      // pieces through the shared tracks before the front row settles.
      const lead = Math.min(height * 0.21, Math.max(0, rowGap - height * 0.36) * 1.4);
      const wideDock = Math.max(
        begin + 1,
        Math.min(
          dest.y + scroll - height * 0.26,
          Math.max(begin + Math.min(520, height * 0.52), dest.y + scroll - height * 0.67),
        ) - lead,
      );
      const { firstLane, settle } = scene;
      const lane = scene.stacked ? scene.lanes.get(item.slug) : undefined;
      // Align the full fan to its artwork track before the first heading arrives.
      const fanEnd = Math.min(start + scene.fanTravel, scene.slots[0].y - firstLane);
      const dock = lane ? Math.max(begin + 1, dest.y + scroll - lane.y + settle) : wideDock;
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
      // Objects on another branch appear inside their own bay; there is no
      // suspended source to carry past an earlier platform heading.
      const origin = sourceBox ?? { ...dest, y: dest.y - Math.min(12, dest.bayHeight * 0.06) };
      const flight = traceArrival(
        origin,
        dest,
        time,
        scene.headingTop - scroll - Math.max(origin.height, dest.height) * 0.65 - 6,
        {
          laterRow,
          // Front-row marks can descend straight into their bays once past
          // the heading. Leave the outer aisle open for the next row.
          aisleX: laterRow
            ? dest.aisleX
            : Math.max(dest.x, scene.headingRight + Math.max(origin.width, dest.width) / 2 + 8),
          aisleWidth: source && !scene.stacked ? dest.aisleWidth : 0,
          bayHeight: dest.bayHeight,
          roundCopy:
            !laterRow && origin.x > scene.copyRight && dest.x - dest.width / 2 < scene.copyRight,
        },
        !lane
          ? undefined
          : {
              ...lane,
              release: progress(scroll, begin, Math.min(dock - settle, fanEnd)),
              settle,
            },
        source && paperPose(source),
      );
      rotation.set(0, flight.turn, flight.tilt, "ZXY");
      matrix
        .makeRotationFromEuler(rotation)
        .scale(scale.set(flight.width / item.basis, flight.height / item.basis, 1));
      matrix.setPosition(flight.x - scene.left, flight.y + scroll - scene.top, 0);
      clone.style.transform = `matrix3d(${matrix.elements.join(",")}) translate(-50%, -50%)`;
      clone.style.opacity = source ? "1" : String(smooth(time));
      clone.hidden = false;
    }
    allDockedAt = scroll >= lastDock ? lastDock : Infinity;
  }

  function request() {
    if (!removed && !document.hidden && !frame && window.scrollY < allDockedAt)
      frame = requestAnimationFrame(draw);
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
