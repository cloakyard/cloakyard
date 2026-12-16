// A local postcard, three editable layers and a reversible edit history.
import { motionMilliseconds } from "../../../../../design/air/motion.mjs";

const $ = (selector) => document.querySelector(selector);
const list = $(".stack ol"),
  notice = $(".recovery"),
  cover = $(".cover");
const rows = new Map();
const past = [],
  future = [];
let paintedOrder;
let state = { order: ["lettering", "emblem", "paper"], selected: "emblem", hidden: [] };
const name = (id) => id[0].toUpperCase() + id.slice(1);
const instant = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");

// Only rows and the inline acknowledgement move. The actions, focus
// outlines and live artwork are independent of the animation timeline.
const effects = new Set();
function settle() {
  for (const effect of effects) effect.cancel();
  effects.clear();
}
instant.addEventListener("change", settle);
window.addEventListener("resize", settle);
document.addEventListener("visibilitychange", settle);
const stack = $(".stack");
stack.addEventListener("scroll", settle);

// A browser can dispatch the compatibility click to the row now under
// the finger. Validate the original action without capturing the pointer
// or generating our own click. Leave native scrolling and radios intact.
const rowAction = (target) => target?.closest(".stack label, .stack .eye");
let contact;
function cancelTap() {
  if (contact) contact.cancelled = true;
}
function stillHere(action) {
  if (contact.cancelled || !action || contact.action !== action) return false;
  const box = action.getBoundingClientRect();
  return ["left", "top", "width", "height"].every((key) => box[key] === contact.box[key]);
}
document.addEventListener(
  "pointerdown",
  (event) => {
    if (!event.isPrimary) return cancelTap();
    contact = null;
    if (event.pointerType === "mouse") return;
    const action = rowAction(event.target);
    contact = { id: event.pointerId, action, box: action?.getBoundingClientRect() };
  },
  true,
);
document.addEventListener(
  "pointerup",
  (event) => {
    if (contact?.id !== event.pointerId || !contact.action) return;
    const hit = document.elementFromPoint(event.clientX, event.clientY);
    if (!stillHere(rowAction(hit))) cancelTap();
  },
  true,
);
document.addEventListener("pointercancel", cancelTap, true);
stack.addEventListener("scroll", cancelTap);
window.addEventListener("blur", cancelTap);
document.addEventListener(
  "click",
  (event) => {
    // Keyboard, assistive and programmatic activation have no direct tap.
    if (!contact || !event.detail) return;
    const action = rowAction(event.target);
    const stale = (contact.action || action) && !stillHere(action);
    contact = null;
    if (!stale) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  },
  true,
);

list.addEventListener("focusin", (event) => {
  if (!event.target.matches(":focus-visible")) return;
  settle();
  // The browser may reveal only the radio's narrow blue mark.
  keepVisible(event.target.closest("li"));
});
function keepVisible(row) {
  if (!row || stack.scrollHeight <= stack.clientHeight) return;
  row.scrollIntoView({ block: "nearest", behavior: "instant" });
}
new ResizeObserver(() => {
  settle();
  keepVisible(list.querySelector("li:focus-within") ?? rows.get(state.selected));
}).observe(stack);

function play(element, frames, token) {
  const style = getComputedStyle(element);
  const duration = motionMilliseconds(style.getPropertyValue("--air-motion-" + token));
  if (!(duration > 0)) return;
  const effect = element.animate(frames, {
    duration,
    easing: style.getPropertyValue("--air-ease-out").trim(),
  });
  effects.add(effect);
  effect.onfinish = () => effects.delete(effect);
}

// A returning row or a removal message may share space with the moving
// neighbour. Keep its text clear until that neighbour has passed.
function reveal(element, crossing) {
  if (crossing)
    play(element, [{ opacity: 0 }, { opacity: 0, offset: 0.82 }, { opacity: 1 }], "popover");
  else play(element, [{ opacity: 0.65 }, { opacity: 1 }], "press");
}

function render(message = "") {
  const { order, hidden, selected } = state;
  const animate = message && !document.hidden && !instant.matches && list.animate;
  const scroll = stack.scrollTop;
  // Sample visible positions first so a second command can turn a move around.
  const before = new Map();
  if (animate) for (const row of list.children) before.set(row, row.getBoundingClientRect().top);
  settle();
  for (const [id, row] of rows) {
    const position = order.indexOf(id);
    const artwork = document.getElementById(id);
    artwork.style.display = position === -1 || hidden.includes(id) ? "none" : "";
    if (position === -1) row.remove();
  }
  for (const [index, id] of order.entries()) {
    const row = rows.get(id);
    const eye = row.querySelector("button");
    const visible = !hidden.includes(id);
    // Preserve the node and focus on edits that do not change order.
    if (list.children[index] !== row) list.insertBefore(row, list.children[index] ?? null);
    row.querySelector("input").checked = id === selected;
    eye.setAttribute("aria-pressed", visible);
    eye.title = (visible ? "Hide " : "Show ") + name(id);
  }
  if (paintedOrder !== order) {
    cancelTap();
    for (const id of order) cover.prepend(document.getElementById(id));
    paintedOrder = order;
    keepVisible(rows.get(selected));
  }
  const shown = order.filter((id) => !hidden.includes(id));
  cover.setAttribute(
    "aria-label",
    "Postcard, front to back. " + (shown.map(name).join(", ") || "Photo only"),
  );
  const index = order.indexOf(selected);
  for (const [id, disabled] of Object.entries({
    up: index <= 0,
    down: index < 0 || index === order.length - 1,
    remove: index < 0,
    undo: !past.length,
    redo: !future.length,
  })) {
    document.getElementById(id).setAttribute("aria-disabled", disabled);
  }
  const label = selected ? " " + name(selected) : "";
  for (const [id, action] of [
    ["up", "Move" + label + " up"],
    ["down", "Move" + label + " down"],
    ["remove", "Remove" + label],
  ]) {
    const button = document.getElementById(id);
    button.setAttribute("aria-label", action);
    button.title = action;
  }
  const removed = [...rows.keys()].filter((id) => !order.includes(id));
  const text = !removed.length
    ? ""
    : removed.length === rows.size
      ? "No layers left. Use Undo to restore."
      : removed.length === 1
        ? name(removed[0]) + " removed"
        : removed.length + " layers removed";
  const changed = text !== notice.textContent;
  notice.hidden = !removed.length;
  if (changed) notice.textContent = text;
  if (message) $(".announcement").textContent = message;
  if (!animate || scroll !== stack.scrollTop) return;
  let crossing = false;
  for (const row of list.children) {
    if (!before.has(row)) continue;
    const delta = before.get(row) - row.getBoundingClientRect().top;
    if (Math.abs(delta) <= 0.1) continue;
    crossing = true;
    play(
      row,
      [{ transform: "translateY(" + delta + "px)" }, { transform: "translateY(0px)" }],
      "popover",
    );
  }
  for (const row of list.children) if (!before.has(row)) reveal(row, crossing);
  if (changed && !notice.hidden) reveal(notice, crossing);
}

function commit(next, message, reverse) {
  past.push({ before: state, after: next, message, reverse });
  future.length = 0;
  state = next;
  render(message);
}
function edit(command) {
  if (document.getElementById(command).getAttribute("aria-disabled") === "true") return;
  if (command === "undo" || command === "redo") {
    const undo = command === "undo";
    const change = (undo ? past : future).pop();
    (undo ? future : past).push(change);
    state = undo ? change.before : change.after;
    render(undo ? change.reverse : change.message);
    return;
  }
  const { selected } = state;
  const order = [...state.order];
  const from = order.indexOf(selected);
  order.splice(from, 1);
  if (command === "remove") {
    commit(
      {
        ...state,
        order,
        hidden: state.hidden.filter((id) => id !== selected),
        selected: order[Math.min(from, order.length - 1)] ?? null,
      },
      name(selected) + " removed. Undo available.",
      name(selected) + " restored at position " + (from + 1) + " of " + state.order.length + ".",
    );
    $("#undo").focus({ preventScroll: true });
    return;
  }
  const to = from + (command === "up" ? -1 : 1);
  order.splice(to, 0, selected);
  const position = (n) =>
    name(selected) + " moved to position " + (n + 1) + " of " + order.length + ".";
  commit({ ...state, order }, position(to), position(from));
}
for (const button of document.querySelectorAll(".heading button,.order button")) {
  button.onclick = () => edit(button.id);
}
// Frame each detail independently of its position on the postcard.
// The references point inside the visibility groups so hidden layers
// remain identifiable in the list.
const crops = {
  lettering: "10 -30 432 294",
  emblem: "-106 -74 212 148",
  paper: "4 -42 462 308",
};
for (const id of state.order) {
  const row = $("#item").content.firstElementChild.cloneNode(true);
  const input = row.querySelector("input"),
    eye = row.querySelector("button");
  input.value = id;
  row.querySelector(".sample").setAttribute("viewBox", crops[id]);
  row.querySelector("use").setAttribute("href", "#" + id + "-art");
  row.querySelector("span").textContent = name(id);
  input.oninput = () => {
    list.toggleAttribute("data-edited", true);
    state = { ...state, selected: id };
    render();
  };
  eye.setAttribute("aria-label", name(id) + " visible");
  eye.onclick = () => {
    const show = state.hidden.includes(id);
    const hidden = show ? state.hidden.filter((key) => key !== id) : [...state.hidden, id];
    const visibility = (shown) => name(id) + (shown ? " shown." : " hidden.");
    commit({ ...state, hidden }, visibility(show), visibility(!show));
  };
  rows.set(id, row);
}
render();
