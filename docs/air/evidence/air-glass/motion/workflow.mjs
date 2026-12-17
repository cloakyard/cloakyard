import { createPresenceMotion } from "../../../../../design/air/presence.mjs";
import { refract } from "./refraction.mjs";

const $ = (selector) => document.querySelector(selector);
const flow = document.body.dataset.flow;
const study = $(".flow");
study.append($("#" + flow).content.cloneNode(true));
document.title = "Air Glass · " + $("#title").textContent;
function announce(text) {
  $('[role="status"]').textContent = text;
}

function writing() {
  const copy = $("#copy"),
    edit = $("#editLink"),
    form = $("#linkForm"),
    address = $("#address");
  const original = copy.textContent.trim();
  copy.textContent = original;
  let selection, saved;
  const history = [];
  // Keep offsets in the document, independent of focus and of the link wrapper.
  function remember() {
    const sel = getSelection();
    if (
      !sel.rangeCount ||
      sel.isCollapsed ||
      !copy.contains(sel.anchorNode) ||
      !copy.contains(sel.focusNode)
    )
      return;
    const r = sel.getRangeAt(0);
    const prefix = r.cloneRange();
    prefix.selectNodeContents(copy);
    prefix.setEnd(r.startContainer, r.startOffset);
    selection = [prefix.toString().length, r.toString().length];
  }
  document.addEventListener("selectionchange", () => {
    if (form.hidden) remember();
  });
  function restore() {
    form.hidden = true;
    $("#formatting").hidden = false;
    copy.focus();
    const [start, length] = selection;
    const range = document.createRange();
    const text = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    let offset = 0;
    for (let node = text.nextNode(); node; node = text.nextNode()) {
      const end = offset + node.length;
      if (start >= offset && start < end) range.setStart(node, start - offset);
      if (start + length <= end) {
        range.setEnd(node, start + length - offset);
        break;
      }
      offset = end;
    }
    getSelection().removeAllRanges();
    getSelection().addRange(range);
  }
  function render() {
    copy.textContent = original;
    if (saved) {
      const [start, length] = saved.region;
      const a = document.createElement("a");
      a.textContent = original.slice(start, start + length);
      a.href = saved.url;
      a.onclick = (e) => {
        e.preventDefault();
        edit.click();
      };
      copy.replaceChildren(original.slice(0, start), a, original.slice(start + length));
    }
    edit.textContent = saved ? "Edit link" : "Add link";
    $("#undo").disabled = !history.length;
  }
  edit.onpointerdown = remember;
  edit.onclick = () => {
    selection ??= [original.indexOf("Alpine Lake"), "Alpine Lake".length];
    $("#formatting").hidden = true;
    form.hidden = false;
    address.setCustomValidity("");
    address.value = saved?.url || "";
    announce("Link to “" + original.slice(selection[0], selection[0] + selection[1]) + "”");
    address.focus();
  };
  function cancel() {
    restore();
    announce("Selection restored. No changes made.");
  }
  $("#cancel").onclick = cancel;
  address.oninput = () => address.setCustomValidity("");
  form.onkeydown = (e) => {
    if (e.target === address && e.key === "Enter" && !e.isComposing && e.keyCode !== 229) {
      e.preventDefault();
      $("#addLink").click();
      return;
    }
    if (e.key !== "Escape" || e.isComposing || e.keyCode === 229) return;
    e.preventDefault();
    if (!e.repeat) cancel();
  };
  $("#addLink").onclick = (e) => {
    e.preventDefault();
    if (!/^https?:\/\//i.test(address.value) || !URL.canParse(address.value)) {
      address.setCustomValidity("Use an http or https address.");
      address.reportValidity();
      return;
    }
    history.push(saved);
    saved = { region: selection, url: address.value };
    render();
    restore();
    announce("Link applied.");
  };
  $("#undo").onclick = () => {
    saved = history.pop();
    render();
    restore();
    announce("Link change undone.");
  };
}

function drawing() {
  const ink = $("#ink"),
    undo = $("#undo"),
    clear = $("#erase"),
    download = $("#download");
  const history = [];
  let pointer, last;
  function controls() {
    undo.disabled = !history.length;
    clear.disabled = download.disabled = !ink.childElementCount;
  }
  function segment(a, b) {
    const line = document.createElementNS(ink.namespaceURI, "path");
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "#153d75");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("stroke-width", b.width);
    line.setAttribute("d", "M" + a.x + " " + a.y + "L" + b.x + " " + b.y);
    ink.append(line);
  }
  const sample = document.createElementNS(ink.namespaceURI, "path");
  sample.setAttribute(
    "d",
    "M45 98Q120 -30 99 60T90 90Q112 67 108 82T125 81Q129 72 131 82T152 80Q163 65 159 81T181 79C208 50 211 74 180 83Q176 95 215 80T269 77M72 109Q180 93 242 97",
  );
  sample.setAttribute("stroke", "#153d75");
  sample.setAttribute("stroke-width", "3");
  sample.setAttribute("stroke-linecap", "round");
  sample.setAttribute("fill", "none");
  ink.append(sample);
  function append(e) {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(ink.getScreenCTM().inverse());
    const next = {
      x: point.x.toFixed(2),
      y: point.y.toFixed(2),
      width: e.pointerType === "pen" ? 1 + 4 * e.pressure : 3,
    };
    segment(last ?? next, next);
    last = next;
  }
  ink.onpointerdown = (e) => {
    if (pointer != null || e.button !== 0) return;
    pointer = e.pointerId;
    ink.setPointerCapture(pointer);
    history.push([...ink.children]);
    append(e);
  };
  ink.onpointermove = (e) => {
    if (pointer !== e.pointerId) return;
    const events = e.getCoalescedEvents?.();
    for (const item of events?.length ? events : [e]) append(item);
  };
  function end(e) {
    if (e.pointerId !== pointer) return;
    if (e.type !== "pointerup") ink.replaceChildren(...history.pop());
    pointer = last = undefined;
    controls();
  }
  ink.onpointercancel = ink.onlostpointercapture = ink.onpointerup = end;
  clear.onclick = () => {
    if (pointer != null) return;
    history.push([...ink.children]);
    ink.replaceChildren();
    controls();
    undo.focus();
    announce("Signature cleared.");
  };
  undo.onclick = () => {
    if (pointer != null || !history.length) return;
    ink.replaceChildren(...history.pop());
    controls();
    if (undo.disabled) clear.focus();
    announce("Last change undone.");
  };
  download.onclick = () => {
    if (pointer != null) return;
    const output = ink.cloneNode(true);
    for (const name of ["id", "aria-label", "role"]) output.removeAttribute(name);
    const bytes = new XMLSerializer().serializeToString(output);
    const url = URL.createObjectURL(new Blob([bytes], { type: "image/svg+xml" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "signature.svg";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
}

function search() {
  const catalog = [
    ["Atlas", "#3366b8"],
    ["Cedar", "#237567"],
    ["Sierra", "#a55537"],
  ];
  const input = $("#query"),
    list = $("#templates"),
    apply = $("#applyTemplate");
  let active = "Atlas",
    pending;
  function select(name) {
    active = name;
    for (const el of list.children) el.ariaPressed = String(el.textContent === active);
    apply.disabled = !name || name === $("#chosen").textContent;
  }
  function populate() {
    const query = input.value.trim().toLowerCase();
    const found = catalog.filter(([name]) => name.toLowerCase().includes(query));
    list.replaceChildren();
    for (const [name, swatch] of found) {
      const item = document.createElement("button");
      const preview = document.createElement("i");
      preview.style.setProperty("--swatch", swatch);
      item.append(preview, name);
      item.onclick = () => select(name);
      list.append(item);
    }
    select(found.find(([n]) => n === active)?.[0] ?? found[0]?.[0]);
    list.ariaBusy = "false";
    announce(
      found.length
        ? found.length + (found.length === 1 ? " template" : " templates")
        : "No matches. Try another name or clear the search.",
    );
  }
  input.oninput = () => {
    clearTimeout(pending);
    $("#clear").hidden = !input.value;
    list.ariaBusy = "true";
    list.replaceChildren();
    apply.disabled = true;
    announce("Searching…");
    if (!input.value) populate();
    else pending = setTimeout(populate, 240);
  };
  function clear() {
    input.value = "";
    input.oninput();
    input.focus();
  }
  $("#clear").onclick = clear;
  input.onkeydown = (e) => {
    if (e.key === "Escape" && input.value && !e.isComposing) {
      e.preventDefault();
      clear();
    }
  };
  apply.onclick = () => {
    $("#chosen").textContent = active;
    select(active);
    list.querySelector('[aria-pressed="true"]').focus();
    announce(active + " applied.");
  };
  populate();
}

// All state lives in this one review document. No network, storage or worker.
function privacy() {
  const consent = $("#consent"),
    back = $("#reconsider"),
    accept = $("#accept");
  const intro = consent.querySelector("p"),
    title = consent.querySelector("h2");
  let pending,
    failed = false;
  $("#decline").onclick = () => {
    clearTimeout(pending);
    accept.disabled = false;
    consent.hidden = true;
    back.hidden = false;
    $("#draft").focus();
    announce("Editing locally. Nothing downloaded.");
  };
  back.onclick = () => {
    consent.hidden = false;
    back.hidden = true;
    title.focus();
    announce("");
  };
  accept.onclick = () => {
    accept.disabled = true;
    announce("Simulating download…");
    pending = setTimeout(() => {
      accept.disabled = false;
      if (!failed) {
        failed = true;
        title.textContent = "Download failed";
        intro.textContent =
          "Your caption is safe. Try the simulated 42 MB download again or continue without it.";
        accept.textContent = "Retry";
        announce("Download failed. Your photo is still available.");
        accept.focus();
      } else {
        consent.hidden = true;
        announce("Sample model ready. No files were transferred.");
        $("#draft").focus();
      }
    }, 380);
  };
}
function update() {
  const draft = $("#draft"),
    save = $("#save"),
    note = $("#upgrade"),
    back = $("#reviewUpdate");
  const apply = $("#updateNow"),
    detail = $("#explain"),
    ready = detail.textContent;
  // Leave the editor available on arrival. Only a request to review opens a dialog.
  document.body.append(note);
  let saved = draft.value;
  let accepted = false;
  const surface = note.querySelector("[data-air-surface]");
  const show = createPresenceMotion(note, "dialog", () => {
    note.close();
    if (accepted) {
      back.hidden = true;
      draft.focus();
      announce("Sample reopened with your saved entry.");
    } else {
      announce("Update deferred.");
    }
  });
  function reflect() {
    const dirty = saved !== draft.value;
    $("#saved").textContent = dirty ? "Unsaved changes" : "Saved";
    detail.textContent = dirty ? "Close this dialog and save your entry before updating." : ready;
    apply.disabled = dirty;
    save.disabled = !dirty;
  }
  draft.oninput = () => {
    reflect();
    announce("");
  };
  save.onclick = () => {
    saved = draft.value;
    reflect();
    announce("Saved for this session.");
    (back.hidden ? draft : back).focus();
  };
  function finish(update) {
    if (!note.open || surface.inert || (update && saved !== draft.value)) return;
    accepted = update;
    surface.inert = true;
    show.update(false);
  }
  back.onclick = () => {
    announce("");
    surface.inert = false;
    note.removeAttribute("data-air-presence");
    note.showModal();
    surface.scrollTop = 0;
    show.update(true);
  };
  note.oncancel = (event) => {
    event.preventDefault();
    finish(false);
  };
  note.onkeydown = (event) => {
    if (event.key === "Escape" && (event.repeat || event.isComposing || event.keyCode === 229))
      event.preventDefault();
  };
  $("#later").onclick = note.querySelector("[data-air-backdrop]").onclick = () => finish(false);
  apply.onclick = () => finish(true);
}
const examples = { writing, drawing, search, privacy, update };
examples[flow]();
refract([study]);
