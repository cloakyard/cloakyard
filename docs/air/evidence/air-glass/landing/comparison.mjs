// Keep radio change as the only commit path. The drawing may be tried
// temporarily, but focus, the blue mark and spoken result stay together.
function select(input) {
  if (!input || input.disabled) return;
  input.focus({ preventScroll: true });
  if (!input.checked) input.click();
}

function target(slots, { clientX: x, clientY: y }, last) {
  const { top, bottom } = slots[0].box;
  if (y < top || y > bottom) return;
  for (const [i, slot] of slots.entries()) {
    if (x >= slot.box.left && x <= slot.box.right) return slot.input.disabled ? undefined : slot;
    if (x >= slot.box.left) continue;
    const prev = slots[i - 1];
    if (!prev || prev.input.disabled || slot.input.disabled) return;
    if (last === prev || last === slot) return last;
    return x < (prev.box.right + slot.box.left) / 2 ? prev : slot;
  }
}

export function compare(group, preview, quiet) {
  const inputs = [...group.querySelectorAll("input")];
  const owner = new AbortController();
  let cancel;
  // Touch browsers can send a compatibility click to the original input
  // after capture ends. Leave keyboard and assistive clicks alone.
  let handled = false;
  group.addEventListener(
    "click",
    (event) => {
      if (!handled || !event.detail) return;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, signal: owner.signal },
  );
  group.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Home" && event.key !== "End") return;
      event.preventDefault();
      select(event.key === "Home" ? inputs[0] : inputs.at(-1));
    },
    owner,
  );

  function press(start) {
    if (!start.isPrimary || start.button !== 0 || cancel) return;
    handled = false;
    const slots = inputs
      .map((input, index) => ({ input, index, box: input.getBoundingClientRect() }))
      .sort((a, b) => a.box.left - b.box.left);
    // Stacked rows use native taps and leave vertical drags to the page.
    if (slots[0].box.top !== slots.at(-1).box.top) return;
    let last = target(slots, start);
    const saved = slots.find((s) => s.input.checked);
    if (!last || !saved) return;
    handled = true;
    if (start.pointerType === "mouse") start.preventDefault();
    const { pointerId: id, clientX: x, clientY: y } = start;
    const follow = last === saved;
    const session = new AbortController();
    let offset,
      light = x;
    // Capture the release even when it lands outside the strip.
    group.setPointerCapture(id);
    last.input.parentElement.dataset.pressed = "";
    function move(event) {
      if (event.pointerId !== id) return;
      const dx = event.clientX - x;
      if (!group.hasAttribute("data-dragging")) {
        if (Math.abs(event.clientY - y) > Math.max(4, Math.abs(dx))) return cancel();
        if (Math.abs(dx) < 4) return;
        // Pick up an interrupted slide where it is painted.
        if (follow) {
          const drawn = new DOMMatrixReadOnly(getComputedStyle(group, "::before").transform).m41;
          offset = drawn - (saved.box.left - slots.find((s) => s.index === 0).box.left);
        }
        group.dataset.dragging = "";
      }
      if (follow) {
        const min = slots[0].box.left - saved.box.left;
        const max = slots.at(-1).box.left - saved.box.left;
        const shift = Math.max(min, Math.min(max, dx + offset));
        group.style.setProperty("--drag", shift + "px");
        if (Math.abs(event.clientX - light) >= 2) {
          group.dataset.side = event.clientX > light ? "right" : "left";
          light = event.clientX;
        }
      }
      const next = target(slots, event, last);
      if (last !== next) {
        if (last) delete last.input.parentElement.dataset.pressed;
        last = next;
        if (next) next.input.parentElement.dataset.pressed = "";
        preview(next?.index ?? null);
      }
    }
    function end(event) {
      if (event && event.pointerId !== id) return;
      const next = event && target(slots, event, last);
      session.abort();
      cancel = undefined;
      if (group.hasPointerCapture(id)) group.releasePointerCapture(id);
      if (last) delete last.input.parentElement.dataset.pressed;
      delete group.dataset.dragging;
      delete group.dataset.side;
      group.style.removeProperty("--drag");
      preview(null);
      select(next?.input);
    }
    cancel = () => end();
    const interrupt = (e) => {
      if (e.pointerId === id) cancel();
    };
    group.addEventListener("pointermove", move, session);
    group.addEventListener("pointerup", end, session);
    group.addEventListener("pointercancel", interrupt, session);
    group.addEventListener("lostpointercapture", interrupt, session);
    window.addEventListener("blur", cancel, session);
    window.addEventListener("resize", cancel, session);
    const capture = { capture: true, signal: session.signal };
    document.addEventListener("pointerdown", cancel, capture);
    document.addEventListener("scroll", cancel, capture);
    document.addEventListener(
      "keydown",
      (e) => {
        if (e.key === "Escape") e.preventDefault();
        cancel();
      },
      capture,
    );
  }
  if (!quiet) group.addEventListener("pointerdown", press, owner);
  return () => {
    cancel?.();
    owner.abort();
  };
}
