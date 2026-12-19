// Candidate for the Glassloom web port. Supply mountPopover from its public entry.
// The host renders trusted icon nodes, supplies localized strings and owns selection.
export function mountIconRail(
  root,
  { items, strings, icon, mountPopover, onChoose, selected, section = false, delay = 300 },
) {
  if (
    !items.length ||
    new Set(items.map((x) => x.id)).size !== items.length ||
    items.some((x) => !x.label || !x.id)
  )
    throw Error("Unique named commands required");
  const doc = root.ownerDocument,
    win = doc.defaultView,
    events = new AbortController();
  const listen = (el, name, fn, opts = {}) =>
    el.addEventListener(name, fn, { ...opts, signal: events.signal });
  function make(tag, cls, parent, text) {
    const node = doc.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }
  const rail = make("nav", "gl-rail", root);
  rail.setAttribute("aria-label", strings.title);
  function button(parent, label, key, cls) {
    const b = make("button", cls, parent);
    b.type = "button";
    b.setAttribute("aria-label", label);
    const glyph = icon(key);
    glyph.setAttribute("aria-hidden", "true");
    b.append(glyph);
    return b;
  }
  const launcher = button(rail, strings.browse, "Search", "gl-find");
  make("span", "gl-find-text", launcher, strings.browse);
  const list = make("div", "gl-icons", rail);
  list.setAttribute("role", "toolbar");
  list.setAttribute("aria-orientation", "vertical");
  list.setAttribute("aria-label", strings.title);
  const hint = make("div", "gl-name", doc.body);
  // The same text is already the accessible name. Avoid a duplicate announcement.
  hint.setAttribute("aria-hidden", "true");
  hint.hidden = true;
  const dialog = make("dialog", "gl-index", doc.body);
  dialog.setAttribute("aria-label", strings.browse);
  const head = make("div", "gl-heading", dialog);
  make("strong", "", head, strings.browse);
  const close = button(head, strings.close, "X", "gl-close");
  const search = make("input", "", dialog);
  search.type = "search";
  search.placeholder = strings.search;
  search.autocomplete = "off";
  search.setAttribute("aria-label", strings.search);
  const count = make("div", "gl-count", dialog);
  count.setAttribute("role", "status");
  const results = make("div", "gl-results", dialog);
  const buttons = [],
    entries = [];
  let active, pointed, shown, timer, hideTimer;
  function hide() {
    win.clearTimeout(timer);
    win.clearTimeout(hideTimer);
    hint.hidden = true;
    shown = null;
  }
  function show(b, now) {
    const quick = !hint.hidden;
    hide();
    shown = b;
    function position() {
      if (shown !== b || !b.isConnected || dialog.open || !b.getClientRects().length) return;
      hint.textContent = b.getAttribute("aria-label");
      hint.hidden = false;
      const r = b.getBoundingClientRect(),
        h = hint.getBoundingClientRect();
      const x = r.right + 16 + h.width > win.innerWidth ? r.left - 16 - h.width : r.right + 16;
      hint.style.left = Math.max(6, Math.min(win.innerWidth - h.width - 6, x)) + "px";
      hint.style.top =
        Math.max(6, Math.min(win.innerHeight - h.height - 6, r.top + (r.height - h.height) / 2)) +
        "px";
    }
    if (now || quick) position();
    else timer = win.setTimeout(position, delay);
  }
  function hideSoon() {
    win.clearTimeout(timer);
    hideTimer = win.setTimeout(hide, 180);
  }
  listen(hint, "pointerenter", () => win.clearTimeout(hideTimer));
  listen(hint, "pointerleave", hideSoon);
  function help(b) {
    listen(b, "pointerenter", (e) => {
      if (e.pointerType !== "touch") {
        pointed = b;
        show(b, false);
      }
    });
    listen(b, "pointerleave", () => {
      pointed = null;
      if (shown === b && !(b === doc.activeElement && b.matches(":focus-visible"))) hideSoon();
    });
    listen(b, "focus", () => {
      if (b.matches(":focus-visible")) show(b, true);
    });
    listen(b, "blur", () => {
      if (b === shown && b !== pointed) hide();
    });
    listen(b, "pointerdown", hide);
  }
  help(launcher);
  listen(
    doc,
    "keydown",
    (e) => {
      if (e.key === "Escape" && shown) {
        hide();
        e.preventDefault();
        e.stopPropagation();
      }
    },
    { capture: true },
  );
  listen(list, "scroll", () => {
    if (shown && shown === doc.activeElement && shown.matches(":focus-visible")) show(shown, true);
    else hide();
  });
  listen(win, "resize", hide);
  function rove(i) {
    buttons.forEach((b, j) => (b.tabIndex = i === j ? 0 : -1));
  }
  function update(id) {
    let index = items.findIndex((item) => item.id === id);
    active = id;
    for (let j = 0; j < items.length; j++)
      for (const b of [buttons[j], entries[j]]) {
        if (section) {
          if (j === index) b.setAttribute("aria-current", "page");
          else b.removeAttribute("aria-current");
        } else b.setAttribute("aria-pressed", String(j === index));
      }
    rove(Math.max(0, index));
    if (index >= 0) buttons[index].scrollIntoView({ block: "nearest", inline: "nearest" });
  }
  function filter() {
    const query = search.value.toLocaleLowerCase().trim().split(/\s+/);
    let n = 0;
    entries.forEach((b, i) => {
      const item = items[i];
      const label = [item.label, item.group, ...(item.aliases || [])].join(" ").toLocaleLowerCase();
      b.hidden = !query.every((t) => label.includes(t));
      if (!b.hidden) n++;
    });
    count.textContent = strings.count(n, items.length);
    results.scrollTop = 0;
  }
  const popup = mountPopover({
    opener: launcher,
    dialog,
    initial: search,
    edge: () => (win.innerWidth < 700 ? "top" : "trailing"),
    onOpen() {
      hide();
      search.value = "";
      filter();
    },
    onClose: hide,
  });
  listen(close, "click", () => popup.dismiss());
  listen(search, "input", (e) => {
    if (!e.isComposing) filter();
  });
  listen(search, "compositionend", filter);
  listen(dialog, "keydown", (e) => {
    if (e.isComposing || e.keyCode === 229) return;
    const visible = entries.filter((b) => !b.hidden);
    if (e.target === search && e.key === "Enter" && visible.length === 1) {
      e.preventDefault();
      visible[0].click();
      return;
    }
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const all = [search, ...visible];
      all[
        (all.indexOf(doc.activeElement) + (e.key === "ArrowDown" ? 1 : -1) + all.length) %
          all.length
      ].focus();
    }
  });
  items.forEach((item, i) => {
    const b = button(list, item.label, item.icon, "gl-glyph");
    buttons.push(b);
    if (i && items[i - 1].group !== item.group) b.classList.add("gl-break");
    const row = button(results, item.label, item.icon, "gl-result");
    entries.push(row);
    make("span", "", row, item.label);
    make("small", "", row, item.group);
    b.dataset.key = row.dataset.key = item.id;
    help(b);
    for (const node of [b, row])
      listen(node, "click", () => {
        hide();
        if (node === row) popup.dismiss();
        onChoose(item.id);
      });
    listen(b, "focus", () => rove(i));
    listen(b, "keydown", (e) => {
      const j = { ArrowUp: i - 1, ArrowDown: i + 1, Home: 0, End: items.length - 1 }[e.key];
      if (typeof j !== "number" || e.altKey || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      buttons[(j + items.length) % items.length].focus();
    });
  });
  listen(list, "focusout", (e) => {
    if (!list.contains(e.relatedTarget))
      rove(
        Math.max(
          0,
          items.findIndex((x) => x.id === active),
        ),
      );
  });
  update(selected);
  return {
    update,
    open: () => popup.open(),
    destroy() {
      events.abort();
      hide();
      popup.destroy();
      rail.remove();
      hint.remove();
      dialog.remove();
    },
  };
}
