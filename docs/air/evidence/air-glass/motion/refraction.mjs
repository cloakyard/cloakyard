// The map contains only geometry. The browser composites the real backdrop.
// A rounded CSS box uses its own outward normal, including at a wrapped corner.
const ns = "http://www.w3.org/2000/svg";
function svg(name, attrs) {
  const node = document.createElementNS(ns, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

const thumbBend = 3;
function thumbOffset(x, half) {
  // Stay just inside the source. Out-of-bounds samples leave a hard
  // step across the rail at the rounded ends in Chromium.
  const reach = Math.min(Math.abs(x) / half, Math.max(0, half - Math.abs(x) - 1) / thumbBend);
  return 127.5 * (1 + Math.sign(x) * reach);
}
function offsets(width, height, radius, scale, panel) {
  const map = document.createElement("canvas");
  map.width = Math.round(width * scale);
  map.height = Math.round(height * scale);
  const ctx = map.getContext("2d");
  if (!ctx) return;
  const pixels = ctx.createImageData(map.width, map.height);
  // Red and green encode signed x and y displacement. Outside the bend
  // 128 is neutral to within one tenth of a CSS pixel for these tools.
  const halfX = width / 2 - radius,
    halfY = height / 2 - radius;
  const depth = 0.55 * radius;
  for (let j = 0; j < map.height; j++) {
    const y = ((j + 0.5) / map.height - 0.5) * height;
    const dy = y - Math.max(-halfY, Math.min(y, halfY));
    for (let i = 0; i < map.width; i++) {
      const x = ((i + 0.5) / map.width - 0.5) * width;
      const dx = x - Math.max(-halfX, Math.min(x, halfX));
      const d = Math.sqrt(dx * dx + dy * dy);
      const k = (j * map.width + i) * 4;
      if (!radius) {
        // Glassloom's negative bend samples farther out along each
        // axis. A single normalised map fits every stretched thumb.
        pixels.data[k] = thumbOffset(x, width / 2);
        pixels.data[k + 1] = thumbOffset(y, height / 2);
        pixels.data[k + 3] = 255;
        continue;
      }
      let normal = 0;
      if (d > radius - depth) {
        // Glassloom Regular approaches the flat centre with zero slope.
        const t = Math.max(0, (radius - d) / depth);
        normal = (127.5 * (1 - Math.sqrt(t * (2 - t)))) / d;
      }
      pixels.data[k] = 128 - dx * normal;
      pixels.data[k + 1] = 128 - dy * normal;
      // Blue carries Glassloom Regular's directional crest and softer halo.
      // The sides fall away as the normal turns through a rounded end.
      const inset = Math.max(0, radius - d);
      if (d && inset < 12) {
        const n2 = (dy / d) ** 2;
        const crest = n2 * Math.min(1, 2 * (1.105 - inset));
        const halo = 0.29 * n2 ** 2.4 * Math.exp(-inset / 2.1);
        pixels.data[k + 2] = 255 * Math.max(crest, halo);
        // On a panel, reserve the lower part of blue for a narrow band
        // of image detail. A second map or backdrop capture isn't needed.
        if (panel)
          pixels.data[k + 2] = 0.56 * pixels.data[k + 2] + 255 * 0.44 * Math.max(0, 1 - inset / 7);
      }
      pixels.data[k + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return map.toDataURL();
}

// Approximate the shader's tone response with one linear fit per theme.
// Separate chroma from luminance in sRGB before the directional reflection.
function regular(filter, dark) {
  const [chroma, slope, lift] = dark ? [1.14, 0.45, 0.275] : [1.05, 0.6, 0.414];
  const luma = [0.2126, 0.7152, 0.0722].map((v) => v * (slope - chroma));
  const rows = luma.map((_, i) => [...luma.map((v, j) => v + (i === j ? chroma : 0)), 0, lift]);
  filter
    .querySelector('[result="face"]')
    .setAttribute("values", [...rows.flat(), 0, 0, 0, 1, 0].join(" "));
  const material = filter.querySelector('[result="material"]');
  if (!filter.hasAttribute("data-panel")) {
    const detail = filter.hasAttribute("data-reading") ? 0.035 : dark ? 0.2 : 0.4;
    material.setAttribute("k2", detail);
    material.setAttribute("k3", 1 - detail);
  }
  const light = filter.querySelector('[result="lit"]');
  light.setAttribute("k1", dark ? 0.47 : 0.37);
  light.setAttribute("k3", dark ? 0.07 : 0);
}

export function refract(tools, { sliders = false, prefix = "air-lens" } = {}) {
  // A sandbox can report a different raster scale from its host. Even
  // plain CSS blur may cover only part of the panel. Compare at launch,
  // before painting a filter, and keep this study opaque on disagreement.
  const page = document.documentElement;
  const hostScale = Number(page.dataset.hostScale);
  if (hostScale && Math.abs(hostScale - devicePixelRatio) > 0.001)
    page.setAttribute("data-solid", "");
  // In the WebKitGTK and Firefox fixtures url() parses and computes, but
  // the backdrop passes through unchanged. Keep this study's enhancement
  // limited to the engine verified by the moving split. Local files and
  // offline test documents may have no client hints.
  const chromium =
    navigator.userAgentData?.brands.some(({ brand }) => brand === "Chromium") ??
    /\b(?:HeadlessChrome|Chrome|Chromium)\/\d+/.test(navigator.userAgent);
  if (
    !tools.length ||
    !chromium ||
    !CSS.supports("backdrop-filter", "url(#lens)") ||
    !window.SVGFEDisplacementMapElement ||
    !window.ResizeObserver ||
    !Image.prototype.decode
  )
    return;
  const solid = matchMedia(
    "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)",
  );
  const opaque = () => solid.matches || page.hasAttribute("data-solid");
  const root = svg("svg", {
    "aria-hidden": true,
    style: "position:absolute;inset:0;width:0;height:0;pointer-events:none",
  });
  const defs = svg("defs", {});
  root.append(defs);
  document.body.append(root);
  const layers = Array.from(tools, (tool, i) => ({
    tool,
    id: prefix + "-" + i,
    property: "--lens-filter",
  }));
  const thumb = { tool: document.documentElement, id: "air-thumb", property: "--thumb-filter" };
  const system = matchMedia("(prefers-color-scheme: dark)");
  function isDark() {
    const theme = document.documentElement.dataset.airTheme;
    return theme ? theme === "dark" : system.matches;
  }
  function relight() {
    for (const { filter } of layers) if (filter) regular(filter, isDark());
  }
  system.addEventListener("change", relight);
  const appearance = new MutationObserver(relight);
  appearance.observe(document.documentElement, {
    attributeFilter: ["data-air-theme"],
  });
  function clear(layer) {
    layer.tool.style.removeProperty(layer.property);
    if (layer !== thumb) layer.tool.removeAttribute("data-regular");
    layer.filter?.remove();
    layer.key = layer.filter = null;
  }
  function paint(layer) {
    const { tool } = layer;
    if (opaque() || tool.classList.contains("solid")) return clear(layer);
    const panel = tool.classList.contains("raised");
    const face = getComputedStyle(tool, panel ? null : "::before");
    const w = parseFloat(face.width),
      h = parseFloat(face.height);
    const corner = face.borderTopLeftRadius;
    // Like Glassloom's web shape, this map has one circular radius.
    if (
      !/^[\d.]+px$/.test(corner) ||
      [face.borderTopRightRadius, face.borderBottomLeftRadius, face.borderBottomRightRadius].some(
        (r) => r !== corner,
      )
    )
      return clear(layer);
    const radius = Math.min(w / 2, h / 2, parseFloat(corner));
    // Resolve large panels once per CSS pixel, within the same map budget.
    const scale = Math.min(devicePixelRatio, panel ? 1 : 2);
    // Use the painted height, not the larger touch target. Skip unbounded
    // surfaces and enlarged groups that exceed the study's map budget.
    if (
      !tool.getClientRects().length ||
      !(radius >= 1) ||
      Math.round(w * scale) * Math.round(h * scale) > 160000 ||
      Math.max(w, h) * scale > 2048
    )
      return clear(layer);
    install(layer, w, h, radius, scale);
  }
  function install(layer, w, h, radius, scale) {
    const { tool, id, property } = layer;
    const key = [w, h, radius, scale].join("/");
    if (layer.key === key) return;
    clear(layer);
    layer.key = key;
    const panel = tool.classList.contains("raised");
    let url;
    try {
      url = offsets(w, h, radius, scale, panel);
    } catch {
      // Canvas export may be disabled by browser privacy settings.
      return;
    }
    if (!url) return;
    const filter = svg("filter", {
      id,
      x: 0,
      y: 0,
      width: "100%",
      height: "100%",
      "color-interpolation-filters": "sRGB",
    });
    const image = svg("feImage", { result: "offset", preserveAspectRatio: "none" });
    const bend = svg("feDisplacementMap", {
      in: "SourceGraphic",
      result: "bent",
      in2: "offset",
      xChannelSelector: "R",
      yChannelSelector: "G",
      scale: 2 * (radius ? Math.min(45, radius) : thumbBend),
    });
    layer.filter = filter;
    filter.append(image);
    if (radius) {
      filter.toggleAttribute("data-panel", panel);
      // A short navigation lens often passes over text. Soften the ink
      // before bending the sample and keep the regular directional rim.
      const reading = tool.hasAttribute("data-reading");
      filter.toggleAttribute("data-reading", reading);
      // Larger surfaces soften *after* refraction. This puts the detail
      // mask in panel coordinates so the rim samples a sharp ray.
      if (panel) filter.append(bend);
      filter.append(
        svg("feGaussianBlur", {
          in: panel ? "bent" : "SourceGraphic",
          result: "soft",
          stdDeviation: panel ? 11 : reading ? 9 : 5,
          edgeMode: "duplicate",
        }),
      );
      if (panel) {
        // Preserve the sharp sample near the perimeter, then leave just
        // 3.5% detail beneath the controls. Both rays bend together.
        filter.append(
          svg("feColorMatrix", {
            in: "offset",
            result: "edge",
            values: "0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 1 0 .035",
          }),
          svg("feComposite", { in: "bent", in2: "edge", operator: "in", result: "detail" }),
          svg("feComposite", { in: "detail", in2: "soft", operator: "over", result: "diffuse" }),
          // A clipped blur can lose alpha at the panel boundary. Fill only the
          // missing sample with the bent ray before tone mapping the surface.
          svg("feComposite", { in: "diffuse", in2: "bent", operator: "over", result: "material" }),
        );
      } else
        filter.append(
          svg("feComposite", {
            in: "SourceGraphic",
            in2: "soft",
            operator: "arithmetic",
            result: "material",
          }),
        );
      if (!panel) bend.setAttribute("in", "material");
    }
    if (!panel) filter.append(bend);
    if (radius) {
      const reflect = panel ? "0 0 1.6 0 -.6" : "0 0 1 0 0";
      filter.append(
        svg("feColorMatrix", { result: "face" }),
        svg("feColorMatrix", {
          in: "offset",
          result: "light",
          values: [reflect, reflect, reflect, "0 0 0 1 0"].join(" "),
        }),
        svg("feComposite", {
          in: "face",
          in2: "light",
          operator: "arithmetic",
          k2: 1,
          result: "lit",
        }),
      );
      regular(filter, isDark());
    }
    defs.append(filter);
    image.setAttribute("href", url);
    // feImage does not deliver a portable load event. Warm the image cache
    // first and keep the ordinary blur if image loading is restricted.
    const ready = new Image();
    ready.src = url;
    ready.decode().then(
      () => {
        if (layer.filter === filter) {
          if (radius) tool.setAttribute("data-regular", "");
          tool.style.setProperty(property, (radius ? "" : "blur(0.4px) ") + "url(#" + id + ")");
        }
      },
      () => {
        if (layer.filter === filter) clear(layer);
      },
    );
  }
  // Artwork, pointer and theme changes reuse the same offsets. There is
  // no idle render loop or document raster in the map.
  let frame = 0;
  function refresh() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      for (const layer of layers) paint(layer);
      if (sliders) {
        if (opaque()) clear(thumb);
        else install(thumb, 28, 22, 0, Math.min(devicePixelRatio, 2));
      }
    });
  }
  const observer = new ResizeObserver(refresh);
  for (const tool of tools) observer.observe(tool, { box: "border-box" });
  // A solid illustration or the Solid toggle can change the material
  // without resizing the panel. Release the previous lens in either case.
  const material = new MutationObserver(refresh);
  material.observe(page, { attributeFilter: ["data-solid"] });
  for (const tool of tools) material.observe(tool, { attributeFilter: ["class"] });
  solid.addEventListener("change", refresh);
  window.addEventListener("resize", refresh);
  window.addEventListener("pageshow", refresh);
  refresh();
  // A review can replace its controls without navigating the document.
  // Detach the geometry and theme observers along with their filter maps.
  return () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    material.disconnect();
    appearance.disconnect();
    system.removeEventListener("change", relight);
    solid.removeEventListener("change", refresh);
    window.removeEventListener("resize", refresh);
    window.removeEventListener("pageshow", refresh);
    for (const layer of layers) clear(layer);
    if (sliders) clear(thumb);
    root.remove();
  };
}
