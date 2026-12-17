// Offline image replacement study. File bytes stay in this document.
import { createPresenceMotion } from "../../../../../design/air/presence.mjs";
import { refract } from "./refraction.mjs";
import "./hints.mjs";

const $ = (selector) => document.querySelector(selector);
const target = $("#intake");
const facts = $("#facts");
const photo = $("#photo");
const file = $("#file");
const browse = $("#browse");
const stop = $("#stop");
const progress = $("#read");
const dialog = $("dialog");
const expand = $("#expand");
const immediate = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
const settle = () => photo.removeAttribute("data-arrived");
photo.onanimationend = photo.onanimationcancel = settle;
immediate.addEventListener("change", settle);
const sample = {
  url: photo.src,
  name: $("#filename").textContent,
  bytes: 540228,
  width: 1800,
  height: 1200,
};
let current = sample;
let pending;
let dragging = 0;

refract(document.querySelectorAll(".glass"));
function revealFeedback() {
  // Never scroll a focused Remove button out of sight. The scrolling
  // region itself can stay focused as the explanation comes into view.
  if (document.activeElement === $("#remove")) return;
  const top = $("#instructions").getBoundingClientRect().top;
  facts.scrollTop += top - facts.getBoundingClientRect().top - 6;
}

// Long names and enlarged text can make the details independently scrollable.
const fit = new ResizeObserver(() => {
  const overflow = facts.scrollHeight > facts.clientHeight + 1;
  if (overflow) facts.tabIndex = 0;
  else facts.removeAttribute("tabindex");
  if (overflow && (pending || !$("#issue").hasAttribute("hidden"))) revealFeedback();
});
for (const node of [facts, $("#source"), $("#instructions")]) fit.observe(node);

function size(bytes) {
  if (bytes < 1000) return bytes + " B";
  if (bytes < 1_000_000) return Math.round(bytes / 1000) + " KB";
  return +(bytes / 1_000_000).toFixed(2) + " MB";
}

function describe(message = "", error = false) {
  $("#feedback").textContent = message || "Drop or paste one image";
  $("#issue").toggleAttribute("hidden", !error);
  $("#announcement").textContent = message;
  if (message) revealFeedback();
  else facts.scrollTop = 0;
}

function actions() {
  $("#sample").hidden = !!current || !!pending;
  stop.hidden = !pending;
  browse.setAttribute("aria-busy", !!pending);
  browse.setAttribute("aria-disabled", !!pending);
  expand.setAttribute("aria-disabled", !!pending);
  progress.hidden = !pending;
}

function release(item) {
  if (item && item !== sample) URL.revokeObjectURL(item.url);
}

function display(item) {
  settle();
  const previous = current;
  current = item;
  $("#source").hidden = $("#preview-area").hidden = !item;
  if (item) {
    photo.src = item.url;
    photo.alt = item.name;
    $("#filename").textContent = item.name;
    $("#meta").textContent = item.width + " × " + item.height + " px · " + size(item.bytes);
  } else {
    photo.removeAttribute("src");
    $("#filename").textContent = $("#meta").textContent = "";
  }
  if (previous !== item) release(previous);
  actions();
}
display(sample);

function stopReading() {
  if (!pending) return;
  // Invalidate before aborting. Decoding may outlive the native read.
  const job = pending;
  pending = null;
  job.reader.abort();
  job.image?.removeAttribute("src");
  if (job.url) release(job);
  if (document.activeElement === stop) browse.focus();
  actions();
}

function cancel() {
  stopReading();
  describe("Stopped reading the image.");
}
stop.onclick = cancel;
$("#remove").onclick = () => {
  stopReading();
  browse.focus();
  display(null);
  describe();
  $("#announcement").textContent = "Image removed.";
};
$("#sample").onclick = () => {
  browse.focus();
  display(sample);
  describe();
  $("#announcement").textContent = "Sample image restored.";
};

function format(buffer) {
  // The chooser's accept list is only a hint. Decode the detected raster
  // type before switching either the preview or its metadata.
  const bytes = new Uint8Array(buffer);
  const at = (offset, ...values) => values.every((v, i) => bytes[offset + i] === v);
  if (at(0, 255, 216, 255)) return "image/jpeg";
  if (at(0, 137, 80, 78, 71, 13, 10, 26, 10)) return "image/png";
  if (at(0, 82, 73, 70, 70) && at(8, 87, 69, 66, 80)) return "image/webp";
  return null;
}

function reject(message) {
  stopReading();
  describe(message, true);
}

function select(files) {
  if (dialog.open) return;
  stopReading();
  if (files.length !== 1) return reject("Choose one image at a time.");
  const source = files[0];
  if (!source.size) return reject("This file is empty. Choose another.");
  if (source.size > 12_000_000) return reject("Image exceeds 12 MB.");

  const reader = new FileReader();
  const job = { reader };
  pending = job;
  describe("Reading image…");
  progress.max = source.size;
  progress.value = 0;
  actions();
  function measured(amount) {
    progress.value = amount;
    const count = amount.toLocaleString() + " of " + source.size.toLocaleString() + " bytes";
    progress.setAttribute("aria-valuetext", count);
    $("#feedback").textContent = count;
  }
  measured(0);
  reader.onprogress = (event) => {
    if (pending === job) measured(event.loaded);
  };
  reader.onerror = () => {
    if (pending === job) reject("Couldn’t read this file. Choose it again.");
  };
  reader.onload = async () => {
    if (job !== pending) return;
    const type = format(reader.result);
    if (!type) {
      const prefix = new Uint8Array(reader.result, 0, Math.min(4, source.size));
      return reject(
        String.fromCharCode(...prefix) === "%PDF"
          ? "PDF isn’t supported."
          : "Unsupported file type.",
      );
    }
    // The file size says nothing about the work still needed to decode it.
    progress.hidden = true;
    describe("Checking image…");
    try {
      job.url = URL.createObjectURL(new Blob([reader.result], { type }));
      job.image = new Image();
      job.image.src = job.url;
      await job.image.decode();
    } catch {
      if (pending === job) reject("Damaged image. Choose another.");
      return;
    }
    if (pending !== job) return;
    pending = null;
    if (document.activeElement === stop) browse.focus();
    display({
      url: job.url,
      name: source.name,
      bytes: source.size,
      width: job.image.naturalWidth,
      height: job.image.naturalHeight,
    });
    describe();
    $("#announcement").textContent = source.name + " selected.";
    if (!immediate.matches) photo.setAttribute("data-arrived", "");
  };
  reader.readAsArrayBuffer(source);
}

browse.onclick = () => {
  if (!pending) file.click();
};
file.onchange = () => {
  const files = Array.from(file.files);
  file.value = "";
  if (files.length) select(files);
};
document.addEventListener("paste", (event) => {
  if (dialog.open || event.target.closest?.("input, textarea, [contenteditable]")) return;
  const files = event.clipboardData?.files;
  if (!files?.length) return;
  event.preventDefault();
  select(files);
});

function endDrag() {
  dragging = 0;
  target.removeAttribute("data-over");
}
function isFile(event) {
  return event.dataTransfer.types.includes("Files");
}
document.addEventListener("dragenter", (event) => {
  if (!isFile(event) || dialog.open || !target.contains(event.target)) return;
  dragging++;
  target.setAttribute("data-over", "");
});
document.addEventListener("dragleave", (event) => {
  if (dragging && target.contains(event.target) && --dragging === 0) endDrag();
});
document.addEventListener("dragover", (event) => {
  if (!isFile(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = !dialog.open && target.contains(event.target) ? "copy" : "none";
});
document.addEventListener("drop", (event) => {
  endDrag();
  if (!isFile(event)) return;
  event.preventDefault();
  event.stopPropagation();
  if (target.contains(event.target)) select(event.dataTransfer.files);
});
document.addEventListener("dragend", endDrag);
window.addEventListener("blur", endDrag);
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || event.defaultPrevented || event.isComposing || event.repeat) return;
  if (!pending && !dragging) return;
  event.preventDefault();
  if (dragging) endDrag();
  else cancel();
});
window.addEventListener("pagehide", (event) => {
  if (pending) cancel();
  if (!event.persisted) release(current);
});

const motion = createPresenceMotion(dialog, "fade", () => {
  dialog.close();
  $("#full").removeAttribute("src");
  expand.focus({ preventScroll: true });
});
expand.onclick = () => {
  if (pending || !current || dialog.open) return;
  endDrag();
  $("#full").src = current.url;
  $("#full").alt = current.name;
  dialog.inert = false;
  dialog.showModal();
  motion.update(true);
};
dialog.oncancel = $("#close").onclick = (event) => {
  event.preventDefault();
  dialog.inert = true;
  motion.update(false);
};
dialog.onkeydown = (event) => {
  if (event.key === "Escape" && (event.repeat || event.isComposing)) event.preventDefault();
};
