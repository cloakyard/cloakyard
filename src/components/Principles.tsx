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
  return (
    <div className="portfolio-scene" aria-hidden="true">
      <div className="portfolio-book">
        <span className="portfolio-board" />
        <span className="portfolio-sheet portfolio-sheet-back" />
        <span className="portfolio-sheet portfolio-sheet-middle" />
        <span className="portfolio-sheet portfolio-sheet-front" />
        <span className="portfolio-cover">
          <span className="portfolio-cover-outside" />
          <span className="portfolio-cover-inside" />
        </span>
      </div>
    </div>
  );
}

export function Principles() {
  const portfolio = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const group = portfolio.current;
    if (!group) return;
    let observer: IntersectionObserver | undefined;
    const cards = group.querySelectorAll<HTMLElement>("[data-principle-index]");

    // Only a row crossing the reading line selects a new pose. A manual choice
    // therefore stays put while the reader is at rest.
    function observeReadingLine() {
      observer?.disconnect();
      if (!group) return;
      const motion = !paperMotionRestriction() && !document.hidden;
      group.toggleAttribute("data-folio-motion", motion);
      if (!motion || !window.IntersectionObserver) return;
      const middle = Math.floor(window.innerHeight / 2);
      observer = new IntersectionObserver(
        (changes) => {
          const row = changes.find((change) => change.isIntersecting);
          if (row) setSelected(Number((row.target as HTMLElement).dataset.principleIndex));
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
      <div
        className="principle-portfolio"
        ref={portfolio}
        data-portfolio={selected}
        data-paper-protect=""
      >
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
                  onClick={() => setSelected(index)}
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
          <picture className="paper-close-fallback">
            <source media="(prefers-color-scheme: dark)" srcSet="/cloakyard-mark-dark.svg" />
            <img src="/cloakyard-mark.svg" alt="" width="160" height="160" />
          </picture>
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
