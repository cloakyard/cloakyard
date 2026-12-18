## CloakIMG product requirements

**Air Glass review.** Use compare and zoom over a photograph to judge the
shared floating surface. Check the signed slider at zero, a cancelled preset
preview and a nested export picker. Keep the colour wheel, mask, histogram,
guides and output pixels free of UI effects. Compare the same crop before and
after changing appearance.
Review [direct layer moves](../glass-motion.md#dragging-a-layer) alongside
Raise and Lower. Keep selection, visibility and the original artwork intact
through a cancelled drag.
For [layer commands](../glass-web.md#layer-commands), confirm that
holding a name leaves the selected object intact and that lifting over
Remove cannot delete anything.

- Scope: landing/start/import, full editor/canvas, every tool and panel, layers,
  history/scrubber/compare, batch, file properties/privacy audit, AI flows, export,
  custom colour/curve/slider/select controls, mobile UI, policy and PWA updates.
- Photo editing is the domain; document/OCR workflows belong in CloakPDF.
- Actual image pixels, alpha checkerboard, colour fields, histograms, masks,
  and effect previews are functional visual content. Their shells, labels,
  controls, menus, progress and errors use the shared Air system. Selection, crop,
  perspective, pen anchors, alignment guides and brush targeting use Air
  `paper-accent` blue with a contrasting rim. Canvas paint uses its fixed RGB
  equivalent; author colours and exported pixels stay unchanged. The Relight
  sun is an effect-position preview, so its warm light material remains functional.
- Preserve history, preview/apply/cancel semantics, tool switching, selection,
  imported metadata, crop geometry, exact ID-photo dimensions and export fidelity.
- Never release pooled canvases inside React state updaters; retain the existing
  published-canvas reference lifecycle and StrictMode safety.
- All model downloads remain behind the existing capability consent/state system:
  show size, requirements, progress, cancellation, cached/ready/error/retry states.
  A disabled AI control must explain how to make it available.
- Preserve local HEIC/HEIF import and JPEG/PNG/WebP/AVIF/HEIC export capabilities,
  print/PDF output, metadata removal, and the deploy asset-size gate.
- Use shared `SelectControl`, `ModalFrame` and field/atom shells; custom widgets
  obey identical focus, target-size, radius, colour and responsive contracts.
- Adjust has eleven signed values: exposure −2…+2 EV (0.1 steps), and contrast,
  highlights, shadows, whites, blacks, saturation, vibrance, temperature, vignette
  and sharpen −100…+100. Neutral is zero, not 50%. Preserve the production math.
- Selective colour has eight named bands; hue −60…+60°, saturation −100…+100,
  luminance −50…+50. Levels preserve 0–255 endpoints, ordered input bounds and
  the existing gamma mapping. Scope is Whole / Subject / Background with explicit
  readiness and consent; unavailable scope must not silently edit the whole image.
- Tone curves need keyboard and numeric point editing in addition to the existing
  pointer gesture. Baked adjustments belong in history; Layers lists the actual
  Fabric objects and their existing visibility, filters, deletion and ordering.
- Required gates: `vp check`, `vp test run`, `pnpm run build`, `pnpm test:tools`,
  applicable `test:audit`/PWA scripts and feature probes for export/history, AI,
  mobile apply/cancel, crop, masks and all changed tools. Record actual coverage;
  unchanged or unavailable model paths are never described as exercised.
- Keep a per-component/state inventory and evidence in `docs/air/`. Local tokens
  and this complete contract travel with the repository.
- On phones and tablets, keep a single pair in the fixed panel header. Place
  Apply (tick) before Cancel (×) so dismissal stays at the trailing edge.
  Use accessible names, 48px targets and a scrolling tool body. Desktop
  retains labelled Cancel followed by Apply.
  Move, colour sampling and ID-photo output use labelled Close, retaining their
  specific layer, copy, print and download actions. No duplicate Done or panel
  expansion control. Cancel restores the tool-entry settings/history; Apply bakes
  once. Reopening or browsing the catalogue cannot silently commit a preview.
- Keep at least 40% of the visible editor height for the photo viewport on phones;
  preserve image aspect ratio and persistent canvas/history. The top toolbar uses
  the same canvas plane with unboxed compact actions and the shared Export/More
  actions order. Desktop uses the shared full-width header above both sidebars. All file, mode,
  history, compare, zoom and export operations remain reachable. Respect safe
  areas, browser chrome, software keyboards and enlarged text.
- Compact editing keeps labelled Adjust / Crop / Retouch / Protect / Add / Tools
  shortcuts: a phone dock and 64px tablet rail. Tools opens the grouped searchable
  catalogue without unmounting pending controls. Adjust's group selector belongs
  in the scrollable body; the fixed header retains its tool title and actions.
  Phone shows one exact parameter/slider at a time; tablet groups related values.
  Curves and All adjustments remain reachable views without shrinking the preview.
  At 768px use the tablet split. Below 500px high, screens from 536px through
  1023px wide place controls beside the photo with the dock below both. Keep
  the compact rail and completion actions until the full photo inspector and
  header actions fit at 1180px. Enlarged text
  may grow the rail or wrap the dock into two rows. Only the parameter strip
  may scroll horizontally. Keep a visible results list below search in Tools.
- The landing artwork moves a circular glass loupe across an original coastal print.
  Refraction stays registered to the scene beneath the lens. The coral frame
  settles around the subject at 2,300ms. Use transform and opacity, local assets and legible boundaries at
  phone size. Repeat the framing on the sample portrait and its printable copies.
  Static SVG markup shows the loupe at rest over the subject. Keep completed-only replay and all
  shared accessibility/resource/visibility/stylesheet-ready fallbacks. The real
  upload target remains separate and immediately usable. OG reuses the same SVG;
  photographic editor screenshots remain truthful sample content, not hero artwork.
