/** A dismissal belongs to the open picker through click, even if it unmounts
 * on pointerdown. A new press, cancellation or keyboard activation is separate. */
export function consumeDismissal(down: PointerEvent) {
  if (down.button !== 0 || down.isPrimary === false) return;
  down.preventDefault();
  down.stopPropagation();
  const events = new AbortController();
  const options = { capture: true, signal: events.signal };
  const finish = () => events.abort();
  function samePointer(event: MouseEvent) {
    return !("pointerId" in event) || event.pointerId === down.pointerId;
  }
  window.addEventListener(
    "click",
    (event) => {
      if (!event.detail || !samePointer(event)) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      finish();
    },
    options,
  );
  window.addEventListener(
    "pointercancel",
    (event) => {
      if (samePointer(event)) finish();
    },
    options,
  );
  window.addEventListener(
    "pointerup",
    (event) => {
      if (samePointer(event)) window.setTimeout(finish, 500);
    },
    options,
  );
  window.addEventListener("pointerdown", finish, options);
  window.addEventListener("blur", finish, { signal: events.signal });
}

export function dismissKey(event: KeyboardEvent) {
  return (
    event.key === "Escape" &&
    !event.repeat &&
    !event.isComposing &&
    event.keyCode !== 229 &&
    !event.defaultPrevented
  );
}
