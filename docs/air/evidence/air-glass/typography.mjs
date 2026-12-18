// Offline annotations only. Sizes are rem, leading is unitless and tracking is em.
export const roles = {
  title: { size: 1.375, weight: 500, leading: 1.25, tracking: -0.025 },
  action: { size: 0.875, weight: 500, leading: 1.4, tracking: 0 },
  label: { size: 0.8125, weight: 500, leading: 1.4, tracking: 0 },
  body: { size: 0.875, weight: 400, leading: 1.5, tracking: 0 },
  editable: { size: 1, weight: 400, leading: 1.5, tracking: 0 },
  note: { size: 0.8125, weight: 400, leading: 1.5, tracking: 0 },
  meta: { size: 0.75, weight: 400, leading: 1.5, tracking: 0 },
};

// Run in Chromium against the same boxes used by the export figures.
export function measureType({ roles, plans }) {
  const root = document.documentElement;
  const air = getComputedStyle(root).getPropertyValue("--air-font").trim();
  const family = air.replace(/sans-serif$/, "system-ui, sans-serif");
  if (family === air) throw new Error("Check Air's system font stack");
  const probe = document.body.appendChild(document.createElement("span"));
  probe.style.cssText = "position:absolute; width:max-content; white-space:nowrap";
  const report = { family, cases: 0, reflow: 0, presets: [] };
  for (const stack of [air, family]) {
    for (const { plan, large } of plans) {
      const sizes = plan.scale;
      const {
        width,
        height,
        coarse,
        editable,
        viewport,
        preview,
        format,
        quality,
        metadata,
        toggle,
        dismiss,
      } = plan;
      root.style.fontSize = large ? "32px" : "16px";
      const context = JSON.stringify({ width, height, coarse, large, stack });
      function fit(text, role, w, h, wrap = false) {
        const { leading, weight, tracking } = roles[role];
        const size = role === "title" ? plan.scale.title / 16 : roles[role].size;
        probe.style.font = `${weight} ${size}rem/${leading} ${stack}`;
        probe.style.letterSpacing = tracking + "em";
        probe.style.fontVariantNumeric = "tabular-nums";
        probe.style.whiteSpace = wrap ? "normal" : "nowrap";
        probe.style.maxWidth = wrap ? w + "px" : "none";
        probe.textContent = text;
        const bounds = probe.getBoundingClientRect();
        if (bounds.width > w || bounds.height > h || probe.scrollWidth > Math.ceil(w))
          throw new Error(
            `${text} needs ${bounds.width}×${bounds.height} in ${w}×${h} at ${context}`,
          );
        return bounds.width;
      }
      if (width === 320 && !large && coarse)
        report.presets.push({ stack, warm: fit("Warm", "action", 42, 20) });
      const reserved = viewport.x + viewport.w - dismiss.x + 4;
      fit("Export image", "title", viewport.w - 2 * reserved, viewport.y - 12, true);
      const infoWidth = plan.inline ? preview.w : format.w - preview.w - 12;
      const nameHeight = (large ? 32 : 16) * roles.body.size * roles.body.leading;
      fit("Alpine lake", "body", infoWidth, nameHeight, false);
      // Keep the unit with the second dimension if the description wraps.
      fit(
        "1800 × 1200\u00a0px",
        "note",
        infoWidth,
        plan.infoHeight - nameHeight - (large ? 4 : 1),
        true,
      );
      fit("Format", "label", format.w, large ? 44 : 20);
      fit("JPEG", editable, format.w - 48, format.h);
      fit("Quality", "body", format.w - quality.w - 12, quality.h);
      fit("100", editable, quality.w - plan.suffix - 24, quality.h);
      fit("%", "note", plan.suffix - 8, quality.h);
      fit("Keep metadata", "body", metadata.w - sizes.choice - sizes.choiceGap, metadata.h);
      fit("Preview", "body", toggle.w - sizes.switchWidth - 12, toggle.h);
      fit("Cancel", "action", plan.cancel.w - 32, plan.cancel.h);
      fit("Download", "action", plan.download.w - 32, plan.download.h);
      report.cases++;

      // Test a single full-width row after reflow, outside the English drawing.
      if (coarse && (width === 320 || width === 1024)) {
        for (const [lang, text, role, reserved] of [
          ["de", "Bild herunterladen", "action", 32],
          ["ar", "الاحتفاظ بالبيانات الوصفية", "body", sizes.choice + sizes.choiceGap],
          ["ja", "ファイル名にスラッシュは使えません。", "note", 22],
          ["fr", "Été_à_la_montagne_2026_version_originale.jpg", "body", 0],
        ]) {
          probe.lang = lang;
          probe.dir = "auto";
          probe.style.overflowWrap = lang === "fr" ? "anywhere" : "normal";
          const { size, leading } = roles[role];
          fit(text, role, viewport.w - reserved, 3 * size * leading * (large ? 32 : 16), true);
          if (getComputedStyle(probe).direction !== (lang === "ar" ? "rtl" : "ltr"))
            throw new Error("Check reading direction for " + lang);
          report.reflow++;
        }
        probe.removeAttribute("lang");
        probe.removeAttribute("dir");
        probe.style.overflowWrap = "normal";
      }
    }
  }
  root.style.removeProperty("font-size");
  probe.remove();
  return report;
}
