import { destinations } from "../shared/tabs.mjs";
import {
  data,
  $,
  all,
  ui,
  icon,
  btn,
  brand,
  exportButton,
  head,
  tools,
  status,
  dialog,
  close,
  bindRanges,
  catalog,
  workspace,
} from "../shared/web.mjs";
const adjustments = [
  ["Exposure", -3, 3, 0.1, 0.2, "EV"],
  ["Contrast", -100, 100, 1, 8],
  ["Highlights", -100, 100, 1, -12],
  ["Shadows", -100, 100, 1, 6],
  ["Whites", -100, 100, 1, 2],
  ["Blacks", -100, 100, 1, -5],
  ["Saturation", -100, 100, 1, 5],
];
const values = adjustments.map((row) => row[4]);
let start = [...values],
  tool = "adjust",
  mode = 0,
  fit = false,
  zoom = 1,
  original = false,
  dispose,
  active = 0;
let history = [],
  future = [];
const photo = new Image();
photo.src = data.river;
ui.innerHTML =
  '<header><div class="pane pill">' +
  brand() +
  '<span class="phone file">river.jpg</span></div>' +
  '<div class="pane pill">' +
  btn("undo", "Undo", "Undo2") +
  btn("redo", "Redo", "Redo2") +
  btn("original", "Compare original", "Split", "", "desk") +
  exportButton() +
  "</div></header>" +
  '<div id="rail"></div><section class="stage" aria-label="Image preview"><div id="framed"></div><div class="pane pill mobview">' +
  btn("minus", "Zoom out", "Minus") +
  btn("fit", "Fit photo", "Maximize") +
  btn("plus", "Zoom in", "Plus") +
  '<i class="divider"></i>' +
  btn("original", "Compare original", "Split") +
  '</div></section><aside class="inspector pane" aria-label="Image adjustments"></aside>' +
  '<footer><div class="pane pill desk source"><img src="' +
  data.river +
  '" alt=""><div>River valley<small>1672 × 941</small></div>' +
  btn("info", "Image details", "ChevronRight") +
  "</div>" +
  '<div class="pane pill center desk zoom">' +
  btn("minus", "Zoom out", "Minus") +
  btn("zoom", "Switch fit and fill", "", "Fill") +
  btn("plus", "Zoom in", "Plus") +
  '<i class="divider"></i>' +
  btn("fit", "Fit photo", "Maximize") +
  btn("hide", "Toggle inspector", "PanelRight") +
  "</div>" +
  "</footer>" +
  '<section class="batch" hidden><div class="queue"><div class="line"><h2>Batch</h2><small>2 images</small></div><div class="photos">' +
  ["river", "coast"]
    .map(
      (key) =>
        '<figure><img alt="" src="' +
        data[key] +
        '"><figcaption>' +
        key +
        ".jpg</figcaption></figure>",
    )
    .join("") +
  '</div></div><aside class="recipe">' +
  head("Recipe") +
  '<div class="body">' +
  ["Resize", "Adjust", "Strip metadata", "Convert to JPEG"]
    .map((label, i) =>
      btn(
        "step" + i,
        label,
        ["Scaling", "SlidersHorizontal", "ShieldCheck", "Image"][i],
        label,
        "row",
      ),
    )
    .join("") +
  '</div><div class="actions">' +
  btn("single", "Single photo", "ArrowLeft", "Single photo") +
  btn("batchReview", "Review batch", "", "Review", "primary") +
  "</div></aside></section>";
const inspector = $("aside.inspector");
const nav = catalog(tool, choose);
const modes = destinations(
  [
    ["photo", "Photo", "Image", $(".stage")],
    ["batch", "Batch", "Layers", $(".batch")],
  ],
  switchMode,
);
function switchMode(i) {
  mode = i;
  modes.set(i);
  ui.classList.toggle("batching", !!mode);
  for (const n of all(
    "header [data-action=undo],header [data-action=redo], header [data-action=original]",
  ))
    n.hidden = !!mode;
  $(".batch").hidden = !mode;
  refresh();
}
const row = (label, i) =>
  '<div class="adjust-row" data-index="' +
  i +
  '"><div class="line"><label for="r' +
  i +
  '">' +
  label +
  '</label><div class="numeric"><input aria-label="' +
  label +
  ' value" type="number" required min="' +
  adjustments[i][1] +
  '" max="' +
  adjustments[i][2] +
  '" step="' +
  adjustments[i][3] +
  '" value="' +
  values[i] +
  '">' +
  (adjustments[i][5] || "") +
  '</div></div><input id="r' +
  i +
  '" type="range" min="' +
  adjustments[i][1] +
  '" max="' +
  adjustments[i][2] +
  '" step="' +
  adjustments[i][3] +
  '" value="' +
  values[i] +
  '"></div>';
function render() {
  dispose?.();
  const item = tools(tool);
  const done =
    btn("cancel", "Cancel", "X", "", "phone") + btn("apply", "Apply", "Check", "", "phone confirm");
  let content;
  if (tool === "adjust") {
    content =
      '<div class="parameters" aria-label="Tonal controls">' +
      adjustments.map(([label], i) => btn("p" + i, label, "", label)).join("") +
      "</div>" +
      adjustments.map(([label], i) => row(label, i)).join("");
  } else if (tool === "crop") {
    content =
      '<h3>Aspect ratio</h3><div class="ratios">' +
      ["Original", "1:1", "4:5", "16:9"].map((x, i) => btn("ratio" + i, x, "", x)).join("") +
      "</div><p>Choose a frame to preview the crop.</p>";
  } else if (tool === "filter") {
    content =
      '<div class="previews">' +
      ["Original", "Warm", "Graphite", "Vivid"]
        .map(
          (n, i) =>
            '<button data-action="style' +
            i +
            '"><img src="' +
            data.river +
            '" alt="" style="filter:' +
            filters[i] +
            '">' +
            n +
            "</button>",
        )
        .join("") +
      "</div>";
  } else {
    content =
      "<p>" +
      item.label +
      " is in the full tool list. This design study includes working controls for Adjust, Crop &amp; rotate and Filters.</p>" +
      btn("adjust", "Show Adjust", "SlidersHorizontal", "Return to Adjust", "row");
  }
  inspector.innerHTML =
    head(
      item.label,
      "<div>" + btn("reset", "Reset tool", "RotateCcw", "", "desk") + done + "</div>",
    ) +
    '<div class="body">' +
    content +
    '</div><div class="actions desk">' +
    btn("cancel", "Cancel", "", "Cancel") +
    btn("apply", "Apply", "", "Apply", "primary") +
    "</div>";
  for (const el of all(".adjust-row")) {
    const i = Number(el.dataset.index),
      range = $("[type=range]", el),
      number = $("[type=number]", el);
    const fill = () =>
      range.style.setProperty(
        "--fill",
        (100 * (values[i] - Number(range.min))) / (Number(range.max) - Number(range.min)) + "%",
      );
    fill();
    for (const field of [range, number])
      field.addEventListener("input", () => {
        if (!field.validity.valid || field.value === "") return;
        values[i] = field.valueAsNumber;
        if (field === range) number.value = field.value;
        else range.value = field.value;
        fill();
        refresh();
      });
  }
  dispose = bindRanges(inspector);
  selectRow(active);
  all(".ratios button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === crop)));
  all(".previews button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === style)));
  nav.update(tool);
  sync();
}
function selectRow(index) {
  active = index;
  all(".parameters button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
  all(".adjust-row").forEach((el, i) => el.classList.toggle("current", i === index));
}
const filters = [
  "none",
  "sepia(.28) saturate(1.28)",
  "grayscale(1) contrast(1.15)",
  "saturate(1.65) contrast(1.06)",
];
let crop = 0,
  style = 0,
  previousCrop = 0,
  previousStyle = 0;
function paint(ctx, w, h, dark) {
  ctx.fillStyle = dark ? "#17212d" : "#e2e9ee";
  ctx.fillRect(0, 0, w, h);
  if (!photo.naturalWidth || mode) return true;
  if (matchMedia("(max-width:999px),(max-height:560px)").matches) {
    const wash = ctx.createLinearGradient(0, 0, w * 0.32, h);
    for (const [at, c] of dark
      ? [
          [0, "#6c514b"],
          [0.46, "#1b2636"],
          [1, "#16454d"],
        ]
      : [
          [0, "#f7dfcc"],
          [0.46, "#e6eef8"],
          [1, "#b0d7d8"],
        ])
      wash.addColorStop(at, c);
    ctx.fillStyle = wash;
    ctx.fillRect(0, 0, w, h);
  }
  const stage = $(".stage").getBoundingClientRect(),
    rect = $("#art").getBoundingClientRect();
  const framed =
    fit ||
    tool === "crop" ||
    crop !== 0 ||
    matchMedia("(max-width:999px),(max-height:560px)").matches;
  const pad = framed ? 12 : 0;
  const width = framed ? Math.max(1, stage.width - pad) : rect.width,
    height = framed ? Math.max(1, stage.height - pad) : rect.height;
  const aspect = original
    ? photo.naturalWidth / photo.naturalHeight
    : [photo.naturalWidth / photo.naturalHeight, 1, 0.8, 16 / 9][crop];
  const W = (framed ? Math.min(width, height * aspect) : Math.max(width, height * aspect)) * zoom,
    H = W / aspect;
  const x = (framed ? stage.x - rect.x + stage.width / 2 : width / 2) - W / 2;
  const y = (framed ? stage.y - rect.y + stage.height / 2 : height / 2) - H / 2;
  $(".mobview").hidden = tool === "crop" || crop !== 0;
  const box = $("#framed");
  box.hidden = tool !== "crop";
  Object.assign(box.style, {
    left: x + rect.x - stage.x + "px",
    top: y + rect.y - stage.y + "px",
    width: W + "px",
    height: H + "px",
  });
  const scale = Math.max(W / photo.naturalWidth, H / photo.naturalHeight);
  const dw = photo.naturalWidth * scale,
    dh = photo.naturalHeight * scale;
  ctx.save();
  ctx.scale(w / rect.width, h / rect.height);
  if (framed) {
    ctx.beginPath();
    ctx.rect(stage.x - rect.x, stage.y - rect.y, stage.width, stage.height);
    ctx.clip();
  }
  ctx.beginPath();
  ctx.rect(x, y, W, H);
  ctx.clip();
  if (!original) {
    const [ev, c, hi, sh, wh, bl, s] = values;
    ctx.filter =
      "brightness(" +
      (1 + ev * 0.16 + (hi + sh + wh + bl) * 0.001) +
      ") contrast(" +
      (1 + c * 0.004) +
      ") saturate(" +
      (1 + s * 0.008) +
      ") " +
      (filters[style] === "none" ? "" : filters[style]);
  }
  ctx.drawImage(photo, x + (W - dw) / 2, y + (H - dh) / 2, dw, dh);
  ctx.restore();
  $("[data-action=zoom] span").textContent =
    zoom !== 1 ? Math.round(zoom * 100) + "%" : framed ? "Fit" : "Fill";
  return true;
}
function snapshot() {
  return { v: [...values], crop, style };
}
function restore(s) {
  values.splice(0, values.length, ...s.v);
  crop = s.crop;
  style = s.style;
}
function baseline() {
  return { v: [...start], crop: previousCrop, style: previousStyle };
}
function remember() {
  start = [...values];
  previousCrop = crop;
  previousStyle = style;
}
function commit() {
  if (JSON.stringify(snapshot()) !== JSON.stringify(baseline())) {
    history.push(baseline());
    future = [];
    remember();
  }
}
function sync() {
  $("[data-action=undo]").disabled =
    history.length === 0 && JSON.stringify(snapshot()) === JSON.stringify(baseline());
  $("[data-action=redo]").disabled = !future.length;
  refresh();
}
function choose(id) {
  if (!["adjust", "crop", "filter"].includes(id)) {
    dialog(
      tools(id).label,
      "<p>This tool is outside the interactive sample. Try Adjust, Crop &amp; rotate or Filters.</p>" +
        btn("close", "Back to image", "", "Back to image", "primary"),
    );
    return;
  }
  if ($("input:invalid", inspector)) {
    $("input:invalid", inspector).reportValidity();
    return;
  }
  commit();
  tool = id;
  original = false;
  all("[data-action=original]").forEach((n) => n.setAttribute("aria-pressed", "false"));
  zoom = 1;
  ui.classList.remove("hidden-form");
  render();
}
function act(id) {
  if (id === "single" || id === "batch") {
    close();
    switchMode(Number(id === "batch"));
    return;
  }
  if (id.startsWith("step")) {
    status("Recipe steps are shown for layout review.");
    return;
  }
  if (id === "batchReview" || (id === "export" && mode)) {
    dialog(
      "Review batch",
      "<p>2 images · JPEG · Metadata removed</p><p>This sample stops before processing files.</p>" +
        btn("close", "Done", "", "Done", "primary"),
    );
    return;
  }
  if (["adjust", "crop", "filter"].includes(id)) {
    close();
    return choose(id);
  }
  if (/^p\d/.test(id)) return selectRow(Number(id[1]));
  if (id === "export" || id === "info") {
    dialog(
      id === "info" ? "River valley" : "Export image",
      '<img class="export-pic" src="' +
        data.river +
        '" alt="Source photo"><p>river.jpg · Source image · 1672 × 941</p><hr><div class="line">Format<strong>JPEG</strong></div><hr><div class="line">Strip metadata' +
        icon("ShieldCheck") +
        "</div><p>Layout preview only. The study does not write a file.</p>" +
        btn("close", "Return to photo", "", "Return to photo", "primary"),
    );
    return;
  }
  if (id === "original") {
    original = !original;
    all("[data-action=original]").forEach((n) => n.setAttribute("aria-pressed", String(original)));
    status(original ? "Original photograph" : "Edited photograph");
  } else if (id === "hide") {
    ui.classList.toggle("hidden-form");
  } else if (["minus", "plus", "zoom", "fit"].includes(id)) {
    if (id === "fit" || id === "zoom") {
      fit = id === "fit" || !fit;
      zoom = 1;
    } else zoom = Math.max(0.4, Math.min(3, zoom + (id === "plus" ? 0.1 : -0.1)));
  } else {
    if (id === "undo" || id === "redo") {
      commit();
      const [from, to] = id === "undo" ? [history, future] : [future, history];
      if (from.length) {
        to.push(snapshot());
        restore(from.pop());
        remember();
      }
    } else if (id === "apply") {
      const invalid = $("input:invalid", inspector);
      if (invalid) {
        invalid.reportValidity();
        return;
      }
      commit();
      status("Edits applied");
    } else if (id === "cancel") {
      restore(baseline());
      status("Changes discarded");
    } else if (id === "reset") {
      if (tool === "adjust") values.fill(0);
      if (tool === "filter") style = 0;
      if (tool === "crop") crop = 0;
    } else if (id.startsWith("ratio")) crop = Number(id.slice(-1));
    else if (id.startsWith("style")) style = Number(id.slice(-1));
    render();
  }
  sync();
}
// Keep GPU snapshots reusable across tool chrome changes and refresh only
// when the sample artwork, its framing or its visible edits have changed.
function photoKey() {
  if (mode) return "batch";
  const r = $(".stage").getBoundingClientRect();
  const art = $("#art").getBoundingClientRect();
  return [
    photo.naturalWidth,
    tool,
    fit,
    original,
    crop,
    style,
    zoom,
    ...values,
    r.x - art.x,
    r.y - art.y,
    r.width,
    r.height,
  ].join("/");
}
const refresh = workspace(
  act,
  paint,
  btn("single", "Single photo", "FileImage", "Single photo", "row") +
    btn("batch", "Batch", "Layers", "Batch", "row") +
    btn("filter", "Filters", "Blend", "Filters", "row"),
  photoKey,
);
photo.addEventListener("load", refresh);
inspector.addEventListener("input", sync);
render();
