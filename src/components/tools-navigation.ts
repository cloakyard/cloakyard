import { prepareSectionScroll } from "../../docs/air/motion.mjs";
import { paperMotionRestriction } from "./mobile/motion-preferences";

export function mountToolsNavigation(
  shell: HTMLElement,
  rememberDeparture: (link: HTMLAnchorElement) => void,
) {
  let source: { destination: string; href: string; left: number; top: number } | undefined;
  let recoveryFrame = 0;

  function choose(event: MouseEvent) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      !(event.target instanceof Element)
    )
      return;
    const link = event.target.closest<HTMLAnchorElement>("a[href]");
    if (
      !link ||
      !shell.contains(link) ||
      (link.target && link.target.toLowerCase() !== "_self") ||
      link.hasAttribute("download")
    )
      return;
    if (
      link.origin !== location.origin ||
      link.pathname !== location.pathname ||
      link.search !== location.search
    ) {
      source = undefined;
      // WebKit can freeze the outgoing entry before a cross-origin pagehide
      // can update it. Save the actual link while the reader activates it.
      rememberDeparture(link);
      return;
    }
    // New fragment entries should keep their native scroll restoration.
    history.scrollRestoration = "auto";
    if (
      !link.matches('.site-header a[href^="#"], .hero-actions a[href^="#"]') ||
      !document.getElementById(link.hash.slice(1))
    ) {
      source = undefined;
      return;
    }
    if (location.href !== link.href)
      source = { destination: link.href, href: location.href, left: scrollX, top: scrollY };

    // The shared disclosure closes before the browser computes the fragment offset.
    if (!paperMotionRestriction()) prepareSectionScroll(event);
  }

  function recover(event: HashChangeEvent) {
    const saved = source;
    if (!saved || event.oldURL !== saved.destination) return;
    source = undefined;
    if (saved.href !== event.newURL) return;
    // Cancel the animation, then discard any final composited scroll delta that
    // Chromium may still deliver between the history event and the next paint.
    const position = { left: saved.left, top: saved.top, behavior: "instant" } as const;
    window.scrollTo(position);
    cancelAnimationFrame(recoveryFrame);
    recoveryFrame = requestAnimationFrame(() => {
      if (location.href === saved.href && (scrollX !== saved.left || scrollY !== saved.top)) {
        window.scrollTo(position);
      }
    });
  }

  // Run after the header's disclosure has handled its click.
  document.addEventListener("click", choose);
  window.addEventListener("hashchange", recover);
  return () => {
    document.removeEventListener("click", choose);
    window.removeEventListener("hashchange", recover);
    cancelAnimationFrame(recoveryFrame);
  };
}
