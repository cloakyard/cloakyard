// An isolated interaction study. Only the bundled sample image is used.
import { createPresenceMotion } from "../../../../../design/air/presence.mjs";
import { motionMilliseconds } from "../../../../../design/air/motion.mjs";
import { refract } from "./refraction.mjs";
import "./hints.mjs";

const $ = (selector) => document.querySelector(selector);
refract(document.querySelectorAll(".glass, .raised"), { sliders: true });
const panel = $("#panel"),
  dock = $(".dock"),
  preview = $("#preview");
const dialog = $("dialog"),
  picker = $("#picker"),
  format = $("#format");
const compact = matchMedia("(width < 768px), (height < 500px)");
const pressTime = () =>
  motionMilliseconds(
    getComputedStyle(document.documentElement).getPropertyValue("--air-motion-press"),
  );
const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const defaults = { Exposure: 0, Contrast: 0, Saturation: 0, Hue: 0 };
const styles = [
  "",
  "saturate(1.28) contrast(1.06)",
  "sepia(.29) saturate(1.4)",
  "hue-rotate(18deg) saturate(1.1)",
  "grayscale(1) contrast(1.12)",
];
let committed = { ...defaults },
  draft = { ...defaults },
  preset = 1,
  quality = 85,
  live = true;
const composing = (event) => event.isComposing || event.keyCode === 229;
let adjusting = !compact.matches,
  modal = false,
  picking = false;

function render(look = preset) {
  const v = adjusting && live ? draft : committed;
  const filter = `${styles[look]} brightness(${2 ** v.Exposure}) contrast(${1 + v.Contrast / 100}) saturate(${1 + v.Saturation / 100}) hue-rotate(${v.Hue}deg)`;
  $(".art").style.filter = $("#thumb").style.filter = filter;
}

function surface(element, kind, finished) {
  const motion = createPresenceMotion(element, kind, () => {
    element.hidden = true;
    finished?.();
  });
  return (open) => {
    element.inert = !open;
    if (open) element.hidden = false;
    motion.update(open);
  };
}
const showDock = surface(dock, "dock");
const showPanel = surface(panel, "panel");
const showPicker = surface(picker, "popover");
const showDialog = createPresenceMotion(dialog, "dialog", () => dialog.close());
function layout() {
  const focused = document.activeElement;
  const small = compact.matches;
  // Change the visible controls and transfer focus in the same layout pass.
  panel.toggleAttribute("data-compact", small);
  // Keep one Reset and its keyboard order in the visible layout.
  const reset = $("#reset");
  const before = $(small ? "#preview" : "#accept");
  if (reset.nextElementSibling !== before) {
    before.before(reset);
    if (focused === reset) reset.focus();
  }
  $("#adjust").setAttribute("aria-expanded", adjusting);
  showPanel(adjusting);
  showDock(!small || !adjusting);
  if (!adjusting) return;
  if (focused.matches("#apply, #accept"))
    $(small ? "#accept" : "#apply").focus({ preventScroll: true });
  else if (focused.matches("#cancel, #discard"))
    $(small ? "#discard" : "#cancel").focus({ preventScroll: true });
  else if (small && dock.contains(focused)) $("#adjust").focus({ preventScroll: true });
}
function adjust(open, apply = false) {
  if (open === adjusting) return;
  cancelGesture();
  if (apply && !validateAdjustments()) return;
  if (apply) committed = { ...draft };
  draft = { ...committed };
  adjusting = open;
  if (!open && panel.contains(document.activeElement)) $("#adjust").focus({ preventScroll: true });
  layout();
  if (open) {
    setPreview(true);
    syncLevels();
    $(compact.matches ? '.segments [aria-selected="true"]' : "#reset").focus({
      preventScroll: true,
    });
  }
  render();
}
$("#adjust").onclick = () => adjust(!adjusting);
$("#accept").onclick = $("#apply").onclick = () => adjust(false, true);
$("#discard").onclick = $("#cancel").onclick = () => adjust(false);
$("#reset").onclick = () => {
  cancelGesture();
  draft = { ...defaults };
  syncLevels(true);
  render();
};
compact.addEventListener("change", layout);
const theme = $("#theme");
const darkScheme = matchMedia("(prefers-color-scheme: dark)");
function syncTheme() {
  const override = document.documentElement.dataset.airTheme;
  theme.setAttribute("aria-pressed", override ? override === "dark" : darkScheme.matches);
}
syncTheme();
darkScheme.addEventListener("change", syncTheme);
theme.onclick = () => {
  const dark = theme.getAttribute("aria-pressed") !== "true";
  document.documentElement.dataset.airTheme = dark ? "dark" : "light";
  syncTheme();
};

// One contact owns the draft. A capture lost after release cannot undo it.
let gesture;
function cancelGesture() {
  gesture?.end(false);
}
function contact(element, start, { capture = true, lift = false, horizontal = true } = {}) {
  let timer, holdAfter, lifting;
  // A fast horizontal edit can start browser momentum and consume the
  // next tap. Intercept only that single-finger move on its owning control.
  // Leave vertical pans, pinch zoom, taps and native clicks to the browser.
  if (capture && horizontal) {
    element.addEventListener(
      "touchmove",
      (event) => {
        if (
          event.cancelable &&
          event.touches.length === 1 &&
          gesture?.element === element &&
          gesture.horizontal
        )
          event.preventDefault();
      },
      { passive: false },
    );
  }
  function phase(state) {
    clearTimeout(timer);
    if (!lifting) return;
    if (!state) {
      delete element.dataset.contact;
      delete element.dataset.finger;
      element.style.removeProperty("--pull");
      return;
    }
    element.dataset.contact = state;
    timer = setTimeout(() => (element.dataset.contact = "hold"), holdAfter);
  }
  element.addEventListener("pointerdown", (event) => {
    if (gesture || event.button !== 0 || !event.isPrimary) return;
    const interaction = start(event);
    if (!interaction) return;
    const id = event.pointerId;
    if (capture) element.setPointerCapture(id);
    const touch = event.pointerType === "touch";
    lifting = lift && interaction.lift !== false;
    if (lifting) {
      holdAfter = pressTime();
      element.toggleAttribute("data-finger", touch);
    }
    phase("press");
    const controller = new AbortController();
    function on(name, fn) {
      window.addEventListener(
        name,
        (e) => {
          if (e.pointerId === id) fn(e);
        },
        { capture: true, signal: controller.signal },
      );
    }
    function detach() {
      controller.abort();
      gesture = undefined;
      phase();
      if (element.hasPointerCapture(id)) element.releasePointerCapture(id);
    }
    function end(valid, release) {
      detach();
      interaction.end(valid, release, owner.horizontal);
    }
    const owner = { end, detach, element, horizontal: false };
    gesture = owner;
    // A second finger can turn a drag into a browser gesture. Restore
    // the draft immediately, even before the browser sends pointercancel.
    if (touch)
      window.addEventListener(
        "pointerdown",
        (e) => {
          if (e.pointerType === "touch" && e.pointerId !== id) end(false);
        },
        { capture: true, signal: controller.signal },
      );
    let previous = event,
      travel = 0;
    // Commit to the first clear direction, even if the last sample arrives
    // with pointerup. A vertical pan cannot become an edit halfway through.
    function direction(e) {
      if (!touch || !capture || !horizontal || owner.horizontal) return "edit";
      const dx = Math.abs(e.clientX - event.clientX);
      const dy = Math.abs(e.clientY - event.clientY);
      if (Math.max(dx, dy) < 6) return "tap";
      return dx > dy ? "edit" : "scroll";
    }
    on("pointermove", (e) => {
      const axis = direction(e);
      if (axis === "scroll") return end(false);
      if (axis === "tap") return;
      owner.horizontal = true;
      if (lifting && touch) {
        const delta = e.clientX - previous.clientX;
        if (!delta) return;
        // As in GlassSliderThumb::move_at, reversing unwinds signed
        // travel. Only the last 2px of width depend on this sample.
        travel = clamp(
          travel * Math.exp(-Math.max(0, e.timeStamp - previous.timeStamp) / 95) + delta,
          -45,
          45,
        );
        previous = e;
        element.style.setProperty("--pull", Math.abs(travel) / 45);
      }
      phase("move");
      interaction.move?.(e);
    });
    on("pointerup", (e) => {
      const axis = direction(e);
      if (touch && axis === "edit") owner.horizontal = true;
      end(axis !== "scroll", e);
    });
    on("pointercancel", () => end(false));
    on("lostpointercapture", (e) => {
      if (element.contains(e.target)) end(false);
    });
  });
}
window.addEventListener("blur", cancelGesture);
window.addEventListener("pagehide", cancelGesture);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) cancelGesture();
});
for (const button of document.querySelectorAll("button.face, #open, #reset, .toolbar button")) {
  // Escape can cancel a press without suppressing the browser's later click.
  let cancelled = false;
  button.addEventListener(
    "click",
    (e) => {
      if (cancelled && e.detail) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  contact(
    button,
    () => {
      cancelled = false;
      if (button.getAttribute("aria-disabled") === "true") return;
      button.dataset.down = "";
      return {
        move: (e) =>
          button.toggleAttribute(
            "data-down",
            button.contains(document.elementFromPoint(e.clientX, e.clientY)),
          ),
        end: (valid, release) => {
          cancelled =
            !valid || !button.contains(document.elementFromPoint(release.clientX, release.clientY));
          delete button.dataset.down;
        },
      };
    },
    { capture: false },
  );
}

const instantSelection = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
function choices(group, initial, commit, tryLook) {
  const items = [...group.querySelectorAll("button")];
  const tabs = group.getAttribute("role") === "tablist";
  const state = tabs ? "aria-selected" : "aria-checked";
  const highlight = document.createElement("span");
  highlight.className = "selection";
  highlight.setAttribute("aria-hidden", "true");
  // The glass follows a finger. The mark belongs to the committed option.
  const mark = document.createElement("span");
  mark.className = "selection-mark";
  mark.setAttribute("aria-hidden", "true");
  group.append(highlight, mark);
  let selected, flight, markFlight;

  // One surface moves behind stationary labels. Sample the interrupted
  // position before cancelling, then animate only the remaining distance.
  function place(animate = false) {
    const origin = group.getBoundingClientRect();
    const target = items[selected].getBoundingClientRect();
    const from = highlight.getBoundingClientRect();
    const markFrom = mark.getBoundingClientRect();
    flight?.cancel();
    markFlight?.cancel();
    delete group.dataset.gliding;
    highlight.style.removeProperty("transform");
    if (!target.width) return;
    const x = target.left - origin.left,
      y = target.top - origin.top;
    const bounds = {
      left: x + "px",
      top: y + "px",
      width: target.width + "px",
      height: target.height + "px",
    };
    Object.assign(highlight.style, bounds);
    Object.assign(mark.style, bounds);
    if (!animate || !from.width || instantSelection.matches) return;
    // Reflow and changes between rows must never sweep across other rows.
    const sameRow = Math.abs(from.top - target.top) < 0.5;
    const style = getComputedStyle(group);
    const duration = motionMilliseconds(
      style.getPropertyValue(sameRow ? "--air-motion-popover" : "--air-motion-press"),
    );
    if (duration <= 0) return;
    const timing = { duration, easing: style.getPropertyValue("--air-ease-out").trim() };
    function settle(part, start) {
      if (!sameRow) return part.animate([{ opacity: 0.65 }, { opacity: 1 }], timing);
      const dx = start.left - target.left;
      if (Math.abs(dx) < 0.01) return;
      return part.animate(
        [{ transform: "translateX(" + dx + "px)" }, { transform: "translateX(0px)" }],
        timing,
      );
    }
    flight = settle(highlight, from);
    markFlight = settle(mark, markFrom);
  }
  const observer = new ResizeObserver(() => {
    if (gesture?.element === group) cancelGesture();
    const first = items[0];
    group.toggleAttribute(
      "data-wrapped",
      items.at(-1).offsetTop > first.offsetTop + first.offsetHeight / 2,
    );
    place();
  });
  observer.observe(group);
  observer.observe(items[0]);
  instantSelection.addEventListener("change", () => {
    if (gesture?.element === group) cancelGesture();
    flight?.cancel();
    markFlight?.cancel();
  });
  function choose(index) {
    if (index === selected) return;
    const animate = selected !== undefined;
    selected = index;
    items.forEach((item, i) => {
      item.tabIndex = i === index ? 0 : -1;
      item.setAttribute(state, i === index);
    });
    commit(index);
    place(animate);
  }
  choose(initial);
  // When a keyboard ring arrives, keep the mark inside it. Only the
  // glass travels beneath the ring, including on rapid reversals.
  group.addEventListener("focusin", (event) => {
    if (event.target.matches(":focus-visible")) markFlight?.cancel();
  });
  group.addEventListener("keydown", (e) => {
    const forward = getComputedStyle(group).direction === "rtl" ? -1 : 1;
    const to = {
      ArrowLeft: selected - forward,
      ArrowUp: tabs ? undefined : selected - 1,
      ArrowRight: selected + forward,
      ArrowDown: tabs ? undefined : selected + 1,
      Home: 0,
      End: items.length - 1,
    }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    if (gesture?.element === group) cancelGesture();
    choose((to + items.length) % items.length);
    items[selected].focus();
  });
  for (const [i, item] of items.entries()) {
    item.onclick = (e) => {
      if (e.detail === 0) choose(i);
    };
  }
  const indexAt = (e, previous = -1) => {
    const hit = document.elementFromPoint(e.clientX, e.clientY);
    const item = hit?.closest("button");
    const disabled = ':disabled,[aria-disabled="true"]';
    if (item) return item.matches(disabled) ? -1 : items.indexOf(item);
    if (hit !== group) return -1;
    // Bridge only an internal gap on the same row. The last neighbour owns
    // it during a scrub. For a fresh tap, split it at the physical midpoint.
    const row = items
      .map((button, index) => ({ button, index, box: button.getBoundingClientRect() }))
      .filter(({ box }) => e.clientY >= box.top && e.clientY < box.bottom)
      .sort((a, b) => a.box.left - b.box.left);
    const right = row.findIndex(({ box }) => e.clientX < box.left);
    if (right < 1) return -1;
    const a = row[right - 1],
      b = row[right];
    if (e.clientX < a.box.right || a.button.matches(disabled) || b.button.matches(disabled))
      return -1;
    if (previous === a.index || previous === b.index) return previous;
    return e.clientX < (a.box.right + b.box.left) / 2 ? a.index : b.index;
  };
  contact(group, (e) => {
    const first = indexAt(e);
    if (first < 0) return;
    // A finger can lift the selected face. Keep the mark on the confirmed
    // choice and the text in its slot until release, including on reversal.
    const follow =
      e.pointerType === "touch" &&
      first === selected &&
      !instantSelection.matches &&
      !group.hasAttribute("data-wrapped");
    if (follow) group.dataset.lifted = "";
    let glide;
    function followFinger(event) {
      if (!glide) {
        const left = items[selected].getBoundingClientRect().left;
        const ends = [items[0], items.at(-1)].map(
          (item) => item.getBoundingClientRect().left - left,
        );
        glide = {
          min: Math.min(...ends),
          max: Math.max(...ends),
          offset: highlight.getBoundingClientRect().left - left,
          last: e.clientX,
        };
        flight?.cancel();
        group.dataset.gliding = "";
      }
      const x = clamp(glide.offset + event.clientX - e.clientX, glide.min, glide.max);
      if (Math.abs(event.clientX - glide.last) >= 2) {
        const side = event.clientX > glide.last ? "right" : "left";
        if (group.dataset.lifted !== side) group.dataset.lifted = side;
        glide.last = event.clientX;
      }
      highlight.style.transform = "translateX(" + x + "px)";
    }
    let last = -1;
    function visit(index) {
      if (last === index) return;
      last = index;
      items.forEach((item, i) => item.classList.toggle("candidate", index === i));
      tryLook?.(index === -1 ? selected : index);
    }
    visit(first);
    return {
      move: (event) => {
        if (follow) followFinger(event);
        visit(indexAt(event, last));
      },
      end: (valid, release) => {
        const i = valid ? indexAt(release, last) : -1;
        delete group.dataset.lifted;
        items[last]?.classList.remove("candidate");
        if (i >= 0 && i !== selected) choose(i);
        else {
          if (last !== selected) tryLook?.(selected);
          if (glide) place(true);
        }
        if (group.contains(document.activeElement)) items[selected].focus({ preventScroll: true });
      },
    };
  });
  return choose;
}
choices(
  dock,
  1,
  (i) => {
    preset = i;
    render();
  },
  render,
);
function setPreview(value) {
  live = value;
  preview.setAttribute("aria-checked", live);
  render();
}
let dragged = false;
preview.onclick = (e) => {
  if (!e.detail || !dragged) setPreview(!live);
};
contact(
  preview,
  (e) => {
    dragged = false;
    const track = preview.querySelector(".track");
    const { left, width, height } = track.getBoundingClientRect();
    const travel = width - height;
    const onTrack = e.clientX >= left && e.clientX <= left + width;
    const start = left + height / 2;
    // Pick up the visible thumb, even midway through a previous tap.
    // Starting on the bare track still aims its centre at the pointer.
    const thumb = track.querySelector(".knob").getBoundingClientRect();
    const grabbed = onTrack && e.clientX >= thumb.left && e.clientX <= thumb.right;
    const grip = grabbed ? e.clientX - (thumb.left + thumb.width / 2) : 0;
    const position = (x) => clamp((x - grip - start) / travel, 0, 1);
    function follow(x) {
      preview.dataset.drag = "";
      track.style.setProperty("--switch-position", position(x));
    }
    if (grabbed) follow(e.clientX);
    const threshold = e.pointerType === "touch" ? 6 : 3;
    return {
      lift: onTrack,
      move: (event) => {
        if (!dragged && Math.abs(event.clientX - e.clientX) < threshold) return;
        dragged = true;
        if (onTrack) follow(event.clientX);
      },
      end: (valid, event) => {
        const inside =
          valid && preview.contains(document.elementFromPoint(event.clientX, event.clientY));
        // The browser may coalesce the last movement with pointerup.
        dragged ||= !inside || Math.abs(event.clientX - e.clientX) >= threshold;
        if (inside && dragged && onTrack) setPreview(position(event.clientX) >= 0.5);
        track.style.removeProperty("--switch-position");
        delete preview.dataset.drag;
      },
    };
  },
  { lift: true },
);

// An error appearing or clearing on blur can move a button between down and
// up. In that case transfer focus at click, before the action measures its
// layout. Leave keyboard navigation and cancelled presses alone.
function pendingCorrection() {
  const field = document.activeElement;
  return (
    field.matches('input[type="number"]') &&
    (!field.validity.valid || field.hasAttribute("aria-invalid"))
  );
}
document.addEventListener("mousedown", (event) => {
  if (event.button === 0 && pendingCorrection() && event.target.closest("button"))
    event.preventDefault();
});
document.addEventListener(
  "click",
  (event) => {
    if (pendingCorrection()) event.target.closest("button")?.focus({ preventScroll: true });
  },
  true,
);

const controls = {};
function level(name, unit, min, max, step = 1) {
  const box = document.createElement("div");
  box.className = "control";
  box.innerHTML = `<div class="row"><label for="${name}">${name}</label>
    <span class="reading"><input type="number" required aria-label="${name} (${unit})"><span class="unit" aria-hidden="true">${unit}</span></span></div>
    <div class="correction" id="${name}-error" role="alert" hidden>
      <svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5"/><path d="M8 4.5v4M8 11.25v.1"/></svg>
      <span></span>
    </div>
    <div class="range"><input type="range" id="${name}"><span class="rail"><span class="knob"></span></span></div>`;
  const [number, slider] = box.querySelectorAll("input"),
    rail = box.querySelector(".rail"),
    error = box.querySelector(".correction");
  number.inputMode = step < 1 ? "decimal" : "numeric";
  for (const field of [number, slider]) Object.assign(field, { min, max, step });
  function percent(value) {
    return ((value - min) * 100) / (max - min) + "%";
  }
  rail.classList.toggle("signed", min < 0);
  rail.style.setProperty("--zero", percent(0));
  const precision = String(step).split(".")[1]?.length ?? 0;
  function clearError() {
    if (error.hidden) return;
    error.hidden = true;
    number.removeAttribute("aria-invalid");
    number.removeAttribute("aria-describedby");
  }
  function validate() {
    if (number.validity.valid) {
      if (number.value !== slider.valueAsNumber.toFixed(precision) || !error.hidden)
        set(number.value);
      return true;
    }
    const state = number.validity;
    const range =
      state.valueMissing || state.badInput || state.rangeOverflow || state.rangeUnderflow;
    const hint = range
      ? `Enter ${String(min).replace("-", "−")} to ${max}${unit === "EV" ? " " : ""}${unit}.`
      : step < 1
        ? `Use steps of ${step} ${unit}.`
        : "Enter a whole number.";
    number.setAttribute("aria-invalid", "true");
    number.setAttribute("aria-describedby", error.id);
    error.hidden = false;
    if (error.lastElementChild.textContent !== hint) error.lastElementChild.textContent = hint;
    return false;
  }
  function set(value, typing = false, reset = false) {
    rail.toggleAttribute("data-reset", reset && !box.closest("[hidden]"));
    slider.value = value;
    const v = slider.valueAsNumber;
    // Align the decimal through zero while preserving a draft and its caret.
    const reading = v.toFixed(precision);
    if (!typing) {
      number.value = reading;
      clearError();
    }
    rail.style.setProperty("--p", percent(v));
    slider.setAttribute("aria-valuetext", reading + " " + unit);
    if (name === "Quality") quality = v;
    else {
      draft[name] = v;
      render();
    }
  }
  const range = box.querySelector(".range");
  // A native edit supersedes this drag. Its late pointerup or cancel
  // must never overwrite the newer keyboard or assistive input.
  box.addEventListener(
    "input",
    () => {
      if (gesture?.element === range) gesture.detach();
    },
    true,
  );
  slider.oninput = () => set(slider.value);
  slider.onblur = () => {
    if (gesture?.element === range) cancelGesture();
  };
  box.addEventListener("focusin", () => rail.removeAttribute("data-reset"));
  number.oninput = () => {
    if (number.value && number.validity.valid) set(number.value, true);
  };
  number.onblur = validate;
  number.onkeydown = (e) => {
    if (composing(e)) return;
    if (e.key === "Enter") validate();
    if (e.key === "Escape" && (!number.validity.valid || !error.hidden)) {
      e.preventDefault();
      set(slider.value);
    }
  };
  contact(
    range,
    (event) => {
      // Map the painted rail. Ignore the native drag so Escape can cancel
      // even while the pointer is still held. Keyboard input stays native.
      event.preventDefault();
      // Read before focus finishes Reset. Preserve this grip for every
      // pointer type. Only a press on the bare rail seeks an absolute value.
      const { left, width } = rail.getBoundingClientRect();
      const touch = event.pointerType === "touch";
      const thumb = rail.querySelector(".knob").getBoundingClientRect();
      const grabbed = event.clientX >= thumb.left && event.clientX <= thumb.right;
      const centre = thumb.left + thumb.width / 2;
      const catching =
        grabbed &&
        rail.hasAttribute("data-reset") &&
        Math.abs(centre - left - (width * (slider.valueAsNumber - min)) / (max - min)) > 0.1;
      slider.focus({ preventScroll: true });
      const initial = slider.value;
      const invalidDraft = number.validity.valid ? null : number.value;
      const origin = catching ? min + ((centre - left) / width) * (max - min) : Number(initial);
      if (catching) {
        rail.removeAttribute("data-reset");
        rail.style.setProperty("--p", percent(origin));
      }
      const move = (e) => {
        const value = grabbed
          ? origin + ((e.clientX - event.clientX) / width) * (max - min)
          : min + clamp((e.clientX - left) / width, 0, 1) * (max - min);
        set(value);
      };
      // Wait for horizontal intent or a complete tap before jumping to a
      // rail position. Starting a scroll must never flash another exposure.
      if (!touch && !grabbed) move(event);
      return {
        move,
        end: (valid, e, tracking) => {
          if (catching && !tracking) {
            // Touch alone cannot change the value committed by Reset.
            rail.dataset.reset = "";
            rail.style.setProperty("--p", percent(initial));
          } else if (valid) {
            if (!grabbed || tracking) move(e);
          } else {
            if (touch && !tracking) return;
            set(initial);
            if (invalidDraft !== null) {
              number.value = invalidDraft;
              validate();
            }
          }
        },
      };
    },
    { lift: true },
  );
  controls[name] = { box, number, set, validate };
  return box;
}
$("#light-panel").append(level("Exposure", "EV", -2, 2, 0.1), level("Contrast", "%", -100, 100));
$("#color-panel").append(level("Saturation", "%", -100, 100), level("Hue", "°", -180, 180));
$("#quality").append(level("Quality", "%", 0, 100));
controls.Quality.set(quality);
function syncLevels(reset = false) {
  for (const key of Object.keys(draft)) controls[key].set(draft[key], false, reset);
}
window.addEventListener("resize", () => {
  // Old pointer coordinates cannot describe a rotated rail or a reflowed row.
  if (gesture?.element.matches(".range, #preview")) cancelGesture();
  for (const rail of panel.querySelectorAll("[data-reset]")) rail.removeAttribute("data-reset");
});
syncLevels();
const selectSection = choices($(".segments"), 0, (i) => {
  $("#light-panel").hidden = i !== 0;
  $("#color-panel").hidden = i !== 1;
});
function focusError(control) {
  control.number.focus({ preventScroll: true });
  reveal(control.number);
}
function validateAdjustments() {
  const keys = Object.keys(draft);
  const invalid = keys.filter((name) => !controls[name].validate());
  if (!invalid.length) return true;
  const first = invalid[0];
  selectSection(Math.floor(keys.indexOf(first) / 2));
  focusError(controls[first]);
  return false;
}

// The native dialog owns modality. Keep a closing surface inert until it leaves.
const surfaceBox = $("[data-air-surface]"),
  options = $(".options");
function show(open) {
  if (modal === open) return;
  cancelGesture();
  if (open && adjusting && !validateAdjustments()) return;
  if (picking) pick(false);
  modal = open;
  pending = null;
  surfaceBox.inert = !open;
  if (open) {
    exportState("ready");
    // showModal runs autofocus synchronously. Clear the last exit's hidden
    // state before the browser chooses a focus target on a subsequent open.
    dialog.removeAttribute("data-air-presence");
    dialog.showModal();
    options.scrollTop = 0;
  }
  showDialog.update(open);
}
$("#open").onclick = () => show(true);
$("#close").onclick = () => show(false);
$("[data-air-backdrop]").onclick = () => {
  if (!pending) show(false);
};
function dismiss() {
  if (picking) pick(false);
  else if (pending) stopExport();
  else show(false);
}
dialog.oncancel = (e) => {
  e.preventDefault();
  dismiss();
};
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented || composing(e)) return;
  if (!gesture && !dialog.open && !adjusting) return;
  // Suppress native cancellation too. A held key must never reach the next
  // owner, and the modal still shields Adjust during its exit animation.
  e.preventDefault();
  if (e.repeat) return;
  if (gesture && gesture.element !== picker) cancelGesture();
  else if (dialog.open) dismiss();
  else adjust(false);
});
const rows = [...picker.children];
let active = 0,
  chosen = 0;
function highlight(i, reveal = true) {
  active = clamp(i, 0, rows.length - 1);
  rows.forEach((row, n) => row.classList.toggle("active", n === active));
  picker.setAttribute("aria-activedescendant", rows[active].id);
  if (!reveal) return;
  const row = rows[active];
  if (row.offsetTop < picker.scrollTop) picker.scrollTop = row.offsetTop;
  if (row.offsetTop + row.offsetHeight > picker.scrollTop + picker.clientHeight)
    picker.scrollTop = row.offsetTop + row.offsetHeight - picker.clientHeight;
}
function place() {
  if (!picking) return;
  if (gesture?.element === picker) cancelGesture();
  const y = options.offsetTop + format.offsetTop - options.scrollTop;
  const after = y + format.offsetHeight + 8,
    before = y - 8;
  // A sheet can meet the viewport edge. Keep the menu clear of both edges.
  const styles = getComputedStyle(dialog);
  const inset = (side) => Math.max(16, parseFloat(styles.getPropertyValue("--safe-" + side)) || 0);
  const bottom = Math.min(
    surfaceBox.clientHeight - 8,
    dialog.clientHeight - surfaceBox.offsetTop - inset("bottom"),
  );
  const below = bottom - after;
  const aboveSpace = before - Math.max(8, inset("top") - surfaceBox.offsetTop);
  const preferred = 15 * parseFloat(getComputedStyle(document.documentElement).fontSize);
  const start = Math.max(16, inset("left") - surfaceBox.offsetLeft);
  const end = Math.min(
    surfaceBox.clientWidth - 16,
    dialog.clientWidth - surfaceBox.offsetLeft - inset("right"),
  );
  const width = Math.min(end - start, Math.max(preferred, format.offsetWidth));
  const x = Math.min(options.offsetLeft + format.offsetLeft, end - width);
  picker.style.left = x + "px";
  picker.style.width = width + "px";
  const above = below < picker.scrollHeight && aboveSpace > below;
  picker.dataset.placement = above ? "above" : "below";
  picker.style.setProperty("--menu-room", Math.max(44, above ? aboveSpace : below) + "px");
  picker.style.top = (above ? before - picker.offsetHeight : after) + "px";
  picker.toggleAttribute("data-fits", picker.scrollHeight <= picker.clientHeight);
  highlight(active);
}
function pick(open) {
  if (open && (!modal || pending)) return;
  if (gesture?.element === picker) cancelGesture();
  picking = open;
  format.setAttribute("aria-expanded", open);
  if (open) {
    picker.hidden = false;
    active = chosen;
    place();
  }
  showPicker(open);
  (open ? picker : format).focus({ preventScroll: true });
}
function chooseFormat(i) {
  if (!picking) return;
  if (i !== chosen && dialog.dataset.export === "failed") exportState("ready");
  chosen = i;
  rows.forEach((row, n) => row.setAttribute("aria-selected", n === chosen));
  $("#value").textContent = rows[i].textContent;
  const lossless = rows[i].id === "png";
  controls.Quality.box.inert = lossless;
  $("#lossless").hidden = !lossless;
  if (lossless) format.setAttribute("aria-describedby", "lossless");
  else format.removeAttribute("aria-describedby");
  pick(false);
}
format.onclick = () => pick(!picking);
format.onkeydown = (e) => {
  if (composing(e)) return;
  if (e.key === "Enter" && e.repeat) return e.preventDefault();
  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
    e.preventDefault();
    pick(true);
  }
};
picker.onkeydown = (e) => {
  if (composing(e)) return;
  if (
    gesture?.element === picker &&
    (e.key.length === 1 || ["ArrowDown", "ArrowUp", "Home", "End", "Enter", "Tab"].includes(e.key))
  ) {
    // Keyboard navigation continues from the row the user just saw.
    const row = active;
    cancelGesture();
    highlight(row);
  }
  if (e.key === "Enter" && e.repeat) return e.preventDefault();
  const next = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: rows.length - 1 }[e.key];
  if (next !== undefined) highlight(next);
  else if (e.key === "Enter" || e.key === " ") chooseFormat(active);
  else if (e.key === "Tab") {
    pick(false);
    return;
  } else if (e.key.length === 1) {
    const i = rows.findIndex((row) =>
      row.textContent.toLowerCase().startsWith(e.key.toLowerCase()),
    );
    if (i >= 0) highlight(i);
  } else return;
  e.preventDefault();
};
// A press owns the preview. Selection and Quality change only on a
// valid release. Leave a scrollable list to the browser on touch.
contact(
  picker,
  (e) => {
    const previous = active;
    const drag = e.pointerType === "mouse" || picker.hasAttribute("data-fits");
    const rowAt = (event) => {
      const target = document.elementFromPoint(event.clientX, event.clientY);
      return rows.indexOf(target?.closest('[role="option"]:not([aria-disabled=true])'));
    };
    const first = rowAt(e);
    if (!picking || first < 0) return;
    if (e.pointerType === "mouse") e.preventDefault();
    let current = -1;
    function visit(i) {
      if (i === current) return;
      current = i;
      picker.toggleAttribute("data-tracking", i >= 0);
      highlight(i >= 0 ? i : previous, false);
      if (i < 0) return;
      picker.style.setProperty("--option-top", rows[i].offsetTop + "px");
      picker.style.setProperty("--option-height", rows[i].offsetHeight + "px");
    }
    visit(first);
    const moved = (event) => Math.abs(event.clientY - e.clientY) >= 6;
    return {
      move(event) {
        if (!drag && moved(event)) return cancelGesture();
        if (drag) visit(rowAt(event));
      },
      end(valid, event) {
        const i = valid ? rowAt(event) : -1;
        delete picker.dataset.tracking;
        picker.style.removeProperty("--option-top");
        picker.style.removeProperty("--option-height");
        if (i >= 0 && (drag || (i === first && !moved(event)))) chooseFormat(i);
        else highlight(previous, false);
      },
    };
  },
  { horizontal: false },
);
// Once pointerup closes the list, the browser can aim a synthetic tap
// at the newly exposed dialog (even Download). Suppress that tap at
// its original option. Leave scroll, zoom and click-only input intact.
picker.addEventListener(
  "touchend",
  (e) => {
    if (e.cancelable && !e.touches.length && e.target.closest('[role="option"]'))
      e.preventDefault();
  },
  { passive: false },
);
rows.forEach(
  (row, i) =>
    (row.onclick = (e) => {
      if (!e.detail && row.getAttribute("aria-disabled") !== "true") chooseFormat(i);
    }),
);
// Dismiss on a complete click. Capture activations without a pointer as well.
dialog.addEventListener(
  "click",
  (e) => {
    if (!picking || picker.contains(e.target) || format.contains(e.target)) return;
    e.preventDefault();
    e.stopPropagation();
    pick(false);
  },
  true,
);
function scrollDelta(element, region, end = element) {
  const box = element.getBoundingClientRect();
  const frame = region.getBoundingClientRect();
  if (box.top < frame.top - 1) return box.top - frame.top;
  const bottom = end.getBoundingClientRect().bottom;
  if (bottom > frame.bottom + 1) return bottom - frame.bottom;
  return 0;
}
options.onscroll = () => {
  if (!picking) return;
  if (scrollDelta(format, options)) pick(false);
  else place();
};
function reveal(field) {
  const region = field.closest(".tools, .options");
  if (region) {
    const group = field.closest(".control");
    const target = group && group.offsetHeight <= region.clientHeight ? group : field;
    const hint = group?.querySelector(".correction:not([hidden])");
    const fitsHint =
      hint &&
      hint.getBoundingClientRect().bottom - field.getBoundingClientRect().top <=
        region.clientHeight;
    region.scrollTop += scrollDelta(target, region, target === field && fitsHint ? hint : target);
  }
}
// A text-only resize can move both the trigger and the recovery message
// without changing the window. Give an active field or picker priority.
function fitExport() {
  if (!modal) return;
  if (picking || document.activeElement === format) {
    reveal(format);
    if (picking) place();
  } else if (dialog.dataset.export === "failed") revealMessage();
  else reveal(document.activeElement);
}
const anchorObserver = new ResizeObserver(fitExport);
anchorObserver.observe(format);
anchorObserver.observe(options);
window.addEventListener("resize", () => {
  // Preserve the draft and scroll only the region that owns the current field.
  if (modal) fitExport();
  else reveal(document.activeElement);
});

// One export belongs to one opening of this dialog. Canvas encoding cannot
// be interrupted, so discard ownership before allowing a new attempt.
const download = $("#download"),
  message = $("#message");
let pending = null;
// A failed attempt can turn Preparing into Retry while a contact or key
// is still down. Only a fresh activation may run the replacement action.
for (const button of [$("#back"), download, $("#open")]) {
  const label = () => button.querySelector("[data-active]");
  let pointerLabel, spaceLabel;
  button.addEventListener("pointerdown", (e) => {
    if (e.isPrimary && e.button === 0) pointerLabel = label();
  });
  button.addEventListener(
    "click",
    (e) => {
      if (e.detail && pointerLabel !== label()) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true,
  );
  button.addEventListener("keydown", (e) => {
    if (composing(e)) return;
    if (e.key === "Enter" && e.repeat) e.preventDefault();
    if (e.key === " " && !e.repeat) spaceLabel = label();
  });
  button.addEventListener("keyup", (e) => {
    if (e.key === " " && !composing(e) && spaceLabel !== label()) e.preventDefault();
  });
}
function revealMessage() {
  const copy = message.lastElementChild;
  copy.style.minHeight = "";
  const bounds = copy.getBoundingClientRect();
  const viewport = options.getBoundingClientRect();
  // Prefer the label and field together, then just the field. On a very
  // short screen show the beginning of the explanation first.
  const start =
    [$("#format-label"), format, copy]
      .map((node) => node.getBoundingClientRect().top)
      .find((top) => bounds.bottom - top <= viewport.height - 8) ?? bounds.top;
  if (bounds.bottom > viewport.bottom || start < viewport.top) {
    // Leave enough scroll range to clear the previous row completely.
    copy.style.minHeight = Math.max(0, viewport.height - (bounds.top - start) - 8) + "px";
    options.scrollTop += start - viewport.top - 8;
  }
}
function exportState(state, title = "", detail = "") {
  const busy = state === "busy";
  dialog.dataset.export = state;
  format.disabled = busy;
  $("#quality").inert = state !== "ready";
  for (const label of dialog.querySelectorAll(".air-action-labels [data-state]"))
    label.toggleAttribute("data-active", label.dataset.state === state);
  download.setAttribute("aria-busy", busy);
  download.setAttribute("aria-disabled", busy);
  message.querySelector("strong").textContent = title;
  message.querySelector("span").textContent = detail;
  if (state === "failed") revealMessage();
  else message.lastElementChild.style.minHeight = "";
}
function stopExport() {
  pending = null;
  exportState("ready", "Export stopped.");
  if (!surfaceBox.contains(document.activeElement)) download.focus({ preventScroll: true });
}
function exportFailed(name, hint = "Change format or retry.") {
  pending = null;
  exportState("failed", `${name} export failed`, hint);
}
$("#back").onclick = () => {
  if (pending) stopExport();
  else if (dialog.dataset.export === "failed") {
    exportState("ready");
    format.focus({ preventScroll: true });
    reveal(format);
  } else show(false);
};

// Download applies only to this local illustration. No files or network requests are accepted.
download.onclick = async () => {
  if (!modal || pending || picking) return;
  if (!controls.Quality.box.inert && !controls.Quality.validate()) {
    focusError(controls.Quality);
    return;
  }
  const image = $(".art"),
    type = rows[chosen].id,
    name = rows[chosen].textContent;
  const attempt = {};
  pending = attempt;
  exportState("busy", `Preparing ${name}.`);
  try {
    const canvas = document.createElement("canvas");
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx || !("filter" in ctx))
      return exportFailed(name, "Try a browser that can apply image filters.");
    ctx.filter = image.style.filter;
    ctx.drawImage(image, 0, 0);
    const file = await new Promise((resolve) =>
      canvas.toBlob(resolve, "image/" + type, quality / 100),
    );
    if (pending !== attempt) return;
    if (!file || file.type !== "image/" + type) throw new Error("Unsupported format");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "Alpine lake." + type;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    show(false);
  } catch {
    if (pending !== attempt) return;
    exportFailed(name);
  }
};
layout();
render();
// This optional entry point starts at a sample failure. Retry uses the
// same real encoder as Download. No operation starts on page load.
if (document.body.dataset.example === "recovery") {
  $("#open").focus({ preventScroll: true });
  show(true);
  exportFailed(rows[chosen].textContent);
}
