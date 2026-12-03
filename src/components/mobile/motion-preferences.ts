type PaperRestriction = "reduced" | "forced" | "save-data" | "constrained" | "unsupported" | null;
interface ArtworkNavigator extends Navigator {
  connection?: EventTarget & { saveData?: boolean };
  deviceMemory?: number;
}

// Match the finite Air artwork policy, including four-core iOS devices where
// the browser exposes no memory hint. The page itself never requires motion.
export function paperMotionRestriction(): PaperRestriction {
  if (typeof window === "undefined" || !window.matchMedia) return "unsupported";
  const capabilities: ArtworkNavigator = navigator;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  if (window.matchMedia("(forced-colors: active)").matches) return "forced";
  if (capabilities.connection?.saveData) return "save-data";
  if (capabilities.deviceMemory !== undefined && capabilities.deviceMemory <= 4)
    return "constrained";
  if (!window.IntersectionObserver || !window.ResizeObserver || !window.PointerEvent)
    return "unsupported";
  return null;
}

export function watchPaperMotionRestriction(update: (reason: PaperRestriction) => void) {
  let current = paperMotionRestriction();
  update(current);
  const changed = () => {
    const next = paperMotionRestriction();
    if (next === current) return;
    current = next;
    update(next);
  };
  if (!window.matchMedia) return () => {};
  const capabilities: ArtworkNavigator = navigator;
  const sources = [
    window.matchMedia("(prefers-reduced-motion: reduce)"),
    window.matchMedia("(forced-colors: active)"),
    capabilities.connection,
  ];
  for (const source of sources) source?.addEventListener?.("change", changed);
  return () => {
    for (const source of sources) source?.removeEventListener?.("change", changed);
  };
}
