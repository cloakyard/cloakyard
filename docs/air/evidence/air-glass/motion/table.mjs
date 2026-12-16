import { createPresenceMotion } from "../../../../../design/air/presence.mjs";
import { refract } from "./refraction.mjs";
import "./hints.mjs";

refract(document.querySelectorAll(".raised"));

const $ = (selector) => document.querySelector(selector);
const table = $("table"),
  viewport = $(".viewport"),
  form = $("form"),
  dialog = $("dialog");
const handles = [...document.querySelectorAll('[role="separator"]')];
const titles = [...table.rows[0].cells].map((cell) => cell.textContent.trim());
const cols = [...table.querySelectorAll("col")];
const reset = $("#reset-widths"),
  draft = $("#draft");
const announce = (text) => ($(".announcement").textContent = text);
const defaults = [0.5, 0.25, 0.25];
let shares = defaults,
  minimum,
  space,
  widths,
  drag,
  tapTarget,
  editing;

// Distribute the spare space, preserving proportions on resize. A drag
// changes only the pair that shares the captured edge.
function fit() {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  const floor = [4.25, 3.25, 3.25].map((units) => Math.ceil(units * rem) + 20);
  const min = floor.reduce((a, b) => a + b);
  const extra = Math.max(30, viewport.clientWidth - min);
  if (extra === space && minimum[0] === floor[0]) return;
  cancel();
  minimum = floor;
  space = extra;
  table.style.width = min + extra + "px";
  layout();
  // A keyboard or a new split width may reflow the panel during entry.
  if (editing?.column >= 0) $("form label").textContent = widthLabel(editing.column);
}
function layout() {
  const first = Math.round(shares[0] * space);
  const last = Math.min(space - first, Math.round(shares[2] * space));
  widths = [first, space - first - last, last].map((n, i) => minimum[i] + n);
  draw(widths);
}
function limit(i) {
  return widths[i] + widths[i + 1] - minimum[i + 1];
}
function draw(values) {
  values.forEach((n, i) => (cols[i].style.width = n + "px"));
  handles.forEach((handle, i) => {
    handle.setAttribute("aria-valuemin", minimum[i]);
    handle.setAttribute("aria-valuemax", values[i] + values[i + 1] - minimum[i + 1]);
    handle.setAttribute("aria-valuenow", values[i]);
    handle.setAttribute("aria-valuetext", values[i] + " pixels");
  });
  reset.setAttribute("aria-disabled", shares === defaults);
}
function pair(i, requested) {
  const values = widths.slice();
  values[i] = Math.max(minimum[i], Math.min(limit(i), Math.round(requested)));
  values[i + 1] -= values[i] - widths[i];
  return values;
}
function commit(i, values) {
  draw(values);
  if (values[i] === widths[i]) return;
  widths = values;
  shares = widths.map((width, index) => (width - minimum[index]) / space);
  reset.setAttribute("aria-disabled", false);
  handles[i].dispatchEvent(new Event("change", { bubbles: true }));
  announce(titles[i] + " width " + widths[i] + " pixels");
}

function finish(save) {
  const current = drag;
  if (!current) return;
  drag = null;
  const { handle, id, index, values } = current;
  if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
  delete handle.dataset.held;
  delete table.dataset.moving;
  $("#measure").hidden = true;
  if (save && values) commit(index, values);
  else draw(widths);
}
function cancel() {
  finish(false);
}
function preview(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x;
  if (!drag.values) {
    const dy = e.clientY - drag.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 4) return;
    if (Math.abs(dy) >= Math.abs(dx)) return cancel();
    table.dataset.moving = drag.index;
    $("#measure").hidden = false;
  }
  const i = drag.index;
  drag.values = pair(i, widths[i] + dx);
  draw(drag.values);
  $("#measure").textContent = titles[i] + " · " + drag.values[i] + " px";
}

document.addEventListener(
  "pointerdown",
  (e) => {
    tapTarget = null;
    if (drag || !e.isPrimary) return cancel();
    const index = handles.indexOf(e.target);
    if (index < 0 || e.button !== 0 || dialog.open) return;
    e.preventDefault();
    e.target.focus({ preventScroll: true });
    drag = { handle: e.target, index, id: e.pointerId, x: e.clientX, y: e.clientY };
    e.target.setPointerCapture(e.pointerId);
    e.target.dataset.held = "";
  },
  true,
);
for (const [i, handle] of handles.entries()) {
  handle.onpointermove = preview;
  handle.onpointerup = (e) => {
    if (e.pointerId !== drag?.id) return;
    preview(e);
    if (drag && !drag.values) tapTarget = handle;
    finish(true);
  };
  handle.onlostpointercapture = handle.onpointercancel = (e) => {
    if (e.pointerId === drag?.id) cancel();
  };
  handle.onclick = (e) => {
    // Wait for the compatibility click so it cannot land on the new backdrop.
    if (!e.detail || tapTarget === handle) editWidth(i);
    tapTarget = null;
  };
  handle.onkeydown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!e.repeat) editWidth(i);
      return;
    }
    const step = e.shiftKey ? 10 : 1;
    const next = {
      ArrowLeft: widths[i] - step,
      ArrowRight: widths[i] + step,
      Home: minimum[i],
      End: limit(i),
    }[e.key];
    if (next !== undefined) {
      e.preventDefault();
      commit(i, pair(i, next));
      handle.scrollIntoView({ inline: "nearest", block: "nearest" });
    }
  };
}
document.addEventListener(
  "keydown",
  (e) => {
    if (drag) {
      cancel();
      if (e.key === "Escape") e.preventDefault();
    }
  },
  true,
);
window.addEventListener("blur", cancel);
window.addEventListener("resize", cancel);
document.addEventListener("visibilitychange", cancel);
viewport.addEventListener("scroll", cancel);
reset.onclick = () => {
  cancel();
  if (shares === defaults) return;
  shares = defaults;
  layout();
  announce("Column widths reset");
};
const presence = createPresenceMotion(dialog, "dialog", () => {
  dialog.close();
  editing.trigger.focus({ preventScroll: true });
  editing = null;
});
function open(trigger, title, label, value, save) {
  if (dialog.open) return;
  editing = { trigger, save, column: handles.indexOf(trigger) };
  $("#caption").textContent = title;
  $("form label").textContent = label;
  $("#manual").hidden = !!save;
  draft.hidden = !save;
  $("form button[type=button]").textContent = save ? "Cancel" : "Done";
  $("form button.primary").hidden = !save;
  const field = save ? draft : $("#manual");
  $("form label").htmlFor = field.id;
  field.value = value;
  form.inert = false;
  dialog.removeAttribute("data-air-presence");
  dialog.showModal();
  presence.update(true);
  field.focus();
  field.select();
}
function widthLabel(i) {
  draft.min = minimum[i];
  draft.max = limit(i);
  return "Width in pixels (" + draft.min + "–" + draft.max + ")";
}
function editWidth(i) {
  draft.type = "number";
  draft.inputMode = "numeric";
  draft.required = true;
  open(handles[i], titles[i] + " width", widthLabel(i), widths[i], (value) =>
    commit(i, pair(i, Number(value))),
  );
}
function dismiss() {
  form.inert = true;
  presence.update(false);
}
form.onsubmit = (e) => {
  e.preventDefault();
  editing.save?.(draft.value);
  dismiss();
};
dialog.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
$("#dismiss").onclick = $("[data-air-backdrop]").onclick = dismiss;

const source = [
  ["North Pier", "", "08:20"],
  ["Pine Cove", "08:35", "08:38"],
  ["West Bay", "08:50", "08:52"],
  ["Lakeview", "09:05", "09:10"],
  ["Swan Point", "09:25", "09:27"],
  ["East Pier", "09:40", ""],
];
const data = source.map((row) => row.slice());
let current;
for (const [r, row] of data.entries()) {
  const tr = $("tbody").insertRow();
  for (const [c, initial] of row.entries()) {
    const button = document.createElement("button");
    tr.insertCell().append(button);
    button.tabIndex = current ? -1 : 0;
    current ??= button;
    button.setAttribute("aria-haspopup", "dialog");
    function display(value) {
      row[c] = value;
      const changed = value !== initial;
      button.toggleAttribute("data-corrected", changed);
      button.title = value;
      button.setAttribute(
        "aria-label",
        "Edit row " +
          (r + 1) +
          ", " +
          titles[c] +
          ", " +
          (value || "empty") +
          (changed ? ", corrected" : ""),
      );
      button.replaceChildren();
      if (value) button.appendChild(document.createElement("span")).textContent = value;
    }
    display(initial);
    button.onfocus = () => {
      current.tabIndex = -1;
      button.tabIndex = 0;
      current = button;
      button.scrollIntoView({ block: "nearest", inline: "nearest" });
    };
    button.onclick = () => {
      draft.type = "text";
      draft.inputMode = "text";
      draft.required = false;
      open(button, "Edit cell", titles[c] + " · Row " + (r + 1), row[c], display);
    };
    button.onkeydown = (e) => {
      const target = {
        ArrowLeft: [r, c - 1],
        ArrowRight: [r, c + 1],
        ArrowUp: [r - 1, c],
        ArrowDown: [r + 1, c],
        Home: [r, 0],
        End: [r, row.length - 1],
      }[e.key];
      if (!target) return;
      e.preventDefault();
      $("tbody").rows[target[0]]?.cells[target[1]]?.firstChild.focus({ preventScroll: true });
    };
  }
}
let copiedTimer;
$("#copy").onclick = async (e) => {
  const trigger = e.currentTarget;
  const text = [titles, ...data]
    .map((row) => row.map((s) => s.replaceAll("\t", " ")).join("\t"))
    .join("\n");
  try {
    await navigator.clipboard.writeText(text);
    announce("Table copied");
    trigger.dataset.copied = "";
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => delete trigger.dataset.copied, 1800);
  } catch {
    open(trigger, "Copy table", "Select the text and copy it.", text);
  }
};
fit();
const observer = new ResizeObserver(fit);
observer.observe(viewport);
observer.observe(table.tHead);
