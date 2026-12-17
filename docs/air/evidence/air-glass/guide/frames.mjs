// Inert illustrations, distinct from the working studies. All names and artwork are local.
export const icons = {
  eye: "M2 12Q12 -2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
  buttons: "M6 6h12a5 5 0 0 1 0 10H6a5 5 0 0 1 0-10ZM12 11l3 10 2-4 4-2Z",
  fields: "M5 4h14v3M5 7V4m7 0v16m-4 0h8",
  select: "M7 9l5-5 5 5M7 15l5 5 5-5",
  choices: "M4 4h16v16H4zM8 12l3 3 5-6",
  segments: "M6 5h12a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Zm3 0v14m6 0V5",
  switch: "M8 6h8a6 6 0 0 1 0 12H8A6 6 0 0 1 8 6Zm8 3a3 3 0 1 0 0 6 3 3 0 1 0 0-6Z",
  slider:
    "M3 7h5m6 0h7M3 17h9m6 0h3M14 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm4 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z",
  navigation: "M3 5h18v14H3zM9 5v14M6 9v.1M6 13v.1",
  dialogs: "M3 5h18v14H3zM3 10h18M6 7.5h1",
  popovers: "M4 4h16v13H11l-5 4v-4H4zM8 9h8M8 13h5",
  progress: "M12 3a9 9 0 1 0 9 9m-9-9v9h9m-5-8 1 1m3 3v.2",
  lists: "M12 3 2 8l10 5 10-5ZM2 12l10 5 10-5M2 16l10 5 10-5",
  upload: "M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5",
  folder: "M3 18V6a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18",
  writing: "M4 5h16M4 10h11M4 15h16M4 20h9",
  drawing: "M4 20l1-5L17 3l4 4L9 19ZM14 6l4 4M14 20h7",
  colour: "M12 2c-2 4-8 9-8 13a8 7 0 0 0 16 0c0-4-6-9-8-13ZM8 15q0 3 3 3",
  canvas: "M4 9V4h5M15 4h5v5M20 15v5h-5m-6 0H4v-5M9 9h6v6H9z",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6",
  privacy: "M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6",
  update: "M20 10a8 8 0 0 0-14-4L3 9m0-5v5h5m-4 5a8 8 0 0 0 14 4l3-3m0 5v-5h-5",
  reading: "M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1Zm0 0v14",
  close: "M5 5l14 14M5 19 19 5",
  tick: "m4 13 5 5L20 6",
  dash: "M5 12h14",
  back: "M15 6l-6 6 6 6",
  forward: "M9 6l6 6-6 6",
  down: "M6 9l6 6 6-6",
  up: "M6 15l6-6 6 6",
  light:
    "M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4",
  dark: "M21 14a9 9 0 1 1-11-11 8 8 0 0 0 11 11Z",
  open: "M5 19 19 5M7 5h12v12",
  issue: "M12 8v5m0 3v.1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
};
const glyph = (name) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${icons[name]}"/></svg>`;
const note = (text) => `<small>${text}</small>`;
const error = (text) => `<div class="issue">${glyph("issue")}<span>${text}</span></div>`;
const heading = (name, close = false) =>
  `<h2>${name}</h2>${close ? '<button class="face corner">' + glyph("close") + "</button>" : ""}`;
const pair = (a, b, quiet = false) =>
  `<div class="actions"><button class="face">${a}</button><button class="face ${quiet ? "" : "primary"}">${b}</button></div>`;
const well = (label, value, end = "", focused = false) =>
  `<div><div class="cap">${label}</div><div class="well ${focused ? "focused" : ""}"><span>${value}</span>${end}</div></div>`;
const row = (a, b = "", cl = "") => `<div class="item ${cl}"><span>${a}</span>${b}</div>`;
const picture = (name, info) => `<div class="photo"><i></i><div>${name}${note(info)}</div></div>`;
const option = (label, on = false, focus = false) =>
  row(label, on ? glyph("tick") : "", (on ? "chosen " : "") + (focus ? "outlined" : ""));
const layer = (name, selected = false, focus = false) =>
  row(name, glyph("eye"), "layer-row" + (selected ? " chosen" : "") + (focus ? " outlined" : ""));
const check = (label, state, reason = "") =>
  `<div class="check${reason ? " locked" : ""}"><span class="box ${state}">${state ? glyph(state) : ""}</span><span>${label}</span>${reason ? note(reason) : ""}</div>`;
const tabs = (names, active, mark = active) =>
  `<div class="mini-tabs segments">${names.map((name, i) => `<span>${i === active ? '<i class="selection"></i>' : ""}${i === mark ? '<i class="selection-mark"></i>' : ""}${name}</span>`).join("")}</div>`;
// Use the editor's precision entry, unit, signed rail and thumb. The
// illustrated 2.5 draft never advances the last valid −0.6 EV setting.
const exposure = (s) =>
  `<div class="control">
    <div class="row"><label>Exposure</label>
      <span class="reading"><input type="number" readonly step="0.1" value="${s === 1 ? "2.5" : "-0.6"}" class="${s ? "focused" : ""}"><span class="unit">EV</span></span>
    </div>
    <div class="range"><span class="rail signed" style="--p:35%;--zero:50%"><span class="knob"></span></span></div>
  </div>`;
const paper = (text) => `<div class="paper">${text}</div>`;
const list = (items) => `<div class="flat-list">${items.join("")}</div>`;

export function frame(id, s) {
  const pick = (...values) => values[s];
  const file = picture("Alpine lake.jpg", "1800 × 1200 px");
  const example = (content, kind = "") => ({ content, kind });
  switch (id) {
    case "buttons":
      return example(
        heading("Export image", true) +
          file +
          pick(
            "",
            note("Preparing a local copy…"),
            error("Storage full. Free space to try again."),
          ) +
          pair(s === 1 ? "Stop" : "Options", pick("Download", "Preparing…", "Retry"), s === 1),
        "modal",
      );
    case "fields":
      return example(
        heading("Rename copy") +
          well("File name", s === 1 ? "Lake/2" : "Lake 2", note(".jpg"), s !== 2) +
          pick(
            note("Use a unique name."),
            error("Remove the slash from the name."),
            note("Read-only · Shared by the owner."),
          ),
      );
    case "select":
      return example(
        well("Format", s === 2 ? "WebP" : "JPEG", glyph(s === 1 ? "up" : "down"), s === 2) +
          (s === 1
            ? list([option("JPEG", true), option("WebP", false, true), option("PNG")])
            : note(s === 2 ? "WebP supports transparency." : "JPEG uses a solid background.")),
      );
    case "choices":
      return example(
        heading("Include in export") +
          check("All editable layers", pick("dash", "tick", "")) +
          "<hr>" +
          check("Sailboat", s === 2 ? "" : "tick") +
          check("Mountains", s === 1 ? "tick" : "") +
          check("Sky", "tick", "Locked"),
      );
    case "segments":
      return example(
        heading("Photo preset") +
          tabs(["Natural", "Vivid", "Warm"], s === 0 ? 1 : 2, s === 2 ? 2 : 1) +
          note(pick("Vivid selected", "Previewing Warm · Vivid selected", "Warm selected")),
      );
    case "switch":
      return example(
        heading("Playback") +
          `<button id="preview" aria-checked="${s === 1}">Auto preview<span class="track"><span class="knob"></span></span></button>` +
          pick(
            note("Preview changes as you edit."),
            note("Saving preference…"),
            error("Couldn’t save. Auto preview is off.") + row("Retry", glyph("update")),
          ),
      );
    case "slider":
      return example(
        heading("Light") +
          exposure(s) +
          (s === 1 ? error("Enter −2 to 2&nbsp;EV.") : note("Range −2 to 2&nbsp;EV")),
        "inspector",
      );
    case "navigation":
      return example(
        tabs(["Crop", s === 2 ? "Resize" : "Light", "More"], s === 2 ? 1 : 0) +
          (s === 1
            ? list([option("Rotate"), option("Resize", false, true)])
            : note(s === 2 ? "Resize · 1800 × 1200 px" : "Crop · Original ratio")),
      );
    case "dialogs":
      return s === 1
        ? example(
            heading("Discard changes?") +
              note("The new name for this copy will be lost.") +
              pair("Keep editing", "Discard", true),
            "modal solid destructive",
          )
        : example(
            heading("Edit copy", true) +
              well("File name", "Lake 2", note(".jpg")) +
              pair("Cancel", "Apply"),
            "modal" + (s === 2 ? " resumed" : ""),
          );
    case "popovers":
      return example(
        heading("Sailboat") +
          row("Layer options", glyph("down"), s === 2 ? "outlined" : "") +
          (s === 1
            ? list([option("Hide layer", false, true), row("Move up", note("At front"))])
            : ""),
      );
    case "progress":
      return example(
        heading(pick("Reading files", "Exporting files", "Export stopped")) +
          note(pick("Checking image sizes…", "3 of 5 complete", "3 files saved · 2 remaining")) +
          (s === 1 ? '<div class="bar-fill"></div>' : "") +
          `<div class="actions"><button class="face ${s === 2 ? "primary" : ""}">${s === 2 ? "Resume" : "Stop"}</button></div>`,
        "solid notice",
      );
    case "lists":
      return example(
        heading("Layers") +
          (s !== 1 ? layer("Sailboat", true, s === 2) : "") +
          layer("Mountains", s === 1, s === 1) +
          layer("Sky") +
          (s === 1 ? row("Sailboat removed", "Undo") : ""),
      );
    case "upload":
      return example(
        picture("Alpine lake.webp", "1800 × 1200 px · 540 KB") +
          `<div class="intake-help"><div>${s === 2 ? glyph("issue") : ""}${pick("Drop or paste one image", "Drop to replace", "PDF isn’t supported.")}</div>` +
          note("JPEG, PNG or WebP · Up to 12 MB") +
          `</div><div class="actions"><button class="face primary">${glyph("folder")}Browse images</button></div>`,
        "solid intake",
      );
    case "writing":
      return example(
        heading("Introduction") +
          paper("A quiet <mark>alpine lake</mark> at dawn.") +
          (s === 1
            ? well("Link address", "https://", "", true) + pair("Cancel", "Insert")
            : row("Add link", glyph("open"), s === 2 ? "outlined" : "")),
        "solid",
      );
    case "drawing":
      return example(
        heading("Signature") +
          paper(
            `<svg class="ink" viewBox="0 0 200 60">${s === 1 ? "" : '<path d="M20 49Q48 -8 53 12Q58 34 25 39Q31 47 52 32C87 8 21 65 77 30Q69 52 90 34C115 12 42 65 180 28M57 51Q140 31 179 44"/>'}</svg>`,
          ) +
          row(s === 1 ? "Undo clear" : "Clear", glyph(s === 1 ? "update" : "close")),
      );
    case "colour": {
      const ink = s === 2 ? "#207461" : "#3058AD";
      const value = `<i class="swatch"></i>${s === 1 ? "#20" : ink}`;
      return example(
        heading("Stroke colour") +
          `<div style="--ink:${ink}"><div class="cap">Opacity${note("75%")}</div>
            <div class="range"><span class="rail" style="--p:75%"><span class="knob"></span></span></div>
            ${well("Hex colour", value, "", s === 1)}</div>` +
          (s === 1 ? note("Use six hex digits, such as #3058AD.") : ""),
        "solid colour",
      );
    }
    case "canvas":
      return example(
        tabs(["Fit", "150%", "Compare"], s, s === 0 ? 0 : 1) +
          note(pick("Full image", "Zoomed to 150%", "Showing original · 150%")),
      );
    case "search":
      return example(
        well(
          "Find template",
          pick("Mo", "Mox", "Search"),
          glyph(s === 2 ? "search" : "close"),
          true,
        ) +
          (s === 1
            ? note("No matches. Clear the search to see all.")
            : list([
                option("Modern", true),
                row("Mono", "", s === 0 ? "active-result" : ""),
                s === 2 ? option("Classic") : "",
              ])),
        "solid",
      );
    case "privacy":
      return example(
        heading(pick("Download model?", "Local editing", "Download paused")) +
          note(
            pick(
              "120 MB · Optional. Your photos stay on this device.",
              "You can download the model later.",
              "Connection lost. Your photo is still here.",
            ),
          ) +
          pair(s === 0 ? "Skip" : "Keep editing", s === 2 ? "Retry" : "Download"),
        "solid",
      );
    case "update":
      return example(
        heading("Update available", true) +
          note(
            pick(
              "A new version is available.",
              "Save your draft before restarting.",
              "Draft saved. You can restart now.",
            ),
          ) +
          `<div class="actions"><button class="face ${s === 1 ? "" : "primary"}"${s === 1 ? " disabled" : ""}>Update and reload</button></div>`,
        "modal solid",
      );
    case "reading":
      return example(
        heading("Help") +
          row("Where are my files?", glyph(s === 1 ? "up" : "down"), s === 2 ? "outlined" : "") +
          (s === 1 ? "<div>Files stay on this device. <u>Read the privacy guide</u></div>" : ""),
        "solid",
      );
    default:
      throw Error("Unknown component " + id);
  }
}
