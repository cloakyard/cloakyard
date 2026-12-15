// Use page.evaluate(inspectLayers) after opening a view with sample data.
// Each probe checks one centre inside the viewport and its scroll containers.
// Keep the background candidates even when a modal has made them inert.
export function inspectLayers() {
  const controls =
    "button, a[href],input:not([type=hidden]), select,textarea,summary,[role=button],[role=switch],[role=option],[role=tab],[contenteditable=true]";
  const visible = (el) =>
    el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) &&
    !el.closest("[inert],[hidden],[aria-hidden=true]");
  const identity = (e) =>
    e?.ariaLabel ||
    e?.id ||
    e?.name ||
    e?.textContent.trim().replace(/\s+/g, " ").slice(0, 38) ||
    e?.tagName;
  const modal = [...document.querySelectorAll(":modal,[aria-modal=true]")].filter(visible).at(-1);
  const summary = {
    sampled: 0,
    background: 0,
    blocked: [],
    leaks: [],
    modal: modal ? identity(modal) : null,
    focus: document.activeElement === document.body ? "body" : identity(document.activeElement),
    contained: modal ? modal.contains(document.activeElement) : null,
  };
  for (const el of document.querySelectorAll(controls)) {
    const outside = modal && !modal.contains(el);
    if (
      el.matches(":disabled,[aria-disabled=true]") ||
      !el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) ||
      getComputedStyle(el).pointerEvents === "none"
    )
      continue;
    if (!outside && !visible(el)) continue;
    const r = el.getBoundingClientRect(),
      x = r.x + r.width / 2,
      y = r.y + r.height / 2;
    if (
      r.width < 4 ||
      r.height < 4 ||
      x < 0 ||
      x >= innerWidth - 0.5 ||
      y < 0 ||
      y >= innerHeight - 0.5
    )
      continue;
    let clipped = false;
    for (let node = el.parentElement; node && node !== document.body; node = node.parentElement) {
      const css = getComputedStyle(node),
        b = node.getBoundingClientRect();
      if (
        (css.overflowX !== "visible" && (x < b.left || x >= b.right)) ||
        (css.overflowY !== "visible" && (y < b.top || y >= b.bottom))
      ) {
        clipped = true;
        break;
      }
    }
    if (clipped) continue;
    const hit = document.elementFromPoint(x, y);
    const received = el.contains(hit) || (el.labels && [...el.labels].some((l) => l.contains(hit)));
    if (outside) {
      summary.background++;
      if (received) summary.leaks.push(identity(el));
    } else {
      summary.sampled++;
      if (!received)
        summary.blocked.push([
          identity(el),
          identity(hit?.closest(controls) || hit),
          hit?.classList[0],
          Math.round(x),
          Math.round(y),
        ]);
    }
  }
  return summary;
}
