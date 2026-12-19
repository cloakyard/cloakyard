import { mountSurface, shapeLayer, mountPicker, mountPopover, mountTouchSlider } from "glassloom";
import { mountIconRail } from "./icon-rail.mjs";

export const data = window.fixture;
export const $ = (s, el = document) => el.querySelector(s);
export const all = (s, el = document) => [...el.querySelectorAll(s)];
export const ui = $("#app");
export const icon = (id) => data.glyphs[id] || "";
export const btn = (id, label, glyph = "", text = "", cls = "") =>
  '<button type="button" class="' +
  cls +
  '" data-action="' +
  id +
  '" aria-label="' +
  label +
  '" title="' +
  label +
  '">' +
  icon(glyph) +
  (text ? "<span>" + text + "</span>" : "") +
  "</button>";
export const brand = (name = data.app) =>
  '<button class="brand" data-action="settings" aria-label="' +
  data.app +
  ' menu"><img width="36" height="36" alt="" src="' +
  data.logo +
  '"><span>' +
  name +
  "</span>" +
  icon("ChevronDown") +
  "</button>";
export const exportButton = () => btn("export", "Export", "Download", "Export", "primary export");
export const head = (title, extra = "") =>
  '<div class="head"><h2>' + title + "</h2>" + extra + "</div>";
export const tools = (id) => data.items.find((x) => x.id === id);
export const safe = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
export const status = (text) => {
  const n = $("#notice");
  n.textContent = text;
  clearTimeout(n.timer);
  n.timer = setTimeout(() => (n.textContent = ""), 2800);
};
let modal;
export function close() {
  modal?.close();
}
export function dialog(title, content) {
  close();
  const el = document.createElement("dialog");
  modal = el;
  el.className = "sheet";
  el.setAttribute("aria-label", title);
  el.innerHTML =
    head(title, btn("close", "Close", "X")) + '<div class="body">' + content + "</div>";
  document.body.append(el);
  el.addEventListener("close", () => el.remove(), { once: true });
  el.addEventListener("click", (e) => {
    if (e.target !== el) return;
    const r = el.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      el.close();
  });
  el.showModal();
  return el;
}
export function picker(root, selected, onChange) {
  const instance = mountPicker(root, (i) => {
    instance.update(i);
    onChange(i);
  });
  instance.update(selected);
  return instance;
}
export function bindRanges(el) {
  const instances = all("[type=range]", el).map((n) => mountTouchSlider(n));
  return () => instances.forEach((v) => v.destroy());
}
export function catalog(active, change) {
  const cv = data.app === "CloakResume",
    noun = cv ? "sections" : "tools";
  const strings = {
    title: cv ? "Résumé sections" : "Editor tools",
    browse: "All " + noun,
    search: "Find " + noun,
    close: "Close",
    count: (n, total) => (n ? n + " of " + total + " " + noun : "No matching " + noun),
  };
  const nav = mountIconRail($("#rail"), {
    items: data.items,
    strings,
    icon: (key) => {
      const t = document.createElement("template");
      t.innerHTML = icon(key);
      return t.content.firstElementChild;
    },
    mountPopover,
    onChoose: change,
    selected: active,
    section: cv,
  });
  document.addEventListener("keydown", (e) => {
    if (
      (e.metaKey || e.ctrlKey) &&
      e.key.toLowerCase() === "k" &&
      !$("dialog[open]") &&
      $(".gl-find").getClientRects().length
    ) {
      e.preventDefault();
      nav.open();
    }
  });
  return nav;
}
// Keep landmarks mounted during reflow. Only measure the currently visible groups.
export function workspace(perform, draw, extra = "", backdropKey = () => true) {
  const body = document.body,
    art = $("#art"),
    out = $("#optics");
  const preferLight = matchMedia("(prefers-color-scheme: light)");
  const high = matchMedia("(prefers-contrast: more)");
  let dark = !preferLight.matches,
    solid = false;
  body.classList.toggle("light", !dark);
  const layers = [];
  const observer = new ResizeObserver(() => surface.invalidate());
  const surface = mountSurface({
    art,
    canvas: out,
    shader: data.shader,
    layers,
    appearance: () => (dark ? "dark" : "light"),
    opaque: () => solid || high.matches,
    maxBackdropPixels: 2600000,
    // Glassloom also invalidates the backdrop on size and appearance changes.
    backdropKey,
    paintBackdrop(el) {
      const ctx = el.getContext("2d"),
        w = el.width,
        h = el.height;
      if (draw?.(ctx, w, h, dark)) return;
      // Only abstract colors are painted here. Paper and form values stay in the DOM.
      const resume = data.app === "CloakResume";
      const base = dark ? (resume ? "#172928" : "#192536") : resume ? "#ecf2ee" : "#e4ebf4";
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);
      const spots = resume
        ? [
            [0.08, 0.06, "#5db3a6"],
            [1, 0.22, "#aba9d2"],
            [0.9, 0.98, "#56a595"],
          ]
        : [
            [0.2, -0.06, "#8394c6"],
            [0.1, 1, "#5288b7"],
            [0.95, 0.7, "#627c93"],
          ];
      for (const [x, y, c] of spots) {
        const g = ctx.createRadialGradient(w * x, h * y, 0, w * x, h * y, Math.max(w, h) * 0.61);
        g.addColorStop(0, c + (dark ? "66" : "63"));
        g.addColorStop(1, c + "00");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    },
    onState({ backend }) {
      body.classList.toggle("live", !!backend && !out.hidden);
      body.dataset.renderer = backend || "Solid";
    },
  });
  function refresh() {
    observer.disconnect();
    const plates = all(".pane,.gl-rail");
    layers.length = 0;
    for (const el of plates) {
      observer.observe(el);
      layers.push(
        shapeLayer(el, () => ({
          continuous: true,
          strength: el.matches(".inspector") ? 0.76 : 0.52,
        })),
      );
    }
    surface.invalidate();
  }
  function fit() {
    const v = window.visualViewport;
    const normal = v && Math.abs(v.scale - 1) < 0.01;
    document.documentElement.style.setProperty("--view", normal ? v.height + "px" : "100dvh");
    document.documentElement.style.setProperty("--offset", normal ? v.offsetTop + "px" : "0px");
    body.classList.toggle("typing", !!normal && innerHeight - v.height > 145);
    refresh();
  }
  window.visualViewport?.addEventListener("resize", fit);
  window.visualViewport?.addEventListener("scroll", fit);
  window.addEventListener("resize", fit);
  document.fonts.ready.then(refresh);
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button[data-action]");
    if (!target) return;
    const id = target.dataset.action;
    if (id === "close") close();
    else if (id === "settings") {
      dialog(
        data.app,
        extra +
          btn(
            "theme",
            dark ? "Use light appearance" : "Use dark appearance",
            dark ? "Sun" : "Moon",
            dark ? "Light appearance" : "Dark appearance",
            "row",
          ) +
          btn(
            "opaque",
            "Toggle solid controls",
            "Blend",
            solid ? "Use glass controls" : "Use solid controls",
            "row",
          ) +
          "<p>Design study with sample content. Changes last until reload.</p>",
      );
    } else if (id === "theme" || id === "opaque") {
      if (id === "theme") {
        dark = !dark;
        body.classList.toggle("light", !dark);
      } else solid = !solid;
      close();
      refresh();
    } else perform(id, target);
  });
  fit();
  return refresh;
}
