// Optional offline review. All links with #visit- stay inside the file.
// Opening the actual app or release is always a separate external link.
import "./entry.mjs";
import "./family.css";
import { createRoot } from "react-dom/client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { compare } from "./comparison.mjs";
import { ArrowDown, ArrowUpRight, ChevronLeft, GitBranch, Grid2X2 } from "lucide-react";
import { productivityTools } from "../../../../../src/data/tools";
import { ProductMark } from "../../../../../src/components/ProductMark";
import { mountComposer } from "../../../composer.mjs";
import { refract } from "../motion/refraction.mjs";
import { watchPaperMotionRestriction } from "../../../../../src/components/mobile/motion-preferences";

const scenes = {
  pdf: {
    frames: 44,
    duration: 1450,
    title: ["Your PDF.", "Your space."],
    lead: "Mark up a page, bring files together or sign the final copy. Work with your PDFs right on your device.",
    chapter: "Two pages, one document.",
    detail:
      "Try a different reading order. Put the field notes up front or let the photograph introduce the report.",
    options: ["Notes first", "Photo first"],
    results: ["Field notes followed by the estuary.", "The estuary followed by field notes."],
    trust: [
      "Your documents stay here.",
      "The browser may download OCR data or an optional AI model. Your PDF stays on your device.",
    ],
  },
  resume: {
    frames: 32,
    duration: 1050,
    title: ["Your story.", "Taking shape."],
    lead: "Build and tailor your résumé in your browser. Keep your draft and job description on your device.",
    chapter: "One résumé, two copies.",
    detail: "Send a polished copy today. Keep the same work history ready for the next opening.",
    options: ["PDF", "JSON"],
    results: ["A finished résumé to share.", "An editable file to reopen in CloakResume."],
    trust: [
      "Keep your draft close.",
      "Save an editable copy before clearing browser data or moving to another device.",
    ],
  },
  img: {
    frames: 69,
    duration: 2300,
    title: ["Your photos.", "Your way."],
    lead: "Adjust colour, combine photos and prepare prints right on your device.",
    chapter: "Ready for paper.",
    detail:
      "Arrange four copies of the same portrait on a sheet. Compare the clean print with a version marked for trimming.",
    options: ["Clean", "Cut guides"],
    initial: 1,
    results: ["Four portraits without marks.", "Guides mark the edges of each portrait."],
    trust: [
      "Share just the photograph.",
      "Inspect the metadata and choose what to remove when you export a copy.",
    ],
  },
  drop: {
    frames: 49,
    duration: 1630,
    title: ["Your downloads.", "Under control."],
    lead: "Run several downloads at once and resume interrupted transfers on your Mac.",
    chapter: "Check the finished file.",
    detail:
      "Compare the file’s checksum with the one the publisher provided. These two sample values match.",
    options: ["File", "Receipt"],
    results: ["Sample file · SHA-256", "Sample publisher · SHA-256"],
    trust: [
      "Know what you’re installing.",
      "Find the current build, checksums, signing information and installation instructions on the release page.",
    ],
  },
  roll: {
    frames: 80,
    duration: 2660,
    title: ["Your memories.", "In your hands."],
    lead: "Bring your original photos and videos from iPhone to Mac. A cable, a folder and a little peace of mind.",
    chapter: "One moment, two originals.",
    detail:
      "A Live Photo pairs a still image with a short movie. Step through the movie to see what happened around the shot.",
    options: ["Perched", "Lift-off", "Gliding"],
    initial: 1,
    results: [
      "Before the shutter. The bird is still.",
      "The movie meets the still frame.",
      "After the shutter. The bird takes flight.",
    ],
    trust: [
      "Choose where they live.",
      "CloakRoll backs up originals available over USB. Media stored only in iCloud may need to download to your phone first.",
    ],
  },
  tools: {
    frames: 74,
    duration: 2460,
    title: ["Small tasks.", "Less friction."],
    lead: "Create a file, prepare an image or open a link. Keep the tools you use within reach on your Mac.",
    chapter: "A copy of its own.",
    detail:
      "Prepare a smaller image for sharing. See how the new file sits alongside the photograph you started with.",
    options: ["Original", "Copy"],
    initial: 1,
    results: ["The original keeps its size and location.", "The prepared copy is a separate file."],
    trust: [
      "Stay in control of Finder.",
      "Enable the Finder workspace during setup. Check the scope of each action before applying it to your files.",
    ],
  },
};

function Opening({ tool, scene }) {
  const ref = useRef(null);
  const key = "cloak" + tool.slug + "-opening";
  useEffect(() => mountComposer(ref.current, scene.frames, scene.duration), [scene]);
  return (
    <div className="story-art">
      <div ref={ref} className="air-artwork air-composer" data-opening={key}>
        <picture>
          <source
            media="(prefers-color-scheme: dark)"
            srcSet={globalThis.plates[key + "-dark.webp"]}
          />
          <img src={globalThis.plates[key + "-light.webp"]} width="1200" height="900" alt="" />
        </picture>
        <button
          type="button"
          className="air-artwork-replay"
          aria-label={"Replay " + tool.name + " animation"}
          aria-disabled="true"
          hidden
        />
      </div>
    </div>
  );
}

function Demonstration({ tool, scene, restricted }) {
  const { slug } = tool;
  const [choice, setChoice] = useState(scene.initial ?? 0);
  const [preview, show] = useState(null);
  const shown = preview ?? choice;
  const strip = useRef(null);
  const artwork = useMemo(() => ({ __html: globalThis.examples[slug] }), [slug]);
  useLayoutEffect(() => compare(strip.current, show, restricted), [restricted]);
  const [done, finish] = useState(false);
  const drawing = useRef(null);
  // These two examples represent completed work. An upward scroll must
  // not uncheck the receipt or pull an original back out of the folder.
  useEffect(() => {
    if (done || restricted || !["drop", "roll"].includes(slug)) return;
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const item = entries.at(-1);
        if (
          item.intersectionRatio >= 0.94 ||
          item.boundingClientRect.bottom <= item.rootBounds?.top
        )
          finish(true);
      },
      { threshold: [0, 0.94] },
    );
    observer.observe(drawing.current);
    return () => observer.disconnect();
  }, [slug, done, restricted]);

  return (
    <section
      className="example"
      aria-labelledby="sample-title"
      data-choice={shown}
      data-preview={preview === null ? undefined : ""}
    >
      <div className="example-body">
        <div className="sample-copy">
          <h2 id="sample-title" tabIndex={-1}>
            {scene.chapter}
          </h2>
          <p>{scene.detail}</p>
        </div>
        <div
          ref={drawing}
          className={"proof" + (restricted || done || preview !== null ? " rest" : "")}
          aria-hidden="true"
          dangerouslySetInnerHTML={artwork}
        />
        <div className="comparison">
          <fieldset
            ref={strip}
            className="choices"
            style={{ "--count": scene.options.length, "--choice": choice }}
          >
            <legend className="visually-hidden">{scene.chapter}</legend>
            <span className="choice-mark" aria-hidden="true" />
            {scene.options.map((name, i) => (
              <label key={name}>
                <input
                  type="radio"
                  name="example"
                  value={name}
                  checked={i === choice}
                  onChange={() => {
                    finish(true);
                    setChoice(i);
                  }}
                />
                <span>{name}</span>
              </label>
            ))}
          </fieldset>
          <div className="sample-result-copy" aria-hidden="true">
            {scene.results.map((text, i) => (
              <span key={text} aria-hidden={i !== shown}>
                {text}
              </span>
            ))}
          </div>
          <span className="visually-hidden" aria-live="polite" aria-atomic="true">
            {scene.results[choice]}
          </span>
          {slug === "drop" && (
            <code>62d16911ed80a7944cfbe3cc59e5ae47cada18b059fdca2b86c879d969ba6d0d</code>
          )}
        </div>
      </div>
    </section>
  );
}

function Story({ tool, close }) {
  const scene = scenes[tool.slug];
  const panel = useRef(null);
  const [restricted, restrict] = useState(true);
  const web = tool.platformType === "web";
  const target = web ? tool.href : tool.href + "/#download";
  useLayoutEffect(() => {
    const dialog = panel.current;
    dialog.showModal();
    dialog.scrollTop = 0;
    const release = refract(dialog.querySelectorAll(".visit-bar,.choices"), {
      prefix: "visit-lens",
    });
    const stop = watchPaperMotionRestriction((reason) => restrict(!!reason));
    return () => {
      stop();
      release?.();
      dialog.close();
    };
  }, []);
  function explore() {
    // The artwork can start above the heading in a two-column example.
    const example = panel.current.querySelector(".example-body");
    example.querySelector("#sample-title").focus({ preventScroll: true });
    example.scrollIntoView({ behavior: restricted ? "instant" : "smooth", block: "start" });
  }
  const action = (
    <a href={target} className="air-button air-button--primary" target="_blank" rel="noreferrer">
      {web ? "Open " + tool.name : "View releases"} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
  return (
    <dialog
      ref={panel}
      id={"story-" + tool.slug}
      className="story"
      aria-label={tool.name}
      data-web={web ? "" : undefined}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      data-quiet={restricted ? "" : undefined}
    >
      <div className="story-page air-safe-frame">
        <header className="visit-bar" data-reading="">
          <button className="return" type="button" onClick={close}>
            <ChevronLeft size={18} aria-hidden="true" />
            <span>All apps</span>
          </button>
          <span className="story-brand">
            <ProductMark src={tool.logo} />
            {tool.name}
          </span>
          <a href={tool.repo} target="_blank" rel="noreferrer">
            <span>Source</span> <ArrowUpRight size={15} aria-hidden="true" />
            <GitBranch size={18} aria-hidden="true" className="compact-source" />
          </a>
        </header>
        <div className="air-hero story-hero">
          <div className="story-copy">
            <h1>
              {scene.title[0]}
              <span>{scene.title[1]}</span>
            </h1>
            <p className="air-hero-lead">{scene.lead}</p>
            <div className="air-hero-actions">
              {action}
              <button type="button" className="air-button air-button--quiet" onClick={explore}>
                Try the example <ArrowDown size={16} aria-hidden="true" />
              </button>
            </div>
            {!web && <p className="requirements">{tool.platform}</p>}
          </div>
          <Opening tool={tool} scene={scene} />
        </div>
        <Demonstration tool={tool} scene={scene} restricted={restricted} />
        <section className="trust">
          <div>
            <h2>{scene.trust[0]}</h2>
            <p>{scene.trust[1]}</p>
          </div>
          {action}
        </section>
        <footer>
          <button type="button" onClick={close}>
            <Grid2X2 size={16} aria-hidden="true" />
            All apps
          </button>
          <a href={tool.href + "/privacy/"} target="_blank" rel="noreferrer">
            Privacy <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a href={tool.repo} target="_blank" rel="noreferrer">
            Source <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </dialog>
  );
}

const host = document.createElement("div");
document.body.append(host);
const preview = createRoot(host);
const getPage = () => productivityTools.find((t) => location.hash === "#visit-" + t.slug);
// Native fragment restoration also tries to focus the platform heading. Keep
// the product link as the return target, even from a resized or rotated page.
let origin;
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  const link = e.target.closest('a[href^="#visit-"]');
  if (!link) return;
  const name = link.closest(".tool-entry")?.querySelector(".tool-name") ?? link;
  origin = {
    href: location.href,
    link: name,
    visit: link.href,
    scroll: scrollY,
    width: innerWidth,
  };
  document.dispatchEvent(
    new CustomEvent("paper-select", { detail: link.hash.slice("#visit-".length) }),
  );
});
function restore(entry) {
  if (location.href !== entry.href || !entry.link.isConnected) return;
  const link = entry.link;
  link.focus({ preventScroll: true });
  scrollTo({ top: entry.scroll, behavior: "instant" });
  const rect = link.getBoundingClientRect();
  if (innerWidth !== entry.width || rect.top < 0 || rect.bottom > innerHeight)
    link.scrollIntoView({ block: "center", behavior: "instant" });
}
let canReturn = false;
function close() {
  if (canReturn) history.back();
  else {
    history.replaceState(history.state, "", location.pathname + location.search);
    show();
  }
}
function show(event) {
  const tool = getPage();
  canReturn = !!(event && tool);
  preview.render(tool ? <Story key={tool.slug} tool={tool} close={close} /> : null);
  document.title = (tool?.name ?? "Cloakyard") + " · Air Glass";
  if (!tool && origin && event?.oldURL === origin.visit) {
    const entry = origin;
    requestAnimationFrame(() => restore(entry));
  }
}
window.addEventListener("hashchange", show);
show();
