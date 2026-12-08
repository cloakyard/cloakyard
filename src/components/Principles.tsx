import { mountFolio, type BookPosition } from "./folio";
import { ClosingGlassMark } from "./GlassMark";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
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

function PaperPortfolio({ selected }: { selected: number }) {
  const scene = useRef<HTMLDivElement>(null);
  const book = useRef<BookPosition>({ frame: 0 });
  const page = ["", "-open", "-care"][selected];
  useLayoutEffect(() => {
    if (scene.current) return mountFolio(scene.current, selected, book.current);
  }, [selected]);
  return (
    <div className="portfolio-scene">
      <div className="air-artwork air-composer" ref={scene}>
        <picture>
          <source
            media="(prefers-color-scheme: dark)"
            srcSet={`/composer/cloakyard-folio${page}-dark.webp`}
          />
          <img
            src={`/composer/cloakyard-folio${page}-light.webp`}
            alt=""
            width="1200"
            height="900"
            loading="lazy"
          />
        </picture>
        <button
          className="air-artwork-replay"
          aria-label="Replay folio animation"
          type="button"
          hidden
        />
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
  const [selected, showPrinciple] = useState(0);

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
  }, []);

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
        <PaperPortfolio selected={selected} />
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
