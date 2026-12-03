import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { useEffect, useLayoutEffect, useRef } from "react";
import { mountLandingReveals } from "../docs/air/landing-reveal.mjs";
import { ExperimentSection } from "./components/ExperimentSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Principles } from "./components/Principles";
import { ToolSection } from "./components/ToolSection";
import { experiments, productivityTools } from "./data/tools";
import {
  paperMotionRestriction,
  watchPaperMotionRestriction,
} from "./components/mobile/motion-preferences";
import { mountToolsNavigation } from "./components/tools-navigation";

interface LandingPosition {
  top: number;
  atEnd: boolean;
  link?: string;
  focusId?: string;
  completedMark: boolean;
}

export default function App() {
  const shell = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const privacy = new URLSearchParams(location.search).get("view") === "privacy";
  const navigation = performance.getEntriesByType("navigation")[0] as
    | PerformanceNavigationTiming
    | undefined;
  const returning = navigation?.type === "back_forward";
  const saved: LandingPosition | undefined =
    !privacy && returning ? history.state?.cloakyardReadingPosition : undefined;
  useLayoutEffect(() => {
    const followHash = (initial: boolean) => {
      if (!window.location.hash) return;
      try {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (!target) return;
        target.focus({ preventScroll: true });
        // Only the first client render can miss the browser's fragment target.
        // Later fragment changes have their own native position.
        if (initial) target.scrollIntoView({ behavior: "instant" });
      } catch {
        // A malformed URL fragment must not break the directory.
      }
    };
    if (saved && Number.isFinite(saved.top)) {
      const focus = saved.link
        ? [...document.links].find((link) => link.href === saved.link)
        : saved.focusId && document.getElementById(saved.focusId);
      if (focus) focus.focus({ preventScroll: true });
      const top = saved.atEnd ? document.documentElement.scrollHeight : saved.top;
      window.scrollTo({ top, behavior: "instant" });
    } else {
      followHash(!returning);
    }
    // A reconstructed history entry can attempt native restoration while the
    // React root is still empty. Keep the position on this entry only.
    function rememberPosition(active = document.activeElement) {
      const position: LandingPosition = {
        top: scrollY,
        atEnd: scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1,
        link: active instanceof HTMLAnchorElement ? active.href : undefined,
        focusId: active?.id || undefined,
        completedMark:
          saved?.completedMark ||
          !!document.querySelector('[data-paper-close][data-art-state="complete"]'),
      };
      history.replaceState({ ...history.state, cloakyardReadingPosition: position }, "");
    }
    const onPageHide = () => rememberPosition();
    if (!privacy) window.addEventListener("pagehide", onPageHide);
    const afterHashChange = () => followHash(false);
    window.addEventListener("hashchange", afterHashChange);
    const stopToolsNavigation =
      !privacy && shell.current ? mountToolsNavigation(shell.current, rememberPosition) : undefined;
    return () => {
      window.removeEventListener("hashchange", afterHashChange);
      window.removeEventListener("pagehide", onPageHide);
      stopToolsNavigation?.();
    };
  }, [privacy, returning, saved]);

  useEffect(() => {
    const root = shell.current;
    if (privacy || !root) return;
    const stopReveals =
      main.current && !paperMotionRestriction()
        ? mountLandingReveals(main.current, { followReadingLine: true })
        : undefined;
    let version = 0;
    let stop: (() => void) | undefined;
    const reset = () => {
      version++;
      stop?.();
      stop = undefined;
      delete root.dataset.paperInteractive;
      root.querySelectorAll(".tool-paper").forEach((image) => {
        image.getAnimations?.().forEach((animation) => animation.cancel());
      });
    };
    const unsubscribe = watchPaperMotionRestriction((restriction) => {
      reset();
      if (restriction) {
        stopReveals?.();
        return;
      }
      const request = version;
      void import("./components/mobile/paper-transit")
        .then(({ mountPaperTransit }) => {
          if (request !== version) return;
          stop = mountPaperTransit(root);
          root.dataset.paperInteractive = "";
        })
        .catch(() => {
          /* The directory and its local artwork are the default view. */
        });
    });
    return () => {
      unsubscribe();
      stopReveals?.();
      reset();
    };
  }, [privacy]);

  return (
    <div className="site-shell" ref={shell}>
      <Header reading={privacy} />
      <main ref={main} id="main" tabIndex={-1} className={privacy ? "site-frame" : undefined}>
        {privacy ? (
          <PrivacyPolicy />
        ) : (
          <>
            <Hero />
            <ToolSection tools={productivityTools} />
            <ExperimentSection experiments={experiments} />
            <Principles completedMark={saved?.completedMark === true} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
