import { PrivacyPolicy } from "./components/PrivacyPolicy";
import { useEffect, useRef } from "react";
import { mountLandingReveals } from "../docs/air/landing-reveal.mjs";
import { ExperimentSection } from "./components/ExperimentSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Principles } from "./components/Principles";
import { ToolSection } from "./components/ToolSection";
import { experiments, productivityTools } from "./data/tools";
import { watchPaperMotionRestriction } from "./components/mobile/motion-preferences";
import { mountToolsNavigation } from "./components/tools-navigation";

export default function App() {
  const shell = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLElement>(null);
  const privacy = new URLSearchParams(location.search).get("view") === "privacy";
  useEffect(() => {
    const followHash = (initial: boolean) => {
      if (!window.location.hash) return;
      try {
        const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
        if (!target) return;
        target.focus({ preventScroll: true });
        // Only the first client render can miss the browser's fragment target.
        // Later fragment changes and Back/Forward supply their own native position.
        if (initial) target.scrollIntoView({ behavior: "instant" });
      } catch {
        // A malformed URL fragment must not break the directory.
      }
    };
    const navigation = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    followHash(navigation?.type !== "back_forward");
    const afterHashChange = () => followHash(false);
    window.addEventListener("hashchange", afterHashChange);
    const stopToolsNavigation =
      !privacy && shell.current ? mountToolsNavigation(shell.current) : undefined;
    return () => {
      window.removeEventListener("hashchange", afterHashChange);
      stopToolsNavigation?.();
    };
  }, [privacy]);

  useEffect(() => {
    if (!privacy && main.current) return mountLandingReveals(main.current);
  }, [privacy]);

  useEffect(() => {
    const root = shell.current;
    if (privacy || !root) return;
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
      if (restriction) return;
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
            <Principles />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
