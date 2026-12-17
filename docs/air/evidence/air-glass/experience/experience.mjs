const byId = (id) => document.getElementById(id);
const doc = document.documentElement;
const lake = byId("lake"),
  quality = byId("quality"),
  half = byId("half");
const theme = byId("theme"),
  material = byId("material");
const panel = byId("panel"),
  restore = byId("restore");
const update = byId("update"),
  apply = byId("apply");
const download = byId("download"),
  formats = byId("formats"),
  palette = byId("palette"),
  products = byId("products");

let timer;
function clearNotice() {
  clearTimeout(timer);
  byId("status").textContent = "";
}
function status(text) {
  byId("status").textContent = text;
  clearTimeout(timer);
  timer = setTimeout(clearNotice, 2500);
}
function dark(on) {
  doc.dataset.airTheme = on ? "dark" : "light";
  theme.setAttribute("aria-pressed", String(on));
}
dark(matchMedia("(prefers-color-scheme:dark)").matches);
theme.onclick = () => dark(doc.dataset.airTheme !== "dark");
// The tint changes the panel's colour mix only. At the solid end, release
// the optical filter entirely. Accessibility preferences take precedence.
const solidPreference = matchMedia(
  "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)",
);
const sideBySide = matchMedia("(max-height:430px) and (min-width:480px)");
function tint() {
  const amount = material.valueAsNumber;
  const fixed = solidPreference.matches || sideBySide.matches;
  const solid = fixed || amount === 100;
  const label = solid ? "Solid" : amount === 0 ? "Clear" : amount + "%";
  material.disabled = fixed;
  material.style.setProperty("--value", amount + "%");
  byId("tintValue").textContent = label;
  material.setAttribute("aria-valuetext", label);
  // Give the clearer end finer steps while keeping a contrast floor in CSS.
  panel.style.setProperty("--tint", (amount / 100) ** 1.65);
  doc.toggleAttribute("data-solid", solid);
}
sideBySide.addEventListener("change", tint);
solidPreference.addEventListener("change", tint);
material.oninput = tint;
tint();
const apps = [...palette.querySelectorAll("button")];
function product(button) {
  doc.dataset.airGlass = button.dataset.product;
  byId("brand").textContent = button.textContent;
  byId("icon").replaceChildren(button.firstElementChild.cloneNode(true));
  for (const app of apps) app.setAttribute("aria-pressed", String(button === app));
}
product(palette.querySelector('[aria-pressed="true"]'));
palette.ontoggle = () => {
  clearNotice();
  if (palette.matches(":popover-open")) palette.querySelector('[aria-pressed="true"]').focus();
};
for (const button of apps) {
  button.onclick = () => {
    product(button);
    palette.hidePopover();
    products.focus();
  };
}

function navigate(buttons, horizontal, select) {
  buttons.forEach((button, i) => {
    button.onkeydown = (event) => {
      const keys = horizontal ? ["ArrowLeft", "ArrowRight"] : ["ArrowUp", "ArrowDown"];
      const direction = horizontal && getComputedStyle(button).direction === "rtl" ? -1 : 1;
      const index = {
        ArrowUp: i - 1,
        ArrowDown: i + 1,
        Home: 0,
        End: buttons.length - 1,
        [keys[0]]: i - direction,
        [keys[1]]: i + direction,
      }[event.key];
      if (typeof index !== "number") return;
      event.preventDefault();
      const next = (index + buttons.length) % buttons.length;
      buttons[next].focus();
      select?.(next);
    };
  });
}
navigate(apps, false);
const options = byId("options");

options.ontoggle = () => {
  if (options.matches(":popover-open")) {
    clearNotice();
    if (material.disabled) byId("updates").focus();
    else material.focus();
  }
};

// A preview can move continuously. Only a committed format starts an encode.
const choices = [...formats.querySelectorAll("button")];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let selected = 0;
function selectFormat(index) {
  selected = index;
  formats.style.setProperty("--slot", index);
  choices.forEach((choice, i) => {
    choice.setAttribute("aria-checked", String(i === index));
    choice.tabIndex = i === index ? 0 : -1;
  });
  refresh();
}
navigate(choices, true, selectFormat);
// Keep a horizontal gesture separate from its confirmed value. Vertical
// scrolling and pinch zoom belong to the browser and can cancel contact.
function track(control, pickup, commit, restorePreview) {
  let contact;
  function cancel() {
    if (!contact) return;
    contact = undefined;
    control.removeAttribute("data-drag");
    restorePreview();
  }
  control.onpointerdown = (event) => {
    if (!event.isPrimary || event.button !== 0 || contact) return;
    contact = { id: event.pointerId, start: event.clientX, preview: pickup(event.clientX) };
    control.setPointerCapture(event.pointerId);
  };
  control.onpointermove = (event) => {
    if (event.pointerId !== contact?.id) return;
    if (!contact.moved && Math.abs(event.clientX - contact.start) < 4) return;
    contact.moved = true;
    if (reducedMotion.matches) return;
    control.setAttribute("data-drag", "");
    contact.preview(event.clientX);
  };
  control.onpointerup = (event) => {
    if (event.pointerId !== contact?.id) return;
    const moved = contact.moved || Math.abs(event.clientX - contact.start) >= 4;
    cancel();
    commit(event, moved);
  };
  control.onlostpointercapture = control.onpointercancel = cancel;
  control.addEventListener("keydown", cancel, true);
  window.addEventListener("blur", cancel);
  window.addEventListener("resize", cancel);
}
choices.forEach((choice, index) => {
  choice.onclick = () => selectFormat(index);
});
function position(x) {
  const first = choices[0].getBoundingClientRect();
  const last = choices.at(-1).getBoundingClientRect();
  const fraction = (x - first.left - first.width / 2) / (last.left - first.left);
  return Math.min(1, Math.max(0, fraction)) * (choices.length - 1);
}
// Capture on the group so a swipe never clicks its original button.
track(
  formats,
  (start) => {
    const picked = Math.round(position(start)) === selected;
    return (x) =>
      formats.style.setProperty("--preview", picked ? position(x) : Math.round(position(x)));
  },
  (event) => {
    const { left, right, top, bottom } = formats.getBoundingClientRect();
    if (
      event.clientX < left ||
      event.clientX > right ||
      event.clientY < top ||
      event.clientY > bottom
    )
      return;
    const slot = Math.round(position(event.clientX));
    selectFormat(slot);
    choices[slot].focus({ preventScroll: true });
  },
  () => formats.style.removeProperty("--preview"),
);

// On the thumb retain the distance to its centre, including mid-transition.
// A tap still belongs to the native checkbox and its full label.
let travel, origin, suppressClick;
const distance = (x) => Math.min(travel, Math.max(0, x - origin));
track(
  half,
  (x) => {
    suppressClick = true;
    const thumb = getComputedStyle(half, "::after");
    const radius = parseFloat(thumb.width) / 2;
    const left = half.getBoundingClientRect().left + 3 + radius;
    travel = half.offsetWidth - 6 - radius * 2;
    const offset = thumb.transform === "none" ? 0 : new DOMMatrix(thumb.transform).m41;
    origin = Math.abs(x - left - offset) <= radius ? x - offset : left;
    return (point) => {
      half.style.setProperty("--distance", distance(point) + "px");
      half.style.setProperty("--amount", (distance(point) / travel) * 100 + "%");
    };
  },
  (event, moved) => {
    suppressClick = moved;
    if (!moved) return;
    if (distance(event.clientX) >= travel / 2 !== half.checked) half.click();
  },
  () => {
    half.style.removeProperty("--distance");
    half.style.removeProperty("--amount");
  },
);
half.onclick = (event) => {
  if (suppressClick && event.detail) event.preventDefault();
  if (event.detail) suppressClick = false;
};

let current, scheduled;
const weight = byId("weight");
function formatBytes(bytes) {
  const mb = bytes >= 1000000;
  return (bytes / (mb ? 1000000 : 1000)).toFixed(mb ? 2 : 1) + (mb ? " MB" : " kB");
}
async function encode({ width, height, type, ratio }) {
  await lake.decode();
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d").drawImage(lake, 0, 0, width, height);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, type, ratio));
  if (!blob || blob.type !== type) throw Error("Unsupported format");
  return blob;
}
function prepare(job) {
  // Reuse the exact bytes measured for this draft. A slower previous
  // encode may finish after it but must never overwrite its reported size.
  job.ready ??= encode(job)
    .then((blob) => {
      if (current === job) weight.textContent = formatBytes(blob.size);
      return blob;
    })
    .catch(() => {
      if (current === job) weight.textContent = "Unavailable";
      return null;
    });
  return job.ready;
}
function refresh() {
  const format = choices[selected].textContent;
  const lossless = format === "PNG";
  byId("adjust").hidden = quality.disabled = lossless;
  byId("lossless").hidden = !lossless;
  byId("value").textContent = quality.value + "%";
  quality.setAttribute("aria-valuetext", quality.value + "%");
  quality.style.setProperty("--value", ((quality.valueAsNumber - 10) / 90) * 100 + "%");
  if (!lake.naturalWidth) return;
  const scale = half.checked ? 0.5 : 1;
  const width = Math.round(lake.naturalWidth * scale);
  const height = Math.round(lake.naturalHeight * scale);
  const type = "image/" + format.toLowerCase();
  const ratio = quality.valueAsNumber / 100;
  const extension = "." + type.slice(6).replace("jpeg", "jpg");
  if (current?.type === type && current.ratio === ratio && current.width === width) return;
  clearNotice();
  current = { width, height, type, ratio, extension };
  byId("dimensions").textContent = width + " × " + height + " px";
  byId("extension").textContent = extension;
  weight.textContent = "…";
  clearTimeout(scheduled);
  scheduled = setTimeout(() => prepare(current), 120);
}
half.onchange = quality.oninput = refresh;
download.onclick = async () => {
  if (!current || download.getAttribute("aria-busy") === "true") return;
  download.setAttribute("aria-busy", "true");
  const job = current;
  try {
    const blob = await prepare(job);
    if (job !== current) {
      status("Settings changed. Download again to use them.");
      return;
    }
    if (!blob) {
      job.ready = undefined;
      status("Try a different format or size.");
      return;
    }
    const link = document.createElement("a");
    link.download = "Alpine Lake" + job.extension;
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    status(link.download + " ready");
  } finally {
    download.removeAttribute("aria-busy");
  }
};

byId("close").onclick = () => {
  panel.hidden = true;
  restore.hidden = false;
  restore.focus();
};
restore.onclick = () => {
  restore.hidden = true;
  panel.hidden = false;
  byId("close").focus();
};
byId("updates").onclick = () => {
  options.hidePopover();
  byId("more").focus();
  clearNotice();
  update.showModal();
};
byId("later").onclick = () => update.close();
update.onclick = (event) => {
  const r = update.getBoundingClientRect();
  if (
    event.target === update &&
    (event.clientX < r.left ||
      event.clientX > r.right ||
      event.clientY < r.top ||
      event.clientY > r.bottom)
  )
    update.close();
};
apply.onclick = () => {
  update.close();
  status("Preview updated. Export settings kept.");
};
lake.onload = refresh;
refresh();
// Anchor to the invoking control even when the header wraps or moves
// into the shorter column in a split window.
for (const [menu, trigger] of [
  [palette, products],
  [options, byId("more")],
]) {
  const positionMenu = () => {
    const rect = trigger.getBoundingClientRect();
    menu.style.setProperty("--menu-top", Math.max(8, rect.bottom + 4) + "px");
    menu.style.setProperty("--anchor", (trigger === products ? rect.left : rect.right) + "px");
  };
  menu.onbeforetoggle = (event) => {
    if (event.newState === "open") positionMenu();
  };
  window.addEventListener("resize", () => {
    if (menu.matches(":popover-open")) positionMenu();
  });
}
refract([panel]);
