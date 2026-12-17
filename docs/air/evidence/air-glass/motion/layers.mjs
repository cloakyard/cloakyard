// A local postcard, three editable layers and a reversible edit history.
import { motionMilliseconds } from "../../../../../design/air/motion.mjs";
import { createPresenceMotion } from "../../../../../design/air/presence.mjs";
import { refract } from "./refraction.mjs";
import "./hints.mjs";

refract(document.querySelectorAll(".raised"));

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
let landing;
function clearLanding() {
  if (landing) delete landing.dataset.landing;
  landing = null;
}
function settle() {
  clearLanding();
  for (const effect of effects) effect.cancel();
  effects.clear();
}
instant.addEventListener("change", settle);
window.addEventListener("resize", settle);
document.addEventListener("visibilitychange", settle);
const stack = $(".stack");
stack.addEventListener("scroll", settle);

// A browser can dispatch the compatibility click to the row now under
// the finger. Keep native scrolling and radio activation outside a drag.
const rowAction = (target) => target?.closest(".stack label, .stack .eye");
let contact;
function cancelTap() {
  clearTimeout(contact?.timer);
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
    if (drag || !event.isPrimary) {
      cancelDrag();
      return cancelTap();
    }
    clearTimeout(contact?.timer);
    contact = null;
    const grip = event.target.closest(".grip");
    if (event.pointerType === "mouse" && !grip) return;
    const action = rowAction(event.target);
    contact = { id: event.pointerId, action, box: action?.getBoundingClientRect() };
    if (grip) beginDrag(event, grip);
    else if (event.pointerType === "touch" && action?.matches("label")) {
      const { clientX: x, clientY: y } = event;
      contact.start = { x, y };
      contact.timer = setTimeout(() => {
        if (stillHere(action) && rowAction(document.elementFromPoint(x, y)) === action)
          openCommands(action.querySelector("input"), { touch: true });
      }, 500);
    }
  },
  true,
);
document.addEventListener(
  "pointerup",
  (event) => {
    if (contact?.id !== event.pointerId || !contact.action) return;
    clearTimeout(contact.timer);
    const hit = document.elementFromPoint(event.clientX, event.clientY);
    if (!stillHere(rowAction(hit))) cancelTap();
  },
  true,
);
document.addEventListener(
  "pointermove",
  (e) => {
    if (contact?.id !== e.pointerId || !contact.start || contact.cancelled) return;
    const { x, y } = contact.start;
    if (Math.hypot(e.clientX - x, e.clientY - y) > 10) cancelTap();
  },
  true,
);
document.addEventListener("pointercancel", cancelTap, true);
document.addEventListener(
  "lostpointercapture",
  (e) => {
    if (contact?.id === e.pointerId) clearTimeout(contact.timer);
  },
  true,
);
document.addEventListener("visibilitychange", cancelTap);
document.addEventListener("keydown", cancelTap, true);
window.addEventListener("resize", cancelTap);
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

// A grip tap selects through its radio. Only the grip reserves vertical travel.
// Move the painted rows until release, leaving both reading orders alone.
let drag;
const readout = $("#position");
function beginDrag(e, grip) {
  const source = grip.closest("li");
  if (list.children.length < 2 || e.button !== 0) return;
  e.preventDefault();
  settle();
  const items = [...list.children].map((row) => ({
    row,
    top: row.offsetTop,
    height: row.offsetHeight,
  }));
  const from = items.findIndex((item) => item.row === source);
  drag = {
    id: e.pointerId,
    grip,
    items,
    from,
    startX: e.clientX,
    startY: e.clientY,
    top: stack.scrollTop,
    scroll: stack.scrollTop,
    maxScroll: stack.scrollHeight - stack.clientHeight,
    threshold: e.pointerType === "touch" ? 10 : 4,
  };
  source.dataset.held = "";
  grip.setPointerCapture(e.pointerId);
}
function previewDrag() {
  const { items, from, x, y } = drag;
  const box = stack.getBoundingClientRect();
  const source = items[from];
  const inside = x >= box.left && x < box.right && y >= box.top && y < box.bottom;
  const delta = y - drag.startY + stack.scrollTop - drag.top;
  const offset = inside
    ? Math.max(-source.top, Math.min(list.offsetHeight - source.height - source.top, delta))
    : 0;
  const leading = source.top + offset;
  let to = from;
  for (const [i, item] of items.entries()) {
    if (i === from) continue;
    const middle = item.top + item.height / 2;
    const crossed = i < from ? leading < middle : leading + source.height > middle;
    const shift = crossed ? (i < from ? source.height : -source.height) : 0;
    if (crossed) to += i < from ? -1 : 1;
    item.row.style.setProperty("--offset", shift + "px");
  }
  readout.hidden = !inside;
  if (inside && drag.to !== to) readout.textContent = to + 1 + " of " + items.length;
  drag.to = inside ? to : null;
  source.row.style.setProperty("--offset", offset + "px");
  // Speed ramps up in the last 24px. Stop requesting frames at a limit.
  const speed = inside ? Math.max(0, 24 - (box.bottom - y)) - Math.max(0, 24 - (y - box.top)) : 0;
  const max = drag.maxScroll;
  drag.speed =
    (speed < 0 && stack.scrollTop > 0) || (speed > 0 && stack.scrollTop < max) ? speed / 48 : 0;
  if (drag.speed && !drag.frame) {
    drag.time = performance.now();
    drag.frame = requestAnimationFrame(scrollEdge);
  }
}
function scrollEdge(now) {
  drag.frame = null;
  if (!drag.speed) return;
  const distance = drag.speed * Math.max(0, Math.min(50, now - drag.time));
  drag.scroll = Math.min(drag.maxScroll, Math.max(0, drag.scroll + distance));
  stack.scrollTop = drag.scroll;
  previewDrag();
}
function trackDrag(e) {
  if (e.pointerId !== drag?.id) return;
  if (!drag.active) {
    const dx = Math.abs(e.clientX - drag.startX),
      dy = Math.abs(e.clientY - drag.startY);
    if (Math.hypot(dx, dy) < drag.threshold) return;
    if (dx > dy) return cancelDrag();
    cancelTap();
    drag.active = true;
    drag.items[drag.from].row.dataset.lifted = "";
    list.dataset.ordering = "";
  }
  drag.x = e.clientX;
  drag.y = e.clientY;
  previewDrag();
}
function finishDrag(save) {
  if (!drag) return;
  const { grip, id, items, from, to, frame, top, active } = drag;
  drag = null;
  // A browser may suppress the label click after a captured touch.
  // Resolve a stationary grip tap once, using the original radio. Discard
  // any delayed compatibility click, including one aimed at another row.
  const tap = save && !active && contact?.id === id && stillHere(grip.closest("label"));
  cancelTap();
  cancelAnimationFrame(frame);
  if (grip.hasPointerCapture(id)) grip.releasePointerCapture(id);
  const source = items[from].row;
  const drop = save && active && to !== null;
  const before = drop && !instant.matches ? positions() : null;
  readout.hidden = true;
  delete source.dataset.held;
  delete source.dataset.lifted;
  delete list.dataset.ordering;
  for (const { row } of items) row.style.removeProperty("--offset");
  if (tap) source.querySelector("input").click();
  else if (drop && from !== to) moveRow(from, to, { target: source, before });
  else if (active) {
    const scrolled = stack.scrollTop !== top;
    stack.scrollTop = top;
    if (before && !scrolled) render("", { before, target: source });
  }
}
function cancelDrag() {
  finishDrag(false);
}
stack.addEventListener("pointermove", trackDrag);
stack.addEventListener("pointerup", (e) => {
  trackDrag(e);
  if (e.pointerId === drag?.id) finishDrag(true);
});
for (const type of ["pointercancel", "lostpointercapture"])
  stack.addEventListener(type, (e) => {
    if (e.pointerId === drag?.id) cancelDrag();
  });
stack.addEventListener("contextmenu", (e) => {
  if (drag) e.preventDefault();
});
document.addEventListener(
  "keydown",
  (e) => {
    if (!drag) return;
    cancelDrag();
    if (e.key === "Escape") e.preventDefault();
  },
  true,
);
document.addEventListener("visibilitychange", cancelDrag);
window.addEventListener("resize", cancelDrag);
window.addEventListener("blur", cancelDrag);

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
  cancelDrag();
  settle();
  keepVisible(
    context?.anchor.closest("li") ??
      list.querySelector("li:focus-within") ??
      rows.get(state.selected),
  );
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
  effect.onfinish = () => {
    effects.delete(effect);
    if (!effects.size) clearLanding();
  };
}

// A returning row or a removal message may share space with the moving
// neighbour. Keep its text clear until that neighbour has passed.
function reveal(element, crossing) {
  if (crossing)
    play(element, [{ opacity: 0 }, { opacity: 0, offset: 0.82 }, { opacity: 1 }], "popover");
  else play(element, [{ opacity: 0.65 }, { opacity: 1 }], "press");
}

function positions() {
  return new Map([...list.children].map((row) => [row, row.getBoundingClientRect().top]));
}
function render(message = "", preview) {
  cancelDrag();
  const { order, hidden, selected } = state;
  const animate = (message || preview) && !document.hidden && !instant.matches && list.animate;
  const scroll = stack.scrollTop;
  // Sample visible positions first so a second command can turn a move around.
  const before = animate && (preview?.before ?? positions());
  const focused = list.contains(document.activeElement) ? document.activeElement : null;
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
    eye.dataset.hint = (visible ? "Hide " : "Show ") + name(id);
  }
  if (paintedOrder !== order) {
    if (focused?.isConnected && document.activeElement !== focused)
      focused.focus({ preventScroll: true });
    cancelTap();
    for (const id of order) cover.prepend(document.getElementById(id));
    paintedOrder = order;
    keepVisible(preview?.target ?? rows.get(selected));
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
    more: index < 0,
    undo: !past.length,
    redo: !future.length,
  })) {
    document.getElementById(id).setAttribute("aria-disabled", disabled);
  }
  const label = selected ? " " + name(selected) : "";
  $("#undo").dataset.hint = past.at(-1)?.undo ?? "Nothing to undo";
  $("#redo").dataset.hint = future.at(-1)?.redo ?? "Nothing to redo";
  for (const [id, action] of [
    ["up", "Move" + label + " up"],
    ["down", "Move" + label + " down"],
    ["remove", "Remove" + label],
    ["more", selected ? "More actions for" + label : "More layer actions"],
  ]) {
    const button = document.getElementById(id);
    button.setAttribute("aria-label", action);
    button.dataset.hint = selected ? action : "No layers left";
    if (id === "more" && selected) {
      const toggle = hidden.includes(selected) ? "show" : "hide";
      button.dataset.hint = "Reorder, " + toggle + " or remove" + label;
    } else if (selected && id === "up") {
      button.dataset.hint = index ? "Move above " + name(order[index - 1]) : "Already at the front";
    } else if (selected && id === "down") {
      button.dataset.hint = order[index + 1]
        ? "Move below " + name(order[index + 1])
        : "Already at the back";
    }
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
  if (preview && effects.size) {
    landing = preview.target;
    landing.dataset.landing = "";
  }
  for (const row of list.children) if (!before.has(row)) reveal(row, crossing);
  if (changed && !notice.hidden) reveal(notice, crossing);
}

function commit(next, message, reverse, hints, preview) {
  past.push({ before: state, after: next, message, reverse, ...hints });
  future.length = 0;
  state = next;
  render(message, preview);
}
function moveRow(from, to, preview) {
  const order = [...state.order];
  const [id] = order.splice(from, 1);
  order.splice(to, 0, id);
  const position = (n) => name(id) + " moved to position " + (n + 1) + " of " + order.length + ".";
  const move = (n) => "Move " + name(id) + " to position " + (n + 1);
  commit(
    { ...state, order },
    position(to),
    position(from),
    { undo: move(from), redo: move(to) },
    preview,
  );
}
function edit(command, selected = state.selected) {
  if (document.getElementById(command).getAttribute("aria-disabled") === "true") return;
  if (command === "undo" || command === "redo") {
    const undo = command === "undo";
    const change = (undo ? past : future).pop();
    (undo ? future : past).push(change);
    state = undo ? change.before : change.after;
    render(undo ? change.reverse : change.message);
    return;
  }
  const from = state.order.indexOf(selected);
  if (command === "remove") {
    const order = [...state.order];
    order.splice(from, 1);
    commit(
      {
        ...state,
        order,
        hidden: state.hidden.filter((id) => id !== selected),
        selected:
          selected === state.selected
            ? (order[Math.min(from, order.length - 1)] ?? null)
            : state.selected,
      },
      name(selected) + " removed. Undo available.",
      name(selected) + " restored at position " + (from + 1) + " of " + state.order.length + ".",
      { undo: "Restore " + name(selected), redo: "Remove " + name(selected) },
    );
    $("#undo").focus({ preventScroll: true });
    return;
  }
  moveRow(from, from + (command === "up" ? -1 : 1));
}
for (const button of document.querySelectorAll(".heading button:not(#more),.order button")) {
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
    const change = (shown) => (shown ? "Show " : "Hide ") + name(id);
    commit({ ...state, hidden }, visibility(show), visibility(!show), {
      undo: change(!show),
      redo: change(show),
    });
  };
  rows.set(id, row);
}

// One top-layer surface serves the selected layer and directly addressed
// rows. Hold the layer ID separately from the current selection.
const overlay = $("#commands"),
  menu = $("#layer-menu"),
  commands = $("#command-items"),
  more = $("#more");
const items = [...menu.querySelectorAll("[role=menuitem]")];
let context,
  pressTarget,
  prefix = "",
  prefixAt = 0;
const popup = createPresenceMotion(overlay, "popover", () => {
  overlay.hidePopover();
  context = null;
});

function placeMenu() {
  if (!context || menu.inert) return;
  context.scroll = stack.scrollTop;
  const box = context.anchor.getBoundingClientRect();
  const style = getComputedStyle(overlay);
  const left = parseFloat(style.paddingLeft),
    top = parseFloat(style.paddingTop);
  const right = overlay.clientWidth - parseFloat(style.paddingRight);
  const bottom = overlay.clientHeight - parseFloat(style.paddingBottom);
  const panel = $(".layers .raised").getBoundingClientRect();
  const sideWidth = panel.left - 8 - left;
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  // Leave space for the 32px preview and the longest layer name at 200%.
  const beside = sideWidth >= Math.max(184, 5.75 * rem);
  menu.style.maxWidth = (beside ? sideWidth : right - left) + "px";
  const width = menu.offsetWidth;
  const short = width < 10 * rem;
  menu.toggleAttribute("data-short", short);
  for (const item of items) {
    const text = short ? item.dataset.short : item.getAttribute("aria-label");
    const label = item.querySelector("span");
    if (label.textContent !== text) label.textContent = text;
  }
  // Tighten the padding before letting the menu cover the inspector.
  const abovePanel = panel.top - top - 8;
  menu.toggleAttribute("data-compact", (beside ? bottom - top : abovePanel) < 10 * rem);
  // Only the commands scroll. The header always identifies their target.
  const natural = menu.offsetHeight - commands.clientHeight + commands.scrollHeight;
  // Clear the whole panel when space allows. Otherwise keep at least
  // the addressed row in view and scroll only the menu.
  const clear = abovePanel >= natural;
  const edge = clear ? panel.top : box.top;
  const above = edge - 8 - top,
    below = bottom - box.bottom - 8;
  const up = above >= natural || above > below;
  const space = beside ? bottom - top : Math.max(above, below);
  menu.toggleAttribute("data-tight", space < 4 * rem);
  menu.style.maxHeight = space + "px";
  menu.dataset.placement = beside ? "beside" : up ? "above" : "below";
  const x = beside
    ? Math.max(left, panel.left - width - 8)
    : Math.max(left, Math.min(right - width, (clear ? panel.right : box.right) - width));
  // A tall menu balances on the inspector instead of hugging a screen edge.
  const height = menu.offsetHeight;
  const sideTop = height > panel.height ? (panel.top + panel.bottom - height) / 2 : box.top;
  const y = beside
    ? Math.min(bottom - height, Math.max(top, sideTop))
    : up
      ? edge - height - 8
      : box.bottom + 8;
  menu.style.left = x + "px";
  menu.style.top = y + "px";
  menu.toggleAttribute("data-overflow", commands.scrollHeight > commands.clientHeight);
  if (menu.contains(document.activeElement)) revealCommand(document.activeElement);
}
function revealCommand(item) {
  // Offsets and clientHeight round independently at large text sizes.
  const start = item.offsetTop - 1,
    end = item.offsetTop + item.offsetHeight + 2;
  if (commands.scrollTop > start) commands.scrollTop = start;
  else if (commands.scrollTop + commands.clientHeight < end)
    commands.scrollTop = end - commands.clientHeight;
}
function focusCommand(item) {
  item.focus({ preventScroll: true });
  revealCommand(item);
}
function openCommands(trigger, { last = false, touch = false } = {}) {
  if (context || drag) return;
  const id = trigger === more ? state.selected : trigger.closest("li").querySelector("input").value;
  const index = state.order.indexOf(id);
  if (index < 0) return;
  cancelTap();
  settle();
  const row = rows.get(id);
  context = { id, trigger, anchor: trigger === more ? more : row };
  prefix = "";
  pressTarget = null;
  $("#layer-name").replaceChildren(row.querySelector(".sample").cloneNode(true), name(id));
  const hidden = state.hidden.includes(id);
  const icon = row.querySelector(".eye svg").cloneNode(true);
  if (hidden) icon.querySelector(".slash").remove();
  else icon.querySelector("circle").remove();
  items[2].replaceChildren(icon, document.createElement("span"));
  const front = index === 0,
    back = index === state.order.length - 1;
  const visibility = hidden ? "Show" : "Hide";
  const labels = [
    front ? ["Already at front", "At front", true] : ["Bring to front", "To front"],
    back ? ["Already at back", "At back", true] : ["Send to back", "To back"],
    [visibility + " layer", visibility],
    ["Remove layer", "Remove"],
  ];
  for (const [i, [full, short, disabled = false]] of labels.entries()) {
    items[i].setAttribute("aria-label", full);
    items[i].dataset.short = short;
    items[i].setAttribute("aria-disabled", disabled);
  }
  if (trigger === more) more.setAttribute("aria-expanded", "true");
  menu.inert = false;
  menu.toggleAttribute("data-touch", touch);
  overlay.showPopover();
  commands.scrollTop = 0;
  placeMenu();
  popup.update(true);
  focusCommand(last ? items.at(-1) : items.find((item) => item.ariaDisabled !== "true"));
}
function hasTarget() {
  const { id, trigger } = context;
  const row = rows.get(id);
  if (!row?.isConnected || row.querySelector("input")?.value !== id || !state.order.includes(id))
    return false;
  if (trigger === more) return state.selected === id;
  if (!row.contains(trigger)) return false;
  const box = row.getBoundingClientRect(),
    view = stack.getBoundingClientRect();
  const centre = box.top + box.height / 2;
  return box.height > 0 && centre >= view.top && centre <= view.bottom;
}
function dismissCommands() {
  if (!context || menu.inert) return;
  menu.inert = true;
  more.setAttribute("aria-expanded", "false");
  (hasTarget() ? context.trigger : more).focus({ preventScroll: true });
  popup.update(false);
}
more.onclick = (e) => openCommands(more, { touch: e.pointerType === "touch" });
more.onkeydown = (e) => {
  if (["ArrowDown", "ArrowUp"].includes(e.key)) {
    e.preventDefault();
    openCommands(more, { last: e.key === "ArrowUp" });
  }
};
list.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  const label = e.target.closest("label");
  if (!label || e.target.closest(".grip") || context || drag) return;
  if (e.pointerType === "touch" && (!contact?.start || !stillHere(label))) return;
  openCommands(label.querySelector("input"), { touch: e.pointerType === "touch" });
});
list.addEventListener("keydown", (e) => {
  if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) {
    e.preventDefault();
    if (!e.repeat) openCommands(e.target);
  }
});
document.addEventListener(
  "keydown",
  (e) => {
    if (!context || menu.inert) return;
    if (e.key === "Escape" || e.key === "Tab") {
      if (e.key === "Escape") e.preventDefault();
      dismissCommands();
    }
  },
  true,
);
menu.onkeydown = (e) => {
  menu.removeAttribute("data-touch");
  const index = items.indexOf(e.target);
  if (e.altKey || e.metaKey || e.ctrlKey || e.isComposing) return;
  let next = {
    ArrowDown: (index + 1) % items.length,
    ArrowUp: (index + items.length - 1) % items.length,
    Home: 0,
    End: items.length - 1,
  }[e.key];
  if (next !== undefined || e.timeStamp - prefixAt > 600) prefix = "";
  // Space in “To back” continues a search. Space on its own activates.
  if (e.key.length === 1 && (e.key !== " " || prefix)) {
    prefix += e.key.toLowerCase();
    prefixAt = e.timeStamp;
    next = items.findIndex((item) =>
      [item.textContent, item.getAttribute("aria-label")].some((text) =>
        text.trim().toLowerCase().startsWith(prefix),
      ),
    );
  }
  if (next === undefined) return;
  e.preventDefault();
  if (next >= 0) focusCommand(items[next]);
};
// Lifting the finger that opened a menu can generate a click on the
// surface below it. A pointer command always needs its own fresh press.
overlay.onpointerdown = (e) => {
  pressTarget =
    e.button === 0 && e.isPrimary
      ? { target: e.target.closest("button") ?? overlay, scroll: commands.scrollTop }
      : null;
};
overlay.onpointercancel = () => (pressTarget = null);
overlay.onclick = (e) => {
  const button = e.target.closest("button");
  const fresh =
    pressTarget?.target === (button ?? overlay) && pressTarget.scroll === commands.scrollTop;
  pressTarget = null;
  if (!context || menu.inert || (e.detail && !fresh)) return;
  if (e.target === overlay || !hasTarget()) return dismissCommands();
  if (!button || button.ariaDisabled === "true") return;
  const { id } = context;
  const from = state.order.indexOf(id);
  dismissCommands();
  if (from < 0) return;
  const command = button.dataset.command;
  if (command === "remove") edit("remove", id);
  else if (command === "visibility") rows.get(id).querySelector(".eye").click();
  else moveRow(from, command === "front" ? 0 : state.order.length - 1);
};
window.addEventListener("resize", placeMenu);
stack.addEventListener("scroll", () => {
  // Revealing the source before opening can deliver a late scroll event.
  if (!context || menu.inert || context.trigger === more || context.scroll === stack.scrollTop)
    return;
  if (!hasTarget()) return dismissCommands();
  placeMenu();
});
// A text-only zoom can change the menu without resizing the panel.
const menuLayout = new ResizeObserver(placeMenu);
for (const el of [$(".layers .raised"), menu, $("#layer-name")]) menuLayout.observe(el);
render();
