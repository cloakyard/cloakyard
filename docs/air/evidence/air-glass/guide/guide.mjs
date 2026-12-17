const $ = (sel) => document.querySelector(sel);
const root = document.documentElement;
const tabsList = [...document.querySelectorAll("#states button")];
const labels = tabsList.map((tab) => tab.appendChild(el("span", "")));
const states = $("#states"),
  strip = $("#strip"),
  trial = $("#launch");
const library = $("#library"),
  drawer = $("#drawer"),
  drawerPanel = $("#drawer-panel"),
  browse = $("#browse"),
  demo = $("#demo"),
  search = $("#search");
const compact = matchMedia("(max-width: 799px), (max-width: 59rem)");
$(".skip").onclick = (event) => {
  event.preventDefault();
  $("#content").focus();
};
const scheme = matchMedia("(prefers-color-scheme: dark)");

const artworkNames = { review: "Alpine lake", layers: "Alpine postcard" };
const group = (i) =>
  i < 7 ? "Controls" : i < 11 ? "Navigation & feedback" : i < 18 ? "Workspace" : "App & site";
function el(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}
function grid(title, labels, rows, parent) {
  const box = el("div", "");
  box.className = "metrics";
  box.role = "region";
  box.tabIndex = 0;
  box.setAttribute("aria-label", title);
  const table = el("table", "");
  table.append(el("caption", title));
  const head = table.createTHead().insertRow();
  for (const label of labels) head.append(el("th", label));
  const body = table.createTBody();
  for (const values of rows) {
    const row = body.insertRow();
    values.forEach((value, index) =>
      row.append(el(index ? "td" : "th", value.replaceAll("`", ""))),
    );
  }
  box.append(table);
  parent.append(box);
}
grid(
  "Choose the first matching profile",
  ["Profile", "When to use it", "Example"],
  profiles,
  $("#dimensions"),
);
grid("Outer corners", ["Shape", "Radius (px)", "Use"], radii, $("#dimensions"));
grid(
  "Circular header actions · first matching row",
  ["Surface", "Gutter", "Radius", "Target", "Actions"],
  headers,
  $("#dimensions"),
);
grid(
  "One lens per surface",
  ["Surface", "Light", "Dark", "Colour source"],
  materials,
  $("#materials"),
);
grid(
  "Back to front within one stacking context",
  ["CSS token", "Level", "Role"],
  levels,
  $("#materials"),
);
grid(
  "When states overlap",
  ["Decision", "Behaviour", "Visible evidence"],
  priorities,
  $("#priorities"),
);
grid(
  "Visible size in CSS pixels",
  ["Part", "Small or short", "Compact", "Touch", "Pointer"],
  scale,
  $("#dimensions"),
);
grid(
  "Text roles at the default root size",
  ["Role", "rem", "Weight", "Leading", "Tracking (em)", "Usage"],
  type,
  $("#type"),
);
grid("Motion", ["Token", "Duration", "Use"], timing, $("#type"));
const index = $("#index");
let navGroup;
const links = components.map((c, i) => {
  if (!i || group(i - 1) !== group(i)) {
    navGroup = el("section", "");
    navGroup.append(el("h3", group(i)));
    index.append(navGroup);
  }
  const a = el("a", c.title);
  a.insertAdjacentHTML("afterbegin", glyph(c.id));
  a.href = "#" + c.id + "/1";
  a.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    const select = () => navigate(i, 0, true);
    if (drawer.open) closeIndex(select);
    else select();
  };
  navGroup.append(a);
  return a;
});
function filter() {
  $("#clear").hidden = !search.value;
  const words = search.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  links.forEach((a, i) => {
    const c = components[i];
    const terms = [c.title, c.family, c.id, c.shape, c.owner, ...c.examples.flat()]
      .join(" ")
      .toLowerCase();
    a.hidden = !words.every((w) => terms.includes(w));
    if (!a.hidden) count++;
  });
  for (const group of index.querySelectorAll("section"))
    group.hidden = !group.querySelector("a:not([hidden])");
  $("#no-results").hidden = count !== 0;
  index.style.removeProperty("padding-bottom");
  index.scrollTop = 0;
}
search.oninput = filter;
$("#clear").onclick = () => {
  search.value = "";
  filter();
  search.focus();
};
search.onkeydown = (e) => {
  if (e.isComposing || e.keyCode === 229) return;
  const first = index.querySelector("a:not([hidden])");
  if (e.key === "Enter") first?.click();
  if (e.key === "ArrowDown") {
    e.preventDefault();
    first?.focus();
  }
  if (e.key === "Escape" && search.value) {
    e.preventDefault();
    $("#clear").click();
  }
};
// The dialog owns the scrim until the final frame. Move the existing
// navigation between the sheet and sidebar so the query survives.
let motion, afterClose;
function finishIndex() {
  const action = afterClose;
  afterClose = null;
  motion?.destroy();
  motion = null;
  drawer.close();
  browse.setAttribute("aria-expanded", "false");
  if (action) action();
  else if (compact.matches) browse.focus({ preventScroll: true });
}
function closeIndex(action) {
  if (!drawer.open || drawerPanel.inert) return;
  afterClose = action;
  drawerPanel.inert = true;
  motion.update(false);
}
function fitIndex() {
  if (!drawer.open) return;
  const view = window.visualViewport;
  // Leave pinch zoom to the browser. Follow the usable space above
  // a software keyboard when it only resizes the visual viewport.
  const fit = view && view.scale === 1;
  drawer.style.setProperty("--visible-top", (fit ? view.offsetTop : 0) + "px");
  drawer.style.setProperty("--visible-height", fit ? view.height + "px" : "100dvh");
}
window.visualViewport?.addEventListener("resize", fitIndex);
window.visualViewport?.addEventListener("scroll", fitIndex);
function revealRow(row = index.querySelector("[aria-current]:not([hidden])")) {
  if (!row) return;
  const bounds = index.getBoundingClientRect();
  const selected = row.getBoundingClientRect();
  if (selected.top >= bounds.top + 8 && selected.bottom <= bounds.bottom - 8) return;
  // Start on a whole row or group heading, even with wrapped names.
  const start = selected.top - Math.max(0, (bounds.height - selected.height) / 2 - 8);
  const entries = [...index.querySelectorAll("h3, a")].filter((el) => el.getClientRects().length);
  // Near the end, leave the unused fraction of a row below the list.
  // Otherwise scrollTop clamps and the top fade cuts through a label.
  const end = entries.at(-1).getBoundingClientRect().bottom - bounds.height + 16;
  const anchor = entries.find((el) => el.getBoundingClientRect().top >= Math.min(start, end));
  const top = anchor.getBoundingClientRect().top;
  const scrollTop = index.scrollTop + top - bounds.top - 8;
  index.style.paddingBottom = drawer.open && top > end ? 8 + Math.ceil(top - end) + "px" : "";
  index.scrollTop = scrollTop;
}
function openIndex() {
  drawerPanel.inert = false;
  drawer.showModal();
  browse.setAttribute("aria-expanded", "true");
  fitIndex();
  revealRow();
  motion = createPresenceMotion(drawer, "dialog", finishIndex);
  motion.update(true);
}
function layout() {
  const focus = document.activeElement;
  const keep = library.contains(focus);
  const range = focus === search && [
    search.selectionStart,
    search.selectionEnd,
    search.selectionDirection,
  ];
  if (compact.matches) {
    drawerPanel.append(library);
    if (keep) openIndex();
  } else {
    const restoring = drawer.open && !drawerPanel.inert;
    if (drawer.open) finishIndex();
    index.style.removeProperty("padding-bottom");
    $("#shell").prepend(library);
    if (restoring && !keep) (index.querySelector("[aria-current]:not([hidden])") || search).focus();
    if (!keep) revealRow();
  }
  if (keep) {
    focus.focus({ preventScroll: true });
    if (range) search.setSelectionRange(...range);
    focus.scrollIntoView({ block: "nearest" });
  }
}
layout();
compact.addEventListener("change", layout);
// Rotation can shorten the list without crossing the sidebar breakpoint.
// Prioritise the focused result. Leave a new search at the first match.
new ResizeObserver(() => {
  if (!index.clientHeight) return;
  const active = document.activeElement;
  if (active.matches("#index a")) revealRow(active);
  else if (!search.value && active !== search) revealRow();
}).observe(index);
$("#hide-index").onclick = () => closeIndex();
browse.onclick = openIndex;
drawer.oncancel = (event) => {
  event.preventDefault();
  closeIndex();
};
drawer.onkeydown = (event) => {
  if (event.key === "Escape" && (event.repeat || event.isComposing)) event.preventDefault();
};
drawer.querySelector("[data-air-backdrop]").onclick = () => closeIndex();
$("#mag").innerHTML = glyph("search");
$("#clear").innerHTML = glyph("close");
$("#hide-index").innerHTML = glyph("close");
$("#browse").insertAdjacentHTML("afterbegin", glyph("navigation"));
$("#solid").innerHTML = glyph("lists");
$("#return").insertAdjacentHTML("afterbegin", glyph("back"));
function appearance() {
  const dark = root.dataset.airTheme ? root.dataset.airTheme === "dark" : scheme.matches;
  $("#mode").innerHTML = glyph(dark ? "light" : "dark");
  $("#mode").setAttribute("aria-pressed", dark);
}
$("#mode").onclick = () => {
  root.dataset.airTheme = $("#mode").getAttribute("aria-pressed") === "true" ? "light" : "dark";
  appearance();
};
scheme.addEventListener("change", appearance);
appearance();
$("#solid").onclick = () =>
  $("#solid").setAttribute("aria-pressed", root.toggleAttribute("data-solid"));

let current = -1,
  state = -1,
  study;
const path = (i, n) => "#" + components[i].id + "/" + (n + 1);
function navigate(i, n, focus = false) {
  if (location.hash !== path(i, n)) {
    // Local viewers may restrict the History API. Fragment navigation still works.
    try {
      history.pushState(null, "", path(i, n));
    } catch {
      location.hash = path(i, n);
    }
  }
  show(i, n);
  if (focus) {
    window.scrollTo(0, 0);
    $("#name").focus({ preventScroll: true });
  }
}
function route() {
  const [key, no] = location.hash.slice(1).split("/");
  const i = components.findIndex((c) => c.id === key);
  states.removeAttribute("data-carry");
  show(Math.max(0, i), ["1", "2", "3"].includes(no) ? Number(no) - 1 : 0);
  // History changes the active tab without dispatching a key or click.
  if (states.contains(document.activeElement)) tabsList[state].focus({ preventScroll: true });
}
function show(i, n) {
  const c = components[i];
  const changed = i !== current;
  if (changed) {
    current = i;
    window.scrollTo(0, 0);
    links.forEach((a, k) => {
      if (k === i) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (!compact.matches && !links[i].hidden) links[i].scrollIntoView({ block: "nearest" });
    document.title = c.title + " · Air Glass";
    $("#name").textContent = c.title;
    $("#section").textContent = group(i);
    $("#summary").textContent = c.summary;
    $("#num").textContent = i + 1 + " / " + components.length;
    $("#previous").dataset.hint = components.at(i - 1).title;
    $("#next").dataset.hint = components[(i + 1) % components.length].title;
    const specs = [
      ["Geometry", c.shape, c.measure],
      [
        "Typography",
        "Type at default scale",
        c.roles
          .split(", ")
          .map(
            (role) =>
              role +
              " " +
              (role === "Title"
                ? "18–22"
                : role === "Editable"
                  ? "14–16"
                  : Number(type.find((row) => row[0] === role)[1]) * 16) +
              "px",
          )
          .join(" · "),
      ],
      ["Motion", c.move, "Keep stable · " + c.stable],
      ["Layer", c.owner, c.overlap],
      [c.study ? "Try in " + work[c.study] : "Illustration only", c.task, ""],
      ["Product review", c.check, ""],
    ];
    const rules = $("#rules");
    rules.replaceChildren();
    for (const [name, value, description] of specs) {
      const block = el("div", "");
      block.append(el("h2", name), el("p", value));
      if (description) block.append(el("p", description));
      rules.append(block);
    }
    labels.forEach((label, j) => {
      label.textContent = c.examples[j][0];
    });
    study = c.study;
    trial.hidden = !study;
    if (study) {
      trial.textContent = "Try " + work[study].toLowerCase();
      trial.insertAdjacentHTML("beforeend", glyph("open"));
    }
  }
  state = n;
  const [label, caption] = c.examples[n];
  tabsList.forEach((tab, j) => {
    tab.setAttribute("aria-selected", n === j);
    tab.tabIndex = n === j ? 0 : -1;
  });
  states.style.setProperty("--choice", n);
  if (changed) fitStates();
  $("#description").textContent = caption;
  $("#case").setAttribute("aria-labelledby", tabsList[n].id);
  const sample = frame(c.id, n);
  $("#surface").className = "raised " + sample.kind;
  $("#surface").innerHTML = sample.content;
  $("#stage").dataset.scene = c.id;
  $("#stage").dataset.frame = n;
  $("#stage").setAttribute("aria-label", c.title + " · " + label + " preview");
}
function fitStates() {
  const width = (el) => el.getBoundingClientRect().width;
  const style = getComputedStyle(states);
  const available = width(states) - 2 * parseFloat(style.paddingInlineStart);
  const slot = (available - (labels.length - 1) * parseFloat(style.columnGap)) / labels.length;
  const longest = Math.max(...labels.map(width));
  const beside = width(states) + parseFloat(getComputedStyle(strip).columnGap) + width(trial);
  // Measure the real text with its padding, independent of the current axis.
  const inset = parseFloat(style.getPropertyValue("--label-inset"));
  states.ariaOrientation = Math.ceil(longest) + 2 * inset > slot ? "vertical" : "horizontal";
  // Keep the panel next to its tabs and the tab order in reading order.
  const parent = beside <= width(strip) ? strip : $("#example");
  if (!trial.hidden && trial.parentElement !== parent) {
    const focused = document.activeElement === trial;
    parent.append(trial);
    if (focused) trial.focus({ preventScroll: true });
  }
  // WebKit can round the face's width before multiplying a percentage
  // translation. Measure the full grid span once per fit, never per tap.
  const axis = states.ariaOrientation === "vertical" ? "top" : "left";
  const first = tabsList[0].getBoundingClientRect()[axis];
  const last = tabsList.at(-1).getBoundingClientRect()[axis];
  const step = Math.abs(last - first) / (tabsList.length - 1);
  states.style.setProperty("--slot-step", step + "px");
  // A different family or a reflow has no previous slot to travel from.
  for (const animation of $("#pill").getAnimations())
    if (animation.transitionProperty === "transform") animation.finish();
}
// Fit the window before paint. Font changes also resize the observed
// labels, so schedule that pass outside the observer's delivery cycle.
window.addEventListener("resize", fitStates);
const measureTabs = new ResizeObserver(() => requestAnimationFrame(fitStates));
for (const el of [strip, states, trial, ...labels]) measureTabs.observe(el);
tabsList.forEach((tab, i) => {
  tab.onclick = (event) => {
    states.toggleAttribute("data-carry", event.detail > 0);
    navigate(current, i);
  };
  tab.onkeydown = (e) => {
    const forward = (state + 1) % 3,
      back = (state + 2) % 3;
    const rtl = states.matches(":dir(rtl)");
    const keys = {
      ArrowRight: rtl ? back : forward,
      ArrowLeft: rtl ? forward : back,
      Home: 0,
      End: 2,
    };
    if (states.ariaOrientation === "vertical") {
      keys.ArrowDown = forward;
      keys.ArrowUp = back;
    }
    const dest = keys[e.key];
    if (dest === undefined) return;
    e.preventDefault();
    states.removeAttribute("data-carry");
    navigate(current, dest);
    tabsList[dest].focus();
  };
});
for (const [name, delta] of [
  ["previous", -1],
  ["next", 1],
]) {
  const btn = $("#" + name);
  btn.innerHTML = glyph(delta === 1 ? "forward" : "back");
  btn.onclick = () => navigate((current + delta + components.length) % components.length, 0);
}
// Only start an embedded study when requested. Drop its document on return.
function launch(id, opener) {
  if (demo.open) return;
  const iframe = document.createElement("iframe");
  // Only this example links to the public products. Open them separately
  // without an opener or referrer. Keep the study isolated from the guide.
  iframe.setAttribute(
    "sandbox",
    id === "landing"
      ? "allow-scripts allow-popups allow-popups-to-escape-sandbox"
      : "allow-scripts allow-downloads",
  );
  iframe.title = work[id] + " study";
  // Where the panel already names the task, identify its artwork in the bar.
  $("#demo-title").textContent = artworkNames[id] ?? work[id];
  // Give the first paint the guide's explicit choices. Leave automatic
  // appearance to the system and keep each example's changes local.
  const page = studies[id].replaceAll("$ALPINE", artwork);
  const theme = root.dataset.airTheme;
  const settings = [
    `data-host-scale="${devicePixelRatio}"`,
    theme ? `data-air-theme="${theme === "dark" ? "dark" : "light"}"` : "",
    root.hasAttribute("data-solid") ? "data-solid" : "",
  ].filter(Boolean);
  iframe.srcdoc = page.replace("<html ", `<html ${settings.join(" ")} `);
  demo.append(iframe);
  const events = new AbortController();
  const { signal } = events;
  // A file dropped on the study header must not replace the guide.
  for (const type of ["dragover", "drop"])
    demo.addEventListener(
      type,
      (event) => {
        if (event.dataTransfer.types.includes("Files")) event.preventDefault();
      },
      { signal },
    );
  // Keep the live document mounted and the guide inert until the last frame.
  // Clean up this frame synchronously so a quick reopen owns a fresh one.
  const motion = createPresenceMotion(demo, "fade", () => {
    events.abort();
    motion.destroy();
    demo.close();
    iframe.remove();
    (opener.hidden ? $("#name") : opener).focus();
  });
  const dismiss = (event) => {
    event?.preventDefault();
    demo.inert = true;
    motion.update(false);
  };
  $("#return").addEventListener("click", dismiss, { signal });
  demo.addEventListener("cancel", dismiss, { signal });
  // The sandbox has an opaque origin. Only the active frame can request a return.
  window.addEventListener(
    "message",
    (event) => {
      if (event.source === iframe.contentWindow && event.data === "air-guide:return") dismiss();
    },
    { signal },
  );
  demo.inert = false;
  demo.showModal();
  motion.update(true);
}
demo.onkeydown = (event) => {
  if (event.key === "Escape" && (event.repeat || event.isComposing)) event.preventDefault();
};
trial.onclick = () => launch(study, trial);
const extras = el("div", "");
extras.id = "extras";
extras.append(el("h2", "Interactive studies"));
for (const [id, name] of Object.entries(work)) {
  const btn = el("button", name);
  btn.insertAdjacentHTML("beforeend", glyph("open"));
  btn.onclick = () => launch(id, btn);
  extras.append(btn);
}
$("footer").before(extras);
root.style.setProperty("--picture", "url(" + artwork + ")");
window.addEventListener("hashchange", route);
route();
if (current < 0) show(0, 0);
refract([$("#surface")]);
