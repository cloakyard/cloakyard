import { ClosingGlassMark } from "./GlassMark";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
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
        <span className="portfolio-sheet portfolio-sheet-middle" />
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
        <span className="portfolio-cover">
          <span className="portfolio-cover-outside">
            <svg className="portfolio-ex-libris" viewBox="0 0 82 88" focusable="false">
              {ginkgo}
            </svg>
          </span>
          <span className="portfolio-cover-inside" />
        </span>
      </div>
    </div>
  );
}

export function Principles() {
  const portfolio = useRef<HTMLDivElement>(null);
  const manualPosition = useRef<{ scrollY: number; groupTop: number } | null>(null);
  const [selected, setSelected] = useState(0);

  function choosePrinciple(index: number) {
    const group = portfolio.current;
    if (group) {
      manualPosition.current = {
        scrollY: window.scrollY,
        groupTop: group.getBoundingClientRect().top,
      };
    }
    setSelected(index);
  }

  useEffect(() => {
    const group = portfolio.current;
    if (!group) return;
    let observer: IntersectionObserver | undefined;
    const cards = group.querySelectorAll<HTMLElement>("[data-principle-index]");

    function observeReadingLine() {
      observer?.disconnect();
      observer = undefined;
      if (!group) return;
      const motion = !paperMotionRestriction() && !document.hidden;
      group.toggleAttribute("data-folio-motion", motion);
      if (!motion || !window.IntersectionObserver) return;
      const middle = Math.floor(window.innerHeight / 2);
      observer = new IntersectionObserver(
        (changes, source) => {
          const row = changes.find((change) => change.isIntersecting);
          if (!row || source !== observer) return;
          // A new observer reports the row already on the reading line. Chromium
          // can also anchor the section in place while its document offset changes.
          const manual = manualPosition.current;
          if (
            manual &&
            (window.scrollY === manual.scrollY ||
              group.getBoundingClientRect().top === manual.groupTop)
          )
            return;
          manualPosition.current = null;
          setSelected(Number((row.target as HTMLElement).dataset.principleIndex));
        },
        { rootMargin: `-${middle}px 0px -${Math.max(0, window.innerHeight - middle - 2)}px 0px` },
      );
      cards.forEach((card) => observer?.observe(card));
    }

    const unsubscribe = watchPaperMotionRestriction(observeReadingLine);
    window.addEventListener("resize", observeReadingLine);
    document.addEventListener("visibilitychange", observeReadingLine);
    return () => {
      observer?.disconnect();
      unsubscribe();
      window.removeEventListener("resize", observeReadingLine);
      document.removeEventListener("visibilitychange", observeReadingLine);
    };
  }, []);

  return (
    <section
      id="principles"
      className="principles site-frame"
      tabIndex={-1}
      aria-labelledby="principles-title"
    >
      <h2 id="principles-title">
        A little less noise.
        <br />
        <span>A little more trust.</span>
      </h2>
      <div className="principle-portfolio" ref={portfolio} data-portfolio={selected}>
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
      <div className="open-invitation" data-air-reveal="">
        <div className="paper-close-mark" data-paper-close="" aria-hidden="true">
          <ClosingGlassMark />
        </div>
        <div className="invitation-copy">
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
        </div>
        <span className="air-reveal-veil" aria-hidden="true" />
      </div>
    </section>
  );
}
