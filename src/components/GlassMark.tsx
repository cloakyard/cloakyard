import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { watchPaperMotionRestriction } from "./mobile/motion-preferences";
import "../styles/glass-mark.css";

const cells = ["0", "1", "2", "3", "4", "5", "open"] as const;
const appearance = globalThis.matchMedia?.("(prefers-color-scheme: dark)");
const isDark = () => appearance?.matches ?? false;

function watchAppearance(update: () => void) {
  appearance?.addEventListener?.("change", update);
  return () => appearance?.removeEventListener?.("change", update);
}

// The original mark builds its lower four cubes before the upper pair and the
// open cell. They keep their artwork paint order throughout the descent.
function cubeArrival(element: SVGGElement, index: number, ease: string) {
  const open = element.dataset.paperCell === "open";
  const dx = index % 2 === 0 ? -9 : 9;
  const dy = open ? -32 : -42;
  return {
    element,
    keyframes: [
      { transform: `translate(${dx}px, ${dy}px)`, opacity: 0 },
      {
        offset: 0.24,
        transform: `translate(${dx * 0.8}px, ${dy * 0.8}px)`,
        opacity: 1,
        easing: ease,
      },
      { transform: "translate(0, 0)", opacity: 1 },
    ],
    options: { delay: 160 + index * 620, duration: open ? 480 : 600 },
  };
}

export function ClosingGlassMark({ completedOnReturn }: { completedOnReturn: boolean }) {
  const mark = useRef<HTMLDivElement>(null);
  const dark = useSyncExternalStore(watchAppearance, isDark, isDark);
  const source = dark ? "/cloakyard-mark-dark.svg" : "/cloakyard-mark.svg";
  useLayoutEffect(() => {
    if (
      !mark.current ||
      !window.IntersectionObserver ||
      !window.ResizeObserver ||
      !window.PointerEvent ||
      !window.matchMedia ||
      !mark.current.animate
    )
      return;
    const stage = mark.current;

    let assembly: typeof import("../../docs/air/artwork.mjs") | undefined;
    let requested = false;
    let inReach = false;
    let eligible = false;
    let waiting = true;
    let destroy: (() => void) | undefined;
    const entrance = new IntersectionObserver(
      ([entry]) => {
        inReach = entry.isIntersecting;
        prepareOrPlay();
      },
      { threshold: [0, 0.6] },
    );
    // Prepare before the first paint, including direct fragments. Preferences
    // may also reflow the page while only part of the emblem is in view.
    const stopPreparing = watchPaperMotionRestriction((reason) => {
      eligible = !reason;
      stage.toggleAttribute("data-glass-prepared", eligible && !completedOnReturn);
      inReach = false;
      entrance.unobserve(stage);
      if (eligible) entrance.observe(stage);
    });
    function finishPreparation() {
      if (!waiting) return;
      waiting = false;
      entrance.disconnect();
      stopPreparing();
      stage.removeAttribute("data-glass-prepared");
    }
    function prepareOrPlay() {
      if (!waiting || !eligible || !inReach) return;
      if (!requested) {
        requested = true;
        // Loading on first contact keeps the finished mark as a failure fallback.
        void import("../../docs/air/artwork.mjs")
          .then((module) => {
            assembly = module;
            prepareOrPlay();
          })
          .catch(finishPreparation);
      }
      if (!assembly) return;
      const rect = stage.getBoundingClientRect();
      const visibleHeight = Math.min(rect.bottom, window.innerHeight) - Math.max(0, rect.top);
      if (visibleHeight + 0.5 < rect.height * 0.6) return;
      finishPreparation();
      const cubes = [...stage.querySelectorAll<SVGGElement>("[data-paper-cell]")];
      const artwork = assembly.mountAirArtwork(stage, {
        settle() {}, // Cancelling fills exposes the original, assembled SVG.
        run(animate) {
          const ease = getComputedStyle(stage).getPropertyValue("--air-ease-out").trim();
          return animate(cubes.map((cube, index) => cubeArrival(cube, index, ease)));
        },
      });
      if (completedOnReturn) artwork.finish();
      destroy = artwork.destroy;
    }
    return () => {
      finishPreparation();
      destroy?.();
    };
  }, [completedOnReturn]);

  return (
    <div ref={mark} className="paper-close-mark air-artwork" data-paper-close="">
      <svg
        className="closing-glass-mark"
        viewBox="10 -26 108 144"
        width="108"
        height="144"
        aria-hidden="true"
        focusable="false"
      >
        {cells.map((cell) => (
          <g data-paper-cell={cell} key={cell}>
            {/* Keep fragment instances on a separate image cache key from the complete header badge. */}
            <image href={`${source}?assembly#solo-${cell}`} width="128" height="128" />
          </g>
        ))}
      </svg>
      <img
        className="closing-composer"
        src={dark ? "/composer/cloakyard-dark.webp" : "/composer/cloakyard-light.webp"}
        alt=""
        width="512"
        height="512"
      />
      <button
        type="button"
        className="air-artwork-replay"
        aria-label="Replay Cloakyard animation"
        title="Replay Cloakyard animation"
        hidden
      />
    </div>
  );
}
