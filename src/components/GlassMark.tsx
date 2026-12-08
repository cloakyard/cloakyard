import { useLayoutEffect, useRef } from "react";
import { mountAirArtwork } from "../../docs/air/artwork.mjs";
import timing from "../cube-motion.json";
import { paperMotionRestriction, watchPaperMotionRestriction } from "./mobile/motion-preferences";
import "../styles/glass-mark.css";

const { columns, size, layers, delay, stagger, openDuration, fps } = timing;
const duration = delay + (layers.length - 1) * stagger + openDuration;
const frames = Math.round((duration * fps) / 1000);
const rows = Math.ceil(frames / columns);

function mountAssembly(stage: HTMLElement, still: HTMLImageElement) {
  const dark = window.matchMedia("(prefers-color-scheme: dark)");
  let active: HTMLImageElement | undefined;
  const artwork = mountAirArtwork(stage, {
    async run(animate) {
      const sheet = new Image();
      active = sheet;
      sheet.alt = "";
      sheet.className = "closing-frames";
      sheet.style.width = columns * 100 + "%";
      sheet.style.height = rows * 100 + "%";
      sheet.src = `/composer/cloakyard-assembly-motion-${dark.matches ? "dark" : "light"}.webp`;
      await Promise.all([sheet.decode(), still.decode()]);
      if (active !== sheet) return;
      if (sheet.naturalWidth !== columns * size || sheet.naturalHeight !== rows * size)
        throw new Error("Invalid Cloakyard assembly sheet");

      const tiles = Array.from({ length: frames }, (_, i) => ({
        transform: `translate(${(-100 * (i % columns)) / columns}%, ${(-100 * Math.floor(i / columns)) / rows}%)`,
        easing: "steps(1, end)",
      }));
      // Both images have the same native field, glass and alignment. Resolve
      // to the full-resolution poster while the final cube is already at rest.
      const press = getComputedStyle(stage).getPropertyValue("--air-motion-press").trim();
      const fade = parseFloat(press) * (press.endsWith("ms") ? 1 : 1000);
      const total = duration + fade;
      const blend = [{ opacity: 0 }, { opacity: 0, offset: duration / total }, { opacity: 1 }];
      const options = { duration: total, easing: "linear" };
      stage.prepend(sheet);
      stage.removeAttribute("data-glass-prepared");
      await animate([
        { element: sheet, keyframes: tiles, options: { duration, easing: "linear" } },
        { element: still, keyframes: blend, options },
        {
          element: sheet,
          keyframes: blend.map((frame) => ({ ...frame, opacity: 1 - frame.opacity })),
          options,
        },
      ]);
    },
    settle() {
      stage.removeAttribute("data-glass-prepared");
      active?.remove();
      active = undefined;
    },
  });
  const finish = () => artwork.finish();
  dark.addEventListener("change", finish);
  return {
    finish,
    destroy() {
      dark.removeEventListener("change", finish);
      artwork.destroy();
    },
  };
}

export function ClosingGlassMark({ completedOnReturn }: { completedOnReturn: boolean }) {
  const mark = useRef<HTMLDivElement>(null);
  const poster = useRef<HTMLImageElement>(null);
  useLayoutEffect(() => {
    const stage = mark.current;
    const still = poster.current;
    if (!stage || !still?.decode || !stage.animate || paperMotionRestriction() === "unsupported")
      return;
    if (completedOnReturn || paperMotionRestriction()) {
      const artwork = mountAssembly(stage, still);
      artwork.finish();
      return artwork.destroy;
    }

    // A sliver of the badge shouldn't spend the arrival or flash the finished logo.
    stage.setAttribute("data-glass-prepared", "");
    let artwork: ReturnType<typeof mountAssembly> | undefined;
    const entrance = new IntersectionObserver(
      (entries) => {
        if (entries.at(-1)!.intersectionRatio >= 0.6) start(false);
      },
      { threshold: 0.6 },
    );
    function start(complete: boolean) {
      if (artwork || !stage || !still) return;
      entrance.disconnect();
      artwork = mountAssembly(stage, still);
      if (complete) artwork.finish();
    }
    entrance.observe(stage);
    const stop = watchPaperMotionRestriction((reason) => {
      if (reason) start(true);
    });
    return () => {
      entrance.disconnect();
      stop();
      artwork?.destroy();
      stage.removeAttribute("data-glass-prepared");
    };
  }, [completedOnReturn]);

  return (
    <div ref={mark} className="paper-close-mark air-artwork" data-paper-close="">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcSet="/composer/cloakyard-dark.webp" />
        <img
          ref={poster}
          className="closing-composer"
          src="/composer/cloakyard-light.webp"
          alt=""
          width="512"
          height="512"
        />
      </picture>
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
