import { ClosingGlassMark } from "./GlassMark";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { paperMotionRestriction, watchPaperMotionRestriction } from "./mobile/motion-preferences";
import "../styles/principles.css";

const principles = [
  {
    title: "Private by nature.",
    description:
      "Your documents and images are processed on your device. Each app explains its storage and network use.",
  },
  {
    title: "Open by choice.",
    description:
      "The code is yours to read, question and build on. No hidden machinery. Just tools you can look inside.",
  },
  {
    title: "Made with care.",
    description:
      "A clear place to work, useful details within reach, and room for your content to take the lead.",
  },
];

function PrinciplePlate({ index }: { index: 0 | 1 | 2 }) {
  const title = principles[index].title;
  const firstSpace = title.indexOf(" ");
  return (
    <svg
      className="portfolio-plate"
      viewBox="0 0 100 132"
      data-folio-principle={index}
      focusable="false"
    >
      {index === 0 ? (
        <g strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M19 41Q19 38 22 38H78Q81 38 81 41V77Q81 80 78 80H22Q19 80 19 77Z"
            fill="var(--folio-wash)"
            stroke="var(--folio-ink)"
            strokeWidth="1.8"
          />
          <path
            d="m21 78 22-20m36 20L57 58"
            stroke="var(--folio-mid-ink)"
            fill="none"
            strokeWidth="1.3"
          />
          <path
            d="m20 40 26 23q4 3 8 0l26-23"
            fill="var(--folio-sheet-tone)"
            stroke="var(--folio-ink)"
            strokeWidth="1.8"
          />
          <path
            d="M50 54.8c2.4-.4 3.5.7 5 1.4 2.5 1.1 2.4 3.1 3 5.2.5 2.4-.4 4.3-1.6 6.2-1.1 1.7-3.3 2.1-5.6 2.7-2 .5-4.1-.7-5.8-1.6-2.1-1.1-2.2-3.2-2.7-5.5-.5-2.1.5-3.9 1.5-5.5 1.1-1.7 3.8-2.4 6.2-2.9Z"
            fill="var(--folio-seal)"
          />
          <path
            d="M44.8 61a5.4 5.4 0 0 1 5.3-4.5"
            fill="none"
            stroke="var(--folio-wash)"
            strokeOpacity=".64"
            strokeWidth=".9"
          />
          <path d="M47 66q-1-7 7-9-1 8-7 9Z" fill="var(--folio-wash)" />
        </g>
      ) : index === 1 ? (
        <g strokeLinejoin="round" strokeLinecap="round">
          <path
            d="M17 42 32 34q1.3-.6 2.7-.2L66 41l15-7q2-1 2 1v40q0 1.2-1.1 1.7L66 84l-33-7-15 7q-2 .9-2-1V44q0-1.4 1-2Z"
            fill="var(--folio-sheet-tone)"
            stroke="var(--folio-mid-ink)"
            strokeWidth="1.5"
          />
          <path d="M33 34v42l33 7V42Z" fill="var(--folio-wash)" />
          <path
            d="M33 34v42m33-34v41"
            fill="none"
            stroke="var(--folio-mid-ink)"
            strokeWidth="1.15"
          />
          <path
            d="m44 53-6 6 6 6m13-12 6 6-6 6m-5-15-5 18"
            fill="none"
            stroke="var(--folio-ink)"
            strokeWidth="2.5"
          />
        </g>
      ) : (
        <g strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M18 49q13-3 27 1v35q-13-4-27-1Z"
            fill="var(--folio-wash)"
            stroke="var(--folio-mid-ink)"
            strokeWidth="1.1"
          />
          <path
            d="M45 50q13-7 27-5v33q-14-1-27 7Z"
            fill="var(--folio-sheet-tone)"
            stroke="var(--folio-mid-ink)"
            strokeWidth="1.4"
          />
          <path d="M45 51v32" fill="none" stroke="var(--folio-mid-ink)" strokeWidth="1.2" />
          <path
            d="m41 59 9-4m-9 13 9-4m-9 13 9-4"
            fill="none"
            stroke="var(--folio-ink)"
            strokeWidth="3.2"
          />
          <path
            d="M49 55c4-5 7-8 6-13-1-4-6-6-6-10 0-5 7-7 12-5 5 2 7 6 10 9"
            fill="none"
            stroke="var(--folio-ink)"
            strokeWidth="1.9"
          />
          <path
            fill="var(--folio-ink)"
            fillRule="evenodd"
            d="M58 62 68 35c2.5-6 8-4 5 2ZM69.2 37.7c-.4.9.5 1.3 1 .5l1.3-2.8c.4-.9-.5-1.3-.9-.5Z"
          />
        </g>
      )}
      <text className="portfolio-page-title" textAnchor="middle">
        <tspan className="portfolio-title-lead" x="50" y="101">
          {title.slice(0, firstSpace)}
        </tspan>
        <tspan x="50" dy="13">
          {title.slice(firstSpace)}
        </tspan>
      </text>
    </svg>
  );
}

function PaperPortfolio() {
  return (
    <div className="portfolio-scene" aria-hidden="true">
      <div className="portfolio-book">
        <span className="portfolio-board" />
        <span className="portfolio-binding" />
        <span className="portfolio-sheet portfolio-sheet-middle">
          <PrinciplePlate index={2} />
        </span>
        <span className="portfolio-sheet portfolio-sheet-front">
          <PrinciplePlate index={1} />
        </span>
        <span className="portfolio-sheet-edge" />
        <span className="portfolio-sheet portfolio-sheet-first">
          <PrinciplePlate index={0} />
        </span>
        <span className="portfolio-cover" />
        <span className="portfolio-cover-edge" />
      </div>
    </div>
  );
}

function readingPosition(group: HTMLElement) {
  const middle = window.innerHeight / 2;
  const rows = group.querySelectorAll<HTMLElement>("[data-principle-index]");
  let index = 0;
  for (let i = 1; i < rows.length; i++) {
    if (rows[i].getBoundingClientRect().top > middle) break;
    index = i;
  }
  return { index, scrollY: window.scrollY, groupTop: group.getBoundingClientRect().top };
}

export function Principles({ completedMark }: { completedMark: boolean }) {
  const portfolio = useRef<HTMLDivElement>(null);
  const manualPosition = useRef<ReturnType<typeof readingPosition> | null>(null);
  const requestedPose = useRef(0);
  const [selected, setSelected] = useState(0);

  const showPrinciple = useCallback((index: number) => {
    const group = portfolio.current;
    // Scroll and click can run before React commits either pose to the DOM.
    if (!group || requestedPose.current === index) return;
    requestedPose.current = index;
    const book = group.querySelector<HTMLElement>(".portfolio-book");
    if (book && group.hasAttribute("data-folio-motion")) {
      const current = Number(getComputedStyle(book).getPropertyValue("--folio-turn"));
      book.style.setProperty("--folio-distance", String(Math.abs(index - current)));
    }
    setSelected(index);
  }, []);

  function choosePrinciple(index: number) {
    const group = portfolio.current;
    if (group) manualPosition.current = readingPosition(group);
    showPrinciple(index);
  }

  useEffect(() => {
    const group = portfolio.current;
    if (!group) return;
    const laterRows = [...group.querySelectorAll<HTMLElement>("[data-principle-index]")].slice(1);
    let observer: IntersectionObserver | undefined;
    let margins = "";

    function syncReadingPosition(index: number) {
      const manual = manualPosition.current;
      // Preserve the chosen plate through a rebuilt viewport or browser scroll
      // anchoring. Scrolling within the same principle also keeps that choice.
      if (manual && group) {
        const position = readingPosition(group);
        if (position.index === manual.index) return;
        if (
          position.scrollY === manual.scrollY ||
          Math.abs(position.groupTop - manual.groupTop) < 1
        ) {
          manualPosition.current = position;
          return;
        }
        manualPosition.current = null;
        index = position.index;
      }
      showPrinciple(index);
    }

    function observeReadingLine() {
      // Include everything above the reading line. A fast jump across the
      // whole book still changes which rows intersect this region.
      const next = `${document.documentElement.scrollHeight}px 0px -${innerHeight / 2}px 0px`;
      if (next === margins) return;
      margins = next;
      observer?.disconnect();
      const passed = new Set<Element>();
      observer = new IntersectionObserver(
        (entries, source) => {
          if (source !== observer) return;
          for (const entry of entries) {
            if (entry.isIntersecting) passed.add(entry.target);
            else passed.delete(entry.target);
          }
          syncReadingPosition(passed.size);
        },
        { rootMargin: margins },
      );
      for (const row of laterRows) observer.observe(row);
    }

    const layout = window.ResizeObserver && new ResizeObserver(observeReadingLine);
    function watchReadingPosition() {
      if (!group) return;
      const motion = !paperMotionRestriction() && !document.hidden;
      group.toggleAttribute("data-folio-motion", motion);
      observer?.disconnect();
      observer = undefined;
      margins = "";
      layout?.disconnect();
      window.removeEventListener("resize", observeReadingLine);
      if (!motion) return;
      layout?.observe(document.documentElement);
      window.addEventListener("resize", observeReadingLine);
      observeReadingLine();
    }

    const unsubscribe = watchPaperMotionRestriction(watchReadingPosition);
    document.addEventListener("visibilitychange", watchReadingPosition);
    return () => {
      unsubscribe();
      observer?.disconnect();
      layout?.disconnect();
      window.removeEventListener("resize", observeReadingLine);
      document.removeEventListener("visibilitychange", watchReadingPosition);
    };
  }, [showPrinciple]);

  return (
    <section
      id="principles"
      className="principles site-frame"
      tabIndex={-1}
      aria-labelledby="principles-title"
    >
      <div className="principle-portfolio" ref={portfolio} data-portfolio={selected}>
        <h2 id="principles-title">
          A little less noise.
          <br />
          <span>A little more trust.</span>
        </h2>
        <PaperPortfolio />
        <div className="principle-list">
          {principles.map((principle, index) => (
            <div
              className="principle"
              data-principle-index={index}
              data-air-reveal=""
              key={principle.title}
            >
              <h3>
                <button
                  type="button"
                  className="principle-choice"
                  data-principle={index}
                  aria-pressed={selected === index}
                  aria-describedby={`principle-detail-${index}`}
                  onClick={() => choosePrinciple(index)}
                >
                  {principle.title}
                </button>
              </h3>
              <p id={`principle-detail-${index}`}>{principle.description}</p>
              <span className="air-reveal-veil" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
      <div className="open-invitation" id="invitation" tabIndex={-1}>
        <ClosingGlassMark completedOnReturn={completedMark} />
        <div className="invitation-copy" data-air-reveal="">
          <p>
            A small family.
            <br />
            An open invitation.
          </p>
          <a
            className="text-link"
            href="https://github.com/cloakyard"
            target="_blank"
            rel="noreferrer"
          >
            Build with us <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <span className="air-reveal-veil" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
