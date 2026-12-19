import { mountTabDock } from "glassloom";
import { ui, icon } from "./web.mjs";

// The product owns the two panels and keeps its document model alive.
// Glassloom owns roving focus, visibility, selection and keyboard behavior.
export function destinations(entries, onChange) {
  const root = document.createElement("nav");
  root.className = "pane destinations";
  root.setAttribute("aria-label", "Workspace");
  const group = document.createElement("div");
  group.setAttribute("role", "tablist");
  group.dataset.glSection = "views";
  group.setAttribute("aria-label", "Views");
  root.append(group);
  const tabs = entries.map(([id, label, glyph, panel], i) => {
    const el = document.createElement("button");
    el.type = "button";
    el.id = "tab-" + id;
    el.setAttribute("role", "tab");
    el.setAttribute("aria-selected", String(!i));
    panel.id = "panel-" + id;
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", el.id);
    el.setAttribute("aria-controls", panel.id);
    el.innerHTML = icon(glyph) + "<span>" + label + "</span>";
    group.append(el);
    return el;
  });
  const lens = document.createElement("i");
  lens.className = "selection";
  lens.setAttribute("aria-hidden", "true");
  group.prepend(lens);
  ui.append(root);
  const dock = mountTabDock(root, {
    onChange(key) {
      const index = tabs.findIndex((el) => el.id === key);
      group.classList.toggle("last", index === 1);
      onChange(index);
    },
  });
  return {
    set(index) {
      dock.update({ selection: tabs[index].id });
      group.classList.toggle("last", index === 1);
    },
    destroy() {
      dock.destroy();
      for (const [, , , panel] of entries) {
        panel.hidden = false;
        for (const key of ["role", "id", "aria-labelledby"]) panel.removeAttribute(key);
      }
      root.remove();
    },
  };
}
