import { useEffect, useRef } from "react";
import { watchPaperMotionRestriction } from "./mobile/motion-preferences";
import "../styles/glass-mark.css";

export const landingMark = "/glass/cloakyard.svg";
const cells = ["0", "1", "2", "3", "4", "5", "open"] as const;

export function ClosingGlassMark() {
  const mark = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = mark.current;
    if (!svg) return;
    let observer: IntersectionObserver | undefined;
    let completed = false;
    const stop = watchPaperMotionRestriction((restriction) => {
      observer?.disconnect();
      svg.removeAttribute("data-glass-assembly");
      if (completed || restriction || document.hidden) return;
      const top = svg.getBoundingClientRect().top;
      if (top < window.innerHeight) {
        completed = true;
        return;
      }
      svg.dataset.glassAssembly = "waiting";
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || entry.intersectionRatio < 0.42) return;
          completed = true;
          svg.dataset.glassAssembly = "settled";
          observer?.disconnect();
        },
        { threshold: 0.42 },
      );
      observer.observe(svg);
    });
    return () => {
      stop();
      observer?.disconnect();
      svg.removeAttribute("data-glass-assembly");
    };
  }, []);

  return (
    <svg
      className="closing-glass-mark"
      ref={mark}
      viewBox="12 12 104 104"
      width="160"
      height="160"
      aria-hidden="true"
      focusable="false"
    >
      {cells.map((cell) => (
        <g data-paper-cell={cell} key={cell}>
          {/* Loading each fragment as an image keeps its glass paint servers
              in their SVG document, including in WebKit. */}
          <image href={`${landingMark}#solo-${cell}`} width="128" height="128" />
        </g>
      ))}
    </svg>
  );
}
