# Cloakyard Air — full UX refresh

Status: **active — Air 1.15.4 is enabled on seven web review builds. Physical-device acceptance remains open** · Direction: **Air Glass for web** · Started: **2026-10-11**

### Air Glass for web · design review

- [x] Preserve [navigation focus](docs/air/validation.md#focus-across-layout-changes) when links collapse into Menu or return to the wide row. Check both directions on public and reading pages.
- [x] Check [web typography](docs/air/validation.md#web-typography) across seven roles, both appearances, compact windows, tablets and pointer-only screens. Align editor titles with Close and reflow enlarged labels.
- [x] Link the original 334 open web sources to local evidence in the [validation register](docs/air/validation.md#validation-register) and fill missing state and viewport details.
- [x] Align [mobile navigation and editor actions](docs/air/validation.md#mobile-headers) across the family, including tablet widths, enlarged text and the open menu.

- [x] Apply the [1.15 web profile](docs/air/validation.md#air-glass-115-on-the-web) to the seven review builds. Check the scroll transition in the built sites, equal-width highlights, primary contrast, menus, dialogs and installed update states.
- [x] Review the [401 web inventory entries](docs/air/validation.md#web-review-and-remaining-checks) and separate document preservation from editor styling.
- [x] Check all seven sites and three editor handoffs at [200% and 400% browser zoom](docs/air/validation.md#high-zoom-and-short-editors).
- [x] [Review all 334 entries](docs/air/evidence/air-glass/validation-review-1.15.3.csv) against product evidence. Closed 64 and recorded the next check for each remaining entry.
- [x] Verify [composition and saved drafts](docs/air/validation.md#writing-across-layouts) across all 13 résumé sections at four sizes, including cancellation, logo search and selection across compact and wide layouts.
- [x] Verify the [500 résumé checks](docs/air/evidence/air-glass/resume-browser-checks.csv), including targeted reruns, and compare all 17 blank-draft previews at five widths in both themes.
- [ ] Complete the [270 open validations](docs/air/evidence/air-glass/validation-register.csv) by workflow and record the device and output results in each product.
- [ ] Repeat the release checks on physical phones and tablets, including Safari, the standalone keyboard, reduced transparency, screen readers and split view.

- [x] Limit [glass to overlapping tools](design/air/glass-web.md#glass-where-surfaces-overlap). Check tint, solid appearance, image framing and menus as the [export example](docs/air/validation.md#alpine-lake-export) resizes.
- [x] Refine the [Alpine Lake export example](design/air/glass-web.md#keep-the-subject-in-view) around the photo. [Check all 14 layouts](docs/air/validation.md#alpine-lake-export) in both themes, drag cancellation, file sizes and update focus.
- [x] Map the [21 Air families](design/air/glass-web.md#component-map) to shared surfaces, states and behaviour.
- [x] Replay the [pinned Glassloom material](design/air/glass-rendering.md) against coloured and neutral backdrops. Measure the Air label treatment in both themes.
- [x] Check [floating controls at 1× and 2×](design/air/glass-rendering.md#control-sizes-and-contrast). Illustrate preview, selection and keyboard focus in the editor, picker and sheet.
- [x] Align the paired control examples and [map the shared styles](design/air/glass-coverage.md) to all 21 families. Check coverage in CI and keep custom product checks explicit.
- [x] Compare the [phone and tablet export layout](design/air/glass-web.md#phone-and-tablet-layouts) at all 14 contract sizes in both themes. Check sheet geometry, cutouts, keyboard space and enlarged controls separately.
- [x] Map [text roles](design/air/glass-web.md#typography) across all 21 families. Measure the current and proposed stacks at 100% and 200% text, including phone and tablet [reflow samples](design/air/glass-coverage.md#typography-checks).
- [x] Review [motion by component](design/air/glass-motion.md#component-review) and try the isolated example with drag reversals, phone sheets, keyboard, nested dismissal and reduced motion.
- [x] Compare [inline settings, captions and numbers](design/air/glass-web.md#reading-the-controls) in the drawings and interactive study. Check type at all 14 sizes and drag a signed value through zero.
- [x] Check [reflow](design/air/glass-coverage.md#typography-checks) at intermediate and doubled text sizes with longer labels, substitute fonts and spacing overrides. Keep units at full contrast during section changes.
- [x] Review the [default layouts](design/air/glass-coverage.md#default-layouts-in-the-interactive-study) on phones, tablets, laptops and desktops in both themes. Check compact targets, preview space and picker focus across split view.
- [x] [Resize the study](design/air/glass-coverage.md#resizing-the-editor) through the layout changes. Keep Export visible, wrap the presets clear of the panel and preserve the focused action and draft.
- [x] Compare the [interactive button faces and switch focus](design/air/glass-coverage.md#control-edges-and-focus) in both themes. Check the Glassloom samples at 1× and 2× and verify reduced transparency during touch input.
- [x] Test [export format changes](design/air/glass-coverage.md#changing-format-with-the-picker-open) with touch, mouse and keyboard. Dismiss one layer per gesture, keep Format still and restore the last editable quality.
- [x] Check [numeric corrections](design/air/glass-coverage.md#numeric-entry-and-recovery) across sections, the export picker and the first tap after editing. Keep invalid entries available for correction.
- [x] Compare [system colours and switch focus](design/air/glass-coverage.md#system-colours-and-focus) on phones, tablet and laptop. Sample preset label contrast over black and white.
- [x] Reconcile the [app scenarios](design/air/glass-scenarios.md) against all seven web inventories and eight registries. Review tool and section layouts, utilities, secondary flows and public pages across four device sizes in both themes.
- [x] Define [layer order](design/air/glass-layers.md) for all 21 families. Check the shared modal pairs, native focus containment, held Escape and hit targets through the viewport sweep.
- [x] Audit [layer behaviour](design/air/glass-layer-audit.md) across all seven web products, 141 views and 21 families. Record settled hits separately from keyboard, pointer and notice transitions.
- [x] Refine [in-dialog recovery](design/air/glass-web.md#recovering-an-export) in the offline study. Check focus, held inputs, cancellation, late results and retry across responsive layouts.
- [x] Audit [control proportions](design/air/glass-proportions.md) across 21 families and compare progress, selection, sliders and switches beside unchanged inputs in both themes.
- [x] Verify the visible shapes and input bounds separately. Keep the picker attached during text enlargement and keyboard focus on the committed choice after dragging.
- [x] Compare the [four control sizes](design/air/glass-proportions.md#the-scale) and test safe areas, edge taps and focus in an installed Chromium window at phone, tablet and desktop sizes.
- [x] Audit [corner radii](design/air/glass-proportions.md#corner-radii) across all 21 families and measure the visible curves at both text sizes.
- [x] Give [tabs and presets](design/air/glass-motion.md#switching-tabs-and-presets) equal highlights. Test movement, interruption, wrapping and reduced motion.
- [x] Review [local motion](design/air/glass-motion.md#feedback-inside-a-control) across all 21 families. Test the switch, Reset, picker, native checks, radios and measured progress in the isolated examples.
- [x] Follow a [layer through reordering, visibility, removal and Undo](design/air/glass-motion.md#following-an-item-through-an-edit). Verify a reversal, recovery focus, history boundaries and moving targets in short windows.
- [x] Refine the [Glassloom rim and tint](design/air/glass-rendering.md#a-clearer-edge). Check all interior pixels of the fixed tool groups and test the [live material](design/air/glass-coverage.md#glass-over-artwork) on phones, tablets, laptops and desktops in both themes.
- [x] Compare [touch with Glassloom](design/air/glass-motion.md#touch-compared-with-glassloom). Test the slider grab point, a tap with movement, selection reversal, the first tap after a flick and a vertical scroll across an adjustment.
- [x] Compare [web refraction](design/air/glass-rendering.md#refraction-in-the-browser) with Glassloom `dev`. Test the visible radius, moving backdrop, centre alignment, size limit and solid preferences in Chromium.
- [x] Keep [selection continuous between neighbours](design/air/glass-motion.md#between-two-choices). Verify the preview, release, reversal, vertical scroll and contrast under the moving edge.
- [x] Preserve the [switch grab point](design/air/glass-motion.md#picking-up-a-switch) and match the track tint to travel. Check reversal, interruption and release in both themes.
- [x] Align the [slider lens and grab point](design/air/glass-motion.md#taking-over-a-slider) with the switch. Check mid-Reset pickup, keyboard takeover and local rail displacement.
- [x] Check [drag selection in Format](design/air/glass-motion.md#sliding-through-a-picker), keyboard takeover, touch scrolling with enlarged text and the Download button beneath the list.
- [x] Match the [floating tools to Glassloom Regular](design/air/glass-rendering.md#matching-glassloom-regular). Compare the reflection and centre on four identical backgrounds in light and dark and check label contrast in motion.
- [x] Compare the [CSS finish](design/air/glass-rendering.md#glass-without-displacement) on Firefox ESR and WebKitGTK against the same Regular targets. Check the actual composited windows in both themes.
- [x] Align [keyboard focus](design/air/glass-web.md#keyboard-focus) with the visible glass. Check circular actions, touch targets, system colours and the selection mark during keyboard travel.
- [x] Refine [layer rows](design/air/glass-web.md#layer-rows) and test the preview, visibility action, enlarged labels and a keyboard reorder during a touch.
- [x] Study [table widths](design/air/glass-web.md#resizing-table-columns) with touch, pointer, keyboard and exact entry. Keep data intact when resizing and scrolling.
- [x] Refine [direct layer moves](design/air/glass-motion.md#dragging-a-layer). Test edge scrolling, cancellation, selection and Undo with touch and mouse.
- [x] Review [layer commands](design/air/glass-web.md#layer-commands) from touch, secondary click and keyboard. Check release over Remove and reflow during text enlargement.
- [x] Refine [menu fit at 200%](design/air/glass-proportions.md#layer-menu-fit). Keep the name visible through scrolling and verify short labels, keyboard search and changes to the source row.
- [x] Compare the [shared glass surface](design/air/glass-rendering.md#one-lens-per-surface) with Glassloom and the CSS fallback. Check tinted panels, selected controls, pressed actions, flat grey and moving imagery in both themes.
- [x] Align [Cancel, Apply and Close](design/air/glass-proportions.md#corner-actions) with the panel and dialog curves. Check mirrored headers, enlarged text, safe areas, press and keyboard focus.
- [x] Compare [63 states across the 21 component families](design/air/glass-states.md). Check the offline guide at both text sizes and open each of its 14 working studies.
- [ ] Verify displacement on Safari and installed mobile browsers. Measure frame times on devices across engines. Keep the CSS or solid surface wherever displacement fails.
- [x] Align [sheet actions and titles](design/air/glass-proportions.md#corner-actions) with the content gutters. Check the same layout with one or two actions, unequal safe areas and 200% text.
- [x] Compare [all 21 families at phone scale](docs/air/evidence/air-glass/guide-controls.webp) and check [control alignment](docs/air/validation.md#air-glass-control-alignment) across viewports. Measure visible field heights, touch areas, stacked selection and plain title gutters.
- [x] Carry the selected [appearance and finish](design/air/glass-rendering.md#switching-between-glass-and-solid) into every study. Check the attached sheet edge, focus return and [density fallback](docs/air/validation.md#air-glass-appearance).
- [x] Check [component navigation](docs/air/validation.md#air-glass-component-navigation) across the sheet, dialog and sidebar. Keep the current row in view after rotation and preserve the query, focus and text selection when the layout changes.
- [x] Fit [guide tabs](design/air/glass-web.md#keeping-tabs-with-their-panel) to their labels. Check [tap and keyboard markers](docs/air/validation.md#air-glass-state-tabs), history focus and the study action before and after resizing.
- [x] Align [study navigation](design/air/glass-web.md#returning-from-a-full-screen-study) with the work. Check [focus return, interrupted motion and enlarged recovery text](docs/air/validation.md#air-glass-study-navigation) in the offline guide.
- [x] Map [working examples to all 21 families](design/air/glass-coverage.md#what-the-guide-demonstrates). Check [icon hints](docs/air/validation.md#air-glass-hints-and-example-coverage) for timing, placement, menu handoff and focus during Undo.
- [x] Test [image replacement](design/air/glass-web.md#replacing-an-image) through Browse, paste and drop. Check [cancellation, late decoding and 200% text](docs/air/validation.md#air-glass-file-intake).
- [x] Verify the [colour picker](design/air/glass-web.md#choosing-a-colour) against [decoded source pixels](docs/air/validation.md#air-glass-colour-picker). Check corner samples, partial hex entry, opacity, rotation, cancellation and Undo.
- [x] Review the [landing page](design/air/glass-web.md#finding-an-app) across phone, tablet, laptop and desktop. Check [platform jumps, targets, registry links and reading return](docs/air/validation.md#air-glass-landing-page).
- [x] Compare [seven local landing builds and Air Glass proposals](design/air/glass-landing.md). Restore the scroll journey in a review file. Record [device coverage and limits](docs/air/validation.md#air-glass-landing-blueprint).
- [x] Connect the directory to [six short product visits](design/air/glass-landing.md#follow-an-app). Check [touch intent, sample controls, focus and Back](docs/air/validation.md#air-glass-connected-pages) in both appearances.
- [x] Review [navigation between apps](design/air/glass-landing.md#moving-between-apps). Check [selection without motion, return after a platform jump and header fit](docs/air/validation.md#air-glass-navigation).
- [x] Review the [six sample comparisons](design/air/glass-landing.md#compare-by-touch). Check [drag, release, cancellation, keyboard focus and target sizes](docs/air/validation.md#air-glass-landing-comparisons) across all four profiles.
- [x] Review [where the example jump lands](design/air/glass-landing.md#frame-the-example). Measure [artwork, controls and result visibility](docs/air/validation.md#air-glass-example-framing) in short windows, split views and both appearances.
- [x] Review [the first screen](design/air/glass-landing.md#the-first-screen) on all six product visits. Measure [action, requirement and artwork visibility](docs/air/validation.md#air-glass-first-screen) and check the press and keyboard states.
- [x] Replace the floating capsule with [page navigation](design/air/glass-landing.md#product-navigation). Review [scroll, target size, keyboard access and safe areas](docs/air/validation.md#air-glass-product-headers) across all six visits.
- [x] Match release labels and system requirements to the three Mac product sites. Check them with the release owners before shipping new versions.
- [x] Refresh the reference controls, opt in seven web builds and run the [browser checks](docs/air/validation.md#air-glass-web-controls).
- [x] Fix IMG keyboard focus, Resume nested dismissal and PDF click-through. Repeat the original paths in Chromium.
- [x] Check preset cancellation, adjustment recovery and nested export in the editor study. Verify the PDF modal suite with generated fixtures.
- [x] Correct the tab highlight in [desktop WebKitGTK](docs/air/validation.md#air-glass-in-webkit). Recheck the seven landing pages, three editor handoffs, cached reopening and export contents.
- [x] Give each website a [product-coloured glass action](design/air/contract.md#the-air-glass-action-palette) and compare actions at four widths in both themes. Try the [interactive export example](design/air/glass-web.md#glass-where-surfaces-overlap).
- [x] Unify web update notices and demonstrate a user-opened review dialog. Check [installed Chromium recovery and the seven web sharing cards](docs/air/validation.md#web-updates-and-sharing).
- [ ] Render the three Finder backgrounds with AppKit and inspect mounted disks at 1× and 2×. Check standard Sparkle windows on macOS with system accessibility settings.
- [ ] Repeat the [device checks](docs/air/validation.md#physical-device-checks) on iPhone, iPad and Android, including installed mode, soft keyboards, accessibility, motion and scroll.
- [ ] Confirm product output, platform behaviour and release metadata with each owner before shipping.

### Compact motion · 2026-12-15

- [x] Align drawer transitions, menu hit targets and install screenshots.
      See the [phone and tablet review](docs/air/evidence/2026-12-15-motion.md).

### Mobile layouts · 2026-12-15

- [x] Check public navigation, cutouts, compact editors, tool searches, export
      and template dialogs. See the [mobile audit](docs/air/evidence/2026-12-15-mobile.md).
- [ ] Verify keyboard transitions, cutouts, swipe dismissal and screen reader
      focus with physical iOS and Android devices.

### Air controls · 2026-12-13

- [x] Compare the shared control states with the three web editors and the seven
      public sites. See the [control audit](docs/air/evidence/2026-12-13-controls.md).

### Web cleanup · 2026-12-13

- [x] Review unused code, selectors and animation fallbacks. Verify the
      [family layouts and editor controls](docs/air/evidence/2026-12-13-cleanup.md).

### Air contract and web dependencies · 2026-12-13

- [x] Sync the contract, product appendices and working examples. Recheck
      menu feedback and shortcut geometry with portrait and landscape insets.
- [x] Check direct packages and native release tags. Verify the seven web
      builds and audits. See the [refinement report](docs/air/evidence/2026-12-13-refinement.md).

### Responsive web layouts · 2026-12-13

- [x] Align introduction type and spacing on all seven sites. Check primary
      actions on short phones, including 536 × 320 and 568 × 320.
- [x] Compare PDF, IMG and Resume headers, inspectors and bottom bars. Keep
      all shortcuts reachable at 320px with doubled text. See the
      [UI review and screenshots](docs/air/evidence/2026-12-13-ui.md).
- [ ] Verify physical safe areas, on-screen keyboards, WebKit and assistive
      technology on devices.

### Compact editors and landing pages · 2026-12-12

- [x] Check mobile bars, panels and Actions in Chromium on the three editors,
      including short landscape, rapid reopening, focus and reduced motion.
- [x] Check section links, arrow direction, disclosures and landing reveals on
      all seven local sites. See the [coverage ledger](docs/air/evidence/2026-12-12-motion.md).
- [ ] Repeat the full motion review on Safari and physical touch devices. The [WebKitGTK review](docs/air/validation.md#air-glass-in-webkit) covers selected interactions.

### Web menu verification · 2026-12-09

Compact headers and reading menus passed the seven-site checks. The
[coverage ledger](docs/air/evidence/2026-12-09-menu-motion.md) records the
responsive layouts, reduced-motion checks, editor actions and device limits.

CloakIMG implementation and deployment are verified; see Phase 6 and the
[release ledger](docs/air/cloakimg-release-2026-10-30.md). Physical device/assistive
gates and the separate family acceptance backlog remain open.

Resume from [the saved handoff](docs/air/RESUME.md), starting with its **Start here in a new conversation** section. It records current commits, the exact next piece and the remaining rollout. Earlier dated “Next” suggestions below are historical; reconcile them with the newest checkpoint before repeating work. The
[implementation plan](docs/air/IMPLEMENTATION_PLAN.md) defines rollout order,
commit slices and acceptance gates. Detailed design review is complete. AIR-04 is committed as `39c08f9`; CloakPDF entry
is committed as `dc20fe6` after local verification. Remaining device acceptance and deeper product
surfaces stay open. Cloakyard v1.0.1 and CloakPDF v2.0.0 are released and production-verified.

Goal: refresh the complete web family, preserve all features, enforce one portable
design language, and commit each bounded piece only after its validation passes.
KERR's app and native macOS UI are outside this redesign. The user authorized
Cloakyard/PDF dev integration, main PRs and releases, followed by CloakDrop RC1
publication, its Air website deployment, and the app-colour deployment. Cloakyard,
PDF, Drop website and Resume are now live with their current Air artwork; main/dev
integration is complete. IMG was resumed on 30 October and is now deployed through
its own dev → main PRs, completing the previously parked implementation. On 2026-10-21 the user authorized final dependency updates, dev
integration and dev → main PR merges after all remaining work is complete, with
deployment preparation. This supersedes older local-only notes for that final
sequence, without closing any unresolved acceptance gate.
The separately requested Drop installer now uses Air.

## Icon Composer website integration — 2026-12-08

- [x] Publish the registered marks, native 4:3 scenes and alternate folio and career sheets as standalone assets. Run the [bundle sync](scripts/sync-air-design.mjs) with `--bundle` after exporting the projects. Use `--bundle --check` to compare each deployed source file byte for byte.
- [x] Verify the local production builds in both themes. See the [coverage ledger](docs/air/evidence/2026-12-08-composer.md). Regenerate the seven social previews from the built pages. Keep square launchers and the downloadable Mac builds unchanged.

## Icon Composer study — 2026-12-08

- [x] Inspect [all seven marks with refraction off and on](artwork/icon-composer/small-refraction.png) at 48, 32 and 16 px. Compare six native settings for IMG. The chosen dune keeps the sun distinct and avoids an orange echo at the lower edge. At 16 px the strongest RGB channel difference increased from 7 to 16 in light and from 6 to 20 in dark. Roll and Yard still have a subtle effect at favicon size.
- [x] Check the return at 64% of each animation in both appearances. All 14 web samples were closer to the native render with refraction enabled. Check all 828 frames for clipped edges. At replay start the still and motion sheet doubled the edge shadows. Give them complementary opacities and use [additive blending for the cross-fade](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/mix-blend-mode) inside each isolated scene. Chromium and WebKit now match the original pixels on the first frame and after settling. Add the first-frame check to `scripts/test-composer.mjs`.
- [x] Verify replay controls, static fallbacks, both appearances and eleven sizes with normal and doubled text in Chromium and WebKit. Inspect 390, 768, 1280 and 1440 px. Format, lint, types, build, Knip, Air sync, design, portability, README, social, Yard export and 16 logic checks passed. This covers the local gallery. Physical devices and deployed apps were not tested.

- [x] Compare four native settings for all seven marks and seven scenes. Adjust refraction strength, depth and blur independently of tint. The previous replay switched to translucent SVGs, losing the lensing visible in the still. Following [Apple’s explanation of lensing](https://developer.apple.com/videos/play/wwdc2025/219/), render the changing layer overlaps in Icon Composer itself. The PDF chart now crosses the sleeve and the loupe samples the photograph as it moves.
- [x] Run `node scripts/export-composer.mjs` to regenerate the 28 stills, 14 transparent motion sheets and gallery replay metadata. The [motion source](scripts/composer-motion.mjs) samples the Air curves and uses an orthographic projection for the folio hinge. All 828 native frames fit the 4:3 crop. A replay loads one 0.59–1.50 MB sheet on demand and shows the pre-rendered sequence at about 30 fps. The web gallery cannot relight arbitrary page content.
- [x] [Compare native and web refraction](artwork/icon-composer/refraction.png) on all seven logos and a pose at 31% of each scene in both themes. Re-render each sample with only refraction disabled. On visible pixels where an RGB channel changed by at least 12, every web sample was closer to the enabled reference. Mean absolute channel error for the motion samples ranged from 1.27 to 4.74 against enabled and 14.57 to 86.34 against disabled on a 0–255 scale.
- [x] Chromium and WebKit passed the eleven-size gallery matrix at normal and double text, both themes, on-demand loading, sheet row boundaries, exact settled pixels, keyboard, touch, suspension, theme changes and static fallbacks. Inspect 390, 768, 1280 and 1440 px and intermediate frames in light and dark. Modern Web Guidance informed the transform and opacity playback. Format, lint, types, build, Knip, Air sync, design, portability, README, social, Yard export and 16 logic tests passed. Local study only. Product deployment and physical device testing remain open.

- [x] Review [all seven pairs](artwork/icon-composer/material-audit.png) at 96, 32 and 16 px for the marks and 4:3 for the scenes in light and dark. Match the Air pigments on the Yard cube faces, PDF sleeves, Resume sleeve, IMG dune, Drop arrow and Roll ridge. Deepen the light Tools spanner. Remove duplicate painted highlights from six marks so Composer lights the glass, following [Apple’s icon guidance](https://developer.apple.com/design/human-interface-guidelines/app-icons). Keep structural seams and the artwork’s replay highlights. The foregrounds measure within 0.2% of square and the illustrations within 0.4% of 4:3.
- [x] Render all 14 projects with Xcode 27.2 in both appearances, then disable only refraction in temporary copies. All 28 WebPs differed on 778–44,872 visible pixels (alpha ≥ 128, any RGB channel changed by ≥ 8). The export now checks the appearance pigment against the Air contract, the glass group, inner highlights, translucency and refraction. A wrong pigment and five broken material settings failed as expected. All 129 layer SVGs parsed with local references intact.
- [x] Compare moving layers with the lit stills and reduce excess tint on the cover, sleeves, lens, download bar, film backing and tray. Inspect both themes during replay and at 390, 768, 1280 and 1440 px. Chromium and WebKit passed all eleven sizes at 100% and 200% text, replay and static fallbacks, identical settled pixels, and 60 directory logo comparisons per engine. Format, lint, types, build, Knip, Air sync, design, portability, README, social, Yard export and 16 logic tests passed. This audit covers the local web study. Live Apple lighting during playback, launcher variants, physical devices and product adoption remain outside it.

- [x] Review the [seven scenes](artwork/icon-composer/artwork.png) together in light and dark. Each has a 1200 × 900 frame, warm stock, a separate refractive surface, a narrow highlight and a common contact shadow. Drop now fans PKG, ZIP and ISO sheets behind a teal download indicator. The arrow and check have light backings in both appearances. Roll gained a second harbor print to show the bird in flight. Its painted area rose from 43% to 57% of the canvas. The family now spans 53–59% at alpha ≥ 48/255. Visible bounds remain within 0.4% of 4:3. Logo files are unchanged.
- [x] Add on-demand [gallery replay](artwork/icon-composer/index.html#artwork) with the shared Air lifecycle. The 45 editable layers support a hinged cover, spreading sheets, a sliding insert, a moving 1.32× lens, a filling progress bar, successive exposures and fanned samples. The browser animates SVG layers and blends back to the native WebP at rest. Composer's light and refraction are fixed in the export. Run `node scripts/export-composer.mjs` after layer changes to rebuild both the images and the local replay script.
- [x] Run `node scripts/test-composer.mjs` with external `PLAYWRIGHT_MODULE`. Chromium and WebKit returned identical settled pixels for all seven replays in each appearance. Check duplicate requests, keyboard focus, touch, offscreen pause, return and live preference changes. Separately check all eleven Air sizes at normal and double text and inspect 390, 768, 1280 and 1440 px in light and dark. Both engines passed delayed styles, reduced motion, simulated forced colours, low memory, Save-Data, missing animation API and no-JS visits. Modern Web Guidance informed the on-demand motion and static fallback. This covers the local study. Product pages, native UI and physical device testing remain outside this pass.

- [x] Extend the initial PDF study to seven illustrations in light and dark. The first 42 editable layers covered the principles folio, PDF opening, résumé with milestones, coastal loupe, completed ZIP download, filmstrip and work tray. Each project used native refraction on the glass.
- [x] Export 14 transparent 1200 × 900 WebPs. All visible subjects measured within 0.4% of 4:3 across both palettes. The exporter checks decoded alpha bounds at 48/255, a centred 344 × 258 subject at 3×, a two-unit placement and size tolerance and a 0.5% aspect tolerance. Wide, tall and undersized test silhouettes failed as expected. The 14 square logo exports remained byte-identical to `87049ef`.
- [x] Inspect the gallery at 390, 768, 1280 and 1440 px in both appearances. Chromium and WebKit passed all eleven sizes with normal and doubled text, theme changes, lazy image decoding, aspect checks, keyboard focus and touch navigation to full-size artwork. Modern Web Guidance informed the explicit image dimensions and below-fold loading. All SVG references, the native export, format, lint, TypeScript, build, Knip, Air sync, design, portability, README, social, Yard mark and 15 logic checks passed.

- [x] Audit the [seven marks](artwork/icon-composer/glass-comparison.png) and [PDF sleeve](artwork/icon-composer/sleeve-comparison.png) against the first Composer pass (`3aeb554`). Its glass had translucency, highlights and blur with refraction off. Test five settings per design, then tune refraction, inner highlights and pigment on the overlapping surfaces. Keep the cube stack solid around the open cell. The revised foregrounds measure within 0.2% of square in both themes.
- [x] Re-render each revised document with only refraction disabled in a temporary copy. All 16 decoded WebPs changed at least one RGB channel by 8 or more on visible pixels. The effect was strongest on Drop and the sleeves and most subtle on IMG. The web files capture fixed lighting. Repeat the viewport, browser and repository checks below on the revised study.
- [x] Build an isolated [before-and-after study](artwork/icon-composer/index.html) of the seven round web marks and the static CloakPDF opening illustration. The [family sheet](artwork/icon-composer/family.png) shows both appearances. Product adoption and motion integration remain open.
- [x] Match the visible foregrounds to a square. The seven original study drawings measured 0.999–1.003 width to height in both appearances before lighting. The more open Drop and Tools silhouettes occupy about 72% of the diameter, compared with 65% for the denser IMG and Roll frames.
- [x] Render the original eight editable documents with Xcode 27.2. Run `node scripts/export-composer.mjs` with the external `PUPPETEER_MODULE` and Chrome settings from the [social renderer](docs/air/social-previews.md). The script resolves each palette in a temporary copy for the circular watchOS mask, checks the foreground within 1% of square and exports 14 transparent 512 px WebPs. The first PDF illustration used the macOS render clipped to its five SVG layers at 1191 × 897.
- [x] Inspect the comparison at 390, 768, 1280 and 1440 px in both themes. Chromium and WebKit passed all eleven Air sizes at normal and doubled root text size, including image decoding, reflow, system appearance changes, manual selection, keyboard focus and touch navigation. The study shows the 36 px and 16 px samples alongside full-size links. Both engines also passed the existing directory logo suite with 60 comparisons each.
- [x] Pass `vp check`, TypeScript, `vp build`, Knip, the Air sync, design, portability, README, social and Yard logo export checks, and all 15 file and collection tests.

## Family entry and privacy — 2026-12-04

The [release verification](docs/air/family-release-audit-2026-12-04.md) covers the seven candidate builds, per-view checks, the isolated CloakTools website and the pre-promotion production baseline.

The [follow-up audit](docs/air/family-entry-verification-2026-12-04.md) records the seven repaired findings, product-level coverage and remaining device checks. The [visual and artwork audit](docs/air/family-artwork-review-2026-12-04.md) compares the seven sites, records the career sleeve and recovery-page corrections, and links to the per-view ledger. The [element audit](docs/air/family-element-audit-2026-12-04.md) records the replay, mobile tool-handoff, paper contrast and control-label corrections.

## Air family icons — 2026-12-01

- [x] Install the circular web marks and square launchers for the six products and the parent mark. Update the three layered Mac projects and the seven social previews.
- [x] Inspect the production builds at phone, tablet, laptop and desktop widths in both appearances, and record browser, installed-asset and native icon evidence. [Builds and visual verification](docs/air/evidence/air-icons-2026-12-01/README.md)
- [x] Restore the IMG and Resume header positions, align the PDF standalone tools, and compare the public content and all three editor widths with the builds before the refresh. [Responsive layout measurements](docs/air/evidence/air-icons-2026-12-01/README.md#web-header-alignment-and-page-width)

## Air Finder installers — 2026-12-01

- [x] Apply the shared folded-paper help icon to the Install Guide text file and update the background. Verified the app, Applications link and help document in all three [mounted Finder windows](docs/air/evidence/air-icons-2026-12-01/finder.png).

## Web app icons — 2026-11-24

- [x] Draw two Cloakyard proposals from the rendered homepage animation. **Room to grow** uses its settled arrangement of six cubes and the open seventh cell. **Touchdown** freezes the fifth cube in flight above four, at full ink so its silhouette holds at tab size. The board includes frames captured from the running animation.
- [x] Draw two CloakPDF reports with text strokes and a ruled two-column table. **Folded report** uses overlapping sheets and a dog-ear. **Bound report** uses a cloth cover, paper edges and a ribbon, taking its cobalt and amber from the CloakTools macOS icon. Each proposal has separate editable layers, a one-ink proof and a 16 px drawing. [Review board](artwork/web-icons/index.html)
- [x] Carry the CloakIMG study’s circular enamel field, upper-left light and thin raised rim through both Cloakyard, CloakPDF and CloakResume options. The [family proof](artwork/web-icons/preview.png) places the original CloakIMG study beside the settled cubes, folded report and index card. In Chrome and WebKit, compare all seven outer silhouettes with CloakIMG at 16, 36 and 128 px and verify all six linked single-ink proofs.
- [x] Use neutral white paper with cool gray folds and edges across both PDF and Resume studies, including the 16 px SVGs. The three CloakResume index tabs reuse one outline at equal intervals in each drawing.
- [x] Inspect the board in light and dark at 390×844, 768×1024, 1280×800 and 1600×1000 in Chrome and WebKit. Compare reassembled layers to the master, toggle each layer and appearance, open both reference panels by keyboard, follow local SVG links and load the static gallery with scripting disabled. Text at 200% fits from 320 to 1600 px. Viewports were emulated.
- [x] Implement the approved Room to grow, Folded report, Index card and Framed landscape marks in the four local production builds. Update the Cloakyard directory, optical favicons, three PWA install sets and screenshots, and all four social cards. [Artwork and verification](docs/air/evidence/web-logos-2026-11-24/README.md)
- [x] Measure the logo on each public and editor shell and check the visible disc in both themes. Exercise individual tools, standalone workflows, library and batch states, recovery, popovers and update notices. [Logo size audit](docs/air/evidence/web-logos-2026-11-24/sizes/README.md)
- [x] Apply the final logo audit corrections to the PDF editor Home control, report table, IMG dark tab and standard launchers. Verify the directory copies and regenerate the four social cards. [Final family comparison](docs/air/evidence/web-logos-2026-11-24/README.md#final-logo-corrections)
- [x] Export the Cloakyard mark from the settled homepage animation in both themes, verify its faces and positions, and regenerate the social card. [Visual comparison](docs/air/evidence/web-logos-2026-11-24/settled-cubes.png)

## Cross-app consistency audit — 2026-11-24

- [x] Compare the seven web entries, three editor workspaces, tool rosters, secondary flows, overlays and recovery states. [Per-view ledger and screenshots](docs/air/consistency-audit-2026-11-24.md).
- [x] Keep the waiting-update notice clear of the PDF and IMG phone toolbars.
- [x] Show an immediately visible script-disabled entry in PDF and IMG.
- [x] Add an accessible IMG editor loading status and resolve Roll’s missing installation label.
- [x] Apply PDF’s quiet compact Export icon across all three editing workspaces. [Mobile comparison](docs/air/consistency-audit-2026-11-24.md#mobile-editor-export--air-183).

## Product landing reveals and web dependencies — 2026-11-24

- [x] Verify each public entry in Chromium and WebKit at phone, landscape, tablet, laptop and desktop sizes in both themes. Cover scroll order, immediate focus, fragments, return navigation, reduced motion, forced colours and print.
- [x] Check the production bundles, package locks and editor/launch regressions for the dependency upgrades. [Coverage, results and limits](docs/air/product-landing-reveals-2026-11-24.md).

## Homepage platform groups — 2026-11-17

- [x] Group the six productivity entries under Web apps and macOS apps, with short explanatory headings and platform-appropriate link labels; mirror the categories without JavaScript.
- [x] Inspect the directory at every required viewport in light/dark, enlarged text, keyboard/touch and reduced motion; verify links and record bounded evidence.
- [x] Pass applicable repository checks and commit this homepage-only piece. Native apps and KERR remain outside scope.

Evidence: [platform groups](docs/air/platform-groups-2026-11-17.md). Local implementation; publication is separate.

## Consistent social previews — 2026-11-16

- [x] Audit all six OG images and crawler-visible metadata, including static privacy/recovery and inherited SPA cards.
- [x] Publish one Air card composition with product-specific existing artwork; remove superseded generators and templates.
- [x] Validate 1200×630 dimensions, matching image URLs/alternatives, repeatable pixels and both-theme responsive card previews. Add the metadata/image check to every production build.
- [x] Preserve README/PWA/native screenshots and application output; update the portable Air contract and scoped evidence.
- [x] Complete required regression checks, including PDF 461, IMG 501 and Resume 373 tests.
- [x] Commit passing product pieces; merge all five product PRs, verify live HTML/PNG bytes and synchronize dev. The canonical PR records its own final Cloakyard deployment/dev receipts.

Evidence: [social preview audit](docs/air/social-preview-audit-2026-11-16.md). This is an OG asset/metadata pass; full-view and physical acceptance remain separate.

## Modern Web Guidance — 2026-11-14

- [x] Install the same upstream GoogleChrome skill through npx in all six web repositories, preserving licenses/provenance and keeping it out of runtime bundles.
- [x] Audit with retrieved guides and the limited legacy scanner; verify every finding and retain justified compatibility/output exceptions.
- [x] Add small Air 1.7.4 composition/contrast refinements; fix IMG input shortcuts, animated Cancel and the legacy recovery page.
- [x] Validate changed controls/output and cross-app views in both themes and every viewport class; inspect visual sheets and record the initial motion timeout plus unchanged passing rerun.
- [x] Keep README structure, portable bundles and dead-code checks current. No new runtime library or native change.
- [x] Promote the bounded website updates and synchronize dev; all six sites verified live in PR #55’s final follow-up. Original PDF AI work and separate native history preserved.
- [ ] Complete the existing physical-device/IME/assistive acceptance backlog; no score or software scan closes those gates.

See [the guidance audit](docs/air/modern-web-guidance-audit-2026-11-14.md) for exact coverage and evidence.

## Maintenance, privacy and dependencies — 2026-11-14

- [x] Recheck real PWA update/offline notices at desktop bottom-right and phone bottom, with shared states and work protection.
- [x] Upgrade current compatible web dependencies and native Mac dependencies; document Astro TypeScript and the approved official yt-dlp runtime exception.
- [x] Align privacy statements with actual behavior and remove duplicated policy bodies/dates; sync Air 1.7.3.
- [x] Complete all-view, all-layout, both-theme motion/component/feature audits and representative visual comparisons.
- [x] Check dead code, remove obsolete overrides/duplicates and preserve README consistency.
- [x] Commit passing pieces; promote all five product PRs; verify exact-main/live assets and dev synchronization. Canonical PR #54 records its own final CI/deployment/dev receipts.

Evidence: [maintenance audit](docs/air/maintenance-audit-2026-11-14.md). Physical-device and separate acceptance gates remain open.

## Growing family mark and refinement — 2026-11-09

- [x] Replace the five bespoke app illustrations and repeated mark with registry-driven isometric cubes and one future cell.
- [x] Keep sequential growth bounded, static fallbacks, completion-only replay and responsive containment; verify future app counts.
- [x] Finish browser/motion checks and fresh all-view family refinement, recording representative visual review and full software matrices.
- [x] Publish Air 1.7.2 portable documents and passing bounded commits; promote five product PRs, verify production assets and sync dev. Canonical PR #53 records its own final deployment/dev receipt.

Evidence: `docs/air/growing-mark-2026-11-09.md`; raw data in the isolated family's `evidence/cube-growth`.

## Refinement, cleanup and README consistency — 2026-11-09

- [x] Standardize six product and two website READMEs; validate local links, preserve published anchors and document the shared structure.
- [x] Review module/dependency and stylesheet candidates; remove confirmed unused IMG styles and redundant configuration, preserve dynamic consumers.
- [x] Refresh PDF/IMG/Resume editor/PWA/README assets, keeping documentation-only images out of the PWA cache.
- [x] Complete fresh all-view/all-layout visual comparisons and applicable feature/output checks; retain honest per-view coverage and initial diagnostic failures.
- [x] Record portable evidence, commit passing bounded pieces, promote five product PRs, verify production and synchronize dev; the canonical PR records its own final receipt.

Evidence: `docs/air/refinement-2026-11-09.md` and the isolated family's `evidence/refinement`.

## Tablet consistency follow-up — 2026-11-09

- [x] Compare all applicable views across all six websites at four tablet profiles, both themes and explicit touch input.
- [x] Fix PDF word-breaking rail labels, IMG full-editor primary Export and enlarged-text ID-photo action reflow.
- [x] Verify all-tool, secondary-flow, notice, scrollbar and motion matrices, real output and changed-piece phone/laptop/desktop coverage.
- [x] Preserve initial failures, passing reruns, per-view coverage and physical-device limits in portable evidence.
- [x] Merge/deploy PDF #234 and IMG #34, verify exact-main checks and 219 files, pass 48 live tablet comparisons and synchronize dev; canonical #51 records its own final receipt.

Evidence: [tablet audit](docs/air/tablet-audit-2026-11-09.md), including its per-view coverage ledger and manifest.

## Component corners — 2026-11-09

- [x] Complete the approved Roll #15 website-only merge; update dev without publishing native history.
- [x] Audit source radius roles and rendered editor/tool, secondary-flow and public controls.
- [x] Define Air 1.7.1 corner-role rules and sync standalone bundles; correct IMG custom roles and PDF's small-phone calendar.
- [x] Finish the all-layout/light-dark matrices and visual review, capture the per-view ledger and output evidence.
- [x] Commit passing pieces, promote the authorized website changes and verify main/deployment/dev synchronization; the canonical PR records its own final receipt.

Evidence: `docs/air/component-corners-2026-11-09.md` and its portable manifest; raw observations remain in the isolated family's `evidence/radii`.

## Mobile simplicity, motion and dependency audit — 2026-11-09

- [x] Capture baseline phone/tablet/landscape editors in both themes; preserve built output for comparison.
- [x] Implement shared compact header/Actions geometry, simpler PDF completion and Resume Preview/Edit.
- [x] Verify all tools and draft/apply/cancel/export behavior, focus and short-screen usability.
- [x] Upgrade stable web dependencies and document any demonstrated compatibility exception.
- [x] Audit all six websites, every applicable view, motion state and viewport class in both themes.
- [x] Record coverage/evidence, commit passing bounded pieces, update dev and finish the authorized PR rollout.

Evidence: [current audit](docs/air/mobile-simplicity-2026-11-09.md). Browser/visual gates pass; Drop #59, Resume #60, PDF #232 and IMG #32 are deployed and dev updated (334 exact live files). Roll #15 is merged under the explicit website-only exception, production verified, and native dev updated without publishing native work; Yard #49 is merged and carries the canonical record.

## Component-state consistency follow-up — 2026-11-03

- [x] Compare actual component states to the isolated portable Air reference, across all eleven viewport sizes, both themes and Chrome/WebKit.
- [x] Retire IMG's divergent button/field skins; inspect custom selectors, focus, scrolling and compact controls across the editors.
- [x] Repeat all-view public/privacy/recovery, PWA, editor-tool, secondary-flow and overlay audits, with an explicit per-view/component ledger.
- [x] Verify feature/output gates, remove obsolete references, record evidence, commit passing pieces and complete the authorized dev → main rollout; the canonical closeout is included in Yard #49.
- [x] Keep physical-device, real browser-zoom, software keyboard/IME and spoken-assistive acceptance explicit.

Evidence: [component audit](docs/air/component-consistency-2026-11-03.md). IMG #31, Resume #59 and PDF #231 are included in the production-verified Nov 9 follow-up; Yard #49 carries the canonical closeout.

## Full-view editor comparison — 2026-11-03

- [x] Make all applicable views the default scope for app comparisons; require a coverage ledger, including interiors and secondary/edge states.
- [x] Compare real PDF/IMG/Resume workspaces, fields, focus, canvas and dialogs in both themes and all viewport classes; preserve approved task-specific compositions.
- [x] Correct PDF heading/scrollbar drift, clarify IMG watermark placement and its invalid Scale minimum, and fix Resume date-popup stacking.
- [x] Exercise all tools/sections and applicable output, batch, picker, library, modal and recovery paths; retain the unchanged public/PWA evidence with explicit provenance.
- [x] Finish bounded product commits, promote individual dev → main PRs, verify 320 exact production assets and synchronize dev; Yard #48 carries the canonical audit closeout.
- [ ] Physical-device, OS keyboard/IME, actual browser-zoom and spoken-assistive acceptance remain separate.

Evidence: [full-view editor audit](docs/air/editor-comparison-2026-11-03.md).

## Compact notices and modal scrolling — 2026-11-03

- [x] Apply Air 1.6.0 compact bottom-right PWA notices, one shared close target and native quiet scrolling; remove superseded skins.
- [x] Keep PDF title/actions fixed, wrap long filenames in the body, and correct IMG content/focus clipping.
- [x] Complete both-theme, all-layout dialog/PWA/public audits, actual visible scrollbar drag/wheel checks, applicable unit/output/lifecycle and portability checks.
- [x] Commit all six bounded website fixes; promote Yard #46, PDF #229, IMG #29, Resume #57 and Drop #58; verify 348 live assets and synchronize their remote dev/main.
- [x] With the user’s branch exception, merge Roll website-only PR #14, verify 8 raw/3 injected production files, and update native dev without releasing native work.
- [ ] Physical Windows/iPhone, OS keyboard/IME, browser zoom and spoken-assistive acceptance remain separate.

Evidence: [compact-popup audit](docs/air/compact-popups-2026-11-03.md).

## All-layout consistency follow-up — 2026-11-03

- [x] Repeat the six-site public, privacy, neutral-link, header/footer and PWA notice matrices across phone, tablet, laptop, desktop and enlarged text.
- [x] Inspect all 26 IMG tools and 22 PDF panels in both engines, plus Resume editor/Options states; retain rendered evidence.
- [x] Correct PDF's split Cancel label and Roll's numbered labels/stale beta copy; strengthen the corresponding audit harnesses.
- [x] Complete all 228 required presence observations; merge/deploy PDF #228, Resume #56 and Roll #12, verify live files and synchronize remote dev. The canonical Yard PR records its own final checks and deployment.
- [ ] Physical iPhone/software-keyboard, OS IME, spoken-assistive and actual browser-zoom acceptance remain separate.

Evidence and rollout: [six-app audit](docs/air/all-layout-audit-2026-11-03.md).

## Family phone UX and surface motion — 2026-11-03

- [x] Audit all six active websites and editor phone flows; record source gaps and preserve output/transaction semantics.
- [x] Apply Air 1.5.0 presence to dialogs, floating controls, notices, native disclosures and compact working panels; remove obsolete immediate-only rules.
- [x] Round 1: inspect real opens/closes in phone light/dark; round 2: interruptions, keyboard, nested focus, reduced motion, enlarged text and short landscape; round 3: family comparison and tablet/desktop regressions.
- [x] Pass applicable build, unit, feature/output, portability and dead-code gates; record evidence and commit bounded pieces.
- [x] Promote products through individual dev → main PRs, verify all 347 live files and synchronize remote dev/main. Keep Drop's local unpublished work isolated. Yard #44 records its own post-merge checks and final live family acceptance.
- [ ] Physical iPhone/software-keyboard and spoken assistive acceptance remain separate.

## CloakIMG canvas-first implementation — 2026-11-03

- [x] Resume the approved mock and reconcile Air's optional compact tool-header action pattern.
- [x] Replace panel expansion measurements with a 40% canvas minimum, fixed local X / tick actions and independently scrolling controls; integrate global actions into the canvas plane.
- [x] Complete all-tool/browser/feature/output checks and visual review, including alternate states, enlarged text and breakpoint transitions.
- [x] Refresh screenshots, remove obsolete references, update evidence and commit only after required gates pass.
- [x] Promote verified product changes through dev → main PRs and verify deployment; retain separate physical-device acceptance. The canonical Yard PR records its own main/deployment checks.

IMG #27 and the four sibling product contract PRs are merged and production-verified.
Air 1.4.0 is synchronized across the family. Yard's central PR carries this record
and its own final deployment checks. See `docs/air/cloakimg-canvas-first-2026-11-03.md`.

## CloakIMG panel-toggle review — 2026-11-02

- [x] Review the current top tool-panel control with actual touch interactions in phone/tablet light/dark Chrome/WebKit.
- [x] Record the ineffective expansion cases, undersized expanded photo region and a visual Air proposal.
- [x] Explore the user's superseding canvas-first direction: minimum 40% photo viewport, canvas-integrated toolbar, scrollable controls and X / tick in the fixed tool-panel header.
- [x] Verify the interactive mock in twelve Chrome/WebKit phone/tablet light/dark states and retain evidence.
- [x] User approved the mock on 2026-11-02; save the implementation plan for 2026-11-03 (Asia/Kolkata).
- [x] Resume the approved canvas-first layout on 2026-11-03, reconcile family guidance and pass applicable automated all-tool/responsive/output gates. Physical-device acceptance remains open; the earlier useful-only toggle proposal is superseded.

Evidence: [focused visual review](docs/air/cloakimg-panel-control-review-2026-11-02.md) and [latest interactive mock](docs/air/cloakimg-canvas-study-2026-11-02.md). The latest mock is approved and its implementation plan is saved for 2026-11-03; the deployed Air 1.3.3 implementation below remains unchanged.

## Simple editor actions — 2026-11-02

- [x] Define one labelled Cancel / Apply pair for transactional tools, distinct view controls and truthful Close actions in Air; synchronize portable specifications.
- [x] Simplify IMG phone/tablet actions and remove duplicate per-tool commits; align PDF's mobile action pattern without changing document semantics or Resume autosave.
- [x] Drive actual Apply, Cancel/re-entry, Undo/Redo, failure/retry, rapid activation, tool switching and export journeys; compare output with preceding production.
- [x] Visually compare all six mobile sites and relevant editor/overlay actions in light/dark, short landscape and enlarged text; validate desktop/tablet regressions.
- [x] Record evidence, remove obsolete references, pass required gates, commit bounded changes and use the authorized dev → main rollout.
- [ ] Keep physical iPhone/software-keyboard, OS IME and spoken assistive acceptance distinct from browser automation.

## CloakIMG touch workspace — 2026-10-31

- [x] Approve the photo-first touch study; retain Air 1.3.2 materials and controls.
- [x] Implement the persistent phone dock, focused adjustments, compact tablet rail, shared tool catalogue and short-landscape composition.
- [x] Preserve the canvas, all 26 tools, pending previews, AI consent and processing; unify Cancel with the tool-entry settings/history checkpoint.
- [x] Finish both-engine visual/feature/output checks, record evidence and commit the bounded change.
- [x] Refresh truthful phone/tablet README and PWA screenshots, capture automation and manifest metadata; remove obsolete picker references.
- [x] Promote IMG dev → main by PR, verify live and synchronize dev; record the central documentation handoff for its own PR.
- [ ] Physical iPhone/software-keyboard, OS IME and spoken assistive acceptance remain separate.

Evidence: [touch workspace audit](docs/air/cloakimg-touch-workspace-2026-10-31.md). IMG #25 is merged/deployed; 89 raw asset matches, 192 live breakpoint transitions, eight compact menu/consent/batch journeys and 12 real PNG downloads with exact preceding-production parity pass. Dev/main are synchronized.

## CloakIMG deeper tool-state audit — 2026-10-30

- [x] Reinspect all 26 tools and alternate/selected/invalid/AI-ready states against Air 1.3.2.
- [x] Correct native fields, labelled switches, file browsing/retry, preset selection and enlarged-text reflow; remove obsolete styling and bindings.
- [x] Complete both-engine initial/alternate matrices and final bounded follow-up, record durable evidence and commit passing changes.
- [x] Promote IMG dev → main by PR, verify live and synchronize dev; record the central documentation handoff.
- [ ] Keep physical device, OS IME and spoken assistive acceptance separate.

Evidence: [tool-state audit](docs/air/cloakimg-tool-state-audit-2026-10-30.md). IMG #24 is merged/deployed; 89 raw asset matches, 80 live breakpoint transitions, 20 live native/control journeys and 12 live public/privacy/editor journeys pass. Dev/main are synchronized.

## CloakIMG editor re-audit — 2026-10-30

- [x] Reinspect all 26 tool panels, toolbar, picker, search, export and responsive/enlarged-text layouts against Air.
- [x] Correct verified layout, typography, target-size, shared-control and obsolete-code deviations without changing image processing or consent.
- [x] Finish final both-engine controls/toolbar checks, record durable before/after evidence and commit passing bounded changes.
- [x] Promote IMG dev → main by PR, verify production, synchronize dev and record the central handoff for its documentation PR.
- [ ] Keep physical device, OS IME and spoken assistive acceptance separate.

Evidence: [editor re-audit](docs/air/cloakimg-editor-reaudit-2026-10-30.md). IMG #23 is merged/deployed; 88 raw asset matches, 60 live toolbar/export layouts, eight live control/anchor journeys and 12 live public/privacy/editor journeys pass. Dev/main are synchronized.

## Six-app consistency and IMG vector landscape — 2026-10-30

- [x] Replace IMG's photographic landing hook with a local SVG sun/mountain composition and finite Air motion; update its OG preview and retire obsolete landing assets.
- [x] Include IMG in the family shell, privacy, artwork and cross-app PWA comparison suites.
- [x] Audit shared component families and editor/custom-control variants against Air in all six web products; preserve functional document/image output and native UI.
- [x] Inspect required responsive light/dark, enlarged text, keyboard/touch, reduced-motion/forced-colour and edge states; fix verified deviations and record exact coverage.
- [x] Pass affected feature/unit/build/design/dead-code gates, commit bounded pieces, then use the authorized dev → main rollout and verify live.
- [x] Keep physical device/OS IME/spoken assistive gates distinct from automated results; do not claim 100% acceptance from source scans alone.

Evidence: [six-app audit](docs/air/family-landscape-2026-10-30.md). Air **1.3.2** deployed through individual dev → main PRs; 358 served assets and both-engine/live family checks verified. Remote dev/main synchronized, existing local work preserved.

## Deliberate artwork replay — 2026-10-29

- [x] Add click/tap replay after completion across Yard/PDF/Drop/Resume/Roll; ignore busy presses without a queue.
- [x] Preserve static fallbacks, keyboard access, focus and existing real task controls; no separate playback controls.
- [x] Slow Drop's pixel descent by 20% while keeping the complete sequence below five seconds.
- [x] Inspect responsive light/dark and keyboard focus; pass applicable browser/product/build/dead-code/provenance checks.
- [x] Record the [audit and evidence](docs/air/artwork-replay-2026-10-29.md); preserve IMG.
- [x] Deploy the initial five replay PRs and verify all 270 published files.
- [x] Complete Air 1.3.1 cold stylesheet verification; deploy through five dev → main PRs, verify live replay/delayed CSS and all 270 public files, then synchronize dev.
- [ ] Physical iPhone/assistive and separate full-product acceptance remain open.

## iPhone Safari artwork startup — 2026-10-29

- [x] Trace the common startup restriction against WebKit's reported CPU values.
- [x] Remove the CPU-count gate from finite local artwork; preserve all accessibility, memory/data-saving and visibility fallbacks.
- [x] Reproduce the old failure and verify real animation progression/completion in WebKit and Chrome with four threads and no memory API.
- [x] Inspect all five landing pages in responsive light/dark states; run applicable product/build/provenance checks.
- [x] Record evidence, commit passing pieces, promote via dev → main PRs, verify live and synchronize dev.
- [ ] Physical iPhone Safari confirmation remains distinct from desktop WebKit mobile emulation.

## Family gathering, CloakRoll and support — 2026-10-29

- [x] Add CloakRoll's mark, destinations, requirements and Beta status to the directory and social preview.
- [x] Replace Yard's generic horizon with a finite family-material illustration; remove obsolete production shader code.
- [x] Define and apply the fifth neutral Buy me a coffee footer link across Yard/PDF/Drop/Resume/Roll.
- [x] Inspect rendered desktop/laptop/tablet/phone light/dark, check motion/static preferences and preserve IMG exactly.
- [x] Pass shared shell/policy/link matrices, applicable product tests, builds, types and dead-code/provenance checks.
- [x] Record [audit and evidence](docs/air/family-2026-10-29.md).
- [x] Deploy through individual dev → main PRs, verify production and synchronize dev.
- [ ] Keep full-product/device and existing export/security/runtime acceptance separate.

## Privacy-page consistency including CloakRoll — 2026-10-29

- [x] Compare Yard/PDF/Drop/Resume/Roll public privacy and navigation in all required viewport classes and themes.
- [x] Define Air 1.2.5 policy anatomy, explicit real home links, consistent contents and current-footer state.
- [x] Preserve all existing policy wording/revision dates and Resume’s safe in-editor policy access.
- [x] Give Yard a dedicated directory policy and register Roll in portable synchronization.
- [x] Remove superseded policy skins, callbacks and Roll’s duplicate Air package.
- [x] Verify 340 policy layouts, 1,560 family layouts, neutral links and applicable product checks.
- [x] Record [audit and evidence](docs/air/privacy-2026-10-29.md); preserve IMG’s parked tree exactly.
- [x] Commit the passing bounded changes locally on dev; no new deployment in this pass.
- [ ] Keep full-product, physical/assistive/hardware and existing export/security exceptions open.

## Repeat consistency audit — 2026-10-28

- [x] Recheck all five live sites; preserve IMG's parked redesign and explicit legacy deviations.
- [x] Verify 1,152 Chrome/Firefox public-shell layouts and 264 shared PWA layouts,
      with 54 exact notice screenshot pairs, including tablet and enlarged-text focus.
- [x] Exercise real motion at all eleven required sizes in both themes. Inspect
      actual durations: production CSS `.9s` was misread as 0.9ms in Yard's horizon.
- [x] Correct CSS time conversion in the canonical runtime and reference motion;
      pin Air 1.2.4. Preserve approved product artwork, output and native apps.
- [x] Standardize the inclusive 40rem compact boundary, menu rows and open chevron;
      remove duplicate per-app rules and compare geometry directly.
- [x] Validate the production timing regression, consumer bundles and applicable features.
- [x] Record the [visual audit and evidence](docs/air/consistency-2026-10-28.md).
- [x] Remove newly flagged build-only deepmerge from PDF/Resume/IMG; fix IMG’s
      older serialize-javascript, pass OSV and prove app/service-worker bytes unchanged.
- [x] Commit passing bounded pieces; deploy via individual dev → main PRs and verify
      all 260 live assets, 576 layouts and 96 exact render pairs.
- [x] Synchronize PDF/Drop/Resume dev; Yard documentation closeout uses the same
      PR/merge/sync workflow. IMG maintenance stays local and its draft stays parked.
- [ ] Retain remaining full-product, export and physical/assistive/hardware acceptance.

## Footer heights and PWA notice consistency — 2026-10-26

- [x] Visually compare all five websites and record the real footer/PWA deviations.
- [x] Remove Yard's extra footer row and Drop's extra footer item; share natural height and reflow.
- [x] Pin one PDF/Resume update/offline/busy/error presentation; retain work safety.
- [x] Add direct cross-app geometry/content comparison and check responsive light/dark states.
- [x] Complete applicable feature, real-worker, recovery, link and dead-code checks.
- [x] Record evidence; keep IMG legacy deviations and parked redesign explicit.
- [x] Commit passing pieces and deploy through individual dev → main PRs.
- [x] Verify production and synchronize dev.

[Air 1.2.3 visual audit](docs/air/consistency-2026-10-26.md) supersedes the prior
footer exceptions. Full product/device acceptance and export intermittency stay open.

## Public header/footer content — 2026-10-26

- [x] Audit wording, link order/destinations, credit/version treatment and compact parity.
- [x] Define the canonical Air 1.2.2 recipe; align four sites and reading/recovery surfaces.
- [x] Remove duplicate PDF recovery-footer markup and obsolete per-app footer styles.
- [x] Complete responsive light/dark, keyboard, neutral-link and applicable feature checks.
- [x] Record rendered evidence and commit passing pieces.
- [x] Deploy via individual dev → main PRs.
- [x] Verify production and synchronize dev; keep IMG parked and existing exceptions open.

[Air 1.2.2 deployment evidence](docs/air/public-shell-2026-10-26.md): 260 exact live assets,
576 live family layouts and passing final render/export comparisons. The known
Resume export intermittency recurred once and remains an explicit follow-up.

## Automatic landing artwork — 2026-10-26

- [x] User requested no Play/Pause/Replay controls on landing pages.
- [x] Remove controls and unused lifecycle API/styles; keep finite arrivals and
      static accessibility profiles. Drop shows all four forms once under 5s.
- [x] Update canonical Air 1.2.1 and portable copies; keep IMG draft unchanged.
- [x] Verify fresh responsive states, finite lifecycle and applicable full tests.
- [x] Commit passing pieces; update individual dev → main PRs, deploy, verify,
      and synchronize dev. Keep prior explicit exceptions and device gates open.

## Four-site release verification — 2026-10-26

The user authorized deployment after verification, through individual `dev` →
`main` PRs, keeping dev synchronized. This supersedes earlier local-only limits
for Yard, PDF, Drop website and Resume. IMG stays excluded; native release assets
and KERR remain unchanged.

- [x] Refresh primary npm registry metadata and apply compatible current releases.
- [x] Patch new build-tool advisories; retain only the existing PDF node-forge
      exception through 2026-11-06. Keep Astro Check's supported TypeScript major.
- [x] Review the Shaders catalog adapter and regenerate synchronized Air bundles.
- [x] Finish fresh product, responsive/motion, output and link-state verification.
- [x] Commit each passing candidate and create individual dev → main PRs.
- [x] Merge passing PRs and verify exact live deployments.
- [x] Synchronize all four dev branches with their released main revisions.
- [x] Record final deployment identities and keep remaining acceptance explicit.

Cloudflare sign-in completed. Corrected Yard's non-production command to version
uploads, keeping main as production. PDF/Drop/Resume already use version uploads.
[Fresh verification and evidence](docs/air/rollout-2026-10-26.md) pass with the
existing explicit PDF exceptions. Four initial release PRs are merged and 260 public assets match; the control-removal follow-up is also deployed and live-verified. See [Air 1.2.1 release evidence](docs/air/finite-artwork-2026-10-26.md).

## Four-app web cleanup audit — 2026-10-26

- [x] Trace current modules/exports, dependencies, custom CSS and asset/build/test consumers.
- [x] Restrict PDF/Resume Tailwind scans; remove Resume's dead grid rule, orphaned
      data attributes and unused exports. Preserve live preflight font mappings.
- [x] Record zero-issue Knip graphs and explicit entry points without a new dependency.
- [x] Complete final feature/output verification: 834 tests, 16 PDF smoke suites,
      552 family layouts, 58 exact render pairs and four exact PDF export pairs.
- [x] Record passing local commits (PDF `63781c3`, Resume `a4f7b95`, Drop `678bf2a`)
      and stop all six task-owned previews. Yard is this checkpoint. See [audit](docs/air/code-cleanup-2026-10-26.md).
- [ ] Preserve remaining product/device/export acceptance before rollout; keep IMG parked/last.

## Resume Storyline and four-app chrome — 2026-10-26

- [x] User approved implementation; ship the finite Storyline with immediate entry,
      pause/replay, static/hidden/offscreen/resize/unmount handling and no draft access.
- [x] Air 1.2.0 owns shared header/footer geometry, type, marks and neutral links.
      Correct Yard/PDF/Drop/Resume and privacy/recovery routes; remove obsolete skins.
- [x] Pass 1,104 Chrome/Firefox layouts, 824 link states / 256 keyboard checks,
      rendered desktop/laptop/phone light/dark and native Safari spot review.
- [x] Pass Resume 373 tests, 349 entry layouts / 14 journeys, 68 artwork layouts
      and eight animated arrivals; PDF 461 units / 16 smoke suites / 68 artwork;
      Drop 432 site layouts / 34 journeys / 68 artwork; Yard/shared checks.
- [x] Refresh Resume PWA/README/OG captures; record cleanup/evidence and local commits.
      Preserve IMG's parked draft; validate portable maintenance in isolation.
- [ ] Complete remaining physical/assistive/hardware and prior full-product/export
      acceptance. Rollout remains a separate stage; no push/deploy in this piece.

[Audit and evidence](docs/air/storyline-family-2026-10-26.md). The prior audit's
32px mark exception was mistaken and is superseded by this correction.

## Family public-page comparison — 2026-10-25

- [x] Compare Cloakyard/PDF/Drop against Air 1.1.0; correct typography, gutters,
      compact headers, focus contours, neutral links and policy cadence.
- [x] Verify 480 Chrome/Firefox layouts, 596 link states / 202 keyboard checks,
      rendered desktop/laptop/mobile light/dark and native Safari spot review.
- [x] Recheck applicable features: PDF 461 units, 16 smoke suites, 66 recovery
      and 68 artwork layouts; Drop 432 site layouts / 34 journeys and 68 artwork
      layouts; Yard horizon/runtime/portable checks. All pass.
- [x] Remove superseded CSS, add reusable family regression, record independent
      product evidence and passing local commits (see latest handoff).
- [x] Prepare a separate animated Resume “storyline” study for visual review.
- [x] Approve Resume's new motif before production implementation (2026-10-26). Preserve its
      remaining full-product/export follow-ups; IMG remains last.

[Findings, evidence and scope](docs/air/family-comparison-2026-10-25.md).
Physical/assistive/hardware acceptance stays open. No push/deployment in this piece.

## Product landing artwork — 2026-10-25

The user approved the PDF page unveiling and Drop falling file pixels after
interactive visual review. Implement PDF first, then Drop; other product artwork
remains exploratory. Local commits are authorized. This piece does not deploy.

- [x] Add the approved material/motion rules to Air 1.1.0 and
      synchronize the portable specifications without changing other app UIs.
- [x] PDF: anchored front page, rear-sheet unveiling, immediate existing PDF
      input/editor handoff, finite/reduced/hidden lifecycle and shader cleanup.
- [x] Drop: falling square pixels, distinct file/package/disc/archive forms,
      visible pause/resume, static/no-JS fallback and shader cleanup. Preserve
      factual copy/download/install links; move the real screenshot below the hero.
- [x] Validate desktop/laptop/tablet/mobile light/dark, enlarged text, keyboard,
      coarse input, reduced/forced colours, visibility and all applicable features.
- [x] Record evidence, cleanup and passing local app commits: PDF `f6a2503`,
      Drop `3755dcc`. Each app has `docs/air/evidence/product-artwork-2026-10-25/`
      and a validation record. PDF: 461 units, 16 smoke suites, 68 artwork layouts;
      Drop: 432 site layouts/34 journeys, 68 artwork layouts/four forms. Both pass
      link conformance, fallbacks, lifecycle and native Chrome 200% zoom. Physical,
      assistive and final family cross-browser acceptance remain open.
- [x] Update 29 CLI-managed global/project skill installations with `npx`.
      Remove unavailable IMG `docs-react`, as explicitly requested; retain
      repository-owned custom skills and the parked IMG UI draft. See
      [skill maintenance](docs/air/skills-2026-10-25.md).
- [x] Finish the shared contract, evidence and handoff. Commit consumer maintenance:
      Resume `89a2ba3` (373 tests), IMG `6e5a974` (470 tests in an isolated staged
      snapshot). Both pass lint/build; IMG's parked design draft remains uncommitted.

The two production horizons, shader build emitters, obsolete GPU tests and current
website references are removed. Canonical shader studies remain for other apps.
Drop's pixel script is 1.94 kB gzip; neither app gains a runtime dependency.
Other landing motifs still need their own visual approval. No push/deploy here.

## Neutral content links and hover — 2026-10-19

- [x] Audit all links, including content/installation/privacy links, and remove
      blue text from resting and hover states in Cloakyard/Drop.
- [x] Air 1.0.6 defines neutral text, inline underlines, angled cues and blue focus
      outlines; shared reading/reference styles and all portable copies agree.
- [x] Add a portable all-link colour/hover/focus browser check and extend Drop's
      full website matrix to catch content-link drift.
- [x] Visual/feature gates, bounded commits and production verification pass.
      Root/PDF/Drop are live: 162 matching assets, 580 live link-state checks and
      202 keyboard checks. Resume/IMG stay local; the parked IMG draft is preserved.

Evidence: `docs/air/neutral-links-2026-10-19.md`.

## Approved hyperlink treatment — 2026-10-19

- [x] Restore the approved angled hyperlink cue throughout the family, including
      lower source links; preserve forward action/download/back/disclosure semantics.
- [x] Correct Drop's blue Source cascade and footer-credit drift. Check compact
      menus; apply neutral navigation/credits in IMG's parked draft too.
- [x] Air 1.0.5 records the user's explicit preference and supersedes 1.0.4.
- [x] All checks and bounded commits pass. Root/PDF/Drop corrections are live
      through PRs #13/#205/#41; 162 matching files and 72 live layout/link cases
      pass. Resume/IMG remain local; parked IMG draft is preserved.

Evidence: each repository's `docs/air/hyperlinks-2026-10-19.md`.

## Landing navigation arrow consistency — 2026-10-19 (superseded)

- [x] Standardize forward arrows across header/content/footer links: straight right,
      including outbound links. Keep meaningful back/download/disclosure icons.
- [x] Fix Cloakyard and PDF shared/recovery headers, Resume header/footer and the
      parked IMG header draft. Drop already complies. Preserve destinations/targets.
- [x] Air 1.0.4 owns the rule; remove the shared gallery's diagonal glyph and hover.
- [x] All five pass 110 required viewport/theme cases plus ten enlarged-text cases;
      compact menu/Escape, focus and reduced motion pass. Navigation captures reviewed.
- [x] Required checks pass; bounded commits saved. Root/PDF correction deployed
      through PRs #12/#204, with 145 matching live files and 48 live layout/text
      cases. Resume remains local;
      IMG contract committed, header integration preserved in the parked draft.

Evidence: each repository's `docs/air/link-arrows-2026-10-19.md`.

## App-coloured landing horizons — 2026-10-19

- [x] Apply the user-selected scope of all five landings: Cloakyard/PDF blue,
      Drop teal, Resume green and IMG coral, using their original logo stops.
- [x] Air 1.0.3 owns artwork-only theme tokens; shader and static SVG share colour.
      Preserve neutral UI, shared focus, finite motion and output data.
- [x] Validate 60 responsive/theme cases and ten real GPU theme checks; inspect
      desktop/laptop/phone in both themes. Root runtime/type/build, PDF 461 units /
      68 horizon layouts / 16 smoke suites, Drop 432 layouts / 34 journeys / six
      fallbacks, Resume 303 production tests and IMG 470 tests / GPU fallbacks /
      exact PNG RGBA export pass. Exact sync and standalone portability pass.
- [x] Add IMG's missing horizon as a bounded piece, preserving its parked refresh
      draft. Full IMG migration remains pending and last; Resume wheel is next.
- [x] Deploy Cloakyard/PDF/Drop colours after explicit authorization: dev → main PRs
      #11/#203/#40, all CI/builds pass; 162 matching live files, 36 responsive/theme
      cases, six GPU themes and PDF six actual output workflows pass. Evidence in
      each deployed repo: `docs/air/brand-deployment-2026-10-19.md`. RC artifact unchanged.
- [ ] Publish Resume/IMG colours with their completed migrations; both remain local.
- [ ] Physical GPU/battery/thermal and spoken assistive acceptance remain open.

Evidence: each repository's `docs/air/brand-horizons-2026-10-19.md` and adjacent
`evidence/brand-horizons-2026-10-19/`.

## Working rules

- `[ ]` pending, `[-]` in progress, `[x]` complete with evidence. A new document or
  token file does not mean the app is migrated. Do not check off untested states.
- Every UI source is tracked in [the surface inventory](docs/air/surface-inventory.md).
  Add newly discovered routes, custom components and states before implementing.
- Every code piece follows implement → inspect → feature-test → record → commit.
  Test failures and unavailable tests stop that piece's commit. Keep unrelated
  user changes out. Never substitute a screenshot for functional verification.
- Per-app migrations may need several commits. Complete shared foundations first;
  carry any shared corrections back to all migrated apps before advancing.
- After the initial Air refinements land, include a legacy-design cleanup pass in
  each migrated piece before its validation and commit. Track remaining findings
  in Phase 7; replacing a screen does not finish its migration while obsolete
  design code or authoritative references remain.
- Evidence belongs in `docs/air/validation.md`; large screenshots may stay in
  task-owned output with exact paths recorded. Record actual viewport/theme/state.

## CloakDrop RC and Air installer checkpoint (2026-10-19)

- [x] Review September 6/10 release naming, artifact and verification conventions.
- [x] Latest compatible website dependencies and CI actions (`27953ff`); clean install/tree,
      zero audit findings, asset sync/check/build/dry run and no-transform local responses.
- [x] User explicitly retains the official yt-dlp bundle and documented frozen-runtime
      exception; TypeScript6 remains supported. No custom runtime dependency added.
- [x] 626 optimized core tests / 87 suites; fresh arm64 Debug/Release, strict lint and
      localization pass. Website 432 layouts / 34 journeys and horizon GPU/six fallbacks pass.
- [x] User-requested Air installer (`df413b2`): regular typography, canonical light
      palette, open composition, finite-artwork horizon and native drag targets preserved.
      Normal Finder layout, 20 inventory records, 18 portability checks and exact sync pass.
- [x] Prepare local `CloakDrop-v1.0.0-rc.1.dmg`, build20261019: 48,181,551 bytes,
      SHA-256 `c363dc38e9cd48ade60b74458f0f3f83c5dd666f60332af274134086556c9471`.
      RC documentation `a870941`. Direct DMG launch/About, actual checksum transfer, helper loading, 295 file/link
      comparisons, strict signatures and filesystem verification pass. Exact FFmpeg9.0.2
      source/licenses included; release draft, manifest and checksums saved.
- [x] Explicitly authorized RC publication: tag `v1.0.0-rc.1`, release notes and both assets
      published with matching SHA-256 digests; publication evidence `6ac533f`.
- [x] Explicitly authorized Air website deployment: pushed `codex/air-refresh` at `6ac533f`,
      successful Cloudflare build, version `f99e2602` promoted to 100% traffic. Live
      18 byte-matched responses/no-transform, 432 layouts/34 journeys, GPU/six fallbacks
      and desktop/laptop/phone light/dark review pass. Evidence commit `8ce17f9`.
- [x] Integrate Drop Air source into dev and main through PR #40 (`5ee9a01`);
      production colour version `38ca8179` verified at 100% traffic.
- [ ] Candidate remains ad-hoc and unnotarized; Developer ID/App Group/device/assistive gates remain open.

Evidence: Drop `docs/audits/2026-10-19-{dependencies,installer,rc.1}.md` and
`docs/releases/v1.0.0-rc.1.md`, plus the website deployment audit and
`docs/air/evidence/deployment-2026-10-19/`. Resume wheel is next; IMG remains parked last.

## Release checkpoint and landing follow-up (2026-10-19)

- [x] Cloakyard dev → main [PR #9](https://github.com/cloakyard/cloakyard/pull/9), production build and [v1.0.0 release](https://github.com/cloakyard/cloakyard/releases/tag/v1.0.0). Exact live asset hashes, 12 production responsive/theme cases, menu/Escape and no-JS pass.
- [x] PDF dev integration and [PR #201](https://github.com/cloakyard/cloakpdf/pull/201); 459 initial units, 16 production browser suites and real PWA update integration pass.
- [x] Fix the 79 high CodeQL findings locally: private test evidence directories and escaped portable-reference values. Fresh 461 units, reference logic/browser, canvas/AI modal/PWA and portability checks pass; no security gates weakened.
- [x] Remote CodeQL passes after `cab22ba`; all 79 high findings cleared without exceptions.
- [x] PDF’s canonical landing horizon (`62161d9`): 68 layouts, real GPU/fallbacks, 461 units, 16 smoke suites, 44-layout PWA integration and Safari rendered/navigation review pass.
- [x] PDF #201 CI and main merge `41273ae`; live built-asset hashes and true 404 pass.
- [x] Production payload integrity: root PR #10/main `6bd318f`, PDF #202/main `4277829`, all CI/deploy checks pass. Both live sites serve `no-transform` without injected analytics/challenge scripts. Live asset hashes, home 12 layouts, PDF six output workflows/68 horizon layouts/GPU lifecycle and four editor captures pass. Published Cloakyard v1.0.1 and CloakPDF v2.0.0.
- [x] CloakDrop page horizon `0cdd8fd`: 432 layouts, 34 journeys, real GPU lifecycle/six fallbacks, Safari, Astro build/check and portability pass. Subsequently deployed and production-verified in `8ce17f9`.
- [x] Resume CloakResume logo/photo controls (`9cc74df`).
- [x] CloakResume colour wheel software acceptance complete; local checkpoint recorded in the handoff. IMG remains last.

Evidence: `docs/air/evidence/releases-2026-10-19/`. Physical/device gates remain open.

## Latest bounded piece — CloakResume résumé review (2026-10-21)

- [x] Air persistent frame/loading, neutral four-tab report, full captions/findings/labels and semantic data colours. Close stays reachable; tab anchors are stable across report lengths.
- [x] Preserve numeric scoring, keyword counts, report ordering, the 25-finding cap/remaining count and complete Parse text. Retire obsolete shells, scan decoration/delay, ignored props and wide-dialog aliases.
- [x] Actual known/unknown/compressed progress, completion-only timestamps, duplicate scan guard, retry and stale-edit handling. Keyboard/resize focus, JD/field handoffs, nested save failure and swipe/cancel pass.
- [x] 1,154 layouts and 14 contrast pairs across required sizes/themes/text/input modes. Native Safari and Firefox actual 200% reviewed; own tabs closed and zoom restored.
- [x] 349/349 production tests in 9 files, zero skips; 165 editor cases and all 34 template/paper cases × five fixtures. Check/build, 80-source inventory, 18 portability and exact sync pass. Runtime/dist frozen during suite.
- [x] All 34 before/after output images/geometry and actual A4/Letter PDF rasters match. Evidence: Resume `docs/air/evidence/resume-review-2026-10-21.json`; local checkpoint `ed2a25d`.
- [ ] Next: compact Options sheet and export controls, then PWA/static recovery and actual assets. Physical/assistive gates remain open. No push/deploy; IMG stays last and parked.

## Previous bounded piece — CloakResume template library (2026-10-21)

- [x] Shared Air wide dialog/sheet, labelled search and neutral selection; readable metadata precedes all 17 actual previews. Filtering preserves stable dialog geometry.
- [x] Name/description/level/category matching, composition, clear/no-results, selected state, untouched sample fallback and content-only drafts preserved.
- [x] Background inertness, keyboard wrap/return, nested save-error and emulated swipe/cancel pass. Fixed responsive toolbar remount and focus return after losing a compact opener.
- [x] 386 distinct layouts and eight contrast pairs, desktop/laptop/tablet/phone, themes, enlarged text, coarse/fine and forced colours. Native Safari and Firefox actual 200% reviewed.
- [x] 338/338 production tests in eight files, zero skips; 158 editor cases and all 34 template/paper cases × five fixtures. Check/build, 79-source inventory, 18 portability and exact family sync pass. Runtime/dist stayed frozen during the serial suite.
- [x] All 34 before/after template images/geometry and actual A4/Letter PDF rasters match; document colour, JSON and output retained.
- [x] Local checkpoint `5a001e5`; evidence in Resume `docs/air/evidence/template-library-2026-10-21.json`; appendix, inventory and validation updated.
- [ ] Next: all four review panes, then overflow/export/PWA/static recovery and actual assets. Physical/assistive gates remain open. No push/deploy; IMG stays last and parked.

## Previous bounded piece — CloakResume content sections (2026-10-21)

- [x] Complete source/empty/populated acceptance for all 13 sections. Award/Certification year fields and Stats/Extras pairs use content-aware reflow; imported strings and separate arrays/IDs remain intact.
- [x] Neutral Target JD notice and Air Analyze action, including native Safari opener focus return; associated Profile help. Removed the unused legacy uppercase/mono label skin.
- [x] 1,666 distinct layouts, 16 contrast pairs; 130 JD rechecks after final icon correction. Desktop/laptop/tablet/phone, short landscape, themes, enlarged text, coarse/fine, forced colours, Safari and actual Firefox 200% reviewed.
- [x] 323/323 production tests in eight files, zero skips (443.4s); 143 editor cases and all 34 template/paper cases × five fixtures. Check/build, 79-source inventory, 18 portability and exact family sync pass. Runtime/dist stayed fixed during the serial suite.
- [x] All 34 before/after template captures/geometry and both actual A4/Letter PDF rasters match. Existing JSON, rich text, dates, photo/logo, CSV, hints, reorder/removal and restore workflows preserved.
- [x] Local checkpoint `b75eb76`; inventory, product appendix, validation, proof captures and handoff current. Evidence: Resume `docs/air/evidence/content-sections-2026-10-21.json`.
- [ ] Next: template library, then review/overflow/export/PWA/static recovery and actual assets. Physical input/IME/assistive gates remain open. No push/deploy; IMG last and parked.

## Previous bounded piece — CloakResume writing hints (2026-10-21)

Local implementation/evidence commit: Resume `f334b66`. No push or deployment.

- [x] Air hint trigger/popover, full phrase/reason, neutral explicit replacements and visible close. Shared viewport positioning, immediate opening and responsive touch targets.
- [x] Six real grammar-field consumers preserve exact first-match replacement, rich text, later occurrences and saved data. Escape/close/Tab/outside dismissal and disappearing-trigger focus pass. Review jumps now focus the named field; Target JD stays outside the grammar scan.
- [x] Retired duplicate placement/animated presence, tiny mono/uppercase chips, tinted actions, unused .popover skin and decorative field-glow animation.
- [x] 452 responsive/theme/text/edge cases, 26 contrast pairs; Safari and Firefox actual 200%. All 34 template/paper captures and both exported PDF render comparisons match exactly.
- [x] Full 318/318 production tests in eight files, zero skips, stable build; 138 editor cases and all 34 template/paper cases. Check/build/79-source design/18 portability/exact sync pass. Evidence: Resume `docs/air/evidence/writing-hints-2026-10-21.json`.
- [ ] Next: remaining content-section interiors and complete section acceptance, then template/library/review/overflow/export/PWA/static recovery and actual assets. Full Resume and physical/assistive acceptance remain open. IMG last.

## Previous bounded piece — CloakResume primary colour (2026-10-21)

Local implementation/evidence commit: Resume `a31e681`. No push or deployment.

- [x] Canonical Air HSV wheel, Brightness, exact hex and optional native precision ranges; all ten presets and original stored colours preserved.
- [x] Shared desktop/compact portal, short/visual viewport handling, keyboard/focus, pointer rollback and independent phone swipe/cancellation. Removed duplicate HSL/lightness code and unused colour event bridge.
- [x] 195 responsive/theme/text/edge cases, 14 contrast pairs; Safari and Firefox actual 200%. All 34 template/paper captures and both Poppler-rendered PDF exports match the baseline exactly.
- [x] Full 310/310 production tests in eight files, zero skips; 130 editor cases and all 34 template/paper cases. Check/build/79-source design/18 portability/exact sync pass. Evidence: Resume `docs/air/evidence/colour-controls-2026-10-21.json`.
- [x] Writing-hint follow-up completed as `f334b66`; remaining scope is tracked in the latest checkpoint.

## Previous bounded piece — CloakResume logo/photo (2026-10-19)

- [x] Air Profile/Skills logo search and photo controls, unknown imported values, exact bytes, existing validation/race/cancellation and focus. Commit `9cc74df`.
- [x] Stable touch target geometry, shared date/logo viewport placement, forced-colour selection and obsolete cr-control removal.
- [x] Full 303/303 in eight files, 372.83s, zero skips; 123 editor and 34 template/paper cases. 320 layouts, 20 contrast pairs and 256 date regressions; Safari/Firefox 200%, forced/reduced and emulated touch pass.
- [x] Check/build/78-source design/18 portability/exact sync; eleven PNGs and compact evidence/checks in Resume `docs/air/evidence/logo-photo-2026-10-19.json`.
- [ ] Next: shared colour wheel, remaining sections/hints/review/library/export/PWA/static recovery and actual preview assets. Human/device gates remain open. IMG last.

## Previous bounded piece — CloakResume partial dates (2026-10-19)

Resume `648842d` completes MonthYearField, Experience Current job and Education
Present. The full product remains in progress.

- [x] Air date fields, separate clear targets, popup and neutral selection grid; responsive date/role pairs and a 44px Current job row. Remove old date skins and exclude Air popups from legacy skin/focus rules.
- [x] Preserve imported raw strings, month/year/year-only/empty/Present, prior-end restoration and output. Include out-of-range imported years in the picker.
- [x] Restore focus after disappearing clear/year controls, support nested Escape and non-modal Tab exit, keep closing controls inert and popup content reachable on short/enlarged screens.
- [x] 256 layouts, 20 selection/clear journeys, 52 contrast pairs, emulated touch cancel, forced colours/reduced motion, native Safari and Firefox actual 200%. Full 300/300 tests in eight files, zero skips; 120 editor and all 34 template/paper cases.
- [x] Check/build/78-source design/18 portability/exact sync pass. Six proof PNGs and compact evidence/log: Resume `docs/air/evidence/date-controls-2026-10-19.json`; full local records `/tmp/cloakresume-air-dates/`. No dependency, template, output or schema changes.
- [ ] Next: logo search/profile photo, then wheel, remaining sections/hints/review/library/export/PWA/static recovery and preview assets. Physical/device gates remain open. IMG stays last.

## Previous bounded piece — CloakResume contact and native selects (2026-10-19)

Resume `9d4e7f9` completes contact fields and the shared native select. The full
product remains in progress.

- [x] Air labels, fields, validation and entry headings; preserve all nine contact kinds, exact values, input/autofill semantics and imported custom proficiency.
- [x] Use canonical native selects and content-sized field pairs. Remove the legacy nested contact skin, uppercase labels and duplicate select arrow. Preserve browser/OS fallback menus.
- [x] 128 responsive/theme/text layouts, 20 keyboard/popup journeys, 28 contrast pairs, forced colours, native Safari and Firefox actual 200%. Full 298/298 production tests in eight files, zero skips; 118 editor and all 34 template/paper cases.
- [x] Check/build/78-source design/18 portability/exact sync pass. Six proof PNGs and compact evidence/log in Resume `docs/air/evidence/contact-selects-2026-10-19.json`; full records in `/tmp/cloakresume-air-selects/`. No dependency, template, output or schema changes.
- [ ] Next: month/year dates, Experience Current job and Education Present; then logo/wheel, remaining sections, hints/review/library/export/PWA/static recovery and preview assets. Physical/device gates remain open. IMG stays last.

## Previous bounded piece — CloakResume repeated entries (2026-10-19)

Resume `bcbf8ff` implements open repeated-entry headings/actions, empty/Add guidance
and full-width nested bullets. The complete product remains in progress.

- [x] Consolidate three bullet editors and duplicate removal state; remove obsolete sub-card skins and compact/stack flags. Saved schema/output remains unchanged.
- [x] Stable UI-only keys preserve duplicate bullets, selection and formatting through moves. Guarded boundary actions, contextual names, announcements, Escape and survivor/Add recovery retain predictable focus, including Safari pointer activation.
- [x] Contain live announcements in their list; enlarged phone panes cannot scroll their hidden parent blank. Confirm remains visible at the action.
- [x] 640 populated/confirmation layouts, 240 empty layouts, 37 contrast pairs, forced colours/reduced motion, native Safari and Firefox actual 200%. Full 297/297 production tests in eight files, zero skips; 117 editor and all 34 template/paper cases.
- [x] Check/build/design/18 portability/exact sync pass. Six proof PNGs and compact evidence are in Resume `docs/air/evidence/repeated-entries-2026-10-19.json`; full local records in `/tmp/cloakresume-air-entries/`.
- [ ] Next: contact fields/native selects and custom proficiency values, then remaining date/logo/wheel/section, hint/review/library/export/PWA/static recovery and preview assets. Physical/device gates remain open. IMG stays last.

## Previous bounded piece — CloakResume writing fields (2026-10-19)

Resume `4ba267c` migrates shared text/CSV/textarea and rich formatting. The full product remains in progress.

- [x] Air labels/help/validation, single field contour, readable touch input and 44px formatting/hint targets. Remove empty hint reserves, compact size flags and superseded CSS.
- [x] Preserve rich text, selection/caret, auto-grow/scroll, raw CSV, title limits and saved/output data. Retire stale field handlers so deleted bullet text cannot be resurrected by formatting.
- [x] 384 layouts, 32 contrast pairs, invalid/selected/forced-colour states, native Safari and Firefox actual 200%. All 290 production tests pass in eight files with no skips, including 110 editor cases and all 34 template/paper cases.
- [x] Check/build/design/18 portability/exact sync; no dependency or output-source change. Preserve legacy contact's independent clipping/validation assertions while asserting Air's field contour directly.
- [ ] Repeated-entry and bullet chrome, reorder/removal identity/focus, select/contact/date/logo/wheel, hint popups/review/templates/export/PWA/static recovery and actual preview assets remain open.
- [ ] Physical keyboard/touch/IME, spoken assistive and hardware gates remain open. IMG stays parked and last.

## Previous bounded piece — CloakResume editor shell (2026-10-19)

Resume `30696b5` implements the editor frame and navigation; the complete product remains in progress.

- [x] Air header/actions, original 32px mark with 44px link, 72px rail, 360/420px writing-panel frame, section picker and paper/view choices.
- [x] Keep preview zoom/scroll/pinch/100%/Fit available in a separate dock. Preserve compact equal panes, expanded preview and skip navigation; support short landscape side by side and remove the rotation blocker.
- [x] Retain keyboard focus across compact section handoffs. Fix genuine 320px formatting/bullet containment by wrapping the three action rows, preserving original feature assertions and 44px targets.
- [x] 324 layouts, ten complete 13-section/zoom/paper journeys, 60 contrast pairs, native Safari and Firefox actual 200%, forced colours and emulated pinch. All 287 tests in eight files pass with no skips; all 107 editor and 34 template/paper cases still run.
- [x] Remove retired shell styles, rotation code and unused shell/brand tokens. No new dependency or template/PDF/font/data source change; check/build/design/18 portability/exact sync pass.
- [ ] Shared writing fields are implemented above; continue repeated entries, every section, widgets/wheel, library/review/export, PWA/static recovery and OG/PWA/README assets. Ready Offline remains oversized at enlarged text and belongs to the pending PWA slice.
- [ ] Physical touch/software keyboards, OS IME, spoken assistive and shader hardware gates remain open. CloakIMG stays parked and last.

## Previous bounded piece — CloakResume entry and recovery (2026-10-19)

Resume `eda6df6` adopts Air on the start page, privacy, confirmations and render recovery.

- [x] Preserve blank/sample/import/browser-restore; validate files before guarded replacement, retain drafts on cancellation/error, disable duplicate pending reads.
- [x] In-flow compact menu, short-landscape entry, Safari opener focus, keyboard/inert recovery, privacy swipe/cancel and honest saved-draft error recovery.
- [x] 341 layout cases, 14 journeys, 124 measured contrast pairs; native Safari and Firefox actual 200% zoom; finite horizon/reduced/offscreen/unmount checks.
- [x] Full 288-test production pass, including 107 editor cases and all 17 templates × A4/Letter × five fixtures; check/build/design/18 portability/exact sync pass.
- [x] Remove retired entry/privacy/proof/reveal CSS and correct historical audit authority. Keep the optional shader out of the offline shell. No template/output/font source or dependency change.
- [x] Editor shell and section navigation followed in the checkpoint above; interiors, widgets/review/PWA/preview assets remain open.
- [ ] Physical touch/software keyboard, OS IME, spoken assistive and physical GPU/battery acceptance remain open. IMG stays last and parked.

## Previous bounded piece — Complete CloakDrop website (2026-10-19)

Drop `e5f2bac` implements all three static routes and the 1200×630 OG card.

- [x] Shared Air home/header/footer, in-flow compact navigation, product/privacy/install groups, source-derived policy contents and true 404 recovery.
- [x] Preserve download/release/platform/signing guidance, policy meaning/revision and every native screenshot/logo byte. Swift/native UI is unchanged.
- [x] Remove legacy palette/fonts, overlay menu, repeated stats, unused components/icons and reveal/scroll-progress code. No production dependency added.
- [x] Pass 432 layout observations, 34 journey records, 374 contrast pairs, 18 active-policy destinations, no-JS/reduced-motion/forced-colour/history checks, asset sync/Astro check/build/design/18 portability/exact sync.
- [x] Inspect desktop/laptop/tablet/phone light/dark, enlarged text and OG; native Safari and Firefox actual 200% zoom/keyboard/recovery pass. Fix the native Firefox anchor focus issue before commit.
- [ ] Physical touch and spoken assistive acceptance remain open. This earlier website-only checkpoint did not certify native delivery; later RC and production edge evidence are recorded above.
- [x] Resume entry/recovery followed in the checkpoint above; its full editor is next. CloakIMG remains last and parked.

## Previous bounded piece — PDF software acceptance and revised rollout (2026-10-19)

PDF `b9d67a9` closes the final software acceptance matrix. The user revised the
remaining order: **CloakDrop website → CloakResume → CloakIMG last**.

- [x] Both shipped AI tiers × both verified original fixtures; real initial/warm loading, grounded facts, keyboard tier swap/cancel, generated summary and memory release/reload.
- [x] 256 model-picker layout cases and 192 synthetic modal cases; 459 units/47 files, code/dead/build/131 assets/design/18 portability gates pass.
- [x] Correct stale model/backend/cache-size references and harness consent/cleanup; no production behavior, styling or dependency change.
- [x] Reconcile Phase 3 software/output checks against PDF `docs/air/acceptance.md`; preserve dated evidence and distinguish cached runs from fresh downloads.
- [ ] Physical touch/software keyboard, OS IME, spoken assistive, physical QR scanning and shader hardware acceptance remain open. Other inference hardware/engines are unverified.
- [x] Finish Drop website (`e5f2bac`).
- [ ] Finish Resume, then IMG. A small IMG landing/import draft is parked uncommitted; it is not a completed slice and must be fully revalidated when resumed.

## Previous bounded piece — PWA active-work safety (2026-10-19)

PDF `c3d3264` fixes reproduced loss of a pending editor draft on Update now.

- [x] Defer updates in editor/standalone work, explain save/download/home, preserve Later and return-home availability.
- [x] Guard other-tab activation and editor handoffs racing the delayed reload; preserve future notices after initial cache feedback.
- [x] Real waiting-worker, pointer/keyboard, metadata Save/export, two-tab, standalone queue and race checks; 44 responsive/theme/text cases.
- [x] 459 units/47 files, sixteen production smoke suites, code/dead/build/design/18 portability, root checks and exact sync.
- [x] Inspect desktop/laptop/tablet/phone light/dark, 320px enlarged text and forced-colour/reduced-motion captures; save evidence and update acceptance map.
- [x] Final supported AI tier/device matrix and real-model runs completed in `b9d67a9`; Drop website is next. Human/device acceptance remains open.

## Latest bounded piece — Static recovery and acceptance map (2026-10-19)

PDF `82762c4` replaces the retired static Workbench page with a build-owned Air
entry and preserves true 404 responses after installation.

- [x] Shared pinned CSS, original mark, useful safe path text, skip/home links and no-JS recovery.
- [x] 66 responsive/theme/text cases, installed routes, valid offline entry, all required checks, 458 units, sixteen smoke and seven extended suites.
- [x] Inspect desktop/laptop/tablet/phone light/dark, Safari light/home and Firefox actual 200%/home.
- [x] Map broad Phase 3 to dated evidence in PDF `docs/air/acceptance.md`; retain human/device gates.
- [x] Reproduce and protect real PWA update with active editor/standalone work (`c3d3264`); remaining AI software acceptance and IMG stay next.

## Latest bounded piece — Install previews and OG design (2026-10-19)

PDF **`02552f1`** replaces legacy PWA/README images with real Air editor captures
in both themes. A composed OG card uses the actual editor, original mark and local
Air CSS; metadata/alternatives and the default manifest surface now agree.

- [x] Publish four synthetic-document captures; inspect desktop/laptop/tablet/phone light/dark and the 1200×630 OG card.
- [x] Remove old device-named assets/references; simplify the OG generator and document reproducible capture.
- [x] Pass 458 units, six standalone output workflows, routing/search, 176 tool selections and 176 responsive layouts; built manifest, 9 PNG paths/bytes and Chromium installability pass.
- [x] Pass required code/dead/build/asset/design/portability/root/six-document sync checks and save evidence.
- [x] Static recovery and broad Phase 3 evidence mapping completed in `82762c4`; PWA active-work integration remains next.

## Previous bounded piece — Tool registries and session lifecycle (2026-10-19)

PDF **`00bdee0`** removes redundant standalone flags/filter/lazy aliases,
derives complete route maps and rejects unknown/inherited tool ids. Session ownership
prevents queued work after exit and retires late transform previews. No dependency added.

- [x] Pass 456 units, 25 browser suites, 176 tool selections, 176 navigation layouts, 141 recovery captures and 70 N-up layouts/23 real output sheets.
- [x] Review desktop/laptop/tablet/phone light/dark and production Stamp→Metadata Save/Undo. Preserve device/assistive acceptance gates.
- [x] Update canonical/portable PDF rules, authoritative contributor references and the 91-source inventory; record cleanup and test evidence.
- [x] PWA/README screenshots, OG design and metadata completed in the newer preview checkpoint. Full-PDF acceptance and family rollout remain open.

## Previous bounded piece — Air foundation and Select (2026-10-19)

PDF **`7bed615`** removes the old token/palette layer and two unused UI fonts.
Root surfaces, typography and layering now use Air directly. Select retains full
labels and immediate interaction; document fonts and real output remain preserved.
Details and remaining gates are in the final AIR-07 checkpoint and handoff.

- [x] Pass 453 units, 25 browser suites, 70 N-up layouts/23 real output sheets and 141 recovery captures.
- [x] Inspect desktop/laptop/tablet/phone light/dark, enlarged text, Safari and Firefox actual 200%; retain device/assistive acceptance gates.
- [x] Update portable PDF requirements and the 91-surface inventory; remove obsolete runtime style references without new dependencies.
- [x] Non-visible registry/lifecycle consumers audited in the latest checkpoint. Full-PDF acceptance and IMG/Resume wheel adoption remain open.

## Previous bounded piece — Editor wrappers/history (2026-10-19)

PDF **`b9738c0`** retains history focus and protects busy history actions. N-up uses
PrimaryAction directly; unused provider/history APIs and WholeDocPanel are removed.
The canonical disabled-icon fix is synchronized across the family. Details and
remaining gates are in the final AIR-07 checkpoint and [handoff](docs/air/RESUME.md).

- [x] Pass 453 units, 25 distinct browser suites, required code/dead/build/design/portability and responsive/native-browser review.
- [x] Preserve earlier inventory evidence, record the 91 current surfaces and commit the bounded PDF piece.
- [x] Shared bundle commits after required checks: IMG `aa9f6f8`, Drop `0a3a5b5`, Resume `286f57b`.
- [x] Legacy CSS and output-font exceptions audited in the foundation checkpoint below; registry/lifecycle consumers remain next.
- [ ] Physical touch/software keyboard, actual OS IME and spoken assistive acceptance remain open; full PDF/family migration is unfinished.

## Previous bounded piece — Annotate inspector (2026-10-15)

PDF **`0c30b05`** adopts Air tool/style groups, full-width font selection, colour,
switch and precise numeric controls. Selected text/shapes/icons expose their actual
settings through a custom cross-page selector. Deferred style/nudge commits are
owned by the live payload; mobile Apply waits and failed work remains recoverable.

- [x] Preserve all drawing modes, repeat icon stamping, inline text, geometry, keyboard nudging and embedded fonts; verify vector output, selectable text, metadata and attachments.
- [x] Validate per-object fill/glyph editing, raw invalid drafts, cross-page selection, deletion focus, coalesced Undo/Cancel, Apply failure/wait/retry/dedup and Undo/Redo.
- [x] Inspect 110 responsive/theme captures, 18 enlarged-text states and forced colours/reduced motion; no horizontal overflow or undersized coarse-pointer controls.
- [x] Native Safari font-menu/inline-text/validation/Apply/Undo and Firefox actual 200% pointer placement/custom selection/glyph editing/Done/Undo pass. Review tabs closed and zoom reset.
- [x] Remove retired RangeField, StyleToggle/FontControls skins and selected-card styling; retain verified live form/N-up adapters. No new dependency.
- [x] Pass 429 units, 24 browser suites, check/dead/build/design/17 portability/exact sync. Update legacy smoke selectors and wait for export-modal exit in rotation test; full reruns pass without weakening output assertions.
- [x] Subsequent Fill form (`7c8723d`), Auto-fill (`58ac944`) and N-up (2026-10-14 checkpoint; revalidated in `b9738c0`) are recorded below.
- [ ] Physical touch/software keyboard, actual OS IME and assistive speech acceptance remain open.

Editor 96.56 kB gzip (+0.19); CSS 24.78 (-0.43). Canonical PDF appendix and portable
DESIGN synced; Air 1.0.1 unchanged. Evidence: PDF `docs/air/evidence/annotate-2026-10-15*`.
The full PDF/family migration remains unfinished. Local commits only.

## Previous bounded piece — QR / barcode (2026-10-15)

PDF `2c3b901` adopts Air type/content/colour/caption controls, associated encoding
errors and neutral preview surfaces. Keyboard Place/select/move/resize/remove shares
PlacementActions with signatures. Edge placement retains quiet zones; mixed-page
copy preserves proportions. Awaited Apply/mobile Done keeps failed work recoverable.

- [x] Verify QR module/quiet-zone pixels on three actual mixed-page vector exports, barcode captions and original text/catalog preservation.
- [x] Validate Unicode/invalid/over-capacity/long payloads, settings retention, cross-page selection, removal, copy, Apply failure/retry/dedup, Undo/Redo and Cancel.
- [x] Inspect 88 responsive/theme captures, 12 enlarged-text views and forced-colours/reduced-motion; coarse/fine targets and no horizontal overflow pass.
- [x] Native Safari placement/Apply/Undo; Firefox custom selection and Done at actual 200% zoom pass. Reset zoom and close temporary review tabs.
- [x] Remove retired Segmented measurement/observer/animation code and QR skins; deduplicate signature adjustment buttons. No dependency added.
- [x] Pass 429 units, 24 browser suites and check/dead/build/design/17 portability/sync gates. An initial modal timing sample failed; unchanged isolated retry and the full clean smoke run pass.
- [x] Subsequent Annotate, Fill form, Auto-fill and N-up pieces are recorded below. Remaining legacy cleanup is tracked in the latest checkpoint.
- [ ] Physical touch/software keyboard, OS IME, assistive speech and final-size real-device scan acceptance remain open.

Editor 96.37 kB gzip (+0.47), CSS 25.21 (-0.04). Canonical PDF appendix and portable
DESIGN synced; Air 1.0.1 unchanged. Evidence: PDF `docs/air/evidence/codes-2026-10-15*`.
Full PDF/family migration remains unfinished. Local commits only.

## Previous bounded piece — Editor loading and saved-session recovery (2026-10-15)

PDF `8b181bf` unifies file intake, loading, measured preview progress,
errors, saved sessions and processing with Air. Failed restores retain the original
and retry action; stale reads/draft lookups and results after exit cannot replace
newer work or leak thumbnails. Reused status/progress controls; removed old spinners,
coloured banners, intake skins and the one-use restore wrapper. No dependencies.

- [x] Validate corrupt-file retry/tool intent, measured progress, restore failure/retry/dedup/focus, discard isolation, late file/hash results, StrictMode and exit during open/restore.
- [x] Review 141 captures across eleven sizes, light/dark, verified coarse/fine pointers and enlarged text; keyboard scroll access, forced colours and reduced motion pass.
- [x] Pass 429 units, 26 browser suites, check/dead/build/design/17 portability checks and exact sync; record evidence.
- [x] Rerun native Safari/Firefox file selection/loading; recovery retry passes in both, Firefox at actual 200% zoom.
- [x] Diagnose one Safari stall: visibility hidden, one waiting animation frame, file reads complete, preview encoding not started. Visible runs finish; no speculative rendering change.
- [ ] Physical touch/software keyboard, OS IME and assistive speech acceptance remain open.
- [ ] Next: QR/barcode payload/type/caption/placement/Apply controls, then annotation/form interiors and remaining legacy cleanup.

Editor 95.90 kB gzip (-0.37), CSS 25.25 (-0.25). Canonical product appendix and
portable DESIGN synced; Air 1.0.1 unchanged. Evidence is in PDF's dated validation
and `docs/air/evidence/editor-recovery-2026-10-15.json`. Full migration is unfinished.

## Previous bounded piece — Bates numbering (2026-10-15)

PDF `9a4b56a` implements Air affixes/minimum-digit segments, shared position/colour
controls, nine-digit sequence entry and Size/Margin precision. Shared formatting
and Courier geometry protect complete, selectable identifiers; byte-owned previews,
awaited Apply/mobile Done, failure retry, Undo/Redo, re-arm and Cancel pass.

- [x] Replace the legacy panel/stage and remove StampTools, ColorRow and duplicate position types after checking consumers.
- [x] Validate real output, digit growth, fit/encoding/sequence errors, raw-draft retention and recovery.
- [x] Inspect 44 size/theme regions, twelve enlarged-text cases, forced colours/reduced motion and Firefox actual 200% workflow.
- [x] Pass 429 units, 25 browser suites, check/dead/build/design/17 portability assertions/exact sync; record evidence and commit.
- [x] Follow-up in shell checkpoint: native opening and visible Bates Apply pass. One reproduced stall reports a hidden document and suspended animation frames; earlier stalls have no complete trace.
- [x] Follow-up in shell checkpoint: native chooser opens the synthetic PDF and reaches the editor; the disabled state is no longer reproduced.
- [ ] Physical touch/software keyboard, OS IME and assistive speech acceptance remain open.

No dependencies added; Editor +0.33 kB gzip, CSS +0.03. Canonical product appendix
and portable DESIGN synced; Air 1.0.1 unchanged. Full PDF/family migration remains
unfinished. Next: **shell loading/error/restored-draft states**, starting with native
loading diagnostics, then QR/barcode and remaining annotation/form interiors.
Evidence: PDF `docs/air/evidence/bates-2026-10-15.json` and dated validation record.

## Previous bounded piece — Header & footer (2026-10-15)

PDF `f467a87` completes Air grouped text fields, explicit token insertion, shared
Stamp field/clock controls, precise Size/Margin and validated output. All 420 units
and 26 browser suites pass; 44 size/theme regions, twelve enlarged-text cases and
native Safari/Firefox (actual 200% zoom) reviewed. Old panel/token paths removed;
no dependencies added. Required checks/build/dead/design/portability pass. See the
dated AIR-07 checklist and PDF evidence. Next: Bates and remaining editor/shell
states. Physical device/assistive acceptance and full PDF/family migration stay open.

## Previous bounded piece — Page numbers (2026-10-15)

PDF `b7e0c69` completes the Air Page numbers interior, shared precision controls and
position picker. All 412 units and 26 browser suites pass; 44 size/theme regions,
twelve enlarged-text cases and native Safari/Firefox reviewed. Dead-code checks,
build and portable spec checks pass. Details and remaining gates are in the dated
AIR-07 checklist below and PDF's validation record. Next: Header & footer, then
Bates and remaining shell states. Full PDF/family migration remains open.

## Previous bounded piece — Bookmarks (2026-10-15)

- [x] Finish Air rows, persistent title/page/nesting labels, reorder/remove recovery and responsive controls.
- [x] Validate targets without clamping, retain drafts through failure/tool/viewport changes and retire applied drafts.
- [x] Own/cancel heading detection by exact bytes; preserve manual work on error/no result/cancellation.
- [x] Protect unapplied overlays before contents insertion; verify nested outlines, multiple contents pages, links and Undo.
- [x] Inspect required sizes/themes, keyboard, enlarged text and native browsers; run required checks, output tests and dead-code audit before commit.
- [ ] Next separate piece: Attach. Read failure must differ from empty; retain failed file selections. Audit Unicode/duplicate display names, name-tree identity, nested Kids and safe removal of embedded bytes.

Committed as CloakPDF `3163a35`. Evidence: `docs/air/evidence/bookmarks-2026-10-15.json` and dated validation record.
390 units, 25 browser suites, all required layouts/themes, boundary neighbors and native
Safari/Firefox (actual 200% zoom) pass. Replaced skins/control imports, target clamping
and unused outline properties removed; no dependencies. Physical/assistive gates remain open.

## Previous bounded piece — Metadata and date/time (2026-10-15)

PDF commit: `76b2d42`.

- [x] Migrate the document report, editable properties and complete custom calendar/time picker.
- [x] Verify read failure/retry, byte ownership, draft retention, clear/save/undo and mobile Done.
- [x] Inspect required sizes/themes, calendar targets, keyboard/nested menus, enlarged text and native engines.
- [x] Remove replaced skins/dead references; lint/types, dead-code, 384 units, build, 16 smoke suites,
      seven extended suites and focused metadata/date acceptance pass. Evidence is recorded in CloakPDF.
- [ ] Physical touch/software keyboards, actual OS IME and assistive speech remain pending.
- [ ] Next: Bookmarks and Attach. Replace silent page clamping with explicit validation; retain
      drafts through detection/apply failures; ignore stale scans; inspect nested outline and contents-page
      output/undo. Attach must distinguish failed reads from empty lists, retain chosen files on failure,
      verify name-tree removal/duplicate names and attachment bytes, and test every viewport/theme.
- [ ] Continue auditing remaining tool callbacks that return before asynchronous Apply settles,
      shell loading/error/draft banners, legacy controls, unused styles and dangling selectors.

## Initial implementation checkpoint (2026-10-13)

The user authorized one final glance followed by implementation. The delegated
review is complete and Air 1.0.0 is locked. The gallery navigation correction
passes phone/tablet/desktop in both themes. AIR-04 now imports the canonical
bundle and implements the complete Cloakyard directory. See the dated validation
record for passing checks and the two outstanding device/assistive checks; do not
claim those passed. The user subsequently authorized committing this local piece
with the device checks recorded, then continuing the rollout.

- [x] Define a recognisable family composition/material/selection language beyond a generic card grid.
- [x] Tighten optical spacing, typography, icon alignment, radii, fields and elevation rules.
- [x] Define light and dark as equally deliberate themes, including every interactive state.
- [x] Build reviewable landing/editor/custom-control examples across desktop, tablet and phone.
- [x] Specify purposeful playful motion with exact timing, interruption, keyboard and reduced-motion rules.
- [x] Validate the representative refined reference and synchronize the portable contract and bundle; [coverage and remaining gates](docs/air/validation.md).
- [x] Refine landing text enlargement, compact navigation and short-landscape composition;
      validate container/text bounds, native no-JS navigation and preserve single-contour fields.
- [x] Refine dropdown anatomy and the actual open picker: inset chevron, shared
      option surfaces/checkmark/focus, disabled rows, keyboard behavior, viewport
      scrolling and enlarged select text. Validate reference, tool, paper and export
      selects. See the 2026-10-12 select/motion evidence.
- [ ] Validate the custom select in target browser engines; where native
      `base-select` is unavailable, adopt an established accessible adapter and
      verify the same Air appearance before any production rollout.
- [x] Strengthen the finite light arrival and completion acknowledgement; verify
      both themes, responsive rendering, interruption, keyboard immediacy, idle
      behavior and reduced motion. User visual review remains open.
- [x] Establish Cloakyard as the explicit canonical source; document inheritance,
      pin bundle provenance to the exact contract, and reject mismatched revisions.
      Synchronize both standalone validators and use a content-versioned stylesheet URL.
- [x] Refine field/choice anatomy and working states, including validation recovery,
      read-only/disabled/multiline, mixed checkbox groups and native radio segments.
      Shared component typography is relative; single-contour focus is preserved.
      See [component refinement matrix](design/air/COMPONENTS.md) and validation evidence.
- [x] Add compound search/clear/unit fields and an explicitly simulated action-state
      study for busy/success/error/retry/cancel. Validate stable geometry, keyboard
      focus, single contours, invalid drafts, retained applied values and long labels.
      See the 2026-10-12 compound-fields/action-states evidence.
- [ ] Validate real production async adapters: duplicate submission, cancellation,
      stale results/races, truthful progress and preserved work on failure. The
      manual state study defines appearance and interaction, not real file processing.
- [x] Build real popover, tooltip and action/context-menu specimens with Air
      surfaces and accessible primitive behavior. Validate 56 size/theme/text
      configurations, invalid rename, safe confirmation, focus handoffs and recovery.
      See the 2026-10-12 floating-controls evidence; sample actions are local only.
- [x] Define and validate collection rows, long names, filtered selection, custom
      Select, explicit reorder, rename, reversible removal and history; 76 layout
      cases, 16 nested-dialog cases and six model tests. Submenu Escape and stacked
      dirty-draft confirmations preserve focus and work.
- [ ] Repeat nested overlays/Select on real product operations, physical touch,
      software keyboards, assistive technology and Safari/Firefox.
- [x] Package floating and collection references as independent lazy modules with licenses,
      content revisions, failure/retry handling and standalone integrity guards.
- [-] Extend relative typography and enlarged-text validation through shared fields,
  custom controls, editor chrome, dialogs and the reference documentation controls.
  Shared primitive specimens and enlarged export traversal now pass; custom
  editor chrome/controls remain. Preserve document/canvas output dimensions;
  do not mistake root-font stress for browser zoom.
- [x] Add explicit privacy/long-reading and recovery-page compositions to the reference,
      using the same navigation, reading measure, action hierarchy and both themes.
      Validate 136 viewport/theme/text combinations, keyboard/no-JS navigation,
      retained work, save/restore, exact text download and unsaved navigation.
      See the 2026-10-13 reading/recovery evidence; product policies and real
      persistence/processing adapters still require their own validation.
- [x] Define and exercise shared file intake/progress in a standalone reference:
      real browse/text reading, drop/paste handler parity, same-file reselection,
      invalid selection preservation, known/unknown progress, cancellation/retry,
      late-result guards and focus recovery. Validate 68 viewport/theme/text cases,
      27 interaction observations and nine lifecycle tests. Study interruptions
      are labelled; actual product formats and engines remain rollout gates.
- [ ] Validate file adapters in real products: encrypted/corrupt PDF, HEIC/HEIF
      including empty MIME types, batch images, résumé JSON/schema/draft protection,
      clipboard permissions, resource disposal, export and processing failures.
- [x] Consolidate the final base candidate and map every remaining check to its
      owning implementation in [DESIGN_FREEZE.md](docs/air/DESIGN_FREEZE.md).
- [x] Review and lock the detailed system before product migration; user-authorized final review 2026-10-13.
- [x] Start AIR-04 immediately after lock: shared runtime foundation and the complete
      Cloakyard home, including KERR link-only treatment, legacy cleanup and all gates.
      No further broad specimen pass is planned.
- [x] Build the actual Shaders-based Air light treatment: custom overlapping
      planes, deliberate pointer response, finite arrival and local assets.
      Light/dark and all seven viewport classes pass the reference checks.
      Reduced motion, still artwork and simulated unsupported/constrained graphics
      retain the fallback. See the recorded motion evidence.
- [ ] Review and approve the working light treatment before locking the system.
      Measure physical-device GPU/battery/thermal behaviour, Safari/Firefox and
      slower-network startup; the 369 kB gzip study payload is not yet a production
      budget approval.
- [x] Validate shared-reference press/hover, sheet/dialog interruption, completion
      feedback, keyboard immediacy, focus and live reduced-motion changes. All 42
      PDF/IMG/Resume dialog viewport/theme cases pass. See [motion review](docs/air/motion-review.md).
- [ ] Repeat motion validation on production adapters and real touch devices;
      cover Safari/Firefox and layered overlays. Reference tooltips/popovers now
      have keyboard/hover/reduced-motion checks. Shader local startup,
      idle and visibility checks pass; physical-device costs remain open.
- [x] Refine Resume's study from the full section audit: rich writing, repeated
      entries and partial dates; replace speculative formatting controls with
      actual template/primary-colour/paper choices and preserve direct export/save.
      Representative study validated; full product templates, nested bullets and
      import/export remain product migration gates. See the validation record.
- [x] Remove superseded cues and unused code from the current Air reference:
      obsolete light geometry, unused rail spacer, old workspace class naming,
      duplicate inline motion handlers and timing literals. Record the search scope.
- [ ] Repeat legacy-design searches and cleanup throughout each app as it migrates,
      including custom components, styles, assets, dependencies and documentation.

## Phase 0 — scope, baseline, and full-surface audit

- [x] Confirm Air direction and create the persistent refresh goal.
- [x] Inspect clean git state and create isolated feature branches in all five repos.
- [x] Read existing design contracts and repository instructions.
- [x] Inventory UI files and existing test/build commands.
- [x] Baseline format/lint/type checks: Cloakyard, PDF, IMG, Resume.
- [x] Baseline Drop site check/build.
- [x] Baseline required unit/logic suites: PDF 355/355, IMG 470/470 and Resume
      288/288 including browser/template tests. See the 2026-10-12 checkpoint.
- [ ] Investigate any recurrence of Resume's historical entry/focus/export timing
      failures without weakening assertions. Latest serial suite passes 288/288
      in 386.58s; the earlier 286/288 result is superseded. Entry failure capture
      now saves UI state/screenshots before rethrowing; no root-cause fix is claimed.
- [x] Inspect representative real Resume/PDF/IMG editors before further design; [audit and limits](docs/air/existing-editor-audit.md).
- [-] Inspect PDF desktop/laptop/mobile editor, every tool panel, standalone utilities and overlays. All 22 default panels inspected at desktop/light and phone/dark; date picker and conditional signature/annotation states inspected. Remaining states/utilities are tracked in PDF’s `docs/air/editor-audit.md`.
- [-] Inspect IMG desktop/laptop/mobile editor, every tool panel, custom colour/curve controls and AI states. All 26 default desktop/light panels and 25 phone/dark tools inspected; selected layer, colour DOM and AI consent audited. Remaining states and the Cancel/re-entry finding are tracked in IMG’s `docs/air/editor-audit.md`.
- [-] Inspect Resume desktop/laptop/mobile editor, every section, template/ATS/format/export overlays. All 13 populated sections measured at desktop/laptop/tablet/phone in both themes; date/year, logo, colour, options, template search and all four review tabs inspected. Tablet touch targets and small contact typography need migration fixes; remaining states/exports are tracked in Resume's `docs/air/editor-audit.md`.
- [x] Inspect Drop website, download flow, privacy page and 404 at every layout
      class. Completed baseline: 90 layouts, 24 header journeys, 370 text pairs,
      12 enlarged-text cases and source review of all 18 production files. Findings
      remain migration work; see Phase 6 and Drop's `docs/air/website-audit.md`.
- [ ] Inspect narrow/landscape phone handling, software keyboard and 200% zoom.
- [ ] Audit focus/keyboard/touch, reduced motion, dark mode and long-content cases.
- [ ] Record findings with source locations and concrete validation coverage.

## Phase 1 — portable Air contract and enforcement

- [x] Write the complete family contract: foundations, custom controls, states, layouts, accessibility, motion and exceptions.
- [x] Replace/create each repository's DESIGN.md, including Drop's website specification.
- [x] Preserve domain invariants and output-format exceptions in product appendices.
- [x] Add exact-copy contract synchronization and drift checks; no sibling dependency at runtime.
- [x] Add canonical versioned tokens and shared CSS component primitives (opt-in; product migration pending).
- [ ] Map existing token/Tailwind aliases to Air; eliminate competing palettes/type/radius scales.
- [-] Add a portable component reference covering controls and all applicable states. Representative editors are reviewable; full custom-widget/state coverage remains.
- [x] Enforce adoption instructions for current and future apps through repository guidance.
- [x] Add static conformance checks with a narrow documented content/visual-data exception list.
- [-] Add CI/local validation entry points and screenshot baseline policy. Contract/inventory CI is installed; runtime style and screenshot gates follow with the shared bundle.
- [x] Validate the opt-in bundle in isolated directories: all five products pass
      contract/token/HTML/module integrity plus negative drift checks. The latest
      checkpoint adds overlay-bundle cases; counts are in the validation record.
      Flat and nested-site references load their own CSS, motion and shader assets
      in the browser. No app dependencies or sibling checkouts are needed.
- [ ] Validate portable production integration as each app adopts the bundle.
- [x] Commit the verified contract/reference foundation in all five repositories; see ledger.

## Phase 2 — Cloakyard family home

- [x] Apply shared typography, surfaces, controls, navigation, focus and spacing.
- [x] Replace the technical hero/pipeline with the Air promise and restrained light treatment.
- [x] Refresh product rows; retain correct destinations, platform, status and privacy truth.
- [x] Use each product’s real local SVG mark at a consistent 36px; verify eleven dimensions in both themes.
- [x] Replace KERR's entire illustrated preview with a concise exploration link.
- [x] Refresh principles, footer, mobile navigation and long-link handling.
- [x] Keep source, author, licence, privacy and family links correct.
- [x] Update metadata/theme colour, social artwork and README where affected.
- [x] Inspect every specified viewport plus dark/reduced-motion/no-effect fallbacks.
- [x] Validate all links/anchors, keyboard focus, initial/return hash navigation and no runtime errors.
- [x] Check/type/build, 76 layouts, Chromium journeys, Safari/Firefox and 13 destination checks pass.
      Physical touch and screen-reader interaction remain open; user authorized the local commit with those gaps recorded.
- [x] Recheck the actual Shaders reference: six size/theme cases, finite arrival/pointer response,
      idle rest, reduced-motion no-download, offscreen disposal and unavailable-GPU fallback.
      Production SVG arrival passes desktop/phone with and without reduced motion.
- [x] Activate the real shader in the homepage hero following the user's explicit request.
      Production checks: 22 size/theme cases, idle/device cleanup, native Safari,
      294.3 kB gzip lazy chunk, 350 kB enforced ceiling; local graphics timing recorded.
- [ ] Complete physical mobile GPU/battery/thermal acceptance for the live shader.
      Viewport emulation and queue-fence timings do not complete this device gate.
- [ ] Complete physical touch and screen-reader navigation and record results.

## Phase 3 — CloakPDF reference product

Reconciled 2026-10-19 against PDF `docs/air/acceptance.md`. Checked implementation
items retain their documented human/device gates; they do not imply full acceptance.

- [x] Landing, file input, searchable toolkit rows, policy, common navigation/footer and encrypted-file recovery.
      88 layout cases, search/routing, synthetic standalone workflows and mobile editor checks pass.
- [x] Update/offline notices use shared Air states; twelve layout/theme/text cases and busy focus verified.
- [x] Global error boundary, route loading and standalone utility header/recovery adapters.
      132 utility header + 88 recovery/loading cases, keyboard recovery and all six
      synthetic standalone output workflows pass; physical/assistive checks remain.
- [x] Standalone utility outer shell and requirement/eligibility headings.
- [x] Merge/Images constructors: shared queue, sorting/manual order, explicit/keyboard moves,
      removal/Undo, busy/error/result states and guarded editor/download delivery.
      112 layouts and actual reordered outputs pass; physical/assistive gates remain.
- [x] Shared utility actions, segments, errors/progress and responsive landscape entry.
      All six non-AI workflows, desktop/mobile editor and interaction checks pass.
- [x] Extract Images and shared selected-file identity: native selection, thumbnails,
      PNG/ZIP output, empty/recovery, measured scan cancellation and guarded downloads.
      176 geometry cases, real output/lifecycle regressions and native 200% zoom pass.
- [x] Password options/results: Air fields, explicit permissions, detection/recovery,
      guarded work, true output feedback and immediate mismatch correction.
      264 state layouts + 44 final field geometry checks, native 200% zoom and
      encrypted/decrypted output fidelity pass; physical/assistive gates remain.
- [x] Digital Signature options/results: shared Air certificate controls, metadata,
      trust disclosures, cancellation/recovery and independently verified output.
      484 geometry observations, native 200% zoom, Unicode/CMS/source fidelity and
      dead-code checks pass; physical/assistive gates remain.
- [x] Compare inputs/results: Air file context, modes, page navigation and recovery;
      cancellable rendering and complete resource cleanup. Committed `f1d99d5`.
- [x] AI setup and model tiers: native Air choices, bundle estimates and one loading owner (`74e32ed`).
- [x] AI consent/progress/error, details, cache actions, model switching and shared
      modal frame implemented (`747aa44`); 268 layouts, real model lifecycle and
      cross-browser keyboard/zoom reviewed. Physical/assistive gates remain open.
- [x] Ask PDF chat, measured indexing, source-page links and recoverable errors;
      448 layouts, real model lifecycle and native browser zoom pass.
      Physical/assistive acceptance remains open; see the completed slice below.
- [x] Editor compact toolbar, tool rail/search, mobile picker and shared page stepper.
- [x] Properties panel, page context, overview grid and thumbnails; physical/assistive gates remain open.
- [x] Canvas surround, document shadow, selection handles, text selection, zoom/pan and context overlays.
- [x] Shared actions, fields, selects, segments, colour picker, date/time, signature and callouts.
- [x] Every editor panel listed in the surface inventory, including advanced/disclosed controls.
- [x] Export modal: all six formats, native choices, PDF modifiers and busy/error/retry
      implemented (PDF `5f8ab8c`); 320 layouts, real outputs/redaction and
      keyboard/zoom pass. Physical/assistive acceptance remains open.
- [x] Modal coverage: shared frame and AI consent/model choice/details implemented.
      Export and command-palette interiors are implemented (PDF `5f8ab8c`, `343bc00`);
      editor recovery/toasts and active-work PWA safety are implemented (`c3d3264`).
      Physical/assistive acceptance remains open.
      Entry and editor/standalone PWA integration are covered by real waiting-worker tests.
- [x] Mobile tool picker, canvas/panel split, expanded preview, short-height and landscape behaviour.
- [x] Feature sweep: annotate, signatures, stamps, crop/rotate/resize, organise/reorder/duplicate/delete.
- [x] Feature sweep: redaction/smart erase, metadata/scrub, forms/autofill, links/bookmarks/attachments, OCR.
- [x] Standalone sweep: merge, images→PDF, extract images, compare, password, digital signature, Ask PDF.
- [x] Verify undo/redo, cancellation, replacement/close, file errors, encrypted PDFs and long documents.
- [x] Verify exported PDF/image content and document fidelity; retain destructive-operation disclosures.
- [x] Run check, dead-code, all units, build, applicable smoke/extended/AI browser suites.
- [x] Inspect desktop/laptop/tablet/phone light/dark, keyboard, emulated coarse input/reduced motion and native 200% zoom; dated scope is in the PDF acceptance map.
- [ ] Physical touch/software keyboard, OS IME, spoken assistive, physical QR scanning and shader hardware acceptance.
- [x] Update PWA/social screenshots and preview documentation (`02552f1`), static recovery and installed routing (`82762c4`).
- [x] Record software evidence and commit each verified piece through `b9d67a9`.
- [ ] Complete remaining human/device acceptance; software checks do not certify these gates.

## Phase 4 — CloakDrop website

- [x] Complete the existing-site baseline source/visual/functional audit: 18 production
      sources plus the opt-in Air stylesheet, 90 normal layout cases, 24 header journeys,
      370 opaque-background text pairs and 12 enlarged-root-font cases. Evidence in
      `cloakdrop/docs/air/website-audit.md`; this does not mark production as migrated.
- [x] Resolve the baseline dark skip-link contrast, enlarged-text home/404 clipping,
      40px touch targets, tablet hero spacing, keyboard motion and no-JS menu findings.
- [x] Replace/remove the recorded unused style tokens/classes, old band artwork and
      maintained editorial-design references as each surface migrates.

- [x] Refresh shared header, hero, product/craft/privacy sections, download/install guidance and footer.
- [x] Preserve native app screenshots as product evidence; apply Air only to surrounding website UI.
- [x] Privacy and 404 use the same Air reading and navigation patterns.
- [x] Preserve accurate supported OS, architecture, signing/release status and download links.
- [x] Remove obsolete motion/hero geometry only when unused; preserve accessibility and anchors.
- [x] Inspect all required viewport classes, light/dark, keyboard/emulated coarse input/reduced motion and native 200% zoom.
- [x] Run asset sync, Astro check and production build; verify links and policy content.
- [x] Verify no Swift/native changes; record evidence and commit.
- [x] Deploy and verify the Air website/OG/horizon at the existing production domain; Drop evidence `8ce17f9`.

- [ ] Physical touch and spoken assistive acceptance; browser emulation does not certify these gates.

## Completed bounded piece — Resume PWA and static recovery (2026-10-21)

Product checkpoint: `24c89e6` (local only).

- [x] Neutral in-flow offline/update/error notices; guarded busy actions, no focus
      stealing, dismissal focus return, paused offline timer and reachable enlarged-text controls.
- [x] Save the last edit before activation and reload; retain drafts on storage or
      delivery failure and another tab's activation. Later valid installs remain discoverable.
- [x] Replace the legacy 527-line static 404 with a standalone Vite Air entry;
      no-JavaScript recovery, safe requested-path text, noindex and real installed-route 404.
- [x] Remove obsolete `.tb`/toast skins, spinner and timed reload. Keep the live
      MonthYearField presence/popover adapter. Evidence: Resume
      `docs/air/evidence/pwa-recovery-2026-10-21.json`.
- [x] 372/372 production tests in 10 files, zero skips; 384 layouts, 12 forced-colour
      cases, native Safari/Firefox updates, 34 preserved template/paper captures
      and four exact PDF output comparisons. All 138 recorded source/config/assets
      and 103 build files stayed frozen. Inventory covers 83 sources.
- [x] Handed off actual OG/PWA/README captures, metadata and generator references
      to the following asset piece. Final product/physical acceptance remains open.
      Local commits only; CloakIMG stays last with its parked draft untouched.

## CloakResume preview assets and metadata — 2026-10-21

- [x] Replace legacy OG/PWA/README imagery with the Air social card and real
      production landing/editor captures in both themes. Update screenshot
      dimensions, content labels, install colours, social copy/alt text and the
      README picture sources. Keep launcher marks and document output unchanged.
- [x] Retire the old device-named captures, stale `.cr-input` generator selector
      and unused field skin. Simplify generators and update active README,
      contributor and asset guidance. Track live font/token/popup consumers.
- [x] Check production assets, repeatability, built manifest/README theme selection,
      responsive light/dark/enlarged layouts, neutral links and exact résumé/PDF
      output. Run required checks and the full serial production suite, freeze the
      tested source/build, record evidence, then commit locally.
- [ ] Next: full-product cleanup and acceptance, starting with exact token/font/
      selector consumers and remaining inventory/44px target gates. Physical
      touch/software keyboard, OS IME, spoken assistive and GPU/battery acceptance
      remain open. CloakIMG remains parked and last. Final integration follows
      the user-authorized Phase 9 after the remaining gates pass.

## CloakResume unused foundation cleanup — 2026-10-21

- [x] Trace source, scripts, token chains and compiled Tailwind consumers; remove
      61 unused token names (62 declarations), the unused 241-line JSON mirror
      and both unreachable non-Air popup skin rules. Update current references
      and test Air ownership; retain every live font/output/date/drag adapter.
- [x] 88 responsive geometry/style comparisons, 256 date layouts, 124 neutral
      link states / 32 keyboard checks and exact 34 template/paper plus four real
      PDF output comparisons. Rendered desktop/laptop/tablet/phone themes inspected.
- [x] **372/372 production tests, 10 files, zero skips, 537.78s**; check/build,
      86-source inventory, 18 portability checks and exact sync pass. All 283
      recorded source/build files stayed frozen through testing and commit hook.
      Product commit: `f05f97e`. Evidence: Resume
      `docs/air/evidence/unused-foundations-2026-10-21.json`.
- [x] The later privacy/dialog correction retires the live UI font/palette bridge
      and its three transitive token orphans; see the current entry below.
- [ ] Continue the full inventory/44px-target, date-motion and journey acceptance.
      Physical/assistive gates remain open. IMG stays last.

## CloakResume privacy, dialogs and update alignment — 2026-10-21

The user reported remaining privacy/modal/update inconsistencies after deployment
and explicitly asked for close adherence to the approved Air system.

- [x] Use the existing Air reading styles inside the standard 576px dialog;
      keep the heading/close control above the scroll body and preserve policy text.
- [x] Align the update/offline/error notice with Air's opaque neutral panel,
      shared actions and semantic error icon; preserve draft-saving/activation.
- [x] Retire the remaining legacy UI fonts, palette/geometry aliases and their
      orphaned assets. Keep template fonts, actual output colours and the live
      date-presence adapter. Protect destructive confirmation from backdrop taps.
- [x] Validate privacy/confirm, Options, library, review, PWA states and inherited
      UI typography across desktop/laptop/tablet/phone light/dark, coarse input,
      enlarged text and forced colours. Pass 341 entry layouts / 14 journeys,
      384 PWA, 192 Options, 960 review and 386 library cases; links stay neutral.
- [x] Preserve all 34 paper captures and four exported PDFs exactly. Pass all
      **373/373 production tests, 10 files, zero skips**, check/build, 86-source
      inventory, 18 portability checks and six-copy contract synchronization.
- [x] Product commit `9d14555`, dev → main [Resume #41](https://github.com/cloakyard/cloakresume/pull/41),
      merged `a957b2e`; dev synchronized. All 102 live files match the fresh build,
      with no-transform and no injected scripts. Live privacy/entry passes 341
      layouts / 14 journeys and 48 link states / 6 keyboard checks. Evidence:
      `docs/air/evidence/resume-alignment-2026-10-21/ledger.json`.
- [ ] Investigate the initial live export raster intermittency: three first-batch
      PDFs differed only in raster; text/geometry/links matched. The final four
      fresh exports are exact, as is the pre-change latency baseline. Retain all
      attempts in `export-attempts.json`; the cause is not yet established. A later
      instrumented Letter export reproduces the raster-only difference despite
      reported font readiness; no speculative output-code change ships.
- [ ] Restrict Tailwind scanning to application sources in a bounded follow-up.
      The new evidence strings add two unused shadow declarations; the exact
      build delta is recorded and no active style or application logic differs.

This does not close physical keyboard/IME/assistive/hardware gates or the remaining
whole-product target sweep. IMG remains excluded and last.

## Phase 5 — CloakResume

Maintain [the cleanup record](docs/air/CODE_CLEANUP.md) with each piece: remove proven
unused code, trace retained consumers, and keep current inventories/references accurate.

- [x] Landing/start blank/sample/load/restore, capabilities, privacy and footer. Software evidence: Resume `docs/air/evidence/entry-recovery-2026-10-19.json`; physical gates remain open.
- [x] Editor header, section rail/picker/panel frame, preview surround and zoom, paper/view choices. Software evidence: Resume `docs/air/evidence/editor-shell-2026-10-19.json`.
- [x] Shared text/CSV/textarea fields, labels/help/validation and scoped formatting. Software evidence: Resume `docs/air/evidence/writing-fields-2026-10-19.json`; preserve preview pagination/output throughout.
- [x] Shared repeated-entry headings/Add/empty, full-width nested bullets, stable identity and reorder/removal focus. Software evidence: Resume `docs/air/evidence/repeated-entries-2026-10-19.json`.
- [x] Content-editor interiors and custom writing widgets software-validated; physical/assistive and final product gates below remain open.
- [x] Every content section: profile/contact, experience, education, skills, projects, certifications,
      languages, interests, awards, custom, stats and job description. Software evidence: Resume `docs/air/evidence/content-sections-2026-10-21.json`; physical/assistive gates remain open.
- [x] Contact/native selects and custom proficiency; evidence in Resume `docs/air/evidence/contact-selects-2026-10-19.json`.
- [x] Month/year fields, Experience Current job and Education Present; evidence in Resume `docs/air/evidence/date-controls-2026-10-19.json`.
- [x] Profile/Skills logo search and photo controls; evidence in Resume `docs/air/evidence/logo-photo-2026-10-19.json`.
- [x] Primary-colour controls; evidence in Resume `docs/air/evidence/colour-controls-2026-10-21.json`.
- [x] Writing-hint popup interiors and review field focus; evidence in Resume `docs/air/evidence/writing-hints-2026-10-21.json`.
- [ ] Correct tablet touch sizing and 10px desktop contact selectors; include calendar,
      rich-text, clear/reorder and review actions in the 44px target sweep.
- [x] Template library and actual previews; evidence in Resume `docs/air/evidence/template-library-2026-10-21.json`. Search, draft-only content, focus, resize and nested recovery pass.
- [x] Options and export controls software-validated; Resume `docs/air/evidence/options-export-2026-10-21.json`. Immediate handoffs, native JSON cancel/replacement, busy/error/retry, visible focus and responsive state are covered; physical gates remain open.
- [x] ATS overview/keywords/insights/parse preview, writing review, field jumps and issue states; evidence in Resume `docs/air/evidence/resume-review-2026-10-21.json`. Physical/assistive gates remain open.
- [x] Confirm, privacy, notices, error boundary, Options and PWA/static recovery software-validated. PWA evidence: Resume `docs/air/evidence/pwa-recovery-2026-10-21.json`; actual activation, last-edit/storage safety, failed-install recovery and true installed 404 are covered. Physical/assistive gates remain open.
- [-] Mobile split/expanded preview, section navigation and short landscape implemented and software-validated; physical software-keyboard/IME and assistive acceptance remain open.
- [ ] Test all 17 templates, A4/Letter, pagination, long content and image/logo boundaries.
- [ ] Preserve template-specific colours/fonts/layout and printable/exported document geometry.
- [ ] Verify new/load/save/restore/JSON and PDF export, cancellation, unsaved edits and malformed input.
- [ ] Run check, all logic/browser/template suites and production build.
- [x] Update actual PWA/social/README assets in light/dark; evidence in Resume `docs/air/evidence/preview-assets-2026-10-21.json`.
- [ ] Final inspection of all required layouts/themes/input/motion modes and remaining physical/assistive gates.
- [ ] Record full-product acceptance evidence after every required gate passes.

## Phase 6 — CloakIMG (implementation verified, 2026-10-30)

The final product is implemented in Air 1.3.1. The initial parked draft is preserved
in `/tmp/air-img-2026-10-30/parked.patch`. See [final acceptance](docs/air/cloakimg-acceptance-2026-10-30.md)
and its linked public/editor/precision/assets/runtime/cleanup evidence. Automated
browser checks do not substitute for the remaining physical input/assistive gates.

- [x] Landing/header/footer, direct file/clipboard entry, recents/drafts/start controls, static privacy and guarded shared PWA notices.
- [x] Editor header/rail/search/properties, persistent image canvas/stage host, compact tool picker and mobile more menu.
- [x] Layers/reorder, history/scrubber, compare, file properties, privacy audit and responsive batch recipes with keyboard controls.
- [x] Shared fields/buttons/selects/segments, exact numeric units, colour wheel/RGB/recents/EyeDropper, histogram/levels/HSL/curves.
- [x] All 26 tool panels/stages, preview/apply/cancel, invalid drafts, selected/disabled and edge-state controls; 356 observations per browser engine.
- [x] Segmentation/face/depth consent and runtime checks; cached, ready, failure/retry and honest cancel/pause/resume flows.
- [x] Export controls and actual JPEG/PNG/WebP/AVIF/HEIC output, HEIC import/round-trips, metadata/privacy and ID print/PDF checks.
- [x] Mobile full tool access, retained canvas/panel split, tablet, short-screen and landscape layouts in light/dark.
- [x] Feature checks for adjustment/filter/levels/HSL/time-of-day/relight/blur/background removal; crop/resize/perspective/frame/border/ID; retouch/redaction/text/shapes/draw/pen/emoji/watermark/images, backed by applicable tool/output units and browser journeys.
- [x] Preserve pixel/alpha/output fidelity, consent and canvas-pool invariants; fix Safari WebP fallback and stage-switch cleanup race.
- [x] Update real PWA/README screenshots, OG preview and manifest; remove obsolete controls/assets/runtime references and unused exports.
- [x] Required checks, 483 units, build/90-asset limits, zero dead-code issues, current dependency/security audit and standalone Air integrity pass.
- [x] Record evidence for 103 source surfaces and commit bounded passing pieces.
- [ ] Physical iPhone/Android touch, software keyboard, OS IME and spoken assistive acceptance; these remain explicit in the inventory.
- [x] Deploy through IMG #20/#21; main/dev synchronized at `a2fd4a0`. All 89 raw live hashes, 12 both-engine responsive journeys and eight real PNG exports pass; see the release ledger.

## Phase 7 — legacy design cleanup after redesign

Begin after the initial refinements land, repeat within each app's migration, and
finish with a family-wide search after all redesigned surfaces are in place. Cover
Cloakyard, CloakPDF, CloakIMG, CloakResume and CloakDrop's website, including editor
interiors, custom controls, canvas chrome and less-visible states.

- [ ] Inventory legacy design findings by repository and source location; record
      replacement/removal, remaining work and verified exceptions in the audit evidence.
- [ ] Search for obsolete tokens, palettes, fonts, spacing/radius/shadow scales,
      breakpoint/theme overrides, hardcoded styles and compatibility aliases.
      Replace live UI uses with Air primitives and remove unused definitions.
- [ ] Find duplicate or abandoned components, stylesheets/selectors, imports,
      hooks, feature flags, conditional branches and commented-out UI experiments.
      Check routes, dynamic imports and generated class names before deleting.
- [ ] Remove superseded animation/keyframe/shader code and dependencies that are
      unused after migration; keep motion aligned with Air and reduced-motion rules.
- [ ] Audit old icons, illustrations, fonts, screenshots, social/PWA artwork and
      asset-generation scripts. Replace active product imagery and remove orphaned
      assets only after checking their runtime, metadata and documentation consumers.
- [ ] Remove stale design directions and references from contributor instructions,
      README files, comments, examples, component studies and other maintained docs.
      Keep DESIGN.md authoritative and synchronize any portable-contract corrections.
- [ ] Update tests, fixtures and visual baselines that encode superseded UI only
      after validating the replacement; preserve feature and accessibility assertions.
- [ ] Remove obsolete packages/configuration and refresh lockfiles, build inputs
      and PWA/precache references where affected; verify no broken imports or asset URLs.
- [ ] Preserve document/template styling, user content colours, exported output,
      KERR and native macOS exceptions. Retain useful historical audit evidence as
      clearly labelled history, never as current design guidance.
- [ ] Run available dead-code checks and repository-required format/lint/type,
      feature tests and builds for each cleanup piece. Inspect affected controls
      and states at desktop/laptop/tablet/mobile sizes in light and dark themes,
      including keyboard, touch and reduced motion; commit only after passing.
- [ ] Repeat legacy-name/style/reference searches across all five repositories.
      Record search coverage and explain remaining matches; no unexplained obsolete
      design code or conflicting instructions may remain at final sign-off.

## Phase 8 — family-wide regression and completion

- [x] Compare all landing pages together at the same widths/themes.
- [x] Compare controls, editors/canvases, tool panels and overlays across the three web apps.
- [x] Review every surface inventory entry; none may remain unreviewed without a named reason.
- [ ] Re-run affected feature suites after shared corrections and inspect generated outputs.
- [ ] Check all contract/token hashes and eliminate stale authoritative Workbench instructions.
- [ ] Validate new-app adoption from the portable bundle in an independent directory.
- [ ] Check fonts/assets/privacy requests, startup/build budgets and shader fallbacks.
- [ ] Verify the KERR app remains unchanged. Its homepage link now uses [local scroll-reactive artwork](AGENTS.md).
- [ ] Final per-app checks/builds, visual evidence, clean git state and commit ledger.
- [ ] Mark the persistent goal complete only after every required item is verified.

## Phase 9 — current dependencies and authorized release integration

The earlier rollout excluded parked IMG. The user resumed IMG on 30 October; its
verified Air work now follows the standing dev → main PR deployment authorization.
The other sites are already production-verified and are not redeployed by the IMG
implementation. Remaining physical/family acceptance gates stay open. See docs/air/ROLLOUT.md.

- [x] Initial direct-dependency discovery: 38 outdated entries across the five
      repositories, with fresh npm registry metadata saved in
      `docs/air/evidence/dependency-preflight-2026-10-21.json`. No dependencies
      changed in this preflight. Latest Astro Check 0.9.11 still declares only
      TypeScript 5/6 support; reassess that constraint during the upgrade phase.
- [x] Upgrade and validate Cloakyard and regenerate the portable Air bundles with
      current React/Vite+; remove obsolete exceptions/override. All applicable checks
      pass; evidence: `docs/air/evidence/dependencies-2026-10-21.json`.
- [x] Upgrade Drop's compatible direct and transitive website dependencies;
      reverify unchanged native upstream versions and retain the official yt-dlp
      runtime/TS6 exceptions. Commits `4e03208`, `575d430`; all website gates pass.
- [x] Upgrade Resume's compatible direct/transitive packages and CI pins (`5c3bc0d`):
      372 production tests, 88 responsive comparisons, 34 template/paper captures
      and four exact PDF comparisons pass. Full migration remains open.
- [x] Upgrade IMG's committed baseline last (`2718284`), including MediaPipe 1.1.1
      and rebuilt libheif 1.23.6/libde265 1.1.3/Emscripten 6.0.13. 470 tests,
      actual face detection, 26 panels, history/output and responsive checks pass.
      Preserve the 15-file parked draft; this is not completed Air conformance.
- [x] PDF upgrade committed and deployed through PR #207. The user explicitly
      accepted its pre-existing Compact/multipage limitation for this release;
      other checks pass. Keep the separate missing-facts fix open, not relabeled a pass.
- [x] Audit current stable upstream versions across all five repositories: direct
      and transitive web dependencies, build tools, package managers, native packages
      and vendored runtimes. Fresh 63-package metadata and native release checks
      are recorded. Compatible upgrades are committed, with the explicit PDF release limitation recorded.
- [x] Record exact resolved versions, audit date, upstream evidence and security
      results. State any supported-version constraint rather than claiming everything
      is latest. Retain the explicitly approved official yt-dlp frozen-runtime
      exception; do not replace it with a custom bundle. See [rollout readiness](docs/air/ROLLOUT.md)
      for the supported TS6 constraint and existing PDF advisory expiry.
- [x] Recheck dependency currentness immediately before integration; complete
      feature/output, responsive light/dark, build/dead-code and security gates.
- [x] Fetch current branch state, preserve all local work, integrate passing pieces
      into each repository's `dev`, and validate the combined result.
- [x] Create and attach `dev` → `main` PRs with reviewed final descriptions and
      evidence; wait for required CI, resolve conflicts/regressions, then merge.
- [x] Prepare exact production builds, release notes/artifacts and deployment
      settings from merged main; record release readiness and any unresolved device
      or signing constraints. Verify live bytes and essential journeys for deployments
      performed under the user's existing deployment authorization.
- [x] Record this upgrade checkpoint in TODO, handoff, cleanup and rollout ledger.
      Four-site PRs/deployment are complete; IMG, incomplete migration and physical
      gates remain open. Proof: docs/air/evidence/deployment-2026-10-21/ledger.json.

### PDF modal and chat checkpoints

- [x] Export: six native format choices, all PDF options/compression levels, full
      filenames, busy/error/retry, focus return and exact real output validation.
      All six formats burn pending redaction; working source/history unchanged.
      Existing processors do not support cancellation: protect preparation with
      explicit status until settlement. No invented page-range or rename controls.
      PDF `5f8ab8c`; compact evidence in its `docs/air/evidence/export-2026-10-14.json`.
- [x] Command palette: shared compound search, readable category/result rows,
      active indicator, hints, empty recovery, IME guard and responsive focus return.
      Real tool and Undo/Redo/Reset handoffs, 192 layouts, short/enlarged recovery,
      forced colours and native Safari/Firefox 200% zoom pass. No dependencies.
      PDF `343bc00`; evidence in `docs/air/evidence/palette-2026-10-14.json`.
      Palette has no dialog-opening commands; no invented actions were added.
- [-] Export keyboard and trigger return pass in Chromium/Safari/Firefox, including
  200% browser zoom. Global editor shortcuts cannot mutate work behind dialogs.
  Command-palette interior and tool/history handoffs also pass (`343bc00`).
  Physical touch/software-keyboard, real OS IME and assistive speech gates stay open.
- [ ] Review all required sizes/themes, enlarged text, touch targets, short
      landscape, reduced motion/forced colours and actual browser zoom per slice.
- [ ] Remove each replaced interior's obsolete selectors, helpers and imports;
      run dead-code, required checks and applicable feature/output tests, save
      compact evidence, then commit. Do not add dependencies without a real need.
- [x] Ask PDF conversation, indexing, citations and recovery implemented and
      validated locally; physical/assistive acceptance remains open.
- [x] Editor header and tool navigation, including compact phone/tablet toolbar,
      mobile picker, keyboard paths, short-height layouts and preserved state.
- [x] Properties/page context, overview/thumbnails and Organize page actions, including real history/output tests.
- [ ] Next bounded piece: canvas surround, selection/zoom/pan chrome and context overlays,
      then every remaining editor panel with the same commit gates.

### Completed PDF slices — AI setup and model dialogs

- [x] Setup/tier selection and bundle estimates, one return-visitor loader,
      partial-cache guard, native radios and real cold/warm/swap paths (`74e32ed`).
- [x] Shared Air frame and phone sheet; consent/loading/error/retry/cancel; model
      metadata; memory release; confirmed cache/index deletion and recovery;
      loaded-model actions and pending tier selection (`747aa44`).
- [x] Preserve modal ownership through exit; immediate keyboard/reduced motion;
      native radio single Tab stop; Safari link traversal and trigger return.
- [x] Inspect 268 layout cases in both themes at 16/32px root text, all Air sizes
      and dialog breakpoint neighbors. Native Safari/Firefox 200% zoom inspected.
- [x] Validate real model loads, warm return, PDF questions/extraction, tier swap,
      cancel/reopen, explicit RAM release/reload and existing document recovery.
      CacheStorage denial and IDB transaction abort remain retryable; successful
      deletion removes real disposable test records and readiness flags.
- [x] Remove old modal skin, unused animation presets, estimated-percentage helper,
      unused single-model API and duplicate details owners. Net production change:
      **791 lines removed**, zero dependencies; Ask PDF 596.20/179.08 kB raw/gzip
      versus 611.72/181.88 kB before the modal slice.
- [x] Format/lint/types, dead-code, 366 units, production build/127-asset limits,
      design/portability and applicable editor/modal/AI browser suites pass.
      Compact evidence is in PDF `docs/air/evidence/ai-modals-2026-10-14.json`.
- [ ] Physical touch/software-keyboard and assistive speech acceptance remain open.
      These checkpoints do not complete Ask PDF, the editor or the family refresh.

### Completed PDF slice — Compare inputs and results

CloakPDF `f1d99d5`; evidence: `docs/air/evidence/compare-2026-10-14.json`.

- [x] Migrate both inputs, persistent file names, both views, diff visibility,
      page/thumbnail navigation, summary and every recovery state to Air.
- [x] Preserve source bytes and page geometry; verify real pixel changes,
      transparent identical overlays and unequal page counts/sizes.
- [x] Cancel and release reads/tasks/renders/encoders and every partial URL;
      prevent late results, preserve input on failure and restore focus.
- [x] Inspect 484 layout observations plus representative screenshots, coarse
      targets, native Safari/Firefox 200%, reduced motion and forced colours.
- [x] Remove old pipeline/skins, unused average and stepper variants; pass dead-code,
      366 units, six standalone workflows, both editor smoke suites and build/design
      checks. Keep larger local screenshot sets outside Git to limit evidence growth.

Physical touch/software keyboard and screen-reader acceptance remain open.

## Commit ledger

### Completed PDF slice — Digital Signature options and results

Committed in CloakPDF `109baea`; evidence and passing output are in that repository's
`docs/air/evidence/signature-2026-10-14.json` and companion checks log.

- [x] Migrate certificate import/generation, single-contour fields, password
      visibility, existing/loaded identity, disclosures, metadata and recovery.
- [x] Preserve and independently verify generated/imported signatures, Unicode
      names, certificate chains, empty passwords, ByteRange and exact source streams.
- [x] Guard duplicate/late signing; terminate cancelled certificate workers and
      allow replacement imports before obsolete file reads resolve. Preserve focus.
- [x] Review 484 geometry observations in all contract sizes/themes/enlarged text,
      representative screenshots, native Safari/Firefox 200% zoom and forced colours.
- [x] Remove replaced visual code and redundant async state/imports; prevent a
      cancelled import leaving a dangling action guard. Dead-code scan passes.
- [x] Pass check/type, 359 units, six production standalone flows, build/PWA/129-asset
      limits, inventory, design integrity, 17 portability assertions and canonical sync.

Physical touch/software keyboard and screen-reader acceptance remain open.
AI and every editor surface remain in scope; this is not a completed PDF migration.

### Completed PDF slice — Password options and results

Committed in CloakPDF `5770f7b`; evidence and passing output are in that repository's
`docs/air/evidence/password-2026-10-14.json` and companion checks log.

- [x] Audit and migrate add/remove fields, visibility, permission choices,
      detection, selected-file states, success and retry to pinned Air controls.
- [x] Preserve AES-256/permission bits and source streams through protection and
      unlocking; verify wrong/empty-password handling and real editor handoff.
- [x] Guard duplicate/late delivery, ignore obsolete detection after cancellation,
      preserve drafts during errors and restore intake/field focus.
- [x] Review all contract sizes in both themes/enlarged text, native Safari/Firefox
      200% zoom, forced colours and reduced motion. Correct page fallback focus
      overriding the canonical field action; no shared contract change was needed.
- [x] Remove replaced skins/mono headings/tinted icons/disclosure code, update
      inventory and evidence; pass 355 units, six standalone production workflows,
      check/dead-code/build/PWA/135-asset limits, design integrity and portability.

Physical touch/software keyboard and screen-reader acceptance remain open. The
complete PDF migration, including every editor surface, is still in progress.

### Completed PDF slice — Extract Images

Committed in CloakPDF `b25ae2c`; evidence and passing output are in that repository's
`docs/air/evidence/extract-2026-10-14.json` and companion checks log.

- [x] Migrate selected-file summary, native image selection/previews, bulk controls,
      selected count, PNG/ZIP actions and success/error/empty states to Air.
- [x] Preserve image bytes/order and selection on download failure; guard duplicate
      or late delivery, cancel obsolete scans and restore meaningful focus.
- [x] Inspect light/dark across the full viewport/text matrix, keyboard selection,
      native zoom, long names, no-images/corrupt/encrypted input and busy states.
- [x] Verify individual PNG and partial/all ZIP contents, cancellation/replacement,
      shared non-AI file-summary consumers and all six standalone regressions.
- [x] Remove replaced styles/references, update inventory/evidence, run required
      checks and commit the bounded piece.

Physical touch/software keyboard, screen-reader speech and loaded-model AskPDF
integration remain on their explicit gates; this is not a completed PDF migration.

### Completed PDF slice — constructors and shared utility controls

Committed in CloakPDF `aba5643`; evidence and passing test output are in that
repository’s `docs/air/evidence/constructors-2026-10-13.json` and companion log.

- [x] Merge and Images to PDF: one Air file queue; wrapped names, optional previews,
      sorting, drag/keyboard/visible moves, focus-safe removal and persistent Undo.
- [x] Shared utility actions, segmented choices, errors and measured progress use
      the pinned Air skins; preserve processing, output and secondary editor hand-offs.
- [x] Preserve inputs on failure; guard duplicate processing and late delivery
      after navigation. Show truthful completion without resetting it on a timer.
- [x] Remove the standalone-only orientation gate after landscape checks; editor
      already supports landscape. Verify all six non-AI utilities remain reachable.
- [x] Validate both constructors' populated/error/result states at all contract
      sizes/themes plus enlarged text, keyboard/coarse input, sorting/reorder/undo,
      output page counts/order and editor hand-offs. Run required checks before commit.
- [x] Audit replaced classes/motion and record evidence. Other utility-specific
      option/result bodies and AI states remain separate upcoming pieces.

Governance commits (no product runtime changes): Cloakyard `8d5dcea`, CloakPDF
`5a1755f`, CloakIMG `9cd1200`, CloakDrop `5133124`. Each passed its applicable
checks. Resume had an earlier serial 288/288 pass followed by focus/export/entry
timing failures; its gate stayed closed until the fresh full pass recorded below.
The Air refinement
03 design checkpoint is recorded in Cloakyard's git history after reference checks.
No product implementation commits. Native code and KERR are unchanged.

Design/audit checkpoints: Cloakyard `721911c` established refinement 03;
CloakPDF `4830570` records the complete default-panel audit and synchronized opt-in
reference after format/lint/type, dead-code, 355 units and production build passed.
The family signature/dense-control follow-up is recorded in Cloakyard git history.
These commits do not migrate production UI or waive remaining feature gates.

CloakDrop `4124a5b` saves its complete website baseline audit and opt-in refinement
03 bundle. Astro check/build, asset sync, integrity, isolated portability and
inventory idempotence pass. Baseline UX failures remain migration requirements;
no production website or native code was changed.

The 2026-10-12 commit-all checkpoint saves the refined reference after fresh gates:

| Repository  | Commit                                                      | Validation                                                                           |
| ----------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------ |
| Cloakyard   | `340aee8` reference; implementation plan in this checkpoint | Check/build, exact sync, 50 family portability assertions; reference visual evidence |
| CloakPDF    | `f960092`                                                   | Check, dead-code, 355 units, TypeScript/build/PWA, asset limit                       |
| CloakIMG    | `2a639c4`                                                   | Check, 470 tests, TypeScript/build/PWA, asset limit                                  |
| CloakResume | `5367f46`                                                   | Check, full serial 288/288, TypeScript/build/PWA, failure capture                    |
| CloakDrop   | `9340c6d`                                                   | Asset sync, Astro check and three-route build                                        |

All local reference/contract checks pass. These are reference/audit/tooling commits,
not product migrations; no push or deployment. The implementation plan defines
shared-adapter adoption and small product slices with the same per-commit gates.

The 2026-10-13 file-reference checkpoint defines portable intake, actual byte
progress, cancellation/retry and stale-result handling, with 68 layout cases,
27 interaction observations and nine lifecycle tests. All required product gates
and 70 isolated portability assertions pass. Sibling final checkpoints: PDF
`fe090e8`, IMG `d514ae6`, Resume `60947b9`, Drop `de00cb2`. Detailed evidence,
limitations and the Resume log are in `docs/air/validation.md`. Production
adoption and detailed visual sign-off remain open.

### Final base candidate — 2026-10-13

- Cloakyard: this checkpoint contains collections, nested overlays, custom Select,
  shared rules, verified evidence and `DESIGN_FREEZE.md`.
- Portable copies: PDF `dea80e8`, IMG `68b0828`, Resume `4fb514c`, Drop `f44a492`.
- Contract `c6ec55c0fe59`, CSS `80fb336bb4eb`, collections `0bbea11f0a18`.
- All required checks pass; 355 PDF, 470 IMG and 288 Resume tests pass. Six model
  tests, 75 portability assertions and the reference interaction/layout checks pass.
- Detailed visual approval is pending. Next after lock: AIR-04 shared foundation
  and Cloakyard home. No product runtime adoption, push or deployment in this checkpoint.

### 2026-10-13 design lock checkpoint

- Cloakyard `ea26823`, PDF `e59bcd5`, IMG `0182ec0`, Resume `b91e39e`, Drop `f507724`: reviewed Air baseline and gallery navigation correction, all synchronized.
- AIR-04 home implementation, cleanup and evidence are included in the user-authorized local commit; physical-touch and screen-reader acceptance remain open. Production preview: `http://127.0.0.1:8131/`.
- Root check/type/build, sibling format/lint/type and Drop Astro checks pass; bundle checks and the preceding unchanged-runtime suite evidence are recorded in validation.md.

### Completed PDF slice — Ask PDF conversation

Committed in CloakPDF `12b11b5`; evidence and passing logs are recorded in that
repository. Cloakyard check/type/build, six-repository exact sync, design integrity
and portability checks also pass.

- [x] Air transcript, single-contour labelled composer, normal author/status labels,
      readable markdown and locally scrolling code/tables; real source-page links.
- [x] Actual page/passage progress, explicit retry/no-text recovery, partial answer
      retention, protected next drafts, IME-aware sending and focus return.
- [x] Stable model readiness, per-attempt/session ownership, late-result isolation
      after replacement/navigation, source URL cleanup and reader-owned scrolling.
- [x] 448 viewport/theme/text layouts; native Safari/Firefox keyboard and actual
      200% zoom; real model initial/warm answers, extraction, tier swap and memory
      release/reload; AI modal storage/download/recovery regression.
- [x] Remove unused InfoCallout and orphan selector, weighted-progress helper,
      obsolete comments and replaced skins. Net 216 production lines removed; no
      dependencies. Check/dead-code, 366 units, build/PWA/assets, design and
      portability pass. Evidence: PDF `docs/air/evidence/chat-2026-10-14.json`.

Physical touch/software keyboard, real OS IME and assistive speech remain open.
Underlying indexing is not abortable; obsolete results are discarded on replacement.
This completes the bounded chat implementation, not the full PDF/family migration.
Next: editor header and tool navigation, then every remaining editor interior.

### Completed PDF slice — Compact toolbar and editor navigation

CloakPDF commit: `38dbc8b`. Evidence is in that repository's
`docs/air/evidence/navigation-2026-10-14.json`.

- [x] One 64px toolbar at normal text size, with no filename/page-count subtitle.
      Tablet/phone disclose the filename and home action from the document mark;
      paging, undo/redo and export stay available. Pending marks use a small badge.
- [x] Air labelled rail, neutral selection, full-name mobile tool list, labelled
      search and clear/empty states; expand/split retains the document and tool.
- [x] Correct laptop/short-landscape breakpoints; immediate tool navigation and
      focus return; palette commands wait for modal cleanup; busy/modal history guards.
- [x] 176 layout cases plus four long-filename cases, both themes and 200% text;
      native Safari/Firefox keyboard and actual 200% zoom; nine browser suites,
      366 units, check/dead-code, build/PWA/asset limits and portability checks.
- [x] Remove replaced header/mobile/rail styling, duplicate page stepper and
      orphan motion selectors. No dependencies; portable product appendix updated.

Physical touch/software keyboard, OS IME and assistive speech acceptance stay open.
Inspector, overview/thumbnails, canvas chrome and tool interiors remain pending.
Next: properties/page context and page collections; retain the same per-piece gates.

### Completed PDF slice — Inspector and page collections (2026-10-14)

Committed in CloakPDF as `4343432`.

- [x] Air inspector headers/empty state/Cancel, immediate tool navigation and shared
      primary action skin. Omit the repeated page count; retain the compact toolbar.
- [x] One responsive grid for browsing and organizing, neutral selected page marker,
      readable removed state, 40/44px actions and explicit keyboard reorder controls.
- [x] Saved/pending rotation fits the complete thumbnail; labelled preview fallback;
      blank-scan failure/retry and obsolete-result guard.
- [x] Real tests found and fixed restored page counts after Undo/Reset, stale pending
      plans after geometry changes, and explicit Cancel draft cleanup. Preserve
      ordinary tool reselection, staged Apply, exports and history.
- [x] 88 collection layouts, real PDF output, single-page density, 60-page keyboard
      focus; desktop/laptop/tablet/mobile light/dark renders and native Safari/Firefox
      200% zoom. Existing editor/navigation/export/modal suites and required checks pass.
- [x] Remove replaced skins, unused entrance animation/thumbnail class option and
      obsolete milestone references. No dependency added. Portable PDF appendix synced.

Evidence is in `cloakpdf/docs/air/validation.md` and
`cloakpdf/docs/air/evidence/collections-2026-10-14.json`. Physical touch/software
keyboard, OS IME and assistive speech gates remain open. Canvas chrome and remaining
panel/overlay interiors are next; the full PDF and family migration remain incomplete.

### Completed PDF slice — Canvas chrome and brand consistency (2026-10-14)

PDF implementation `7743488`; final portable reference `f40842a`.

- [x] Replace canvas surround, paper focus and inline text contours with Air; keep
      paper/author content accurate and preserve the persistent gesture surface.
- [x] Share the 36px landing/editor identity at all viewport sizes; remove smaller
      overrides and update the portable family rule/reference.
- [x] Verify composition, focus return, direct editing/zoom/pan, touch handle
      selection, exports and required responsive/theme matrix before committing.
- [x] Remove obsolete canvas palette fields, redundant accent overrides and skins;
      run dead-code checks and inspect the final diff.
- [x] Visible-page geometry follow-up: saved /Rotate, CropBox/MediaBox offsets and
      UserUnit now map consistently through the focus stage and vector overlays.
      PDF.js pixel comparisons cover annotations/signatures/codes, crop/stamps/flat
      forms and destructive marks; native field metadata remains intact.
- [x] Follow the visible-page geometry through N-up/booklet output, including
      cropped/rotated/mixed/blank pages, physical units and native form appearances.
- [x] Follow the geometry matrix through searchable OCR output (OCR checkpoint below).
- [ ] Broader native
      annotation appearance/assistive acceptance remains part of its panel audit.

Canvas evidence: `cloakpdf/docs/air/evidence/canvas-2026-10-14.json` and validation.md.
68 canvas layouts, 15 browser suites, 367 units, dead-code and build gates pass.
Native Safari/Firefox 200% browser zoom inspected. Air 1.0.1 carries the common
36px brand rule and white-paper selection accent in every portable contract.
Physical touch, OS IME and assistive speech remain open. Next: coherent page
geometry/output mapping, preview recovery, then remaining panel interiors/overlays.

Portable checkpoint: IMG `88253d7`, Resume `a09ef58`, Drop `f073a51`.
All required checks pass, including 470 IMG and 288 Resume tests; exact six-document
sync and all five independent bundles pass. No push or deployment.

### AIR-07 PDF visible-page geometry — 2026-10-14

- [x] Use one visible-page coordinate helper for editor dimensions and vector writes;
      preserve source content, saved rotation, crop offsets and physical units.
- [x] Remove raw-rotation metadata, duplicate thumbnail rotation adjustment, old crop/
      font-suggestion skip branches, stale UI copy and the unused crop barrel export.
- [x] Share Crop/Strip-furniture conversion and remap pending shapes, strokes, text,
      signatures and codes so cropping does not move or resize their document content.
- [x] Compare real PDF.js output for 12 geometry configurations and 10 overlay writers,
      crop pixels, pending annotation equivalence, erasure/redaction then vector output.
- [x] Check 48 rotated-page layouts in six size classes and both themes; inspect
      desktop/laptop/tablet/phone renders and direct rotated crop/undo behavior.
- [x] Pass 376 unit tests, 16 smoke + seven extended browser suites, final production
      canvas/collection/rotation regressions, dead-code, types/lint/build and portability.
- [ ] Next: N-up/booklet and searchable OCR geometry, preview failure recovery, then
      remaining tool and overlay interiors. Full PDF/family conformance remains open.

Evidence: `cloakpdf/docs/air/evidence/geometry-2026-10-14.json` and validation.md.
Air 1.0.1 is unchanged; this slice implements its existing output-preservation rule.
No dependency added, push or deployment. Physical touch/software keyboard, real OS
IME and assistive speech are still acceptance gates, not inferred from emulation.

PDF implementation checkpoint: `c7124a6`. Main-repo format/lint/types/build and
exact portable specification/bundle sync pass.

### AIR-07 PDF N-up/booklet and shared select — 2026-10-14

- [x] Air N-up panel, shared custom field/menu anatomy and native switch; gapless
      sheet preview uses real booklet padding and optional fold/trim marks.
- [x] Visible-page embedding preserves crop bounds, saved rotation, physical units,
      vector text and native form appearances; truly blank pages no longer fail.
- [x] Protect pending annotations/signatures/codes with review links to their tools;
      preserve the chosen layout on return. Verify real Apply/Undo page counts.
- [x] Fix Safari pointer-opened select keyboard ownership, menu anchoring and
      inspector reflow. Remove replaced dropdown skins, duplicated placement loops
      and the obsolete SimpleTools filename. No dependency added.
- [x] Compare 23 exported sheets independently with PDF.js source renders; audit
      all five layouts across seven viewports in both themes (70 cases), 200% text,
      forced colours and reduced motion. Native Safari/Firefox keyboard/zoom reviewed.
- [x] Searchable OCR geometry and stale-result recovery (OCR checkpoint below).
- [ ] Preview failure recovery and the remaining panel/overlay interiors.

Evidence is recorded in `cloakpdf/docs/air/validation.md` and
`cloakpdf/docs/air/evidence/nup-2026-10-14.json`. Full product/family migration,
physical touch/software keyboard, OS IME and assistive speech remain open.

PDF checkpoint: `a820e66`. All gates pass: 381 unit tests, 16 smoke + seven
extended browser suites + the N-up integration (24 suites), lint/types/format,
dead-code, build/PWA/asset limits, design inventory and portability. Main-repo
lint/types/build and exact six-document/five-bundle sync also pass. No push or
deployment. The full refresh remains in progress.

### AIR-07 PDF searchable OCR and review — 2026-10-14

- [x] Replace OCR panel/preview skins with Air select, actions, notices and reading
      surfaces. Use side-by-side panes when space allows; Text/Source switching
      retains useful canvas height on narrow displays. Keep toolbar page navigation.
- [x] Request real word boxes from Tesseract; use visible cropped/rotated physical
      dimensions and fit the invisible output to recognised bounds. Preserve native
      text once and retain original page pixels.
- [x] Bind extraction to the current document revision; discard abandoned results,
      retain failures for retry, verify apply/undo, and require pending marks to be
      applied before recognition so redacted content cannot be resurrected.
- [x] Remove unused OCR/fallback writers, raster/preprocessing helpers, old styles
      and dangling references. No new dependency. Update the portable PDF appendix.
- [x] Validate real OCR and output across eight rotation/UserUnit combinations,
      crop offsets, native/blank pages, 20 responsive/theme preview states, 200%
      text, keyboard menus, forced colours and reduced motion. Native Safari and
      Firefox extraction/apply pass. Regression gates and evidence recorded.
- [ ] Next: thumbnail/preview failure recovery, then remaining panel/overlay interiors.
- [ ] OCR follow-up: embed wider Unicode scripts, preserving correct glyph mapping
      and selection. Until then, unsupported OCR output fails explicitly and leaves
      the preview available for copying; it must never silently omit words.
- [ ] OCR follow-up: safely recognise scanned regions on pages that also contain
      native text, without duplication. Current OCR preserves any existing text layer.

Evidence: `cloakpdf/docs/air/validation.md` and `evidence/ocr-2026-10-14.json`.
381 units, 16 production smoke + seven extended + OCR/geometry integrations (25
browser suites) pass, including stale-result and redaction privacy checks.
Air 1.0.1 is unchanged. Full product/family migration, physical touch/software
keyboard, OS IME and assistive speech remain open. No push or deployment.

PDF checkpoint: `a5efb95`. Format/lint/types, dead-code, build/PWA/128 asset limits,
inventory and isolated/adversarial portability pass. Main-repo lint/types/build,
design checks and exact six-document/five-bundle sync pass. Runtime source is
98 lines smaller after removing the replaced OCR paths; tests and evidence are
kept separately.

### AIR-07 PDF preview recovery — 2026-10-14

- [x] Retain valid PDFs and successful page previews after partial render failure;
      replace blank/broken canvas output with a named fallback and Air retry.
- [x] Rebuild only missing previews without resetting forms, pending marks, OCR,
      page plans or undo/redo; guard stale completion and release preview resources.
- [x] Bound preview raster memory; remove redundant encodes from blank-page scans
      and obsolete rendering APIs/comments. Keep image exports fail-closed.
- [x] Validate all Air viewport classes in light/dark, enlarged text, keyboard,
      failure/retry/decode/cancellation/history and real feature/output regressions.
- [x] Record evidence and commit this bounded piece after required checks pass.

384 units pass. Preview recovery covers 44 canvas/grid layouts in light/dark,
200% root text, real render/decode failure, retained drafts/OCR/history and stale
retry disposal. Native Safari/Firefox restore the source page. The broader gates
also found and fixed an AI preparation-cancellation race; deterministic regression,
modal retry and real multipage AI loading/questions/tier swap/reload pass. See
CloakPDF's dated validation/evidence for commands and scope. Physical-device and
assistive acceptance remain open. Next bounded piece: **Redact and Smart Erase
panel interiors**, their custom controls and destructive-output validation.

PDF commits: `cf2cbed` (AI preparation ownership) and `a2935ac` (preview recovery).
All 16 production smoke suites, seven extended suites, preview/geometry/N-up/OCR
integrations and the real multipage AI suite pass: 28 browser suites in total.
Final image-ownership changes also pass focused recovery/canvas regressions.
General shell loading/error/restored-draft banners remain separately pending;
this recovery strip does not complete their migration. No push or deployment.

### AIR-07 PDF Redact and Smart Erase — 2026-10-15

- [x] Adopt Air choices, search, colour controls, mark lists and pending/export disclosures.
- [x] Guard repeated, cancelled and stale detection/search; retain valid marks and retry inputs.
- [x] Remove replaced panel skins and redundant control paths; no new dependency.
- [x] Inspect all required viewport classes/light/dark, enlarged text, keyboard/coarse targets,
      custom colour states, failure/cancel/retry, mark history and actual destructive output.
- [x] Record evidence and commit only after the applicable checks pass.

44 panel and 22 colour-popover layouts pass in light/dark. Real detection/search,
failure/cancel/retry, stale byte/tool ownership, mark undo, all three erase-output
methods and rotated/cropped physical geometry pass. Native Safari and Firefox
checks include Firefox 200% zoom; this exposed and fixed open-popup positioning.
384 units, 16 production smoke suites, seven extended suites and the two focused
privacy/geometry integrations pass. The last spacing cleanup passes a focused
responsive rerun. PDF commit: `c0ac5c0`. No dependency was added; replaced panel skins, duplicate scan
logic and duplicate mark rows are removed. Product evidence and portable appendix
are updated. Physical-device/OS IME/assistive acceptance remains open.

Next bounded slice: **Find & Act and Scrub panel interiors**. Continue with the
remaining tool interiors and shell loading/error/draft banners afterward. This
does not complete PDF or the family migration. No push or deployment.

### AIR-07 PDF Find & Act and Scrub — 2026-10-15

- [x] Replace remaining panel skins with Air fields, choices, colour controls and open reports.
- [x] Preserve search drafts/selections across failure; invalidate stale byte/tool results.
- [x] Add Scrub analysis retry, selected-category readiness and explicit rebuild consequences.
- [x] Make mobile Done await apply and retain the panel on failure.
- [x] Audit removed consumers and delete unused legacy selectors, animation rules and imports.
- [x] Finish responsive/native/output regressions, record evidence and commit this slice.

Next: remaining tool interiors (Metadata, Bookmarks and Attach), then shared control
adapters and shell loading/error/draft banners. Physical-device and assistive gates
remain open; no full-product migration claim.

44 required layouts, 16 error/busy/long-term states, enlarged text, native Safari
and Firefox (actual 200% zoom), real highlight/box/scrub outputs and mobile failure/
retry pass. All 384 units, 16 production smoke + seven extended + two focused
browser suites pass. Required build/dead-code/portability gates pass. Removed
127 lines of unused legacy CSS and dangling motion variants; no dependency added.
PDF checkpoint: `fcd913a`.
Physical-device/OS IME/assistive acceptance remains open. Other tool callbacks
returning void still need their asynchronous completion/error lifecycle reviewed.

### AIR-07 PDF document properties and Attach — 2026-10-15

- [x] Metadata/date-time controls, read/retry, byte-scoped drafts, safe mobile Done,
      complete calendar and real output/Undo (`76b2d42`; evidence in PDF validation).
- [x] Bookmarks, shared nesting menu, reorder/remove/restore, target validation,
      heading ownership, safe contents insertion and promised retry (`3163a35`).
- [x] Attach Air rows, complete filenames, sizes and distinct 40/44px remove controls.
- [x] Explicit attachment reading/failure/retry; retain failed selections across
      tool/viewport navigation and retire them after success or Cancel.
- [x] Unicode/nested-tree/duplicate identity, unique sorted add keys, safe standard
      reference cleanup, shared-stream preservation and physical unshared-byte removal.
- [x] Guard immediate operations; preserve source/Undo and pending privacy marks;
      restore focus to the initiating or surviving action after busy states.
- [x] Remove replaced skins, name-only identity, dead barrel exports and redundant
      traversal; verify no dependencies, dead symbols or dangling imports added.
- [x] Validate required size/theme matrix, edge states, keyboard/enlarged text,
      native browsers and real output; record evidence and commit (`8fcdbe8`).
- [x] Crop and Strip furniture interiors, numeric drafts, promised mobile
      failure/retry, shared Air scope controls and real crop output/Undo (`9f64243`).
- [ ] Continue remaining panel interiors and shell loading/error/restored-draft
      banners. Keep live legacy shared adapters until every consumer migrates.

Attach: 400 units, 16 production smoke, seven extended and focused Attach/Bookmarks
pass (25 browser suites), plus check/build/dead-code/design/portability. All 22
required layouts/themes, 16 edge examples, enlarged text, forced colours/reduced
motion and native Safari/Firefox (actual Firefox 200% zoom) reviewed. The production
preview also passes add/remove/Undo. No dependency added; editor +0.05 kB gzip,
CSS +0.05 kB gzip. Canonical PDF appendix and generated DESIGN are synchronized.
Evidence lives in PDF's dated validation and `attachments-2026-10-15.json`.
Physical-device, OS IME and assistive-speech gates remain open. Full PDF/family
migration remains unfinished; no push or deployment.

### AIR-07 PDF Crop and Strip furniture — 2026-10-15

- [x] Air scope segments, persistent percentage fields, keyboard/pointer parity,
      invalid-draft feedback and primary action beside the fields.
- [x] Cancellable/owned content suggestions; preserve manual input after failure,
      cancellation and superseded reads.
- [x] Open furniture rows, full samples, explicit empty/unsupported/read/retry
      states and byte-scoped selections across tool/viewport navigation.
- [x] Promised mobile Done, retained failure/retry and retired applied drafts.
- [x] Preserve actual rotated/CropBox/UserUnit crop output and pending-mark mapping.
- [x] Fix Straighten's full-document rebuild and duplicate rotation; preserve
      metadata, attachments, untouched forms/text and exact no-op bytes. Guard
      pending marks and native annotations before rasterising affected pages.
- [x] Remove legacy skins, duplicate preview state/effects, void async chains,
      unused imports and obsolete cross-tool comments; no dependencies added.
- [x] 404 units, 25 browser suites, all 44 layout/theme cases, 12 enlarged-text
      cases, native Safari/Firefox (actual 200% zoom), build/dead/design/portability.
- [x] Signature interior, image source/background controls and promised
      apply/failure lifecycle — completed in the checkpoint below.
- [ ] Then Stamp/numbering interiors and shell loading/error/restored-draft banners.

PDF commit: `9f64243`. Evidence is in PDF's dated validation and
`crop-furniture-2026-10-15.json`.
Physical-device, real OS IME and assistive speech gates remain open. PDF and the
full family refresh are not complete. Local commits only; no push/deployment.

### AIR-07 PDF Signature interior — 2026-10-15

- [x] Air Draw/Choose, colour/background controls, one pad focus contour and preview.
- [x] Persistent editable strokes, separate upload source, decode/size errors and
      same-file retry, aborted abandoned reads and retained previous ready image.
- [x] Keyboard placement/selection/movement/resize/removal; scoped page shortcuts.
- [x] Preserve physical aspect on mixed-page copies and contain initial placement.
- [x] Promised mobile Done, failure retention/retry, actual output, Undo and Cancel.
- [x] Audit/remove legacy skins, unused Switch/focusRing, stale payload/standalone
      references, global Delete listener, silent decode and void Apply paths.
- [x] 405 units, 25 browser suites, 44 layout/theme cases, twelve enlarged-text
      cases, short-landscape/forced-colours/reduced-motion and native Safari/Firefox
      including 200% zoom. Build/dead/design/portability pass; no dependencies added.
- [x] Stamp interior completed in PDF `3a9eef1`; detailed evidence is recorded below.
- [x] Page numbers completed in the checkpoint below.
- [x] Header & footer completed in the checkpoint below.
- [ ] Next: Bates interior.
      Retain WholeDocPanel/Segmented until all live consumers migrate.
- [ ] Remaining custom controls/panels, shell loading/error/restored-draft banners,
      and physical-device/real OS IME/assistive speech acceptance.

PDF commit `24a1965`. Evidence: PDF `docs/air/evidence/signature-panel-2026-10-15.json`
and dated validation. Air 1.0.1 unchanged; portable appendix updated. PDF and the
full family refresh remain unfinished. Local commits only; no push/deployment.

### AIR-07 PDF Stamp interior — 2026-10-15

- [x] Extract Stamp from the still-pending numbering panels; use Air text, tokens,
      segments, colour and precise number/slider controls with single field contours.
- [x] Preserve invalid drafts, token selection/caret and settings across view/tool
      changes; actual title plus one captured preview timestamp reach saved output.
- [x] Await Apply/mobile Done, preserve failed drafts, retire saved previews before
      Undo and offer explicit Start another stamp. Keep busy focus within the panel.
- [x] Reuse output raster for ink previews; bound/clear caches and release temporary
      canvases. Remove old Stamp UI, preview painter, void Apply and unused branches.
- [x] Validate actual PDF text/catalog/attachments, page geometry, retry/cancellation,
      all required size/theme classes, enlarged text and forced-colour controls.
- [x] Page numbers completed in the checkpoint below.
- [x] Header & footer completed in the checkpoint below.
- [ ] Next bounded slice: Bates. Keep shared
      WholeDocPanel/Segmented/controls while those live consumers remain.
- [ ] Continue remaining custom panels and shell loading/error/restored-draft banners;
      physical touch/software keyboards, real OS IME and assistive speech stay open.

### AIR-07 PDF Page numbers — 2026-10-15

- [x] Replace the legacy panel with Air position, format, colour and precision controls;
      share the numeric adapter with Stamp and the six-cell position picker with Bates.
- [x] Expose first-page/start-label settings; preserve invalid drafts, validate integer
      bounds and reject text that does not fit any visible page.
- [x] Share preview/output formatting, await Apply/mobile Done, preserve failed drafts,
      retire successful previews before Undo and explicitly re-arm another numbering.
- [x] Verify actual PDF text, skipped cover, mixed sizes, rotation/CropBox/UserUnit,
      metadata/attachments, Cancel and exact Undo restoration.
- [x] Inspect 44 layout regions and twelve enlarged-text cases, both themes, forced
      colours/reduced motion; validate native Safari and Firefox at actual 200% zoom.
- [x] Remove old panel/painter/formatter paths and old numeric skins. Keep only shared
      controls with live consumers. No dependency added; CSS bundle slightly smaller.
- [x] Complete all 26 browser suites, 412 units and required checks; save evidence and
      commit PDF `b7e0c69`.
- [x] Header & footer completed below: grouped fields, shared tokens/clock, validation,
      promised saves and failed-draft recovery.
- [ ] Next: Bates and remaining shell/loading/error/restored-draft surfaces. Reuse the
      shared precision adapter and position grid. Physical touch/software keyboards,
      real OS IME and assistive speech stay open; full PDF/family work is unfinished.

### AIR-07 PDF Header & footer — 2026-10-15

- [x] Replace cramped triple rows with Header/Footer segments and full-width labelled
      fields; preserve all six values and make token selection/target/caret explicit.
- [x] Share TextTokens and the byte-owned title/clock reader with Stamp; capture one
      time for preview/output, expose read retry and ignore abandoned async results.
- [x] Reuse precision fields for Size/Margin and Air Skip first page; retain invalid
      drafts, last valid preview, associated errors and long-text wrapping.
- [x] Share slot geometry; check actual text fit/overlap on every visible page and
      report unsupported/multiline/empty fields without changing the source.
- [x] Await Apply/mobile Done; preserve failures and focus, retire previews before
      Undo, explicitly re-arm and restore Cancel's checkpoint.
- [x] Verify real text/title/time, mixed pages, rotation/CropBox/UserUnit, metadata,
      attachments and exact Undo; remove old panel/stage/reader/token setter paths.
- [x] Inspect 44 responsive/theme regions, 12 enlarged-text states, forced colours,
      reduced motion, native Safari and Firefox actual 200% zoom.
- [x] Pass 420 units, 26 browser suites and required check/dead/build/design/sync/
      portability gates. No dependencies; CSS gzip unchanged. PDF commit `f467a87`.
- [ ] Next: Bates sequence/prefix/suffix/precision and output/state ownership. Remove
      obsolete adapters only after checking live consumers; keep the code lean.
- [ ] Remaining custom panels and shell feedback; physical touch/software keyboard,
      actual OS IME and assistive speech. Full PDF/family refresh remains unfinished.

### AIR-07 — Editor shell loading/recovery checkpoint (2026-10-15)

- [x] Shared Air status/progress, plain file-error intake, neutral error/saved-session notices and busy surface.
- [x] Retained failed restoration, guarded retry, discard isolation, focus handoffs and request ownership/cleanup through exit and StrictMode.
- [x] 141 responsive/theme/text captures, keyboard scroll access, coarse-pointer emulation, forced colours/reduced motion; 429 units and 26 browser suites pass.
- [x] Native Safari and Firefox recovery reviewed, including Firefox actual 200% zoom; hidden-page Safari scheduling documented without a speculative fix.
- [x] Remove replaced visual paths and unused private adapter; bundle sizes decrease and dead-code check passes.
- [x] QR/barcode completed in `2c3b901`; annotation/form interiors remain next. Retain shared adapters with live consumers.
- [ ] Full physical touch/software keyboard, OS IME and assistive speech acceptance remain open.

### AIR-07 — QR / barcode checkpoint (2026-10-15)

- [x] Replace legacy payload/type/caption/all-pages controls with Air; add keyboard placement/adjustment/removal and custom cross-page selection.
- [x] Preserve quiet zones at page edges, aspect across mixed pages and preview/output caption geometry; bound long barcode preview memory.
- [x] Await Apply/mobile Done and verify failure/retry/dedup, Undo/Redo, Cancel, actual vector modules/caption and catalog preservation.
- [x] Inspect 101 captures; pass 429 units, 24 browser suites, native Safari and Firefox 200%, required checks and record PDF `2c3b901`.
- [x] Remove unused Segmented control and QR legacy imports/skins; share signature/code adjustment buttons. No dependencies; CSS shrinks.
- [x] Annotate, Fill form, Auto-fill and N-up pieces landed in later checkpoints; remaining consumer-aware cleanup is tracked in the latest checkpoint.
- [ ] Complete physical-device, assistive speech, OS IME and final-size scan acceptance; full product/family refresh is unfinished.

### AIR-07 — Shared colour wheel (2026-10-15)

- [x] Replace the PDF colour square with a hue/saturation wheel, brightness track,
      exact hex and optional independent native ranges in all nine consumer tools.
- [x] Match displayed spectrum/cursor math; preserve exact RGB, black/grey continuity,
      valid output during invalid hex, external values, pointer capture/cancellation
      and primary-pointer ownership. Preserve presets and focus return.
- [x] Add Air 1.0.2 upstream rules, opt-in CSS, shared math/types, a live reference,
      math regression tests and portable drift checks; synchronize all six DESIGNs.
- [x] Inspect eleven sizes in light/dark, enlarged text, emulated touch/cancel,
      forced colours and reduced motion. Safari reviewed; Firefox at actual 200% reviewed.
- [x] Remove replaced square/point styles and redundant callbacks; no dependency added.
- [x] Adopt the same wheel in CloakIMG's shared picker, preserving RGB, recent colours
      and eye-dropper access; tool-consumer and image-output checks pass (30 October).
- [x] Align CloakResume's existing wheel mapping, controls and gesture/hex recovery
      with the family pattern; preserve primary colour and every template/export.
- [x] PDF Fill form, Auto-fill and N-up pieces are implemented and tested in later checkpoints.
- [ ] Retain physical touch/software keyboard, OS IME and spoken assistive acceptance gates. Full refresh is ongoing.

### AIR-07 — PDF Auto-fill (2026-10-15)

- [x] Migrate detection, saved profile, detected-answer rows, page links and apply/recovery to Air; keep original field-name casing and complete input values.
- [x] Bind scans/answers to exact source bytes, cancel abandoned detection, preserve answers after failed/empty rescans and show truthful local-profile storage failures.
- [x] Await Apply/mobile Done; retain failed drafts, guard duplicate work and verify Undo/Redo/Cancel. Prevent stale use around pending privacy marks.
- [x] Share preview/output text positioning and fitting; disclose existing long-answer shortening. Preserve original PDF text, rotated/cropped physical geometry and catalog data.
- [x] Inspect desktop/laptop/tablet/phone, light/dark, enlarged text, forced colours and native browser interaction; record remaining physical/assistive gates.
- [x] Remove the unused legacy TextField adapter and retired Auto-fill styling; pass required code, 432 unit tests, 24 browser suites, output and portable-design checks. PDF commit `58ac944`.
- [x] FillFormTool (`7c8723d`) and NupTool (2026-10-14 checkpoint; revalidated in `b9738c0`) are implemented and tested.
- [ ] Complete physical touch/software keyboard, actual OS IME and spoken assistive acceptance. Full PDF/family refresh remains unfinished.

### AIR-07 — PDF Fill form (2026-10-19)

- [x] Replace legacy text/multiline/choice/check/flatten controls with Air; preserve full field names and display read-only/unsupported fields truthfully.
- [x] Read each byte revision once; keep drafts through tool/layout changes, reject stale reads and distinguish loading, failure/retry and empty forms.
- [x] Preserve native field flags/options/geometry; clear choices correctly, report field-level save failures and retain partial work without silent omission.
- [x] Await Apply/mobile Done, prevent duplicates, preserve failures, and validate actual editable/flattened PDF output, Undo/Redo/Cancel and privacy-mark handling.
- [x] Inspect all eleven viewport classes in light/dark, enlarged text, keyboard, forced colours and native browsers; retain physical-device/assistive gates.
- [x] Remove final Labeled/Toggle and obsolete switch styles, verify live consumers, pass required checks and record evidence. PDF commit `7c8723d`.
- [x] Reconcile N-up: implemented/validated on 2026-10-14 (docs/air/validation.md); do not repeat its migration based on stale handoff prose.

- [x] Select text — shared Air actions/excerpt, reading/retry/no-text recovery,
      clipboard feedback/manual fallback, keyboard access and actual mark output.
      See the 2026-10-19 checkpoint below.
- [x] Stage/provider/wrapper inventory audited in `b9738c0`; N-up dependencies revalidated.
- [ ] Obsolete-style consumers and physical touch/software keyboard, OS IME and spoken
      assistive acceptance remain open. Full PDF/family refresh is unfinished.

### AIR-07 — PDF Select text (2026-10-19)

- [x] Replace the private legacy button skin and selection card with shared Air controls; use the paper accent for the canvas overlay.
- [x] Bind geometry/ranges to exact bytes/page, retain valid tool/layout selections, ignore abandoned reads, and expose read failure/retry versus no-text/OCR.
- [x] Add page-scoped Left/Right/Shift/Home/End/Escape selection plus Select page text; keep ordinary field and viewport shortcuts intact.
- [x] Report clipboard refusal/unavailability with manual-copy recovery; preserve selection after failed marks and keep committed-action/Undo/Redo/Cancel semantics.
- [x] Correct descender/rotation/shear selection bounds; exclude fully cropped-out runs, preserve page geometry and verify real highlight/box/redaction output.
- [x] Remove old ActionButton/HILITE/readSlice/duplicated selection payload/timer and palette classes; keep shared primitives and utilities with verified consumers.
- [x] Inspect required sizes/themes, breakpoint neighbors, enlarged text, forced colours and reduced motion; review Safari and Firefox actual 200%.
- [x] Final serial regression, compact evidence and local commit: PDF `eacefdd`.
- [x] Audit EditorContext, EditorToolStage, EditorView, OverviewMode and stage registration; retire WholeDocPanel. History boundary and responsive remount focus are covered in the checkpoint below.
- [ ] Physical touch/software keyboard, actual OS IME and spoken assistive acceptance remain open. Full PDF/family migration is not complete; IMG/Resume wheel adoption remains separate.

### AIR-07 — PDF editor wrappers and history (2026-10-19)

- [x] Review the remaining provider/entry/stage/overview seams and their real consumers.
- [x] Remove unused provider commit/jumpTo actions, history base/size/jumpTo/labels helpers and the single-consumer WholeDocPanel composition. N-up calls PrimaryAction directly.
- [x] Keep Undo/Redo/Reset focus at boundaries; guard disabled pointer/keyboard actions and provider calls while busy. Preserve toolbar focus through responsive panel mounts.
- [x] Supply a N-up settings focus fallback after processing; retain tool selection heading focus and existing mobile Done/Cancel semantics.
- [x] Fix aria-disabled icon styling in the canonical Air CSS and synchronize all five bundles. Keep disabled hover/press inert; add no local skin or dependency.
- [x] Review 176 navigation and 70 N-up layout cases, both themes and enlarged text; Safari history/apply and Firefox actual 200% zoom.
- [x] Replace the AI modal test's late animation snapshot with a recorder of real animation creation; keep the 240ms assertion and real execution unchanged.
- [x] Finish required regression, evidence and local commits: PDF `b9738c0`; shared bundle IMG `aa9f6f8`, Drop `0a3a5b5`, Resume `286f57b`. All required product gates pass.
- [x] Foundation checkpoint below completes src/index.css/tokens.css, Select motion and output-font audit. Non-visible registry/lifecycle consumers and full-PDF closure remain next.
- [ ] Physical touch/software keyboard, actual OS IME and spoken assistive acceptance remain open. IMG/Resume wheel adoption and full product migrations remain separate.

### AIR-07 — PDF legacy foundation removal (2026-10-19)

- [x] Trace every old palette/layer/font/motion consumer; migrate the editor shell, processing scrim and modal stack to canonical Air properties.
- [x] Remove tokens.css, obsolete theme utilities, label/disclosure/selection/no-scrollbar/pulse styles and the two unused UI font assets. Preserve 42 annotation font files and the preview/export roster.
- [x] Make frequent Select opening, closing and arrow feedback immediate; remove animation/placement-only state. Let full labels wrap and preserve a readable viewport-bounded menu width.
- [x] Inspect desktop/laptop/tablet/phone in light/dark, enlarged text and native browsers. Validate pointer/keyboard dropdowns, real N-up output, recovery/processing and all affected features.
- [x] Pass required code/dead/unit/build/design/portability checks, update portable PDF requirements and inventory, record evidence and commit: PDF `7bed615`.
- [x] Registry/lifecycle audit completed in the following checkpoint. Remaining full-PDF/device acceptance and IMG/Resume wheel adoption stay open.

### AIR-07 — PDF tool registry and session lifecycle (2026-10-19)

- [x] Trace both tool rosters, lazy boundaries, editor dispatch, stage/inline cleanup, preview resources, timers and event subscriptions.
- [x] Remove redundant standaloneOnly flags/filter and duplicate lazy aliases; derive standalone identities and require a complete implementation map. Reject inherited/unknown tool lookups and invalid active-tool requests.
- [x] Narrow the existing navigation helper to standalone routes; preserve editor entry and constructor handoff. Remove obsolete authoritative routing references.
- [x] Reproduce queued work running after editor departure. Guard queued tasks, late transform results and late preview installation with session ownership; release abandoned previews.
- [x] Validate 22 editor tools through the command surface on desktop/laptop/tablet/phone in both themes; preserve page source, history and heading focus.
- [x] Pass lifecycle regressions for task departure during queueing, transformation and preview generation, plus live stage cleanup and StrictMode replay.
- [x] Finish feature regression, code/dead/unit/build/design/portability checks, portable specification/inventory and evidence; commit after green gates: PDF `00bdee0`.
- [x] Replace legacy PWA/README screenshots and audit manifest/theme metadata, labels/dimensions and OG design (`02552f1`). Static 404 was exposed by the expanded inventory and completed in `82762c4`.
- [ ] Continue full-PDF acceptance, then IMG/Resume wheel adoption and family rollout. Physical touch/software keyboard, OS IME and spoken assistive acceptance remain open.

### Four-site rollout authorization — 2026-10-21

- [x] Create individual dev → main PRs, merge passing candidates and verify live
      Cloakyard, CloakPDF, CloakDrop and CloakResume; synchronize each dev with main.
- [x] Record the explicit user exception authorizing the existing Compact limitation
      for this deployment; retain the unchanged assertion and original fixtures.
- [ ] Resolve PDF's existing Compact long-document missing-facts limitation separately.
- [x] Explicitly exclude IMG from this deployment; preserve its pending redesign.
- [x] Retire Resume's remaining legacy UI font/palette bridge in the later privacy/
      dialog correction; keep document typography and live date/drag adapters.
- [ ] Retain final target/motion and untested physical acceptance gates; deployment
      is not a claim of complete family migration.

## CloakTools family integration — November 17, 2026

- [x] Register CloakTools in the directory, no-script fallback, product contract and shared audits.
- [x] Verify all seven CloakTools routes, disclosures, links and artwork across the eleven Air sizes in light/dark; compare equivalent family shells.
- [x] Match GitHub README/provenance/CI/support conventions and add the native About support link.
- [x] Regenerate six-cube directory social artwork, inspect changed web/native surfaces and run required gates. Release through verified dev → main PRs and the connected Cloudflare builds.
- Scope: native tools are unchanged apart from About support. No claim of whole-family editor or physical-device acceptance.
- Evidence: [CloakTools integration audit](docs/air/cloaktools-integration-2026-11-17.md). Deployment receipts are attached to the release PR checks.

## CloakTools icon refresh — November 18, 2026

- [x] Copy the circular web mark from CloakTools commit `2e2b6ff` into the directory. The directory image, the product header and the SVG favicon all resolve to the same artwork (SHA-256 `7dbf9d80e7883d8ba626043f73782c72aac01871f50c9ce3488e4e37ef48fb24`).
- [x] Check the directory and seven CloakTools routes in Chrome at 390, 768, 1280 and 1920 px in both themes. All 64 samples displayed the 36 px mark and reflowed at 200% root text size. The phone menu and privacy contents disclosure passed keyboard checks in both themes, and the menu passed emulated touch. [Rendered directory and header crops](docs/air/evidence/cloaktools-icon-2026-11-18/marks.jpg).

## Cloakyard landing reveals — November 23, 2026

- [x] Approve the combined wipe, fade and lift at 520ms with 240ms between blocks.
- [x] Verify directory cards, curiosity, principles and invitation across phone, landscape, tablet, laptop and desktop in light and dark. Exercise fast scroll, focus, fragment navigation, history traversal, reduced motion, forced colours and print. [Coverage and rendered samples](docs/air/landing-reveals-2026-11-23.md).
- [x] Review each sibling landing page and verify the family rollout. [Product reveal checks](docs/air/product-landing-reveals-2026-11-24.md).

## Family audit — December 2, 2026

- [x] Recheck public shells, editor tools, native workspaces, web and native reduced motion, dead code and dependencies. Record per-product evidence and keep physical-device gates explicit. [Verification and coverage](docs/air/family-audit-2026-12-02.md)

## Installed web apps — December 2, 2026

- [x] Audit all seven origins for installation support. Verify manifest identity, update consent, retry, cross-tab work protection, offline launch and current install screenshots in all three PWAs. [PWA verification](docs/air/pwa-audit-2026-12-02.md)

## Cloakyard paper mobile — December 3, 2026

- [x] Implement the registry-driven mobile, directory handoff, principles portfolio and closing family mark on the family homepage.
- [x] Verify the landing page in Chromium and WebKit, including branch growth, responsive layouts, keyboard and emulated touch, static preferences and no-JavaScript product links. [Coverage and rendered examples](docs/air/paper-mobile-2026-12-03.md).
- [x] Replace the landing sculpture with frosted glass and reserve clear paths past headings, app marks and descriptions. Verify scroll in both directions and the reported desktop clipping frame. [Glass handoff evidence](docs/air/paper-mobile-2026-12-03.md#frosted-glass-and-scroll-handoff).
- [x] Keep each glass object on its app shelf through the footer, align the six tints with their product marks, and refine the principles book and the local invitation mark. [Landing audit and rendered evidence](docs/air/landing-glass-audit-2026-12-03.md).
- [x] Verify the CloakIMG landscape at hanger size, the fixed book spine through both turns, and the seven-stage invitation assembly on entry and replay. [Rendered sequences](docs/air/landing-glass-audit-2026-12-03.md#landscape-book-and-cube-assembly).
- [x] Refine the full landing scroll, including short-laptop clearance, readable reveals after jumps, book selection, return navigation and dead-code checks. [Final scroll and code audit](docs/air/landing-glass-audit-2026-12-03.md#final-scroll-and-code-audit).
- [x] Illustrate one real workflow per product in frosted glass on the six local landings and the directory. [Compare the openings and their illustrated chapters](docs/air/product-landing-rollout.md#glass-artwork-in-local-review).
- [ ] Obtain visual approval and verify each product landing on its production origin after its authorized release. [Product rollout order and release checks](docs/air/product-landing-rollout.md).
- [x] Redesign the family homepage around layered glass, from the hanging objects through the app shelves, principles and invitation. [Layered-glass review](docs/air/layered-directory-2026-12-03.md).
- [x] Remove the spare hanger hook and simplify CloakDrop and CloakTools to a single action each. [Hanger detail and branch checks](docs/air/layered-directory-2026-12-03.md#hanger-refinement).
- [x] Use official marks from hanger to shelf, illustrate KERR’s scroll and print each principle on its own paper leaf under a frosted cover. [Directory review](docs/air/directory-app-marks-2026-12-03.md).
- [x] Refine the glass stands, closed-book legibility and shared native Swift captions. Check where all six logos settle and how each focus target fits. [Shelf and book review](docs/air/directory-app-marks-2026-12-03.md#shelves-and-captions).
- [x] Approve the family homepage as the Air landing reference. [Product-by-product rollout](docs/air/product-landing-rollout.md#delivery-order).
- [x] Put the PDF and résumé into tinted frosted sleeves and compare their marks with the full family at tab, header and hanger sizes. [Logo review and rendered comparisons](docs/air/evidence/file-sleeve-marks/README.md).
- [x] Apply the approved satin-frost PDF and résumé marks to the family directory, including the compact caption sizes and social preview. [Rendered directory checks](docs/air/evidence/file-sleeve-marks/README.md#approved-directory-marks).
