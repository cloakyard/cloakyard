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

function PaperPortfolio() {
  // A fan-shaped ginkgo is recognizable on the small cover. The same specimen
  // is engraved on the specimen plate inside, with its own registration marks.
  const ginkgo = (
    <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path
        className="portfolio-leaf-outline"
        d="M41 65C35 58 27 54 18 50C11 47 8 40 6 32L8 29L9 24L12 25L14 19L17 21L20 15L23 18L27 12L30 16L34 11L37 15L40 10C43 16 43 24 44 29C46 23 48 15 52 10L55 14L58 11L60 16L64 14L65 19L69 18L70 24L73 23L73 29L76 30C73 39 64 45 56 50C50 54 46 59 41 65ZM41 65C43 72 48 76 53 78"
      />
      <path
        className="portfolio-leaf-veins"
        d="M41 64Q29 46 9 30M40 61Q27 38 15 23M40 61Q29 34 22 19M41 60Q35 35 30 17M41 58Q38 30 37 16M42 59Q42 39 44 29M43 58Q49 33 53 14M44 59Q52 37 60 18M45 59Q58 36 66 21M47 57Q60 41 72 29M49 54Q65 42 72 36"
      />
    </g>
  );
  return (
    <div className="portfolio-scene" aria-hidden="true">
      <div className="portfolio-book">
        <span className="portfolio-board" />
        <span className="portfolio-binding" />
        <span className="portfolio-sheet portfolio-sheet-back" />
        <span className="portfolio-sheet portfolio-sheet-middle">
          <svg className="portfolio-plate" viewBox="0 0 100 132" focusable="false">
            <g fill="none" stroke="currentColor" strokeLinecap="round">
              <path strokeWidth="2.5" d="M12 13h32" />
              <path d="M12 18h48m-48 4h23m-23 88h75m-75 5h21m4 0h11m28 0h11" />
              <path d="M18 39v-5h5m54 0h5v5M18 88v5h5m54 0h5v-5" />
              <path
                strokeWidth="1.7"
                d="M47 77c-14-2-18-15-12-25 4-7 11-13 20-14 7 7 8 19 3 29-3 6-7 9-11 10Zm0 0c0 5 2 9 6 13"
              />
              <path d="M47 76q-8-20 8-38m-8 36q7-15 8-32m-1 4c16 3 19 12 17 21-8 6-14 6-21 3m5-24q9 11 16 21" />
              <path d="M25 102h50m-48-2v4m8-3v2m8-3v4m8-3v2m8-3v4m8-3v2m7-3v4" />
            </g>
          </svg>
        </span>
        <span className="portfolio-sheet portfolio-sheet-front">
          <svg className="portfolio-plate" viewBox="0 0 100 132" focusable="false">
            <g fill="none" stroke="currentColor">
              <path strokeWidth="2.5" d="M12 13H42" />
              <path d="M12 18H59M12 22H34M12 109H87M12 115H32M12 119H47M74 115H87" />
              <path d="M14 42v-7h7m58 0h7v7M14 91v7h7m58 0h7v-7" />
            </g>
            <g transform="translate(17 32) scale(.81)">{ginkgo}</g>
          </svg>
        </span>
        <span className="portfolio-sheet-edge" />
        <span className="portfolio-cover">
          <span className="portfolio-cover-outside">
            <svg className="portfolio-ex-libris" viewBox="0 0 82 88" focusable="false">
              {ginkgo}
            </svg>
          </span>
          <span className="portfolio-cover-inside" />
        </span>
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
