// One non-interactive description per document. It stays outside clipped
// panels and gives way to an action, menu or dialog without moving focus.
import { createPresenceMotion } from "../../../../../design/air/presence.mjs";

const space = document.createElement("div");
space.className = "hint-space";
const hint = document.createElement("div");
hint.className = "air-tooltip";
hint.id = "tool-hint";
hint.role = "tooltip";
space.append(hint);
space.hidden = true;
document.body.append(space);

let owner, pending, timer, leave, motion;
const trigger = (el) => el?.closest?.("[data-hint]");
const blocked = () => document.querySelector("dialog[open], [popover]:popover-open");
const size = new ResizeObserver(place);

function place() {
  if (!owner) return;
  const box = owner.getBoundingClientRect();
  const view = space.getBoundingClientRect();
  const w = hint.offsetWidth;
  const h = hint.offsetHeight;
  const centre = (box.left + box.right) / 2;
  // A header button is already inset. Leave the gap outside the rim,
  // including on phones where its built-in inset is exactly 8px.
  const edge = owner.closest(".raised")?.getBoundingClientRect();
  const header = edge && owner.closest(".heading");
  const top = header ? edge.top : box.top;
  const bottom = edge && owner.closest(".order") ? edge.bottom : box.bottom;
  const above = top - 8 - h >= view.top;
  // Omit optional text if even a wrapped hint would cover its own control.
  if (
    !box.width ||
    centre < view.left ||
    centre > view.right ||
    box.bottom <= view.top ||
    box.top >= view.bottom ||
    (!above && bottom + 8 + h > view.bottom)
  )
    return hide(true);
  const right = above && header ? Math.min(view.right, edge.right) : view.right;
  const left = Math.max(view.left, Math.min(centre - w / 2, right - w));
  const gap = above ? box.top - top : bottom - box.bottom;
  hint.style.setProperty("--bridge", 8 + gap + "px");
  hint.style.setProperty("--anchor", centre - left + "px");
  hint.dataset.placement = above ? "above" : "below";
  hint.style.left = left - view.left + "px";
  hint.style.top = (above ? top - 8 - h : bottom + 8) - view.top + "px";
  hint.style.transformOrigin = centre - left + "px " + (above ? "bottom" : "top");
}

function finish() {
  motion?.destroy();
  motion = null;
  space.hidden = true;
}
function hide(immediate = false) {
  clearTimeout(timer);
  clearTimeout(leave);
  pending = null;
  if (owner) {
    const ids = (owner.getAttribute("aria-describedby") || "")
      .split(/\s+/)
      .filter((id) => id && id !== hint.id);
    if (ids.length) owner.setAttribute("aria-describedby", ids.join(" "));
    else owner.removeAttribute("aria-describedby");
    owner = null;
    size.disconnect();
    hint.setAttribute("aria-hidden", "true");
  }
  if (immediate) finish();
  else motion?.update(false);
}
function show(button) {
  hide(true);
  if (!button.isConnected || blocked()) return;
  owner = button;
  const { hint: text, hintOn, hintDisabled } = button.dataset;
  hint.textContent =
    (button.ariaDisabled === "true" && hintDisabled) ||
    (button.ariaPressed === "true" && hintOn) ||
    text;
  hint.removeAttribute("aria-hidden");
  space.hidden = false;
  const ids = button.getAttribute("aria-describedby");
  button.setAttribute("aria-describedby", ids ? ids + " " + hint.id : hint.id);
  place();
  if (!owner) return;
  for (const node of [space, hint, owner]) size.observe(node);
  const panel = owner.closest(".raised");
  if (panel) size.observe(panel);
  motion = createPresenceMotion(hint, "popover", finish);
  motion.update(true);
}

document.addEventListener("pointerover", (event) => {
  if (event.pointerType !== "mouse" || event.buttons) return;
  const button = trigger(event.target);
  if (hint.contains(event.target) || (button && button === owner)) {
    clearTimeout(leave);
  } else if (button && button !== pending && button !== trigger(event.relatedTarget)) {
    hide(true);
    pending = button;
    timer = setTimeout(() => show(button), 400);
  }
});
document.addEventListener("pointerout", (event) => {
  if (event.pointerType !== "mouse") return;
  const next = trigger(event.relatedTarget);
  if (pending && pending !== next) hide(true);
  if (!owner || owner === next || hint.contains(event.relatedTarget)) return;
  if (owner.matches(":focus-visible")) return;
  if (trigger(event.target) === owner || hint.contains(event.target)) {
    clearTimeout(leave);
    leave = setTimeout(() => hide(), 120);
  }
});
document.addEventListener("focusin", ({ target }) => {
  if (target.matches("[data-hint]:focus-visible")) show(target);
  else hide(true);
});
document.addEventListener("focusout", ({ target }) => {
  if (owner === target) hide();
});
window.addEventListener(
  "keydown",
  (event) => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.key === "Escape" && owner) {
      event.preventDefault();
      hide();
    } else if (pending || (owner && owner !== document.activeElement)) hide(true);
  },
  true,
);
for (const type of ["pointerdown", "click", "contextmenu", "visibilitychange"]) {
  document.addEventListener(type, () => hide(true), true);
}
window.addEventListener("blur", () => hide(true));
window.addEventListener("resize", place);
document.addEventListener(
  "scroll",
  () => {
    if (owner?.matches(":focus-visible")) place();
    else hide(true);
  },
  true,
);
