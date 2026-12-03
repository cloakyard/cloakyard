import { paperMotionRestriction } from "./mobile/motion-preferences";

export function mountToolsNavigation(
  shell: HTMLElement,
  rememberDeparture: (link: HTMLAnchorElement) => void,
) {
  let source: { href: string; left: number; top: number } | undefined;
  let restoreStyles: (() => void) | undefined;
  let timer = 0;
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
      !link.matches('.site-header a[href="#tools"], .hero-actions a[href="#tools"]') ||
      link.href !== new URL("#tools", location.href).href ||
      !document.getElementById("tools")
    ) {
      source = undefined;
      return;
    }
    if (location.href !== link.href) source = { href: location.href, left: scrollX, top: scrollY };

    // Let the anchor perform its default action, including focus, :target and history.
    // Scope the viewport's scroll behavior to that action's event turn.
    clearTimeout(timer);
    restoreStyles?.();
    const viewport = document.documentElement.style;
    const behavior = viewport.scrollBehavior;
    viewport.scrollBehavior = paperMotionRestriction() ? "auto" : "smooth";
    // Chromium keeps the closing disclosure in layout until its opacity fade ends.
    const menu = link.closest<HTMLElement>("details:not([open]) nav");
    const display = menu?.style.display;
    if (menu) menu.style.display = "none";
    restoreStyles = () => {
      viewport.scrollBehavior = behavior;
      if (menu) menu.style.display = display ?? "";
      restoreStyles = undefined;
    };
    timer = window.setTimeout(restoreStyles, 0);
  }

  function recover(event: HashChangeEvent) {
    const saved = source;
    if (!saved || event.oldURL !== new URL("#tools", saved.href).href) return;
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
    clearTimeout(timer);
    cancelAnimationFrame(recoveryFrame);
    restoreStyles?.();
  };
}
