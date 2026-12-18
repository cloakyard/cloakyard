// CSS pixels for the offline figures. The product layout remains in Air.
export function inspectionSizes(contract) {
  const table = contract.match(
    /^\| Class +\| Required inspection sizes \(CSS pixels\) *\|\r?\n(?:\|[^\n]+\n)+/m,
  )?.[0];
  if (!table) throw new Error("Missing responsive Air size table");
  return Array.from(table.matchAll(/(\d+)×(\d+)/g), ([, w, h]) => [Number(w), Number(h)]);
}

export function reviewSizes(contract) {
  return [...inspectionSizes(contract), [639, 720], [640, 720], [641, 720]];
}

// Outer corners of the visible surface, independent of hit area and density.
export const radii = Object.freeze({
  check: 5,
  row: 10,
  field: 14,
  popup: 18,
  panel: 24,
  dialog: 26,
});

export const sizes = {
  ...radii,
  normal: 40,
  touch: 44,
  compactAction: 48,
  cornerFace: 32,
  dense: 32,
  inset: 4,
  gap: 4,
  marker: 20,
  markerThickness: 3,
  choice: 22,
  chevron: 20,
  choiceGap: 12,
  progress: 10,
  track: 6,
  thumb: 22,
  pressed: 26,
  travelling: 28,
  held: 24,
  switchWidth: 48,
  switchHeight: 28,
  title: 22,
  bar: 48,
  segment: 40,
  preset: 76,
  fieldFace: 40,
  numberFace: 32,
  actionFace: 40,
};

// Painted dimensions are independent of the hit rectangles below.
// A narrow split window and a landscape phone use the compact editor.
export function controlScale(width, height, coarse) {
  const short = height < 500;
  const base = {
    ...sizes,
    exportGutter: short ? 16 : width <= 640 ? 20 : 24,
    panelGutter: 16,
  };
  if (width >= 768 && !short) {
    if (!coarse) return { ...base, name: "Pointer" };
    return {
      ...base,
      name: "Touch",
      title: 20,
      bar: 44,
      segment: 36,
      preset: 64,
      numberFace: 36,
      actionFace: 44,
    };
  }
  const tight = width <= 360 || short;
  return {
    ...base,
    name: tight ? "Small or short" : "Compact",
    title: 18,
    bar: tight ? 36 : 40,
    segment: tight ? 30 : 34,
    preset: tight ? 52 : 60,
    fieldFace: tight ? 36 : 38,
    numberFace: tight ? 32 : 34,
    actionFace: tight ? 38 : 40,
    applyFace: sizes.cornerFace,
    marker: 18,
    markerGap: tight ? 2 : 3,
    inset: 3,
    markerThickness: 2,
    choice: 20,
    chevron: 18,
    progress: 8,
    track: 5,
    thumb: 20,
    pressed: 24,
    travelling: 26,
    held: 22,
    switchWidth: 44,
    switchHeight: 26,
  };
}

// Single source for a sheet, a short landscape view and a centred dialog.
// Coordinates inside the frame are local. Only the body scrolls.
export function exportLayout(
  width,
  height,
  { coarse = true, safe = {}, keyboard = 0, large = false } = {},
) {
  const { left = 0, right = 0, top = 0, bottom = 0 } = safe;
  const sheet = width <= 640;
  const viewHeight = height - top - Math.max(bottom, keyboard);
  const short = height < 500;
  const available = width - left - right;
  const w = sheet ? width : Math.min(576, available - 48);
  const scale = controlScale(width, height, coarse);
  const pad = scale.exportGutter;
  const halo = (sizes.touch - sizes.cornerFace) / 2;
  const radius = pad + sizes.cornerFace / 2;
  const start = sheet ? Math.max(pad, left + halo) : pad;
  const end = w - (sheet ? Math.max(pad, right + halo) : pad);
  const span = end - start;
  const columns = !large && (!sheet || (short && span >= 400));
  const gap = short ? 16 : 24;
  const fieldWidth = columns ? Math.floor((span - gap) / 2) : span;
  const fieldX = end - fieldWidth;
  const touchSize = scale.name !== "Pointer";
  const target = touchSize ? sizes.touch : sizes.normal;
  const unitHeight = large ? 64 : target;
  const valueHeight = large ? 64 : touchSize ? sizes.touch : sizes.dense;
  const constrained = viewHeight < 240;
  // Leave two title lines next to the dismiss target at double text size.
  const header = large
    ? span < 352
      ? 134
      : 88
    : constrained
      ? radius + sizes.touch / 2
      : short
        ? 56
        : sheet
          ? 68
          : 76;
  const actionHeight = large ? 64 : touchSize ? sizes.compactAction : sizes.normal;
  const stacked = large && span < 416;
  const footer =
    actionHeight * (stacked ? 2 : 1) + (stacked ? 12 : 0) + (constrained ? 12 : short ? 24 : 40);
  const actionWidth = stacked || !columns ? span : Math.max(224, fieldWidth);
  const label = large ? 44 : 20;
  const inline = columns && !short;
  const previewWidth = inline ? fieldWidth : short ? Math.min(96, fieldWidth - 124) : 84;
  const previewHeight = Math.round((previewWidth * 2) / 3);
  const previewBlock = large ? 128 : previewHeight + (inline ? 52 : 0);
  const formatY = (columns ? 0 : previewBlock + 20) + label + 8;
  const valueY = formatY + unitHeight + (large ? 24 : short ? 8 : 16);
  const trackY = valueY + valueHeight + 4;
  const beside = short && columns;
  const optionsX = beside ? start : fieldX;
  const optionsY = beside ? previewBlock + 12 : trackY + target + 8;
  const split = beside || large || fieldWidth < 272;
  const optionHeight = large ? 80 : 44;
  const toggleWidth = split ? fieldWidth : 116;
  const toggleY = optionsY + (split ? optionHeight : 0);
  const bodyHeight = Math.max(previewBlock, trackY + target, toggleY + optionHeight);
  const viewportHeight = Math.min(
    bodyHeight,
    Math.max(0, viewHeight - (sheet ? 16 : 32) - header - footer),
  );
  const h = header + viewportHeight + footer;
  const x = sheet ? 0 : left + Math.floor((available - w) / 2);
  const y = top + (sheet ? viewHeight - h : Math.floor((viewHeight - h) / 2));
  const actionY = header + viewportHeight + (constrained ? 6 : short ? 8 : 16);
  const buttonWidth = stacked ? span : (actionWidth - 12) / 2;
  const rect = (x, y, w, h) => ({ x, y, w, h });
  return {
    width,
    height,
    sheet,
    short,
    coarse,
    scale,
    textScale: large ? 2 : 1,
    editable: touchSize ? "editable" : "body",
    inline,
    stacked,
    target,
    frame: rect(x, y, w, h + (sheet && !keyboard ? bottom : 0)),
    radius,
    dismiss: rect(end + halo - sizes.touch, pad - halo, sizes.touch, sizes.touch),
    viewport: rect(start, header, span, viewportHeight),
    bodyHeight,
    preview: rect(start, header, previewWidth, previewHeight),
    infoHeight: inline ? 52 : previewBlock,
    suffix: large ? 36 : 28,
    format: rect(fieldX, header + formatY, fieldWidth, unitHeight),
    quality: rect(end - (large ? 140 : 96), header + valueY, large ? 140 : 96, valueHeight),
    slider: rect(fieldX, header + trackY, fieldWidth, target),
    metadata: rect(
      optionsX,
      header + optionsY,
      split ? fieldWidth : fieldWidth - toggleWidth - 12,
      optionHeight,
    ),
    toggle: rect(optionsX + fieldWidth - toggleWidth, header + toggleY, toggleWidth, optionHeight),
    cancel: rect(end - actionWidth, actionY, buttonWidth, actionHeight),
    download: rect(
      end - buttonWidth,
      actionY + (stacked ? actionHeight + 12 : 0),
      buttonWidth,
      actionHeight,
    ),
  };
}
