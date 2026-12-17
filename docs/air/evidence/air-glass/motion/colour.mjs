// Offline colour study. The working HSV state has more precision than the
// rounded readouts. Only convert to sRGB at a colour boundary.
import {
  hexToHsv,
  hsvToHex,
  wheelPosition,
  wheelValue,
} from "../../../../../design/air/colour.mjs";
import { createPresenceMotion } from "../../../../../design/air/presence.mjs";
import { refract } from "./refraction.mjs";
import "./hints.mjs";

const $ = (selector) => document.querySelector(selector);
const wheel = $(".air-colour-wheel");
const hex = $("#hex");
const sample = $("#sample");
const dialog = $("dialog");
const axes = [
  ["brightness", "v", 100, "%"],
  ["opacity", "a", 100, "%"],
  ["hue", "h", 359, "°"],
  ["saturation", "s", 100, "%"],
];
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const history = [];
const future = [];
let colour = { ...hexToHsv(hex.value), a: 1 };
let editing, drag;
refract([sample], { sliders: true });

function asHex({ h, s, v }) {
  return hsvToHex(h, s, v).toUpperCase();
}

function fromHex(value) {
  const next = hexToHsv(value);
  // An achromatic pixel has no hue. Remember the last direction so that
  // increasing saturation after grey or lifting black is reversible.
  if (!next.s) next.h = colour.h;
  if (!next.v) next.s = colour.s;
  return { ...next, a: colour.a };
}

function error(invalid) {
  hex.setAttribute("aria-invalid", invalid);
  $("#error").hidden = !invalid;
}

function render(next, keepText = false) {
  colour = next;
  const { h, s, a } = next;
  const position = wheelPosition(h, s);
  const style = $("#controls").style;
  style.setProperty("--ink", asHex(next));
  style.setProperty("--alpha", a);
  style.setProperty("--bright", hsvToHex(h, s, 1));
  style.setProperty("--hue", hsvToHex(h, 1, 1));
  wheel.firstElementChild.style.left = position.x + "%";
  wheel.firstElementChild.style.top = position.y + "%";
  for (const [name, key, max, unit] of axes) {
    const input = $("#" + name);
    const value = key === "h" ? Math.round(h) % 360 : Math.round(next[key] * max);
    input.value = value;
    input.setAttribute("aria-valuetext", value + unit);
    input.nextElementSibling.style.setProperty("--p", (value / max) * 100 + "%");
    $("#" + name + "-value").textContent = value + unit;
  }
  if (!keepText) hex.value = asHex(next);
  error(false);
}

function buttons() {
  $("#undo").setAttribute("aria-disabled", !history.length);
  $("#redo").setAttribute("aria-disabled", !future.length);
}

function commit(before) {
  if (!axes.some(([, key]) => before[key] !== colour[key])) return;
  history.push(before);
  future.length = 0;
  buttons();
}

function restore(from, to) {
  if (drag || !from.length) return;
  to.push(colour);
  render(from.pop());
  buttons();
  $("#status").textContent = hex.value + ", " + Math.round(colour.a * 100) + "% opacity";
}
$("#undo").onclick = () => restore(history, future);
$("#redo").onclick = () => restore(future, history);

function parse() {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex.value.trim());
  return match && "#" + match[1].toUpperCase();
}
hex.onfocus = () => (editing = colour);
hex.oninput = () => {
  const value = parse();
  if (value) render(fromHex(value), true);
  else error(false);
};
function finishText() {
  if (!parse()) {
    error(true);
    $("#error").scrollIntoView({ block: "nearest" });
    return false;
  }
  if (editing) commit(editing);
  editing = colour;
  hex.value = asHex(colour);
  return true;
}
hex.onblur = finishText;
hex.onkeydown = (event) => {
  if (event.key === "Enter" && !event.isComposing && finishText()) hex.blur();
};

// Use a single pointer owner. A touch on a rail waits for horizontal
// intent so a vertical scroll never changes the colour.
function track(surface, start, horizontal = false) {
  surface.onpointerdown = (down) => {
    if (drag || down.button !== 0 || !down.isPrimary) return;
    down.preventDefault();
    const id = down.pointerId;
    const touch = down.pointerType === "touch";
    const { move, finish } = start(down);
    let moving = false;
    function end(up) {
      drag = null;
      surface.onpointermove = surface.onpointerup = null;
      surface.onpointercancel = surface.onlostpointercapture = null;
      delete surface.dataset.contact;
      if (surface.hasPointerCapture(id)) surface.releasePointerCapture(id);
      if (up) move(up);
      finish(!!up);
    }
    surface.setPointerCapture(id);
    drag = { id, end };
    surface.dataset.contact = "press";
    if (!horizontal || !touch) move(down);
    surface.onpointermove = (event) => {
      if (drag?.id !== event.pointerId) return;
      if (!moving && horizontal && touch) {
        const dx = Math.abs(event.clientX - down.clientX);
        const dy = Math.abs(event.clientY - down.clientY);
        if (Math.max(dx, dy) < 6) return;
        if (dy >= dx) return end();
      }
      moving = true;
      surface.dataset.contact = "move";
      move(event);
    };
    surface.onpointerup = (event) => {
      if (drag?.id === event.pointerId) end(event);
    };
    surface.onpointercancel = surface.onlostpointercapture = (event) => {
      if (drag?.id === event.pointerId) end();
    };
  };
}
window.addEventListener("blur", () => drag?.end());
window.addEventListener(
  "pointerdown",
  (e) => {
    if (drag && e.pointerId !== drag.id) drag.end();
  },
  true,
);

function edit(surface, getValue, horizontal = false) {
  track(
    surface,
    (down) => {
      hex.blur();
      const before = colour;
      const draft = hex.value;
      const update = getValue(down, before);
      return {
        move: (e) => render(update(e)),
        finish(valid) {
          if (valid) return commit(before);
          render(before);
          hex.value = draft;
          error(!parse());
        },
      };
    },
    horizontal,
  );
}

edit(wheel, (_, before) => {
  const box = wheel.getBoundingClientRect();
  return (e) => ({
    ...before,
    ...wheelValue(
      (2 * (e.clientX - box.left)) / box.width - 1,
      (2 * (e.clientY - box.top)) / box.height - 1,
      before.h,
    ),
    v: before.v || 1,
  });
});

for (const [name, key, max] of axes) {
  const row = document.createElement("div");
  row.className = "axis";
  const title = name[0].toUpperCase() + name.slice(1);
  row.innerHTML = `<label class="caption" for="${name}">${title}<span id="${name}-value" aria-hidden="true"></span></label>
    <div class="range" dir="ltr">
      <input type="range" min="0" max="${max}" id="${name}" />
      <span class="rail"><span class="knob"></span></span>
    </div>`;
  $(key === "v" || key === "a" ? "#channels" : "details").append(row);
  const input = $("#" + name);
  const change = (before, value) => ({
    ...before,
    [key]: key === "h" ? value : value / max,
  });
  input.oninput = () => {
    const value = input.valueAsNumber;
    drag?.end();
    const before = colour;
    render(change(before, value));
    commit(before);
  };
  edit(
    input.parentElement,
    (down, before) => {
      input.focus({ preventScroll: true });
      const rail = input.nextElementSibling;
      const { left, width } = rail.getBoundingClientRect();
      const knob = rail.firstElementChild.getBoundingClientRect();
      const grabbed = down.clientX >= knob.left && down.clientX <= knob.right;
      const initial = input.valueAsNumber;
      return (e) => {
        const delta = e.clientX - down.clientX;
        if (grabbed && !delta) return before;
        const value = grabbed
          ? initial + (delta * max) / width
          : ((e.clientX - left) * max) / width;
        return change(before, clamp(Math.round(value), 0, max));
      };
    },
    true,
  );
}
render(colour);
$("details").ontoggle = ({ target }) => {
  if (target.open) target.scrollIntoView({ block: "nearest" });
};
// The only drawing on this canvas is the original bitmap at natural size.
// Overlays live in sibling elements, even while the glass is moving.
const pixels = $("#pixels");
const source = pixels.getContext("2d", { willReadFrequently: true });
const loupe = $("#loupe");
const lens = loupe.getContext("2d");
const view = $("#viewport");
const aim = $("#aim");
const picture = $(".art");
let point, saved, value;

function inspect(x, y) {
  point = {
    x: clamp(Math.floor(x), 0, pixels.width - 1),
    y: clamp(Math.floor(y), 0, pixels.height - 1),
  };
  const rgb = source.getImageData(point.x, point.y, 1, 1).data;
  value =
    "#" +
    Array.from(rgb.slice(0, 3), (n) => n.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
  $("#reading").value = value;
  $("#reading").style.setProperty("--pixel", value);
  // Magnify eleven source pixels. Clip the neighbourhood at the edge,
  // leaving the selected pixel in the same central square.
  lens.clearRect(0, 0, 132, 132);
  lens.imageSmoothingEnabled = false;
  lens.drawImage(pixels, point.x - 5, point.y - 5, 11, 11, 0, 0, 132, 132);
  lens.strokeStyle = "#111";
  lens.lineWidth = 4;
  lens.strokeRect(58, 58, 16, 16);
  lens.strokeStyle = "white";
  lens.lineWidth = 2;
  lens.strokeRect(59, 59, 14, 14);
  place();
}

function place() {
  if (!dialog.open) return;
  const image = pixels.getBoundingClientRect();
  const box = view.getBoundingClientRect();
  const x = ((point.x + 0.5) * image.width) / pixels.width;
  const y = ((point.y + 0.5) * image.height) / pixels.height;
  aim.style.left = x + "px";
  aim.style.top = y + "px";
  const radius = loupe.offsetWidth / 2 + 2;
  const cx = image.left - box.left + x;
  const cy = image.top - box.top + y;
  const offset = radius + 34;
  loupe.style.left = clamp(cx, radius, box.width - radius) + "px";
  loupe.style.top =
    clamp(cy - offset < radius ? cy + offset : cy - offset, radius, box.height - radius) + "px";
}
new ResizeObserver(place).observe(view);
track(pixels, () => {
  pixels.focus({ preventScroll: true });
  const before = point;
  return {
    move(e) {
      const box = pixels.getBoundingClientRect();
      inspect(
        ((e.clientX - box.left) * pixels.width) / box.width,
        ((e.clientY - box.top) * pixels.height) / box.height,
      );
    },
    finish(valid) {
      if (!valid) inspect(before.x, before.y);
    },
  };
});

const motion = createPresenceMotion(dialog, "fade", () => {
  dialog.close();
  sample.focus({ preventScroll: true });
});
sample.onclick = () => {
  if (dialog.open || drag) return;
  dialog.inert = false;
  dialog.showModal();
  inspect(saved.x, saved.y);
  motion.update(true);
};
function close(apply) {
  if (dialog.inert) return;
  drag?.end();
  if (apply) {
    const before = colour;
    saved = point;
    render(fromHex(value));
    commit(before);
    $("#status").textContent = "Sampled " + value;
  }
  dialog.inert = true;
  motion.update(false);
}
$("#apply").onclick = () => close(true);
$("#cancel").onclick = () => close(false);
dialog.oncancel = (e) => {
  e.preventDefault();
  close(false);
};
pixels.onkeydown = (e) => {
  if (drag || e.isComposing || e.altKey || e.metaKey || e.ctrlKey) return;
  const step = e.shiftKey ? 10 : 1;
  const { x, y } = point;
  if (e.key === "ArrowLeft") inspect(x - step, y);
  else if (e.key === "ArrowRight") inspect(x + step, y);
  else if (e.key === "ArrowUp") inspect(x, y - step);
  else if (e.key === "ArrowDown") inspect(x, y + step);
  else if (e.key === "Enter" && !e.repeat) close(true);
  else return;
  e.preventDefault();
};
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return;
  if (e.repeat) return e.preventDefault();
  if (drag) {
    e.preventDefault();
    drag.end();
  } else if (!dialog.open && (!parse() || (document.activeElement === hex && editing !== colour))) {
    e.preventDefault();
    render(editing ?? colour);
  }
});

picture
  .decode()
  .then(() => {
    pixels.width = picture.naturalWidth;
    pixels.height = picture.naturalHeight;
    source.drawImage(picture, 0, 0);
    saved = { x: pixels.width / 2, y: pixels.height / 2 };
    sample.disabled = false;
  })
  .catch(() => {
    sample.hidden = true;
    $("#status").textContent = "Image unavailable. Choose a colour with the controls.";
  });
