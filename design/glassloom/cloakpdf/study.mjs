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
  catalog,
  workspace,
  bindRanges,
} from "../shared/web.mjs";

let page = 0,
  grid = false,
  scale = 1,
  tool = "annotate-pdf",
  mode = "Pen",
  color = "#2e72ec",
  weight = 4;
const swatches = [
  ["Blue", "#2e72ec"],
  ["Coral", "#f66454"],
  ["Gold", "#ffbc36"],
  ["Green", "#30c89a"],
  ["Black", "#13191f"],
  ["White", "#fff"],
];
const kinds = [
  ["Select", "MousePointer2"],
  ["Pen", "PenLine"],
  ["Highlight", "Highlighter"],
  ["Line", "Minus"],
  ["Arrow", "MoveUpRight"],
  ["Rectangle", "Square"],
  ["Oval", "Circle"],
  ["Text", "Type"],
  ["Link", "Link2"],
];
const pages = [
  ["coast", "Waterlines", "Evening light on the Atlantic coast."],
  ["river", "River valley", "A river winds between volcanic ridges."],
];
const marks = [],
  redo = [];
let dispose, stroke;
const paper = ([key, title, caption], index) =>
  '<article class="paper" aria-label="Page ' +
  (index + 1) +
  '"><div class="page-label">Field notes &nbsp; / &nbsp; Photography <span>0' +
  (index + 1) +
  ' &nbsp; / &nbsp; 02</span></div><img src="' +
  data[key] +
  '" alt="' +
  caption +
  '" draggable="false"><div class="caption"><em>' +
  title +
  "</em><span>0" +
  (index + 1) +
  " &nbsp; " +
  caption +
  '</span></div><svg aria-label="Page annotations" class="ink" viewBox="0 0 940 630"></svg></article>';

ui.innerHTML =
  '<header><div class="pane pill">' +
  brand("Waterlines.pdf") +
  '</div><div class="pane pill pager center phone">' +
  btn("prev", "Previous page", "ChevronLeft") +
  btn("go", "Go to page", "", "1 / 2") +
  btn("next", "Next page", "ChevronRight") +
  '</div><div class="pane pill">' +
  btn("undo", "Undo", "Undo2") +
  btn("redo", "Redo", "Redo2", "", "desk") +
  exportButton() +
  "</div></header>" +
  '<div id="rail"></div><section class="stage" aria-label="PDF viewer"><div class="viewport"><div class="pagewrap">' +
  pages.map(paper).join("") +
  '</div><div class="pagewrap tiles">' +
  pages.map(paper).join("") +
  '</div></div><div class="pane pill zoom">' +
  '<div class="desk page-turn">' +
  btn("prev", "Previous page", "ChevronLeft") +
  btn("go", "Go to page", "", "1 / 2") +
  btn("next", "Next page", "ChevronRight") +
  '<i class="divider"></i></div>' +
  btn("out", "Zoom out", "Minus") +
  btn("fit", "Fit page", "", "Fit") +
  btn("in", "Zoom in", "Plus") +
  '<i class="divider"></i>' +
  btn("full", "Toggle focus view", "Maximize") +
  '</div><button id="pending" data-action="review" hidden></button></section><aside class="pane inspector" aria-label="Edit page"></aside>';
const views = destinations(
  [
    ["page", "Page", "FileText", $(".pagewrap")],
    ["grid", "Grid", "Grid2x2", $(".tiles")],
  ],
  (i) => showGrid(Boolean(i)),
);
const panel = $("aside");
const counter = () => marks.filter((x) => x.redact).length;
const nav = catalog(tool, choose);
const refresh = workspace(
  act,
  null,
  btn("info", "Document info", "FileText", "Waterlines.pdf", "row"),
);
function choose(id) {
  if (id === "organize-pages") {
    showGrid(true);
    return;
  }
  if (!["annotate-pdf", "redact-pdf"].includes(id)) {
    dialog(
      tools(id).label,
      "<p>Available in the full editor. This study covers annotation, page navigation and pending redaction marks.</p>" +
        btn("close", "Back to document", "", "Back to document", "primary"),
    );
    return;
  }
  if (grid) showGrid(false);
  tool = id;
  ui.classList.remove("focus");
  render();
}
function render() {
  dispose?.();
  const redact = tool === "redact-pdf";
  const modes = kinds.map(([name, glyph]) => btn("kind-" + name, name, glyph, name)).join("");
  const colors = swatches
    .map(
      ([name, hex]) =>
        '<button data-action="color-' +
        hex +
        '" title="' +
        name +
        '" aria-label="' +
        name +
        '" aria-pressed="' +
        (color === hex) +
        '" style="--swatch:' +
        hex +
        '"><span></span></button>',
    )
    .join("");
  const options =
    '<div class="choices">' +
    modes +
    '</div><div class="options"><h3>Ink color</h3><div class="colors">' +
    colors +
    '</div><div class="weight"><div class="line"><label for="weight">Stroke width</label><output for="weight">' +
    weight +
    ' pt</output></div><input id="weight" type="range" min="1" max="16" step="1" value="' +
    weight +
    '"></div></div>';
  panel.innerHTML =
    head(tools(tool).label, btn("full", "Hide controls", "X")) +
    '<div class="body">' +
    (redact
      ? '<div class="redact-info">' +
        icon("ShieldAlert") +
        "<h3>Mark sensitive areas</h3><p>Drag a box on a page. Marks stay pending as you switch tools or pages.</p>" +
        btn("sample", "Add sample mark", "SquareDashed", "Add sample mark", "row") +
        "</div>"
      : options) +
    '</div><div class="actions"><span id="count"></span>' +
    btn("review", "Review marks", "", redact ? "Review" : "Review marks", "primary") +
    "</div>";
  if (!redact) {
    for (const n of all(".choices button"))
      n.setAttribute("aria-pressed", String(n.dataset.action === "kind-" + mode));
    const range = $("#weight");
    function showWeight() {
      weight = range.valueAsNumber;
      $("output").textContent = weight + " pt";
      range.style.setProperty("--fill", (100 * (weight - 1)) / 15 + "%");
    }
    range.addEventListener("input", showWeight);
    dispose = bindRanges(panel);
    showWeight();
  }
  nav.update(tool);
  update();
}
function showGrid(value) {
  grid = value;
  views.set(Number(grid));
  ui.classList.toggle("grid", grid);
  if (grid) ui.classList.remove("focus");
  scale = 1;
  update();
}
function shape(m) {
  const [[x, y]] = m.points,
    [a, b] = m.points.at(-1);
  const path = "M" + m.points.map((point) => point.join(" ")).join(" L");
  const pen =
    'stroke="' +
    m.color +
    '" stroke-width="' +
    m.weight +
    '" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  if (m.mode === "Rectangle" || m.redact)
    return (
      '<rect x="' +
      Math.min(x, a) +
      '" y="' +
      Math.min(y, b) +
      '" width="' +
      Math.abs(a - x) +
      '" height="' +
      Math.abs(b - y) +
      '" ' +
      (m.redact ? 'fill="#111" stroke="#ffb959" stroke-dasharray="6 4" stroke-width="2"' : pen) +
      "/>"
    );
  if (m.mode === "Oval")
    return (
      '<ellipse cx="' +
      (a + x) / 2 +
      '" cy="' +
      (b + y) / 2 +
      '" rx="' +
      Math.abs(a - x) / 2 +
      '" ry="' +
      Math.abs(b - y) / 2 +
      '" ' +
      pen +
      "/>"
    );
  if (m.mode === "Highlight")
    return (
      '<path d="' +
      path +
      '" fill="none" stroke="' +
      m.color +
      '" stroke-width="' +
      m.weight * 5 +
      '" opacity=".5"/>'
    );
  if (m.mode === "Line" || m.mode === "Arrow") {
    const angle = Math.atan2(b - y, a - x),
      d = 12 + m.weight;
    const tip = [-0.52, 0.52]
      .map(
        (theta) =>
          " M" +
          a +
          " " +
          b +
          " L" +
          (a - d * Math.cos(angle + theta)) +
          " " +
          (b - d * Math.sin(angle + theta)),
      )
      .join("");
    return (
      '<path d="M' +
      x +
      " " +
      y +
      " L" +
      a +
      " " +
      b +
      (m.mode === "Arrow" ? tip : "") +
      '" ' +
      pen +
      "/>"
    );
  }
  return '<path d="' + path + '" ' + pen + "/>";
}
function ink() {
  for (const [i, el] of all(".ink").entries())
    el.innerHTML = [...marks, stroke]
      .filter((m) => m?.page === i % pages.length)
      .map(shape)
      .join("");
}
function update() {
  const pending = counter();
  for (const [i, el] of all(".paper").entries()) {
    el.hidden = i < pages.length && i !== page;
    el.classList.toggle("selected", grid && i % pages.length === page);
    if (grid) {
      el.tabIndex = 0;
      el.setAttribute("role", "button");
    } else {
      el.removeAttribute("tabindex");
      el.removeAttribute("role");
    }
  }
  for (const n of all("[data-action=go] span")) n.textContent = page + 1 + " / 2";
  for (const n of all("[data-action=prev]")) n.disabled = !page;
  for (const n of all("[data-action=next]")) n.disabled = page === pages.length - 1;
  for (const el of all("[data-action=undo]")) el.disabled = !marks.length;
  $("[data-action=redo]").disabled = !redo.length;
  $("#pending").hidden = !pending;
  $("#pending").textContent = pending + " pending";
  $("#count").textContent = marks.length + " mark" + (marks.length === 1 ? "" : "s");
  $("[data-action=fit] span").textContent = scale === 1 ? "Fit" : Math.round(scale * 100) + "%";
  $(".pagewrap").style.setProperty("--scale", scale);
  $(".stage").classList.toggle("drawing", !grid && (tool === "redact-pdf" || mode !== "Select"));
  ink();
  refresh();
}
function act(id) {
  if (id.startsWith("kind-")) {
    const label = id.slice(5);
    if (["Text", "Link"].includes(label)) {
      status("Text and link entry are outside this sample.");
      return;
    }
    mode = label;
    render();
    return;
  }
  if (id.startsWith("color-")) {
    color = id.slice(6);
    render();
    return;
  }
  if (id === "prev" || id === "next") {
    page += id === "next" ? 1 : -1;
    scale = 1;
  }
  if (id === "go") {
    page = 1 - page;
    scale = 1;
  }
  if (id === "in" || id === "out")
    scale = Math.max(0.75, Math.min(2.5, scale + (id === "in" ? 0.25 : -0.25)));
  if (id === "fit") scale = 1;
  if (id === "full") {
    ui.classList.toggle("focus");
    scale = 1;
  }
  if (id === "redact-pdf" || id === "annotate-pdf") {
    choose(id);
    return;
  }
  if (id === "undo" && marks.length) redo.push(marks.pop());
  if (id === "redo" && redo.length) marks.push(redo.pop());
  if (id === "sample") {
    marks.push({
      page,
      redact: true,
      points: [
        [612, 566],
        [922, 612],
      ],
    });
    redo.length = 0;
  }
  if (id === "info" || id === "review" || id === "export") {
    const n = counter();
    dialog(
      id === "export" ? "Export PDF" : id === "info" ? "Document" : "Review marks",
      '<div class="row">' +
        icon("FileText") +
        ' Waterlines.pdf · 2 pages</div><hr><div class="line">Annotations<strong>' +
        (marks.length - n) +
        '</strong></div><hr><div class="line">Pending redactions<strong>' +
        n +
        "</strong></div><p>" +
        (n
          ? "Pending marks do not remove data. This study cannot produce a redacted file."
          : "This sample demonstrates page layout and mark review. File generation stays in CloakPDF.") +
        "</p>" +
        btn("close", "Return to document", "", "Return to document", "primary"),
    );
  }
  update();
}
for (const [i, el] of all(".paper").entries()) {
  const position = (e) => {
    const r = el.getBoundingClientRect();
    return [
      Math.round(940 * Math.max(0, Math.min(1, (e.clientX - r.left) / r.width))),
      Math.round(630 * Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))),
    ];
  };
  el.onclick = () => {
    if (grid) {
      page = i % pages.length;
      showGrid(false);
    }
  };
  el.onkeydown = (e) => {
    if (grid && ["Enter", " "].includes(e.key)) {
      e.preventDefault();
      el.click();
    }
  };
  el.onpointerdown = (e) => {
    if (!e.isPrimary || e.button || !$(".stage").classList.contains("drawing")) return;
    el.setPointerCapture(e.pointerId);
    stroke = {
      id: e.pointerId,
      mode,
      weight,
      color,
      page,
      redact: tool === "redact-pdf",
      points: [position(e)],
    };
  };
  el.onpointermove = (e) => {
    if (stroke?.id === e.pointerId) {
      stroke.points.push(position(e));
      ink();
    }
  };
  el.onpointerup = (e) => {
    if (stroke?.id !== e.pointerId) return;
    if (stroke.points.length > 1) {
      marks.push(stroke);
      redo.length = 0;
    }
    stroke = null;
    update();
  };
  el.onlostpointercapture = el.onpointercancel = (e) => {
    if (stroke?.id === e.pointerId) {
      stroke = null;
      ink();
    }
  };
}
render();
