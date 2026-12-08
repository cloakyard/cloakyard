import { mountAirArtwork } from "../../docs/air/artwork.mjs";
import timing from "../folio.json";
import { paperMotionRestriction } from "./mobile/motion-preferences";

export interface BookPosition {
  frame: number;
  sheet?: HTMLImageElement;
}

const columns = 8;
const last = timing.pages[timing.pages.length - 1];
const rows = Math.ceil((last + 1) / columns);
const frameTime = timing.duration / last;

function tile(frame: number) {
  return `translate(${(-100 * (frame % columns)) / columns}%, ${(-100 * Math.floor(frame / columns)) / rows}%)`;
}

// A selection moves from the leaf currently on screen. Only explicit replay
// starts over from the closed cover once the reader has opened the manual.
export function mountFolio(root: HTMLElement, selected: number, book: BookPosition) {
  const still = root.querySelector<HTMLImageElement>("picture img");
  if (!still?.decode || !window.matchMedia) return;
  const dark = window.matchMedia("(prefers-color-scheme: dark)");
  const target = timing.pages[selected];
  let parts: HTMLDivElement | undefined;
  let frames: number[] = [];
  let revision = 0;
  let replay = false;

  function show(image: HTMLImageElement) {
    if (!parts) {
      parts = document.createElement("div");
      parts.className = "air-composer-frames";
      parts.setAttribute("aria-hidden", "true");
      root.prepend(parts);
    }
    parts.replaceChildren(image);
  }

  // Keep the next printed page behind the outgoing sheet while it decodes.
  // Before first intersection a small lazy still holds the closed position.
  if (!paperMotionRestriction()) {
    if (book.sheet && book.sheet.complete && book.sheet.naturalWidth) {
      book.sheet.style.transform = tile(book.frame);
      show(book.sheet);
    } else if (book.frame === 0) {
      const closed = new Image();
      closed.alt = "";
      closed.loading = "lazy";
      closed.style.width = "100%";
      closed.src = `/composer/cloakyard-folio-closed-${dark.matches ? "dark" : "light"}.webp`;
      show(closed);
    }
  }

  const lifecycle = mountAirArtwork(root, {
    async run(animate) {
      const current = ++revision;
      const from = replay ? 0 : book.frame;
      replay = true;
      if (from === target) return;
      const src = `/composer/cloakyard-folio-motion-${dark.matches ? "dark" : "light"}.webp`;
      if (!book.sheet || book.sheet.getAttribute("src") !== src) {
        book.sheet = new Image();
        book.sheet.alt = "";
        book.sheet.src = src;
        book.sheet.style.width = columns * 100 + "%";
        book.sheet.style.height = rows * 100 + "%";
      }
      const sheet = book.sheet;
      await sheet.decode();
      if (revision !== current) return;
      if (sheet.naturalWidth !== columns * 512 || sheet.naturalHeight !== rows * 384)
        throw new Error("Invalid folio sheet");

      frames = [];
      const direction = Math.sign(target - from);
      for (let i = from; i !== target; i += direction) {
        frames.push(i);
        // Give each spread a short rest when skipping or replaying multiple leaves.
        if (i !== from && timing.pages.includes(i)) frames.push(i, i, i, i);
      }
      frames.push(target);
      sheet.style.transform = tile(from);
      show(sheet);
      await animate([
        {
          element: sheet,
          keyframes: frames.map((frame) => ({ transform: tile(frame), easing: "steps(1, end)" })),
          options: { duration: (frames.length - 1) * frameTime, easing: "linear" },
        },
      ]);
      if (revision !== current) return;
      book.frame = target;
      sheet.style.transform = tile(target);
      await still.decode();
    },
    settle() {
      revision++;
      parts?.remove();
      parts = undefined;
      book.frame = target;
      if (!book.sheet?.naturalWidth) book.sheet = undefined;
    },
  });
  const changeTheme = () => {
    lifecycle.finish();
    book.sheet = undefined;
  };
  dark.addEventListener("change", changeTheme);
  return () => {
    // Capture the actual displayed tile before the lifecycle cancels the animation.
    const progress = book.sheet?.getAnimations()[0]?.effect?.getComputedTiming().progress;
    const frame =
      progress == null ? book.frame : frames[Math.floor(progress * (frames.length - 1))];
    dark.removeEventListener("change", changeTheme);
    lifecycle.destroy();
    book.frame = frame;
  };
}
