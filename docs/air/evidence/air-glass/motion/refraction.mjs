// Geometry only. The browser composites the real backdrop under the CSS tint.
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
function offsets(width, height, radius, scale) {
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
      pixels.data[k + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  return map.toDataURL();
}

export function refract(tools, { sliders = false } = {}) {
  if (
    !tools.length ||
    !CSS.supports("backdrop-filter", "blur(4px) url(#lens)") ||
    !window.SVGFEDisplacementMapElement ||
    !window.ResizeObserver ||
    !Image.prototype.decode
  )
    return;
  const solid = matchMedia(
    "(prefers-reduced-transparency: reduce), (prefers-contrast: more), (forced-colors: active)",
  );
  const root = svg("svg", {
    "aria-hidden": true,
    style: "position:absolute;inset:0;width:0;height:0;pointer-events:none",
  });
  const defs = svg("defs", {});
  root.append(defs);
  document.body.append(root);
  const layers = Array.from(tools, (tool, i) => ({
    tool,
    id: "air-lens-" + i,
    property: "--lens-filter",
  }));
  const thumb = { tool: document.documentElement, id: "air-thumb", property: "--thumb-filter" };
  function clear(layer) {
    layer.tool.style.removeProperty(layer.property);
    layer.filter?.remove();
    layer.key = layer.filter = null;
  }
  function paint(layer) {
    const { tool } = layer;
    const face = getComputedStyle(tool, "::before");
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
    const scale = Math.min(devicePixelRatio, 2);
    // Use the painted height, not the larger touch target. Skip unbounded
    // surfaces and enlarged groups that exceed the study's map budget.
    if (
      solid.matches ||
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
    let url;
    try {
      url = offsets(w, h, radius, scale);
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
      in2: "offset",
      xChannelSelector: "R",
      yChannelSelector: "G",
      scale: 2 * (radius ? Math.min(45, radius) : thumbBend),
    });
    layer.filter = filter;
    filter.append(image, bend);
    defs.append(filter);
    image.setAttribute("href", url);
    // feImage does not deliver a portable load event. Warm the image cache
    // first and keep the ordinary blur if image loading is restricted.
    const ready = new Image();
    ready.src = url;
    ready.decode().then(
      () => {
        if (layer.filter === filter)
          tool.style.setProperty(
            property,
            (radius ? "blur(4px) " : "blur(0.4px) ") + "url(#" + id + ")",
          );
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
        if (solid.matches) clear(thumb);
        else install(thumb, 28, 22, 0, Math.min(devicePixelRatio, 2));
      }
    });
  }
  const observer = new ResizeObserver(refresh);
  for (const tool of tools) observer.observe(tool, { box: "border-box" });
  solid.addEventListener("change", refresh);
  window.addEventListener("resize", refresh);
  window.addEventListener("pageshow", refresh);
  refresh();
}
