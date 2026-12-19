# Air refresh — current handoff

## Start here in a new conversation — saved 2026-12-19

This section is the current entry point. The dated checkpoints below preserve the
implementation history and evidence. Older “Next” suggestions are historical;
resolve them against the latest checkpoint and source before repeating work.
`UX_REFRESH_TODO.md` remains the exhaustive scope, including acceptance still open.

### Air Glass web controls · 1.15.4

Check [focus across layout changes](validation.md#focus-across-layout-changes).
The compact menu closes when the wide row appears. The active destination
stays focused. All seven review builds include this fix. Keep device checks
open until their required inputs and platforms have been tested.

For [writing across layouts](validation.md#writing-across-layouts), check
that an unfinished input never reaches the saved résumé. Repeat the
Linux composition and selection checks with the device keyboard and
screen reader before accepting the corresponding sources. In the template
library, compare [Orca’s recorded output](evidence/air-glass/resume-library-orca.json)
with VoiceOver and TalkBack. Check the result count, selection, focus
after Cancel and Apply, and preservation of the draft after reopening.

The [résumé case log](evidence/air-glass/resume-browser-checks.csv) includes
the full run and targeted reruns. All 500 cases have a passing result.
When reviewing templates, start blank and then use a populated draft.
Only the blank gallery uses the shorter example. The full sample remains
available separately.

Review [web typography](validation.md#web-typography) at normal and doubled
text size. The three editors share the title and first-line inset. Check
the stacked image export actions at 320px. The [validation register](validation.md#validation-register)
links each open web source to its current evidence and suggested workflow.

Compare the [mobile headers](validation.md#mobile-headers) in both appearances.
The seven sites use one native disclosure. The three editors retain their
own task controls between the home mark and Export and More.
Use the [header checks](../../scripts/test-air-mobile-headers.mjs) with local
production builds. Repeat touch and safe-area checks on physical devices.

Start with the [web review and remaining checks](validation.md#web-review-and-remaining-checks).
All 401 web sources have review records. The [decision log](evidence/air-glass/validation-review-1.15.3.csv)
records 64 closures from the original 334. For the 270 open records, group
the [live register](evidence/air-glass/validation-register.csv) by product and
remaining check. Verify the result on the relevant device before accepting it.
The [zoom check](../../scripts/test-air-web-zoom.mjs) exercises the three
editors and public menus in a 1280 × 960 Chromium window. Keep the
label above the focused field in the shortest layout.

Start with [Glass where surfaces overlap](../../design/air/glass-web.md#glass-where-surfaces-overlap). The seven sites opt into the same material with their own action colours.
Try the [Alpine Lake example](../../design/air/glass-web.md#keep-the-subject-in-view).
Open the product name to change the action colour. Under **More actions**,
adjust **Glass tint** or open **Review update**. Keep the page quiet and
let one overlapping panel soften the photo. The
[export checks](validation.md#alpine-lake-export) cover 14 sizes in both themes.
The tint comparison stays in the example. See [One place to close](../../design/air/glass-web.md#one-place-to-close)
for paired header actions, standalone dismissal and keyboard behaviour.
The [1.15 web checks](validation.md#air-glass-115-on-the-web)
cover the real controls, navigation and editors. Recheck built CSS when changing
the scroll transition. Combining the animation and its timeline in one shorthand
can leave the header opaque at the top.

Review [web updates and sharing](validation.md#web-updates-and-sharing).
Use **App update → Review update** in the guide for the modal interaction.
Air Glass applies to websites and installed web apps. Native Mac apps use
Apple’s Liquid Glass conventions and the standard Sparkle updater. Re-render
the Finder artwork with AppKit on macOS before validating the mounted disks.

The seven `spec/air-glass-web` branches opt in to the shared web controls.
[All 21 families](../../design/air/glass-states.md#five-workflows) have working
examples. The five new studies include an SVG signature export and local
simulations for permission and update decisions. See the
[verification record](validation.md#air-glass-web-controls) for the product fixes,
the limits of the browser runs and the next physical-device checks.

The [WebKitGTK review](validation.md#air-glass-in-webkit) fixed a fractional
offset in the guide’s selected tab. It covers all seven landing pages,
three editor handoffs, download contents and cached reopening. Safari,
mobile standalone mode and assistive technology still need device checks.

The dated design reviews below describe the earlier baselines. Use the
current contract for implementation. No release or native UI change is included.

### Air Glass web review

Use the [web direction](../../design/air/glass-web.md), [rendering evidence](../../design/air/glass-rendering.md)
and [coverage checklist](../../design/air/glass-coverage.md) together.

Review 62 replaces the floating capsule on all six visits with
[navigation on the page](../../design/air/glass-landing.md#product-navigation).
[Watch the glass appear and clear](evidence/air-glass/landing/navigation.mp4)
and review the [header checks](validation.md#air-glass-product-headers).
Use this treatment in place of the earlier header images below.
Repeat the safe-area and scroll checks on hardware before adoption.

Review 61 keeps the [opening actions, requirements and artwork](../../design/air/glass-landing.md#the-first-screen)
together on short screens. [Watch all six](evidence/air-glass/landing/opening.mp4)
and compare the [504 measurements](validation.md#air-glass-first-screen).
Check large text, safe areas and contact feedback on physical devices before adoption.

Review 60 keeps [the drawing and controls in view](../../design/air/glass-landing.md#frame-the-example)
after **Try the example**. [Watch the landscape visit](evidence/air-glass/landing/framing.mp4)
and review the [396 measurements](validation.md#air-glass-example-framing).
Repeat the jump and first Tab with large text and safe areas on hardware.

Review 59 brings [touch comparisons](../../design/air/glass-landing.md#compare-by-touch)
to the six landing examples. [Watch the phone film](evidence/air-glass/landing/compare.mp4)
and check the [measured sizes and gestures](validation.md#air-glass-landing-comparisons).
Before adoption, repeat the drag, cancellation and vertical scroll on
physical phones and tablets. Check spoken feedback with a screen reader.

Review 58 refines [moving between apps](../../design/air/glass-landing.md#moving-between-apps).
[Watch CloakRoll](evidence/air-glass/landing/return.mp4) or compare
the [six headers](evidence/air-glass/landing/headers.webp). Repeat the
[navigation checks](validation.md#air-glass-navigation) with an anchored
directory and with reduced motion. Check the return location after a
rotation on hardware before adoption.

Review 57 connects the directory to [six interactive visits](../../design/air/glass-landing.md#follow-an-app).
[Watch the film](evidence/air-glass/landing/family.mp4), compare the
[phone examples](evidence/air-glass/landing/visits.webp) and
[tablet layouts](evidence/air-glass/landing/visit-tablet.webp), or
[build the offline file](../../design/air/glass-landing.md#try-the-scroll-study).
The [checks](validation.md#air-glass-connected-pages) cover short
sample visits. Repeat the same gestures on physical devices before
adoption. Leave production pickers, editors and releases unchanged.

Review 56 adds the [landing blueprint](../../design/air/glass-landing.md).
Compare the [browser apps](evidence/air-glass/landing/web.webp) and
[Mac sites](evidence/air-glass/landing/mac.webp), then
[watch the directory](evidence/air-glass/landing/scroll.mp4) or
[build its scroll study](../../design/air/glass-landing.md#try-the-scroll-study).
The [ledger](validation.md#air-glass-landing-blueprint) distinguishes
current builds, proposed first screens and interactive coverage.
Resolve the Mac release copy before rollout. Production adoption is still open.

Review 55 adds the [landing page](../../design/air/glass-web.md#finding-an-app)
to **Reading & links**. Compare [the two routes](evidence/air-glass/landing.webp)
and [the Mac listing](evidence/air-glass/landing-reading.webp). Build the
[standalone study](../../design/air/glass-motion.md#try-the-study) for browser
history and repeat the [landing checks](validation.md#air-glass-landing-page)
after a registry or layout change. Sixteen families now link to a working
example and five have illustrations only. The study leaves the live directory,
product controls and optional 3D scenes unchanged. Adoption still needs approval.

Review 54 adds the [colour picker](../../design/air/glass-web.md#choosing-a-colour).
Compare the [two appearances](evidence/air-glass/colour.mp4) and
[landscape](evidence/air-glass/colour-landscape.webp). Repeat the
[colour checks](validation.md#air-glass-colour-picker) after changing
the wheel, opacity, loupe, input handling or image scale. Fifteen
families now link to working interactions. Six still have illustrations
only. The production refresh still awaits approval.

Review 53 adds [File intake](../../design/air/glass-web.md#replacing-an-image).
Try a PDF, then a photo. Compare [the two appearances](evidence/air-glass/intake.mp4)
and [landscape at 200%](evidence/air-glass/intake-zoom.webp). Repeat the
[file checks](validation.md#air-glass-file-intake) after changing the reader,
preview or footer. Fourteen families now link to working examples. Seven
still have illustrations only. Production controls still await approval.

Review 52 maps [what each family demonstrates](../../design/air/glass-coverage.md#what-the-guide-demonstrates)
to the offline guide. For [icon hints](../../design/air/glass-web.md#hints-for-icon-buttons),
compare hover, keyboard and touch. Repeat the [coverage and hint checks](validation.md#air-glass-hints-and-example-coverage)
when changing a toolbar, its history or a study link.

Review 51 aligns [study navigation](../../design/air/glass-web.md#returning-from-a-full-screen-study)
with the work below. [Watch Escape dismiss each layer](evidence/air-glass/guide-study.mp4)
and repeat the [return and recovery checks](validation.md#air-glass-study-navigation)
after changing dialog focus, header spacing or text scaling.

Review 50 keeps [state tabs beside their preview](../../design/air/glass-web.md#keeping-tabs-with-their-panel).
Compare [tap and keyboard motion](evidence/air-glass/guide-tabs.mp4)
and repeat the [state checks](validation.md#air-glass-state-tabs) after
changing fonts, slot widths, history handling or the study action.

Review 49 brings the [component list](../../design/air/glass-web.md#browsing-a-long-list)
into the same sheet, dialog and sidebar layouts. Compare [phone text sizes](evidence/air-glass/guide-index.webp)
and [tablet spacing](evidence/air-glass/guide-index-tablet.webp). Repeat the
[navigation checks](validation.md#air-glass-component-navigation) after
changing row heights, focus handling or the available space above the
keyboard. Production controls still await approval.

Review 48 carries the [chosen appearance](../../design/air/glass-rendering.md#switching-between-glass-and-solid)
into all six working studies. Compare the [phone sheets](evidence/air-glass/guide-finishes.webp)
and the [earlier behaviour](evidence/air-glass/guide-appearance.webp).
Repeat the [appearance checks](validation.md#air-glass-appearance) when
changing material, display density or the way a study opens. Production
adoption still awaits approval.

Review 47 brings the [guide and working studies](../../design/air/glass-states.md#review-the-examples)
onto the same [field measurements](../../design/air/glass-proportions.md#fields-in-context).
Compare [all 21 families at phone scale](evidence/air-glass/guide-controls.webp)
and the [revision](evidence/air-glass/guide-comparison.webp). Repeat the
[control checks](validation.md#air-glass-control-alignment) when changing
spacing, markers, captions or hit areas. Production adoption still awaits approval.

Review 46 aligns [header actions](../../design/air/glass-proportions.md#corner-actions)
with the body gutters. Compare the [two layouts](evidence/air-glass/header-spacing.webp)
and the [complete phone views](evidence/air-glass/header-phone.webp).
Repeat the [alignment checks](validation.md#air-glass-header-alignment)
when changing padding, radii, action order or title size. Use these
measurements for new work. Production adoption still awaits approval.

Review 45 adds the [component guide](../../design/air/glass-states.md)
and [offline studies](../../design/air/glass-states.md#review-the-examples).
Use the [verification record](validation.md#air-glass-component-guide) to
distinguish the illustrated cases from tested interactions. Keep the
shared tables as the source when adding a family or adjusting a rule.

Review 44 records the [earlier corner placement](validation.md#air-glass-corner-actions)
and [focus rings](evidence/air-glass/corner-detail.webp).

Review 43 sets the [current glass finish](../../design/air/glass-rendering.md#one-lens-per-surface).
Watch the [same pan before and after](evidence/air-glass/liquid-pan.mp4).
Compare [Glassloom, the web lens and CSS](evidence/air-glass/liquid-bench.webp)
and repeat the [contrast and material checks](validation.md#air-glass-liquid-surfaces)
when adjusting tint or diffusion. Earlier examples still document behaviour
and layout. The live study and design branch remain separate from production.

Review 42 refines [layer menu fit](../../design/air/glass-proportions.md#layer-menu-fit)
at 200% text. Compare [the same keystrokes before and after](evidence/air-glass/command-fit.mp4)
and [Home and End in a split window](evidence/air-glass/command-scroll.webp).
Repeat the [menu checks](validation.md#air-glass-menu-fit) when changing
labels, scrolling or focus. Production controls still await approval.

Review 41 adds [layer commands](../../design/air/glass-web.md#layer-commands)
to the inspector study. Compare [release over Remove](evidence/air-glass/commands.mp4)
with the [landscape window](evidence/air-glass/commands-zoom.webp).
Repeat the [menu checks](validation.md#air-glass-layer-commands) after
changes to holding, placement or focus. Production Air still awaits approval.

Review 40 adds [direct layer moves](../../design/air/glass-motion.md#dragging-a-layer).
Compare the [recording](evidence/air-glass/reorder.mp4) and the
[200% split](evidence/air-glass/reorder-zoom.webp). Repeat the
[edge checks](validation.md#air-glass-layer-reordering) after changing
row size or capture. The grip remains a study pending product approval.

Review 39 adds a [table study](../../design/air/glass-web.md#resizing-table-columns).
[Watch the divider](evidence/air-glass/table.mp4) and repeat the
[table checks](validation.md#air-glass-table-widths) after changes to
gesture handling or sizing. Display widths stay local to the example.
Production Air and CloakPDF still await approval.

Review 38 gives [layer rows](../../design/air/glass-web.md#layer-rows)
artwork previews and separate full-height selection and visibility
targets. [Watch a touch interrupted by a reorder](evidence/air-glass/rows.mp4)
and repeat the [row checks](validation.md#air-glass-layer-rows) when
changing density or gesture handling. The change is confined to the study.

Review 37 fits [keyboard focus](../../design/air/glass-web.md#keyboard-focus)
to each painted face. [Watch the arrow keys](evidence/air-glass/keyboard.mp4)
move the mark immediately as the glass slides. Keep the full touch targets
and repeat the [focus checks](validation.md#air-glass-keyboard-focus)
when changing control sizes. Production Air still awaits approval.

Review 36 brings the [CSS finish](../../design/air/glass-rendering.md#glass-without-displacement)
closer to Regular. Compare [Firefox and WebKitGTK](evidence/air-glass/engines.png)
and the [measured results](validation.md#air-glass-browser-finishes).
Keep the study's displacement limited to the tested Chromium path.
Safari, physical devices, frame times and product approval remain open.

Review 35 compares [the browser finish with Glassloom Regular](../../design/air/glass-rendering.md#matching-glassloom-regular).
The [three floating tools](evidence/air-glass/dock.png) share a reflection
that follows the scene colour. Use the [matched pixel checks](validation.md#air-glass-reflection)
when changing the material. Physical device checks and approval to refresh
Air controls remain open.

Review 34 adds [drag selection to Format](evidence/air-glass/picker.mp4).
See the [gesture rules](../../design/air/glass-motion.md#sliding-through-a-picker)
and [scroll and focus checks](validation.md#air-glass-format-picker).
Short lists support drag selection. Overflowing lists preserve vertical
touch scrolling. This is still an offline proposal awaiting approval.

Review 33 extends the switch finish to [all five sliders](evidence/air-glass/slider.mp4).
Review the [grab and interruption rules](../../design/air/glass-motion.md#taking-over-a-slider),
[rail optics](../../design/air/glass-rendering.md#glass-over-a-rail)
and [measurements](validation.md#air-glass-slider-control). The web study
keeps a newer keyboard edit when an earlier finger lifts. Physical
devices and production adoption remain open.

Review 32 keeps the [Preview switch](evidence/air-glass/pickup.mp4) under
the finger, including when the user catches a moving thumb. See the
[gesture](../../design/air/glass-motion.md#picking-up-a-switch),
[finish](../../design/air/glass-rendering.md#switch-in-motion) and
[browser checks](validation.md#air-glass-switch-pickup). The proposal
remains in the offline study. Device checks and adoption approval are open.

Review 31 follows [one selection across a gap](evidence/air-glass/scrub.mp4).
The [gesture rules](../../design/air/glass-motion.md#between-two-choices)
keep the last preview between enabled neighbours. Check the new
[contrast and touch results](validation.md#air-glass-selection-in-motion).
The moving rim, tabs and presets are still confined to the web study.

Review 30 brings [refraction to the web study](../../design/air/glass-rendering.md#refraction-in-the-browser).
Glassloom `dev` at `f9596cb` adds checks for independent lighting, nine
lenses and interrupted touch. [Watch the comparison](evidence/air-glass/refraction.mp4)
or build the [optics example and editor](../../design/air/glass-motion.md#try-the-study).
Check the [results](validation.md#air-glass-web-refraction) before extending
this experiment to other browsers. The production controls still await approval.

Review 29 compares [touch on phone and tablet](evidence/air-glass/touch.mp4)
with [Glassloom's simulator and Rust evidence](../../design/air/glass-motion.md#touch-compared-with-glassloom)
at `51a415b`. Try dragging Vivid, touching the edge of Exposure and moving
slightly on the Preview label. Review the [touch checks](validation.md#air-glass-touch-interactions)
before physical-device testing. The study remains separate from production.

Review 28 compares [the previous and refined glass](evidence/air-glass/finish.png).
Use Glassloom `100ba76` for the offline plates. The [composition rules](../../design/air/glass-rendering.md#compose-the-face)
reserve lighter tints for measured illustrations. The [live examples](../../design/air/glass-motion.md#try-the-study)
keep their fixed tint over the backdrop. Earlier films show interaction timing with the
previous finish. See the [material checks](validation.md#air-glass-for-web--material-review).

Review 27 follows [one layer through a move, removal and Undo](evidence/air-glass/stack.mp4).
Open the [Layers example](../../design/air/glass-motion.md#try-the-study)
and check the [results](validation.md#air-glass-layer-moves).
The [app scenarios](../../design/air/glass-scenarios.md#moving-items)
carry this interaction into IMG, PDF and Resume for later product checks.

Review 26 adds [motion inside six controls](evidence/air-glass/feedback.mp4).
Try the [editor and checklist](../../design/air/glass-motion.md#try-the-study).
The [browser checks](validation.md#air-glass-control-feedback) interrupt a
switch, Reset, picker, marks and progress. These examples are isolated
from the shipping controls.

Reviews 24–25 pair the [corner comparison](evidence/air-glass/corners.png)
with [animated tabs and presets](evidence/air-glass/selection.mp4).
Follow the [shape table](../../design/air/glass-proportions.md#corner-radii)
and [switching rules](../../design/air/glass-motion.md#switching-tabs-and-presets).
The [browser checks](validation.md#air-glass-corners-and-selection) visit
every option and interrupt the highlight in both directions.

Review 23 adapts [control sizes](../../design/air/glass-proportions.md)
across all 21 families. Start with the [phone comparison](evidence/air-glass/mobile-sizing.webp)
and [four scales](evidence/air-glass/scales.png). Keep the painted surface
inside the full target. Repeat the [installed window check](../../design/air/glass-motion.md#verification)
after changing insets, spacing or control sizes. The [review record](validation.md#air-glass-adaptive-sizing)
separates browser measurements from physical phone acceptance.

Review 19 adds [export recovery](../../design/air/glass-web.md#recovering-an-export)
to the isolated example. Pack it [with `--recovery`](../../design/air/glass-motion.md#try-the-study)
to start at a failed JPEG. Compare Back, Retry and a change of format.
The [verification notes](validation.md#air-glass-export-recovery) separate
controlled failures from real downloads of the sample.

Review 18 [audited layers in all seven web products](../../design/air/glass-layer-audit.md).
Start with the covered focus in CloakIMG, Escape in CloakResume and
outside taps on Export in CloakPDF and CloakResume. The
[diagnostic](validation.md#air-glass-product-layer-audit) reproduces the
current differences. The product fixes remain open.

Review 17 defines the [layer order](../../design/air/glass-layers.md) and
maps all 21 families to their owning surfaces. Try holding Escape in Format,
then reopen Export and check initial focus. Review the [product exceptions](../../design/air/glass-layers.md#product-checks)
before changing a portal or moving a control into a sheet. Review 16
maps [the seven web products](../../design/air/glass-scenarios.md) and
proposes a [compact group for six image adjustments](../../design/air/glass-web.md#six-choices-on-a-phone).
Use the [view ledger and source check](../../design/air/glass-scenarios.md#review-evidence)
before adding variants. Reviews
14 and 15 cover [numeric corrections](../../design/air/glass-web.md#correcting-a-number)
and [system colours](../../design/air/glass-coverage.md#system-colours-and-focus).
In the [offline study](../../design/air/glass-motion.md#try-the-study), tap
Apply or Format directly from an invalid field. Repeat the
[format changes and outside taps](../../design/air/glass-coverage.md#changing-format-with-the-picker-open).
Check [control edges and focus](../../design/air/glass-coverage.md#control-edges-and-focus)
and [resize the editor](../../design/air/glass-coverage.md#resizing-the-editor)
on either side of 588px high.
Start with [100% text](../../design/air/glass-web.md#the-editor-at-100-text)
before checking [enlarged controls](../../design/air/glass-web.md#at-twice-the-text-size).
Check the seven text roles alongside [motion for each family](../../design/air/glass-motion.md#component-review).
Compare the [320px sheet at 200% text](../../design/air/glass-web.md#at-twice-the-text-size)
with the [phone and tablet layouts](../../design/air/glass-web.md#phone-and-tablet-layouts).
Run `node scripts/check-air-glass.mjs` after changing the examples. It checks
coverage, stacking levels, timing, type sizes and 136 geometry cases.
Run the [browser check](../../design/air/glass-motion.md#verification) against
the packed motion study, including its 168 text cases. Append `--sweep`
to check hit targets and focus through intermediate viewport sizes. The separate [offline renderer](../../design/air/glass-rendering.md#reproduce-the-plates)
checks browser text fit, reflow and matched light and dark drawings. Check
custom controls against their product inventory too.
The seven product appendices identify first review cases. The gallery and
product control refresh await approval. Continue to use Air 1.11.4 for
implementation and preserve all outstanding device checks.

### Air 1.11.4 · 2026-12-15

The [phone and tablet motion review](evidence/2026-12-15-motion.md) records
drawer reversals, menu scrolling, install images and cleanup. Repeat the Actions
checks at both text sizes and compare fresh PWA captures after editor changes.

### Air 1.11.3 · 2026-12-15

The [mobile layout audit](evidence/2026-12-15-mobile.md) documents safe-area
handling on all seven sites and the shared visible viewport hook for PDF, IMG
and Resume. Keep real-device keyboard and screen reader checks open.

### Air 1.11.2 · 2026-12-13

The [control review](evidence/2026-12-13-controls.md) covers selection and
focus in forced colours, precision inputs, busy actions and touch targets.
Run `node scripts/test-air-control-states.mjs` with Playwright and Chromium
to check the shared states independently of the product layouts.

### Air 1.11.1 · 2026-12-13

The [cleanup review](evidence/2026-12-13-cleanup.md) covers unused code,
shared styles, forced colours and the editor and landing page checks.

### Air 1.11.0 · 2026-12-13

The [web refinement and dependency review](evidence/2026-12-13-refinement.md)
records the seven local builds, shared menu feedback and simulated cutout
checks. See the [UI comparisons](evidence/2026-12-13-ui.md) for the landing
pages, toolbars and compact editor changes. Device acceptance remains open.

### Air family icons — 2026-12-01

The six products and family directory now ship circular web marks and square launcher artwork in their local builds. The [visual verification](evidence/air-icons-2026-12-01/README.md) covers web navigation, PWA exports, layered native icons and social cards.

### Post-release web UI audit — 2026-11-24

The [per-view audit and production checks](post-release-ui-audit-2026-11-24.md) record the compact Export comparison, keyboard preview scrolling, hybrid input sizing, missing-link recovery and current dependency verification.

### Full web consistency audit — 2026-11-24

The [per-view audit and release verification](consistency-audit-2026-11-24.md)
record the six initial findings and their corrections in Air 1.8.2. Air 1.8.3
restores the quiet compact Export icon across PDF, IMG and Resume. The
[mobile comparison](consistency-audit-2026-11-24.md#mobile-editor-export--air-183)
records the layout boundaries and file output checks.

### Product landing reveals and dependencies — 2026-11-24

The six product homepages now use the directory reveal. Air 1.8.1 adds initial
fragment restoration for client-rendered entries. The [coverage ledger](product-landing-reveals-2026-11-24.md)
records the motion checks, dependency constraints and application test scope.

### Cloakyard landing reveals — 2026-11-23

Air 1.8.0 adds the combined landing reveal to the family directory. The other
landing pages retain their current behavior pending individual adoption reviews.
See the [responsive motion checks and rendered samples](landing-reveals-2026-11-23.md).

### Verified for release: CloakTools family integration — 2026-11-17

CloakTools joins the directory, generated Air bundle, README standard and family
browser runners. Wide directory layouts use three columns for six products.
The Mac About pane and GitHub funding metadata use the family Ko-fi destination.
Read [the integration audit](cloaktools-integration-2026-11-17.md) for the complete
website coverage ledger, dead-code findings and explicit native/editor limits.
Only CloakTools and Cloakyard are release targets. Follow their dev → main PR
checks and existing Cloudflare builds; do not deploy unrelated PDF AI work.

### Verified: consistent social previews / Air 1.7.5 — 2026-11-16

The six web cards now use one portable composition and their existing static
landing artwork. Read [the scoped audit](social-preview-audit-2026-11-16.md) and
[regeneration workflow](social-previews.md). Metadata is present on all emitted
home/privacy/recovery HTML; SPA workspaces inherit the generic product image.
The new production-build guard catches metadata/PNG drift. Old bespoke OG
sources/renderers are retired; real README/PWA/native screenshots are preserved.

Work is isolated on `codex/air-og-consistency-2026-11-16` in the same review family.
PDF #239, IMG #39, Resume #66, Drop #65 and Roll #21 are merged and live-file
verified. All product remote dev branches include main. The canonical PR records
its own final Cloakyard checks, deployment and dev sync. Keep PDF's 54 unrelated
AI files and Drop/Roll native history untouched. Roll retains the approved
website-only PR exception. This task does not re-certify editor features or close
physical/assistive acceptance. Third-party cached share previews may refresh later.

### Verified: Modern Web Guidance / Air 1.7.4 — 2026-11-14

The requested GoogleChrome skill is installed in all six isolated web repositories
on `codex/modern-web-guidance-2026-11-14`, with identical upstream bytes and
telemetry disabled. Read `modern-web-guidance-audit-2026-11-14.md` and its portable
evidence before repeating work. Installation is a separate passing commit in each
repo. PDF #238, IMG #38, Resume #65, Drop #64 and Roll #20 are merged; all
remote dev branches include main. All six sites were production-verified in the
2026-11-14 18:16 UTC follow-up: PDF/Roll had propagated too. The canonical
[PR #55](https://github.com/cloakyard/cloakyard/pull/55) records those final receipts.

Air 1.7.4 adds composition-safe actions and increased-contrast scroll thumbs.
IMG fixes its custom IME shortcuts and native-button handoff, uses the existing
animated Cancel path, and replaces the shipped legacy 404 with static shared Air
recovery. No drastic design/architecture change or native source change is made.
501 IMG tests, 128 targeted tool states, 16 composition/recovery journeys, 12 PNG
downloads, 8 no-JavaScript states, 90 cross-editor comparisons and 936 public
layout states pass. Motion has 115 completed Chromium and 115 full-rerun WebKit
states; retain the initial WebKit frame-observation timeout with the passing rerun.
Physical IME/assistive/device acceptance remains open; synthetic signals do not
close it. Current scan exceptions are deliberate, not unhandled UI regressions.

Keep the original PDF AI working tree untouched. Do not push Drop's local native
history wholesale to remote dev. Roll retains the already-approved website-only
PR exception, followed by merging main into dev. The original PDF checkout now has only the skill piece (`17b7a00`); its unrelated
diff hash and all 54 status entries remain identical. Original IMG/Resume/Roll
checkouts are updated; Drop has a local merge preserving its native tree.
Do not merge runtime changes into dirty PDF or publish native history.

### Verified: family maintenance audit — 2026-11-14

Air 1.7.3 adds one maintained privacy body/date/lead. All six websites have current
compatible dependencies and refreshed full-view light/dark responsive verification.
The PWA popup already conforms at bottom-right/phone-bottom; shared visual and
motion runtime files are unchanged. Read `maintenance-audit-2026-11-14.md` for the
per-view ledger, registry exceptions and portable evidence. PDF #237, IMG #37,
Resume #64, Drop #63 and Roll #19 are merged, exact-main checked and live-file
verified. Remote dev includes main. Canonical PR #54 records its own final
main/deployment, live smoke and dev synchronization after merge. Preserve the
original PDF's unrelated AI work and native history.

Use the isolated family `/Users/sumitsahoo/Developer/.air-review-2026-11-14`.
All six website worktrees start from published main. Native Roll upgrades GRDB to
7.12.0 in both packages (`8d8ddfb`); Drop's current pins and official yt-dlp runtime
exception are reverified (`00cdde6`). Both original local dev branches include
these native commits. Roll remote dev includes the tested dependency upgrade;
Drop's unpublished native history remains local, merged with website main.
No native release is authorized by the website promotion.
The physical-device/IME/assistive/print/USB gates remain open. Do not repeat the
completed software matrix or conflate real-model fixture success with universal AI
quality. The user's prior Compact long-document limitation exception still applies.

### Verified: growing family mark — 2026-11-09 (rollout 2026-11-10)

The requested logo-inspired cube grid replaces all five bespoke app materials and
the repeated mark. `YardGrowth` derives stable expanding shells from the registry;
one faint next cell completes the current 3.74-second sequence. Future counts stay
under 4.54 seconds. Static fallbacks, cold startup and completion-only replay remain.
Air 1.7.2 records the motif; shared controls and all five product runtimes are unchanged.

All 24 fresh audit suites and representative all-view visual comparisons pass.
Read `growing-mark-2026-11-09.md` and its portable evidence manifest. PDF #236,
IMG #36, Resume #63, Drop #62 and Roll #18 are merged; remote dev includes main.
Production files match the tested builds, and Roll's native tree is unchanged.
Original clean IMG/Resume dev are updated. GitHub startup errors were retried;
fresh PR events passed without changing code or weakening checks.

The canonical [PR #53](https://github.com/cloakyard/cloakyard/pull/53) records its
own final exact-main CI/deployment, live animation and dev-sync receipts after merge.
Keep raw evidence in the isolated family's `evidence/cube-growth`; previews used
8820–8825 and stop after verification. Preserve original unrelated PDF AI/native
work and physical-device, actual zoom, OS input/IME, assistive and print gates.
Do not repeat the completed software audit or infer physical sign-off from it.

### Completed: refinement, cleanup and README consistency — 2026-11-09

All six websites and all applicable working/secondary views have fresh software
verification. Read `refinement-2026-11-09.md` and its coverage ledger. Eight READMEs
share `docs/README_STANDARD.md`; 114 local references pass. IMG removes six unused
styles/redundant Knip configuration; captures are refreshed. PDF and Resume visible
labels now follow Air sentence case. Drop/Roll CI uses the declared npm version.
Air remains 1.7.1. Native implementation and original unrelated PDF AI work are
untouched. The raw evidence remains in the isolated family’s `evidence/refinement`;
portable compressed receipts and reviewed captures are tracked here.

Drop #61, Roll #17, PDF #235, IMG #35 and Resume #62 are merged/deployed;
remote dev includes main and exact-main checks pass. Roll's native tree is unchanged.
Production matches 334 exact files plus Roll's ten files (three existing Cloudflare
HTML injections normalized). The six-site public/privacy smoke passes 48 journeys;
Resume's final live library copy passes eight loaded states. The canonical PR
records its own post-merge CI, live asset and dev-sync receipts.

Keep the isolated family and raw/portable evidence for reproduction. Task previews
used 8820–8825 and are stopped after final verification; restart as needed. Preserve
physical-device/OS input/IME/assistive/print and separate product acceptance gates.
Do not repeat completed software matrices or publish unrelated native/PDF AI work.

### Completed: tablet consistency follow-up — 2026-11-09

The fresh four-profile tablet audit passes across all six websites, including
editors/tools, secondary flows, privacy, dialogs, notices and motion. Read
`tablet-audit-2026-11-09.md` and its per-view coverage ledger. Air remains 1.7.1.
PDF short rail labels and IMG primary Export/ID-photo action wrapping are fixed;
PDF #234 (`aa26184`) and IMG #34 (`cdac89e`) are merged and deployed; their remote
dev equals main. All exact-main checks pass and 219 live files match the tested
builds. Original clean IMG dev is fast-forwarded. The canonical comparator now
measures actual pointer type and includes primary Export.

Raw evidence is in the isolated family's `evidence/tablet`; the portable manifest
preserves diagnostic failures and successful reruns. Final shared comparisons pass
42 Chrome + 42 WebKit touch cases and 12 fine-pointer cases. IMG has 768 effective
Chrome / 312 WebKit tool observations, eight actual ID-photo PDF/print journeys
and 12 pixel-identical PNG exports. PDF's new rail regression passes 104 cases.
Final production tablet comparisons pass 24 Chrome + 24 WebKit cases. The product
PRs and canonical #51 record exact-main deployment receipts. Task previews on
8720–8725 are stopped after verification; restart them to reproduce the raw matrix.
Keep the physical-device/IME/assistive and broader product backlog open; do not
repeat completed software matrices or publish unrelated native/PDF AI work.

### Completed: component corners — 2026-11-09

The approved Roll #15 merge is complete. Air 1.7.1 now defines corner roles for
all web apps. Drop #60 (`8b683e9`), Roll #16 (`db7469b`), Resume #61 (`f556c92`),
PDF #233 (`e3dbd46`) and IMG #33 (`6decd7e`) are merged. Their remote dev branches
include main; Roll dev `0c376c9` preserves its native tree and unrelated native
commits remain off main. Original clean IMG/Resume dev checkouts are fast-forwarded.
Yard's canonical PR records its own final main/deployment receipt after merge.

All local gates pass: all-view layouts in both themes, 1,560 effective Chromium
and 512 WebKit IMG tool observations, shared component states, real-worker notices,
classic scrollbars, transactions and output parity. The corner checker reports
zero failures in 595 distinct checked entries. Source/visual review documents
functional shapes and output/artwork exceptions. Read
`component-corners-2026-11-09.md` and its portable evidence manifest next.

Keep the isolated family `/Users/sumitsahoo/Developer/.air-mobile-2026-11-09` for
reproducible evidence. Raw captures/receipts are in `evidence/radii`; previews used
8720–8725 (restart when needed). No original PDF AI work or Drop/Roll native history
was published. Physical-device/IME, actual browser zoom and spoken assistive
acceptance remain separate. Do not repeat the completed component implementation
or call these automated checks physical sign-off. The separate acceptance backlog
is still in `UX_REFRESH_TODO.md`.

### Completed: mobile simplicity, motion and dependencies — 2026-11-09

The latest user asks for simpler consistent mobile editors, a full-view visual and
motion audit of all six websites, and current dependencies. Air 1.7.0 and compact
PDF/IMG/Resume changes are committed; all applicable local browser, visual, feature
and output gates pass. Stable web dependencies are upgraded with zero current audit
findings; Astro retains its supported TypeScript 6 checker. Drop #59, Resume #60,
PDF #232 and IMG #32 are merged/deployed with exact-main checks and 334 exact live
files. Final live verification passes: 48 Chromium/WebKit cross-editor cases,
16 PDF transaction/download journeys, eight IMG completion journeys and 12
pixel-identical IMG outputs. Their remote dev branches include main. Original clean IMG/Resume dev
checkouts are fast-forwarded and frozen dependencies installed. Roll website-only
#15 is merged under the explicit exception; its unrelated native dev commits remain off main. Yard #49 carries the
canonical audit and dependency update. Do not equate this with physical acceptance.

Use the persistent isolated family `/Users/sumitsahoo/Developer/.air-mobile-2026-11-09`.
Its Yard symlink points here; all five product worktrees start at origin/main on
`codex/air-mobile-2026-11-09`. PDF's original checkout contains unrelated AI work;
Drop's original dev has unpublished native commits; Roll's dev has native commits
absent from main. Do not alter or publish them. Sync through the isolated family:
`node --preserve-symlinks-main <family>/cloakyard/scripts/sync-air-design.mjs --bundle`.
Fresh evidence, baseline production dist copies and registry snapshots are under
`<family>/evidence`; task previews used ports 8620–8625 (restart when needed).
Old `/tmp` evidence is gone; tracked Nov 3 compressed evidence remains. The prior
component-state product changes are included in this verified pass. Yard #49
records its own final main/deployment checks in its PR description. Read
`mobile-simplicity-2026-11-09.md` next.

### In progress: component-state consistency follow-up — 2026-11-03

The user requested another all-layout, all-view audit. Fresh comparisons against
isolated canonical Air controls found IMG's duplicate button/field skins and
Resume's 2px button-focus offset; PDF's select gap was 4px instead of 8px.
Those bounded fixes are being checked in the isolated PDF and original IMG/Resume
checkouts. IMG also adopts the shared vertical-rail scrollbar and error dismiss.
IMG #31, Resume #59 and PDF #231 are merged; each remote dev includes main.
PDF main is `e869028`, IMG main is `66ead3f` and Resume main is `a127dd7`.
All local product gates pass. Production verification is in progress. Raw evidence:
`/tmp/air-components-2026-11-03`; task previews use 8521–8523. Keep the isolation
rules below. The full preceding rollout is complete, not pending.

### Completed: full-view editor comparison — 2026-11-03

The current pass compares actual PDF/IMG/Resume interiors and secondary flows,
not only public pages. `AGENTS.md` and `CLAUDE.md` now require a per-view coverage
ledger for future app comparisons. See [the audit](editor-comparison-2026-11-03.md).
PDF heading/scrollbar drift, IMG watermark placement/Scale validation and Resume
date-popup stacking are corrected and deployed through PDF #230, IMG #30 and
Resume #58. Exact-main CI/Cloudflare checks, 320 exact live files, 48 live
cross-editor cases, 48 live date layouts and 48 matching watermark PNG outputs
pass. Product remote dev/main are synchronized. Yard #48 carries this audit and
records its own post-merge checks in its description. Do not repeat completed UI
work or the passing feature matrices.

The original PDF checkout contains unrelated uncommitted AI work. Use the isolated
PDF at `/tmp/air-popups-2026-11-03/cloakpdf`; never stash/reset/publish the original
changes. Canonical sync must run with `node --preserve-symlinks-main` through the
Yard symlink in that scratch family. Drop's unpublished native history stays local.

Roll website-only PR #14 is merged at `e0f4fe3f811ff0094d823cf3504a101eb698a923` under
the user's explicit exception. Exact-main Website/Cloudflare checks pass and
production matches 8 raw files plus 3 existing HTML injection exceptions. Native
dev `a708105f5dbf63122c130410570eedbe03066219` includes main and is pushed/verified;
its additional native beta history remains off main. Do not ask this permission again.

Air 1.6.0 compact notices and modal scrolling are deployed on all six websites.
The preceding [popup audit](compact-popups-2026-11-03.md) retains the real-worker,
classic-scrollbar and live-dialog receipts. Preserve browser tests that remove
the default hidden-scrollbar flag and actually drag/scroll the native thumb.

Physical Windows/iPhone, software keyboards, OS IME, real browser zoom and spoken
assistive acceptance remain open. Task previews on 8511–8514 are stopped; raw
evidence remains in `/tmp/air-editor-comparison-2026-11-03`. Next: the separate
device/assistive and product/output acceptance backlog. Do not equate automated WebKit or 32px root text with
physical-device or actual browser-zoom acceptance.

### Prior: all-layout consistency follow-up — 2026-11-03

The six-site Air 1.5.0 follow-up has completed the public/privacy/PWA, all-tool IMG
and PDF, and Resume editor/Options matrices. Visual review found PDF's tablet
Cancel label splitting; the three-line CSS fix and regression test pass. Roll's
numbered feature labels and stale beta wording are corrected. Resume's layout
harness now waits for the real dialog entrance. The canonical presence harness
adds all eleven required sizes and records actual paint-frame motion.

See [the audit](all-layout-audit-2026-11-03.md) for current results and rollout.
The full 228-observation presence coverage passes, with all required keys present.
PDF #228, Resume #56 and Roll #12 are merged, their exact-main checks and production
files verified, and remote dev/main synchronized. Eight live PDF cancellation
journeys pass. All six websites match 356 raw assets plus Roll's three existing
HTML injection exceptions. Yard's canonical audit PR records its own final
checks/deployment verification. Concurrent native Roll work in the original checkout is excluded;
do not push or overwrite that local history. Drop's unpublished work and Resume's
other worktrees remain untouched. Scratch: `/tmp/air-all-layouts-2026-11-03`.
Task previews on 8490–8495 are stopped; the isolated Roll website checkout is
removed. Its original native checkout remains in active use and was not cleaned.

Physical iPhone/software-keyboard, OS IME and spoken-assistive acceptance remain
open. Next: those device/assistive checks and the separately tracked product/output
backlog. Do not repeat this completed audit or equate 32px root-font/emulated
WebKit checks with physical-device or real browser-zoom acceptance.

### Prior checkpoint: family phone UX and coherent motion — 2026-11-03

Air 1.5.0 implements consistent retained motion across all six active websites,
including dialogs, pickers, notices, disclosures and compact working panels. The
three automated audit rounds pass: 170 presence observations, 38 final focused
regressions, 36 production smoke checks, 648 home/288 secondary/408 privacy layouts,
396 real-worker notice layouts, all 26 IMG tools in 416 observations per engine,
488 IMG/461 PDF/373 Resume tests, real transaction/download and exact PNG-output
parity checks. See [the audit](family-motion-2026-11-03.md).

IMG #28, PDF #227, Resume #55, Drop website #57 and Roll website #11 are merged
and production-verified: 344 exact asset matches plus Roll's three existing HTML
injection exceptions. Product remote dev/main are synchronized. Yard
[#44](https://github.com/cloakyard/cloakyard/pull/44) carries the canonical change
and audit; its description records its own post-merge checks, live assets and
final family pass.

Drop's isolated checkout is removed. Its original unpublished history stays local;
local dev includes the merged website release and must not be pushed wholesale.
Resume's unrelated worktrees remain untouched. Scratch evidence is retained in
`/tmp/air-family-motion-2026-11-03`; task preview ports 8470–8475 and 8480–8485
are for this audit only.

Next: physical iPhone/software keyboard, OS IME and spoken assistive acceptance,
then the separately tracked product/output/native backlog. Automated WebKit does
not close physical Safari acceptance. Do not repeat this completed implementation.

### Current checkpoint — Air 1.4.0 canvas-first layout (2026-11-03)

The approved mock is implemented and production-verified. IMG keeps at least 40%
photo viewport height, fixed local X / tick actions beside the title, independently
scrolling controls and global actions on the canvas. Old expansion state,
measurement observers and heading portals are removed; keyboard focus returns to
the persistent tool shortcut after completion. Actual PWA/README previews are current.

IMG #27, PDF #226, Resume #54, Drop website #56 and Roll website #10 are merged.
Exact product-main checks pass. Live IMG verification passes all 89 raw asset
matches, twenty canvas/focus journeys, 192 retained-edit layout transitions and
twelve exact preceding-production PNG comparisons. Other products match 255 raw
assets plus Roll's three existing HTML injection exceptions. The live family pass
repeats 648 home/288 secondary layouts and 390 interactions without deviations. Yard [#43](https://github.com/cloakyard/cloakyard/pull/43) carries the canonical contract and final record; its description records its
own exact-main checks and deployment verification.

All local gates pass, including 487 IMG units, 780 initial/720 alternate tool
observations per browser, final enlarged-text checks, real transaction/output,
notice lifecycle and six-app comparison. See [the current record](cloakimg-canvas-first-2026-11-03.md).
Product dev/main are synchronized. Drop's unpublished native/release commits remain
local and its isolated web checkout is removed. Resume's other worktrees are untouched. Task preview ports 8470–8477 are stopped.

Next: physical iPhone/software keyboard, OS IME and spoken assistive acceptance,
then the separately tracked product/output/native backlog. Automated WebKit does
not close physical Safari acceptance. Do not repeat this completed implementation.

### Prior approved mock and saved implementation plan (2026-11-02)

The user approved the canvas-first mock on 2026-11-02 and explicitly deferred
implementation until tomorrow, 2026-11-03 (Asia/Kolkata). The saved implementation
plan is in [the study](cloakimg-canvas-study-2026-11-02.md#saved-implementation-plan--resume-2026-11-03).
No automatic run or reminder is scheduled. This supersedes the earlier proposal
with a layout
that reserves at least 40% of the depicted screen height for the photo viewport,
scrolls only the tool controls, and integrates the global toolbar into the canvas.
Latest steering: X / tick belong in the fixed tool-panel header, beside its title,
not at the top level. There is one completion pair and no additional Done action.

The interactive phone/tablet mock and focused Chrome/WebKit evidence are recorded
in [the canvas-first study](cloakimg-canvas-study-2026-11-02.md). All twelve mock
states pass; this is not production or full-editor acceptance. Application source,
Air 1.3.3 and deployment are unchanged. Resume the saved implementation plan on
the next requested work session, reconcile the approved action guidance and
applicable siblings, and run all-tool/output/device gates. Mock approval is already
given; do not ask for it again or resume the superseded toggle proposal.

The preceding [panel-control review](cloakimg-panel-control-review-2026-11-02.md)
retains the 64-state evidence that motivated this exploration.

### Current checkpoint — Air 1.3.3 clear editor actions deployed (2026-11-02)

IMG and PDF now use labelled Cancel / Apply and separate Expand / Split view
controls. Invalid/failed work stays open; Apply runs once; Cancel restores the
entry draft/history. Inspection/output panels use Close. Resume shows Close and
retains autosave. All eight standalone specifications are synchronized.

IMG #26, PDF #220, Resume #53, Drop website #55 and Roll website #9 are merged and
production-verified. Exact main checks pass. Product assets: 344 raw matches plus
Roll's three existing HTML challenge-script exceptions. Live checks pass 192 IMG
layout transitions, eight compact journeys and twelve exact PNG output comparisons;
twelve PDF phone/output journeys; sixteen Resume Close/reopen/autosave/reload journeys.
Yard [#42](https://github.com/cloakyard/cloakyard/pull/42) carries the canonical
contract and final release record; its description records its own main checks
and final family production verification.

Local gates include 487 IMG units, 461 PDF units, 373 Resume production tests with
zero skips; 780 all-tool observations per browser; actual Apply/Cancel/retry/output
journeys; 648 home/288 secondary layouts and 396 real-worker notice layouts.
PDF's promotion also adopts patched node-forge/glob/minimatch/FileList dependencies,
removes the old node-forge exception and fixes the runner's temporary directory.
OSV/CodeQL and fresh signing/PWA/output tests pass; the separate approved Compact
beta long-document limitation remains. See [the action audit](simple-actions-2026-11-02.md).

Remote product dev/main are synchronized. Drop's unpublished native/release commits
remain local; its isolated web checkout is removed. Resume's separate worktrees
are untouched. Task preview ports 8460–8468 are stopped. Scratch:
`/tmp/air-simple-actions-2026-11-02/`.

Next: physical iPhone/software keyboard, OS IME and spoken assistive acceptance,
then the separately tracked product/output/native backlog. Do not repeat this
completed implementation or equate emulated WebKit with physical Safari.

### Prior checkpoint — CloakIMG touch workspace deployed (2026-10-31)

The approved photo-first touch study is implemented under Air 1.3.2. IMG now has a
persistent labelled phone dock, focused adjustments, compact tablet rail/inspector,
shared grouped catalogue and a side-by-side short-landscape layout. Cancel restores
entry settings and history; pending controls remain mounted while browsing tools.
The canonical product appendix, README and truthful PWA previews are updated.
See the [touch workspace audit](cloakimg-touch-workspace-2026-10-31.md).

IMG [PR #25](https://github.com/cloakyard/cloakimg/pull/25) is merged/deployed;
main/dev are `abc65b2677a203d9ecabdcae163d945cecce8236`. Exact main checks pass;
all 89 served files match raw build bytes. Live Chrome/WebKit checks pass 192
retained-value/canvas transitions, eight compact menu/consent/batch journeys and
12 actual PNG downloads with exact preceding-production pixel/alpha parity.

Local gates pass: 486 units/50 files, format/lint/types, build, design/portability,
105-source inventory and dead-code checks. Each engine passes 780 initial layout,
180 final header and 360 alternate-state observations. Transaction, native field,
file recovery, consent, batch, all-tool and output/history checks pass. Full counts,
selected captures and test-harness corrections are in the product verification.

Central documentation uses its own dev → main PR with unchanged homepage bytes.
Task preview ports 8456/8457 are stopped. Scratch: `/tmp/air-img-touch-2026-10-31/`.
Next: physical iPhone/software-keyboard, OS IME and spoken assistive acceptance,
then the separately tracked product/output/native backlog. Do not repeat this
completed implementation or equate emulated WebKit with physical Safari. Other
products, Drop's unpublished native commits and separate Resume worktrees are unchanged.

### Prior checkpoint — CloakIMG deeper tool-state audit deployed (2026-10-30)

All 26 tools have a new alternate-state audit under Air 1.3.2. Native numeric fields,
labelled switches, keyboard file browsing/retry, preset states and enlarged-text
layouts are corrected. An active tool now remains accessible when entering the
phone layout. Image processing/output, persistent canvas and AI consent are preserved.
See the [tool-state audit](cloakimg-tool-state-audit-2026-10-30.md).

Local gates pass: 484 units/50 files, build/design/portability/dead-code, 764 initial
observations per engine, 692/688 alternate-state observations, 132 final preset/Chroma
observations per engine and 80 retained-value/canvas breakpoint transitions. Real AI,
keyboard/error recovery, selected-layer, batch and exact PNG parity checks pass.

IMG [PR #24](https://github.com/cloakyard/cloakimg/pull/24) is merged/deployed;
main/dev are `1c10ba23409e04468a784f79ac8e431efe4faea1`. Exact main checks pass;
89 served files match raw local bytes. Live: 12 native field/switch/file-recovery,
eight control/target, 80 retained-value/canvas transitions, and 12 public/privacy/editor
journeys with eight real PNG downloads pass in both engines, with zero browser errors.

Central documentation uses its own dev → main PR with unchanged application bytes.
Task previews 8456/8457 are stopped. Scratch: `/tmp/air-img-tool-states-2026-10-30/`.
Next: physical/device/assistive confirmation, then the separately tracked acceptance
backlog. Do not repeat this completed audit or rollout.

Physical iPhone/software-keyboard, OS IME and spoken assistive acceptance remain open.
Other products, Drop's unpublished native/release commits and separate Resume worktrees
are unchanged. Do not repeat the completed local audit.

### Prior checkpoint — CloakIMG editor re-audit deployed (2026-10-30)

IMG's fresh editor pass corrects enlarged-text overlap, export clipping, undersized
controls, bespoke search/switch styling and tap-menu anchoring. It applies Air 1.3.2
without changing the portable contract, image processing or consent. See the
[editor audit and release](cloakimg-editor-reaudit-2026-10-30.md).

IMG [#23](https://github.com/cloakyard/cloakimg/pull/23) is merged; main/dev are
`005702c11c3e7db3b439275858f30ea1ba85069e`. Exact main checks and Cloudflare build
pass. All 88 served files match raw local bytes. Local verification: 483 units/50
files; 764 initial layout observations and 408 strengthened target observations
per engine; 24 final affected-tool observations per engine; 60 final toolbar/export
layouts; eight keyboard/control/target-anchor journeys. Feature/output and visual
coverage, test-harness corrections and before/after captures are in the product audit.

Live verification passes 60 toolbar/export layouts, eight control/target-anchor
journeys and 12 public/privacy/editor journeys with eight real PNG downloads,
zero browser errors. Documentation closeout uses its own dev → main PR with
unchanged application bytes. Other application code is unchanged. Drop's unpublished
native/release commits and separate Resume worktrees are preserved. Task preview 8455 is stopped; full scratch is
`/tmp/air-img-editor-reaudit-2026-10-30/`.

Next: physical iPhone/software-keyboard, OS IME and spoken assistive confirmation,
then separately tracked product/output/native acceptance. Do not repeat this
completed editor correction or equate automated WebKit with physical Safari.

### Prior checkpoint — six-app Air 1.3.2 deployed and verified (2026-10-30)

IMG has the local sun/mountain landscape and matching SVG-based OG. The six-app
consistency audit fixes IMG compact navigation/gutters, Air blue canvas selection
and exact family footer cues. All matrices now include IMG. See the
[audit](family-landscape-2026-10-30.md) and durable release record for scope and limits.

IMG #22, PDF #218, Resume #52, Roll #8, Drop #54 and Yard #37 are merged/deployed.
All exact main builds pass; all 358 served assets match (355 raw, three existing
Roll HTML normalization exceptions). Live family: 648 home/288 secondary layouts,
390 interactions, no deviations/errors. Live WebKit: 12 motion/replay layouts,
24 fallbacks, six lifecycle and six delayed-CSS journeys. IMG also passes 12 live
both-engine journeys and eight real PNG downloads. Local units: IMG 483, PDF 461,
Resume 373; all applicable feature/design/dead-code/build gates pass.

Remote dev/main are synchronized. Drop local dev preserves three unpublished
native/release commits and a merge of the web rollout; do not push them as part
of this completed web task. Resume's separate main audit worktree (`14ccd0c`)
and detached stats worktree are untouched. Roll reused its existing PR with
already-published beta changes. The isolated Drop checkout and task preview ports
8440–8445 are removed/stopped. Documentation closeout uses the same PR workflow
with unchanged application bytes. Full scratch: `/tmp/air-landscape-family-2026-10-30/`.

Next: physical iPhone/software-keyboard, OS IME and spoken assistive confirmation,
then separately tracked product/output/native acceptance. Do not repeat this
completed migration/audit/rollout or equate automated WebKit with physical Safari.

### Prior checkpoint — CloakIMG Air deployed and verified (2026-10-30)

The final pending product is implemented in Air 1.3.1 across public entry/privacy,
PWA, all editor tools/shared controls, batch/recovery, output and assets. See
[acceptance](cloakimg-acceptance-2026-10-30.md) and [release](cloakimg-release-2026-10-30.md).
483 units/50 files, both-engine tool matrices, real AI/output journeys, dead-code,
dependency/build and portable-design checks pass. The 103-source inventory records
implementation and explicit remaining physical/assistive acceptance.

IMG [#20](https://github.com/cloakyard/cloakimg/pull/20) and delivery [#21](https://github.com/cloakyard/cloakimg/pull/21) are merged/deployed. Main/dev are
`a2fd4a0`; all 89 served files exactly match raw local bytes. The final family
no-transform header removes the edge-injected script found during live verification.
Twelve Chrome/WebKit phone/tablet/desktop light/dark live journeys and eight real PNG
exports pass. Production remains main-only. Central docs/registration are merged
through Yard #35; closeout uses the same dev → main PR workflow, with unchanged
homepage application bytes. Other products and separate worktrees are preserved.

Next: physical touch/software-keyboard, OS IME and spoken assistive confirmation,
then the separately tracked family/product/output acceptance backlog. Do not redo
this completed IMG migration or the prior five-site rollout. Scratch and full
captures: `/tmp/air-img-2026-10-30/`; durable evidence is linked in the release record.
Task preview ports 8433/8434 are stopped. Automated WebKit is not physical iPhone proof.

### Prior checkpoint — Air 1.3.1 stylesheet-ready replay (2026-10-29)

The five initial replay PRs and Air 1.3.1 correction PRs are merged/deployed. All
270 current public files match the verified builds (267 raw, three normalized Roll
HTML files).
Live verification exposed a cold WebKit race: scripts may sample empty motion
tokens before external stylesheets arrive. The shared lifecycle now waits for
applicable stylesheet load/error events with cleanup; Drop reads tokens per run.
Air 1.3.1 is pinned (`8270df3eb883`), with no visual/timing/dependency change.

WebKit/Chrome each pass five two-second delayed-CSS startups and replays, ten
normal phone light/dark profiles, 20 fallbacks and five desktop keyboard/lifecycle
journeys. Product suites/builds/design/dead-code pass again, including PDF 461
units and Resume 373 production tests/zero skips. See the
[audit](artwork-replay-2026-10-29.md) for failures, evidence and exact limits.

Final PRs: cloakyard [#33](https://github.com/cloakyard/cloakyard/pull/33), cloakpdf [#217](https://github.com/cloakyard/cloakpdf/pull/217), cloakdrop [#53](https://github.com/cloakyard/cloakdrop/pull/53), cloakroll [#7](https://github.com/cloakyard/cloakroll/pull/7), cloakresume [#51](https://github.com/cloakyard/cloakresume/pull/51).
All exact main checks and Cloudflare production builds pass. Live WebKit verifies
ten phone light/dark initial/replay layouts, 20 fallbacks, five keyboard/lifecycle
journeys and five delayed-CSS startups/replays, with zero browser errors.
Dev is synchronized with main; documentation closeout uses the same PR workflow
with identical application bytes. IMG and separate Resume worktrees are untouched.
The task preview server is stopped.

Next: physical iPhone/assistive confirmation and the separately open product/export/
security/runtime acceptance. Keep IMG last; do not repeat this completed five-site
replay rollout. Scratch: `/tmp/air-replay-2026-10-29/`.

### Prior checkpoint — Air 1.3.0 deliberate artwork replay (2026-10-29)

All five active landing illustrations accept click/tap after completion. Busy or
held presses cannot restart or queue; Enter/Space provide the equivalent explicit
replay. The shared transparent target retains focus, uses Air's inset contour and
hides in static/accessibility/resource/no-JS profiles. Drop's descent is 720ms
(was 600ms); the full sequence remains below five seconds. IMG stays parked.

Chrome/WebKit each pass 110 initial/replay layouts, 20 fallbacks and five lifecycle
journeys. Product suites, PDF 461 units, Resume 373 production tests/zero skips,
build/dead-code/provenance checks pass. Final focus-only refinement gets a further
replay/focus pass. See [audit](artwork-replay-2026-10-29.md) for early failures and
visual comparison. Physical iPhone/assistive acceptance stays separate.

Next: complete the authorized individual dev → main PR rollout, verify live replay
and all public assets, then fast-forward dev. Keep existing export/security/runtime
and full-product/device gates open. Scratch: `/tmp/air-replay-2026-10-29/`.

### Prior checkpoint — Air 1.2.7 Safari startup (2026-10-29)

The shared finite artwork lifecycle no longer interprets four reported CPU threads
as a constrained device. WebKit rounds many iPhones to that value; all five live
sites reproduced the resulting static state. Memory/data/accessibility/feature
restrictions and finite visibility/departure behavior remain intact. No CSS,
material, duration, task/editor, output or native behavior changed. IMG stays parked.

All local checks pass: WebKit/Chrome each 110 moving layouts, 20 fallback visits
and five lifecycle journeys; original artwork suites; PDF 461 units and real entry;
Resume 373 production tests/zero skips; site/build/dead-code/provenance gates.
Ten WebKit comparison sheets and the initial failures are retained in
[the audit](safari-startup-2026-10-29.md). Physical iPhone Safari/Low Power Mode
confirmation remains distinct from WebKit mobile emulation.

Merged and deployed: Yard #30 (`afb3ef6`), PDF #215 (`386e29f`), Drop #51
(`f72b5b1`), Resume #49 (`2b20478`) and Roll #4 (`caa5d16`). All 270 public files
match the tested builds (267 raw, three Roll HTML files after removing only the
Cloudflare detection injection). Live WebKit passes ten moving phone layouts,
20 fallbacks and five lifecycle journeys with four reported threads. Dev is
fast-forwarded to each main merge. Canonical documentation closeout follows the
same PR/merge/sync workflow with identical application bytes.

Next: physical iPhone Safari/Low Power Mode confirmation, then the separately open
Resume export and full-product/device acceptance; IMG remains last. Do not repeat
this completed five-site startup rollout. Scratch: `/tmp/air-safari-2026-10-29/`.

### Prior checkpoint — Air 1.2.6 family gathering/support (2026-10-29)

The five active websites pass local verification. CloakRoll joins Yard's registry,
no-JS fallback and OG card. Yard's generic shader is replaced by five finite SVG
materials; its entry is 76.04kB gzip. Air now owns the exact fifth footer destination,
Buy me a coffee, safe new-tab behavior and neutral ink in every state. Earlier
Air 1.2.5 policy changes are included in this authorized rollout.

See [the current audit](family-2026-10-29.md): 1,560 family layouts, 340 policies,
1,444 neutral link states/506 keyboard checks, 44 still/22 real-motion profiles,
PDF 461 units/routing/search/66 recovery layouts, Resume 373 production tests and
335 entry layouts/14 journeys, Drop 432 layouts/34 journeys and 650 core tests,
Roll site/Worker plus 80 core/227 hosted/Debug/lint gates. Early test timing and
harness-invocation failures are retained; final checks pass without relaxed assertions.
Final desktop/laptop/tablet/phone light/dark comparison sheets are recorded.

Merged and deployed: Yard #28 (`9b3c02f`), PDF #214 (`133198b`), Drop #50
(`d5805af`), Resume #48 (`88fce67`) and Roll #3 (`8027c8f`). All main checks and
Cloudflare builds pass. Live verification: 780 public/secondary layouts with zero
deviations/errors, 44 still/22 real-motion profiles and all 270 public files match.
267 raw hashes match; Roll's three HTML files match after removing only Cloudflare's
injected detection script. Raw/normalized evidence and build URLs are retained.

Dev is fast-forwarded from main; documentation closeout follows the same PR/merge
workflow with identical application bytes. No native release/tag is created. Drop's
three previously audited native commits are included in its dev promotion. IMG's
15 paths/status/HEAD are unchanged; preserve separate Resume worktrees. Existing
Compact/node-forge, official-runtime, export and physical gates remain open.

Next: remaining separate Resume export and full-product/device acceptance, while
keeping IMG last until its redesign begins. This requested five-site rollout is
complete. Scratch: `/tmp/air-family-2026-10-29/`. Task previews are closed at handoff;
no running local server is required.

### Prior checkpoint — Air 1.2.5 privacy consistency (2026-10-29)

Public policies now share the same reading layout, explicit real home links,
contents, neutral links and current-footer state across Yard/PDF/Drop/Resume/Roll.
Yard has a dedicated directory policy. Resume keeps its existing in-editor modal
with shared policy content; no saved draft or output behavior changed. Roll joins
canonical synchronization and removes its competing copied Air package. Existing
policy wording/dates remain intact (88 live paragraphs/items compared).

340 policy layouts and 1,560 Chrome/Firefox family layouts pass, plus all five link
matrices, PDF units/routing/search, Resume production behavior/output and corrected
source inventory, 335 entry layouts, Drop 432 website layouts, Roll site/Worker
checks, and all portable bundles. See [the detailed audit](privacy-2026-10-29.md).
The final screenshot review covers phone/tablet/laptop/desktop light/dark, body and
footer. Early failures and exact verification limits are retained in evidence.

This pass is local; no push, PR, merge or deployment. Do not repeat the completed
28 October rollout below. Drop dev already includes separate native changes at
`fe7c5ab`; review their release gates before promoting the whole branch. IMG remains
entirely untouched at its earlier pin, including all 15 parked files. Preserve the
separate Resume worktrees. Existing full-product/device, PDF Compact/node-forge,
Drop runtime and Resume export follow-ups remain open.

Local passing commits: PDF `aeaa482`, Drop `68fd3da`, Resume
`6773c2d`, Roll `a018775`; Yard’s contract, source and evidence are
committed with this checkpoint. Task preview ports 8350/8351/8352/8354/8356/8358
are closed. Scratch evidence remains under `/tmp/air-privacy-2026-10-29/`.

### Prior checkpoint — Air 1.2.4 repeat audit deployed (2026-10-28)

Corrected the production CSS time bug (`.9s` was interpreted as 0.9ms) and unified
public compact navigation at the inclusive 40rem container boundary. Air owns menu
row spacing, inline arrows and immediate open-chevron state; duplicate app rules
are removed. PWA presentation already matches; its audit now covers all eleven
sizes and 54 exact pairs. Native apps and document/export code remain unchanged.

Merged/deployed: Yard #26 (`75ea6cf`), PDF #213 (`9276c8a`), Drop #49 (`34c996f`),
Resume #46 (`437841c`) and build-only #47 (`010faf8`). All required main checks and
Cloudflare builds pass. Cloudflare initialization/repository-fetch failures were
resolved by cancelling superseded previews and retrying PDF's identical main
revision; no deployment settings changed. See [the audit and deployment ledger](consistency-2026-10-28.md).

Local: 1,152 Chrome/Firefox shell layouts, 264 PWA layouts/54 exact pairs, 22 Yard
GPU duration/idle profiles, all product artwork suites; PDF 461 units/all 16 smoke
suites; Resume 373 tests/zero skips plus 28 affected tests, 335 entry layouts/14
journeys; Drop 432 layouts/34 journeys; links/check/build/dead-code/22 portability
checks. Live: all 260 public hashes, 576 layouts with zero deviations/errors,
96 exact render pairs (80 public shell, eight actual cache notices, eight GPU
artwork), and all 22 actual Yard arrival durations at 900ms.

A newly reported deepmerge advisory was fixed in PDF/Resume/IMG by replacing the
resolver's one fixed-defaults copy with native structuredClone and removing the
unused dependency via a pinned build-only patch. IMG's older serialize-javascript
was also updated locally. OSV passes with only PDF's approved node-forge exception;
all generated app/service-worker bytes remain identical after the build fixes.
Patch rationale/removal conditions are in each affected repository's patches/README.md.

PDF/Drop/Resume dev match released main. Yard's documentation closeout uses the
same passing PR/merge/fast-forward workflow; tested application bytes remain
unchanged. IMG local maintenance `a220a94` / `338c206` passes isolated 470 tests,
check/build/design/portability and 22 GPU profiles. All 15 parked draft paths still
match the saved hashes. Its live legacy shell/PWA remains an open Air deviation;
do not push/deploy IMG. Preserve the `cloakresume-editor-audit` worktree.

Next: investigate the existing Resume export intermittency as a separate bounded
piece, then remaining full-product/device acceptance. Keep PDF Compact beta and
node-forge through 2026-11-06, Drop official-runtime and physical/assistive/hardware
acceptance open. Scratch: `/tmp/air-audit-2026-10-28/`. All five task preview ports
and the two audit browser tabs are closed; no ongoing local service is required.

### Prior checkpoint — Air 1.2.3 consistency deployed (2026-10-26)

The latest audit fixes the previous footer exceptions and separate PWA notices.
Yard/PDF/Drop website/Resume share footer content/order and natural heights,
including enlarged-text reflow. PDF/Resume use the pinned common notice; task
deferral, saving, cross-tab consent, focus and safe activation are preserved.
Removed duplicate UI/styles and added direct cross-app comparisons. Headers stay
aligned with meaningful product destinations. No native/template/output changes.

Merged/deployed: Yard #24 (`1abd9eb`), PDF #212 (`e818ce9`), Drop #48 (`42fd69a`),
Resume #45 (`45b62f4`). All required main checks/builds and all 260 public asset
hashes pass. Local: 1,152 Chrome/Firefox family layouts, 240 PWA layouts / 30 exact
pairs, PDF 461 units / 16 smoke suites / 44 update / 66 recovery layouts, Resume
373 tests (zero skips) / 384 PWA / 349 entry layouts and 14 journeys, Drop 432
layouts / 34 journeys, links/static/dead-code/builds and 22 portability checks.
Live: 576 family layouts, 432 Drop layouts / 34 journeys, 744 neutral-link states /
250 keyboard checks and 60 exact renders (48 shell + 12 actual cache notices).
See [the audit and deployment evidence](consistency-2026-10-26.md), including
initial failures and their corrections. All four dev branches track released main.
The documentation-only closeout uses the same PR/merge/sync workflow, with
application bytes verified unchanged. Cloudflare publishes main only.

Next: investigate the existing Resume export intermittency as a separate bounded
piece, then remaining full-product/device acceptance. Keep IMG last: its legacy
header/footer/PWA is an explicit open deviation, not a passing Air surface. Local
portable maintenance `d630246` passes isolated 470 tests/check/build; all 15 parked
paths match `/tmp/air26-img-parked.json`. Do not push/deploy IMG or modify the
`cloakresume-editor-audit` worktree. Existing Compact beta, node-forge through
2026-11-06, Drop official runtime, export and physical/assistive/hardware acceptance
remain open. Scratch: `/tmp/air-consistency-2026-10-26/`. All six task preview
ports are closed; no ongoing service is needed.

### Prior checkpoint — Air 1.2.2 public shell deployed (2026-10-26)

Header/footer content is aligned across Yard, PDF, Drop website and Resume. The
contract defines labels/order/credits, exact Source destinations, shared ink,
spacing, macOS rendering and static recovery. Fixed the Yard footer track, PDF
mobile gaps, Resume prose-margin/ink leakage and divergent recovery footers; PDF
reuses one PublicFooter. Product task navigation and document output code remain.

Merged/deployed: Yard #22 (a79f6aa), PDF #211 (822a2f5), Drop #47 (f8f08ce), Resume
#44 (71f8ab4). All required main checks/builds pass and all 260 live asset hashes
match. Local: 1,152 Chrome/Firefox family layouts, 768 link states/262 keyboard
checks, PDF 461 units/all 16 smoke suites/66 real-host recovery layouts, Resume
373 tests/zero skips and 349 entry layouts/14 journeys, Drop 432 layouts/34 journeys.
Reviewed 48 header/footer crops in phone/laptop/desktop light/dark. Live: 576 family
layouts, 432 Drop layouts/34 journeys, six actual PDF workflows, all four link
matrices, 58 exact render pairs and four final exact PDF export comparisons.

The first live linked Letter export had a raster-only link-style difference;
text, links and geometry matched. Fresh-context/stable-preview comparisons pass,
but this does not fix the previously documented export intermittency. Keep that
follow-up open and retain both initial/final evidence. The PDF PR's stale generated
Markdown inventory row was regenerated before merge; all CI passed afterward.
See [the complete audit and deployment evidence](public-shell-2026-10-26.md).

All four dev branches were fast-forwarded to released main. The documentation-only
closeout follows the same PR/check/merge/fast-forward process and preserves tested
application bytes. Cloudflare deploys main only and uploads dev versions. Use gh
if the GitHub connector rejects writes. Scratch: `/tmp/air-shell-2026-10-26/`.

Next: investigate the existing Resume export intermittency as a separate bounded
piece, then remaining full-product/device acceptance. Keep IMG last. IMG portable
maintenance 069e5f2 stays local; all 15 parked draft paths still match
`/tmp/air26-img-parked.json`. Its isolated snapshot passes 470 tests/check/build.
Do not push/deploy IMG or change `cloakresume-editor-audit`. Existing PDF Compact
beta, node-forge through 2026-11-06, Drop official-bundle and physical/assistive/
hardware exceptions stay open. Native Drop, RC/installer and KERR are unchanged.
All six task-owned preview ports are closed; no ongoing service is required.

### Prior checkpoint — Air 1.2.1 deployed and live-verified (2026-10-26)

Landing Play/Pause/Replay controls and unused API/styles are removed. Drop shows
FILE/PKG/ISO/ZIP once under five seconds, Resume retains its 3,400ms arrival, PDF
keeps its finite page unveiling, and Yard runtime is unchanged. Static profiles
and automatic hidden/offscreen suspension remain. Stable preview capture also
fixes missing paper text in the old Resume dark-mode screenshot.

Merged/deployed: Yard #20 (acc7505), PDF #210 (844bee2), Drop #46 (2c893d2), Resume
#43 (852062c). All main checks/builds and all 260 live asset hashes pass. Fresh
local proof: PDF 461 units/all 16 smoke suites; Resume 373 tests/zero skips; 1,104
Chrome/Firefox family layouts; per-app artwork and Drop website matrices. Live:
552 family layouts, 68 artwork layouts per product, 432 Drop layouts/34 journeys,
six real PDF workflows, 58 identical render pairs and four exact Resume exports.
The scratch detached-handle capture failure is resolved; no application output
change was needed. See [the complete ledger](finite-artwork-2026-10-26.md).

All four dev branches were fast-forwarded to their released main revisions. The
documentation-only closeout follows the same PR/check/merge/fast-forward process;
its application bytes remain the verified candidates. Cloudflare deploys main
only and uploads dev versions. Use gh if the GitHub connector rejects writes.

Next product: retain the unresolved full-product/output/device gates in the TODO;
keep IMG last. IMG portable maintenance dd93484 is local only and all 15 parked
draft files are unchanged. Do not push/deploy IMG. Preserve the separate Resume
main worktree `cloakresume-editor-audit`. Existing Compact beta, node-forge through
2026-11-06, Drop official-bundle and physical/assistive/hardware exceptions remain
explicitly open. No native Drop, RC/installer or KERR changes in this rollout.

### Prior checkpoint — four-app cleanup audit complete (2026-10-26)

The requested full web audit covers Yard, PDF, Drop website and Resume. Restricted
PDF/Resume Tailwind to shipped markup, removing 36,809 B of generated CSS. Removed
Resume's obsolete grid override/two orphaned data attributes and three unused
exports; their live implementations/types remain. Added accurate Yard/Resume Knip
entry declarations without new dependencies. All four graphs report zero issues.
Kept preflight font aliases, format/annotation compatibility, portable Air modules,
manual test commands and document fonts/output assets. Yard/Drop required no
speculative runtime deletion. IMG's parked 15-file draft remains identical; native
apps remain outside this web audit.

Final proof: PDF 461 units and the complete 16-suite production smoke command;
Resume 373 tests/10 files with zero skips in documented serial mode; all builds,
applicable lint/types, design, synchronization and 20 portability checks per app.
552 Chrome home/secondary layouts have zero deviations/errors; desktop/laptop/phone
light/dark pages/editors reviewed. All 58 paired captures (24 UI + 34 template/paper)
and four PDF export comparisons match exactly, including raster/text/links/boxes.
Rebuilds after formatting/docs preserve every tested PDF/Resume production byte.
Earlier concurrent browser failures are recorded, not hidden or counted as passes.

Passing local commits: PDF `63781c3`, Resume `a4f7b95`, Drop audit `678bf2a`.
Yard's graph configuration, family audit, TODO and handoff are in this checkpoint's
commit. All six task-owned preview ports are closed. No push/PR/merge/deployment.
See [audit and evidence](code-cleanup-2026-10-26.md) and each app's
`docs/air/evidence/code-cleanup-2026-10-26/`.

Next: review the implemented artwork and remaining product/export/device acceptance
before rollout; keep IMG last. Earlier Resume export follow-ups, the accepted PDF
Compact long-document limitation and physical/assistive/hardware gates remain open.
Do not repeat completed migrations or treat this code cleanup as device approval.

### Prior checkpoint — Resume Storyline and four-app chrome (2026-10-26)

The user approved production Resume implementation and explicitly requested a
close Yard/PDF/Drop/Resume header/footer audit. Storyline is now implemented: a
green career path gathers into one résumé, plays once, pauses/replays and settles
statically when required. Immediate blank/restore entry stays above it. No draft
access, runtime dependency or template/export behavior change.

Air 1.2.0 owns all four public header/footer shells. Corrected 36px marks, lockup
metrics, neutral navigation, footer cadence/gutters, enlarged-text alignment and
secondary routes. **The previous audit's 32px-mark exception was wrong**; the
contract required 36px. That audit is explicitly superseded. Removed duplicate
skins and obsolete Resume horizon/PWA references; canonical gallery assets remain.
PWA/README/OG captures are current. IMG only receives portable maintenance; its
parked 15-file draft remains byte-for-byte unchanged and must stay parked/last.

All 1,104 Chrome/Firefox layouts and 824 link-state / 256 keyboard checks pass.
Resume: 373 tests, 349 entry/recovery layouts / 14 journeys, 68 artwork layouts,
eight animated arrivals and static/lifecycle checks. PDF: 461 units, all 16 smoke
suites and 68 artwork layouts. Drop: 432 website layouts / 34 journeys and 68
artwork layouts/four forms. Yard/shared runtime checks and all five portable bundles
pass. IMG's isolated maintenance snapshot passes 470 tests/lint/build. Rendered
phone/laptop/desktop light/dark and Safari spot review pass; Safari is not a full
matrix. Physical/assistive/hardware gates, prior Resume export follow-ups and PDF's
accepted Compact long-document limitation remain open and unchanged.

See [the complete current audit](storyline-family-2026-10-26.md) and each product's
`docs/air/evidence/storyline-family-2026-10-26/`. Passing local commits: PDF `e50a3c6`, Drop `fdca131`,
Resume `1b75cd0`, IMG maintenance `e5253f5`.
Yard's correction, canonical contract and family evidence are in this checkpoint's commit. No push, PR, merge or deployment in this piece. Task-owned servers stop
at close. Next: review the implemented Resume motif and close the remaining
acceptance/export follow-ups before a requested rollout; keep IMG last. Do not
restart finished migrations or treat this public-shell audit as full-device approval.

### Prior checkpoint — family comparison and Resume study (2026-10-25)

The approved PDF/Drop artwork is implemented. The user then requested strict
comparison of Cloakyard, PDF and Drop against Air before exploring Resume.
Corrected actual public-page drift: canonical hero/section typography, gutter
boundaries, 44px brand target, focus contours, neutral underlined inline credits,
PDF's compact in-flow Menu and privacy prose cadence. Removed superseded CSS;
no dependency, token override or output/native-app logic change. Air stays 1.1.0.

Passing local corrections: PDF `4b4e8a5`, Drop `3efe6af`. The family comparison,
Yard correction and regression script are recorded with this checkpoint's commit.
480 Chrome/Firefox layouts (20 sizes, light/dark, normal/enlarged text) report zero
deviations or browser errors. All 596 link states / 202 keyboard checks pass.
PDF: lint/types/dead-code/build, 461 units, all 16 smoke suites, 66 local Workers
recovery and 68 artwork layouts. Drop: check/build, 432 site layouts / 34 journeys,
68 artwork layouts/four forms. Yard: lint/types/build, 12 horizon layouts, GPU
light/dark/idle, five shared motion and 20 portability checks. Native Safari spot
review and rendered desktop/laptop/mobile light/dark pass; Safari was not a full
matrix. Physical/assistive/hardware and unrelated product gates remain open.

See [the comparison report](family-comparison-2026-10-25.md) and
`docs/air/evidence/family-comparison-2026-10-25/`. PDF and Drop each retain their
own matrices/captures/logs. `scripts/test-air-family.mjs` is the reusable comparison;
CLAUDE.md documents its environment. No push, PR, merge or deployment occurred.

Next: review the exploratory Resume **storyline** concept. A green career path
with three milestones gathers into a single résumé's spine. The study plays once,
pauses/replays, suspends hidden/offscreen and settles statically for reduced motion.
It is not approved or implemented in the product. Durable preview source:
`/Users/sumitsahoo/.codex/visualizations/2026/10/19/01a152cf-d189-72d1-a5a6-f8b6c6d4555a/resume-storyline.html`.
Use it for visual discussion; do not promote it to the contract without approval.
Resume production and IMG's parked draft are unchanged. Preserve earlier Resume
export/acceptance follow-ups and keep IMG last. Task-owned preview servers stop
at close; the inline study does not require a running local server.

### Prior checkpoint — PDF and Drop product artwork (2026-10-25)

The user approved two interactive concepts and requested production implementation
in PDF first, then Drop. PDF: five stacked pages unveil left/right, keep order,
anchor the front page and retain immediate PDF entry. Drop: square teal pixels
fall into FILE/PKG/ISO/ZIP forms, hold and rebuild; repeated motion has a visible
pause action. The rest of Air stays strict. Other hero ideas remain unapproved.

Implemented and committed locally: PDF `f6a2503`, Drop `3755dcc`. Air 1.1.0
documents the approved motifs and shares a small native-animation lifecycle.
The old production horizon wrappers/styles/build emitters/GPU tests are removed;
family shader references remain for other apps. Drop's actual screenshot moves
below the hero. Native app/install/release, document output and other app UIs stay
unchanged. No runtime dependency was added; Drop's pixel script is 1.94 kB gzip.

PDF passes lint/types/dead-code, 461 units, all 16 smoke suites with synthetic
standalone fixtures, 68 artwork layouts and 120 link-state/36 keyboard checks.
Drop passes asset/check/build, 432 site layouts/34 journeys, 68 artwork layouts,
four forms and 328 link-state/116 keyboard checks. Both were visually inspected in
desktop/laptop/mobile light/dark; actual Chrome 200% zoom is captured. Fixed white
paper ink in dark mode using shared paper tokens. All five portable bundles pass
20 isolated checks each. Evidence is in each app's
`docs/air/evidence/product-artwork-2026-10-25/` and `docs/air/validation.md`.
Large link/site matrices are compressed JSON. Physical/assistive and final family
cross-browser acceptance remain open; the prior Compact AI limitation is unchanged.

The user additionally requested all skills updated using npx and removal of any
unavailable skill. Refreshed 29 installations across global and four project
lockfiles; removed IMG docs-react. See `docs/air/skills-2026-10-25.md`.
Resume maintenance is `89a2ba3`, passing lint, 373 tests and build. IMG maintenance
is `6e5a974`; its parked UI draft was excluded. The staged maintenance snapshot
passed lint, 470 tests and build. Repository-owned Drop
verify and app-managed Codex plugins are outside the CLI's update mechanism.

The shared contract, skill record, evidence and handoff are complete in this
bounded change. Family evidence is `docs/air/evidence/product-artwork-2026-10-25/`.

Next: review these local production heroes before any requested rollout. Other product motifs are
still exploratory: do not implement them from rejected studies. Resume precedes
IMG; retain all existing unfinished migration/acceptance gates. This piece did
not push, merge a PR or deploy.

### CloakResume privacy/dialog correction — 2026-10-21

The user reported privacy, modal and update-notice deviations and asked for close
adherence to Air. The passing bounded correction is committed as `9d14555` and
merged through [Resume #41](https://github.com/cloakyard/cloakresume/pull/41).
Resume `dev`, `origin/dev` and `origin/main` are synchronized at `a957b2e`.
Automatic Cloudflare deployment passed; all **102 served files** match a fresh
build, with `no-transform` and no injected scripts.

Privacy uses canonical `air-prose`, the standard 576px dialog, 16px/1.6 reading
text and a persistent heading/close control. Update/offline/error notices use
Air's opaque neutral panel and shared actions. Destructive confirmation resists
backdrop taps; ordinary dismissal is preserved. Legacy UI fonts, 53 token names,
33 unused Tailwind aliases and 75,332 font bytes are removed. All 17 résumé
families, actual document fonts/colours and update/draft-save behavior are retained.
Air remains pinned at **1.0.6**; no new shared skin or exception was introduced.

**373/373 production tests pass, 10 files, zero skips.** Local privacy/entry,
Options, gallery, review and real PWA matrices cover desktop/laptop/tablet/phone
light/dark, enlarged text, coarse input, forced colours and recovery. All 34
paper-only captures and four actual PDFs preserve output exactly. Live entry and
privacy additionally pass **341 layouts / 14 journeys** and **48 neutral link
states / 6 keyboard checks**. Product evidence is Resume
`docs/air/evidence/privacy-dialogs-2026-10-21.json`; deployment proof is
[the follow-up ledger](evidence/resume-alignment-2026-10-21/ledger.json).

A fresh build after recording evidence adds two unused Tailwind shadow declarations;
all other byte changes are their content-hashed references and precache revision.
This is traced and recorded in `build-drift.json`, not waived as an unknown delta.
The 34 live paper captures and final four real PDF comparisons are exact. The
first remote batch had three raster-only differences; text, geometry and links
matched. Fresh exports and the pre-change baseline with 120ms latency match, but
the intermittent cause is not established. Keep that output follow-up explicit;
see `export-attempts.json`. No failed attempt is relabeled as a clean first pass.
A later instrumented Letter export reproduces the raster-only difference, despite
reported font readiness. The scratch clone-font-load prototype also fails one
case and is unshipped; it is not a fix. Export determinism remains unresolved.
Next: investigate that intermittency, restrict Tailwind scanning to application
sources in a separately validated cleanup, then finish date-presence/motion and
full-product target acceptance. Task-owned preview servers are stopped.
Physical touch/software keyboard, OS IME, spoken assistive, browser-engine and
hardware gates stay open. Do not repeat the completed font/palette cleanup.
IMG remains excluded and last; PDF's accepted Compact limitation and existing
security exception, Drop's official-bundle/TS6 exceptions and native RC are unchanged.

### Earlier release history

Cloakyard and CloakPDF are released and production-verified. Cloakyard
[PR #10](https://github.com/cloakyard/cloakyard/pull/10) merged at `6bd318f`;
[v1.0.1](https://github.com/cloakyard/cloakyard/releases/tag/v1.0.1) follows v1.0.0.
PDF [PR #201](https://github.com/cloakyard/cloakpdf/pull/201) and header follow-up
[PR #202](https://github.com/cloakyard/cloakpdf/pull/202) are merged; main `4277829`
is published as [v2.0.0](https://github.com/cloakyard/cloakpdf/releases/tag/v2.0.0).
Both deployments match validated asset bytes and serve `no-transform`, with no
edge-injected analytics/challenge scripts. Live home 12 layout cases, PDF six
real-output workflows, 68 horizon layouts/GPU checks and four editor captures pass.
The PDF dark/light desktop/mobile document content was visually inspected.
CloakDrop [**1.0.0-rc.1, build 20261019**](https://github.com/cloakyard/cloakdrop/releases/tag/v1.0.0-rc.1)
is published as a GitHub prerelease with the complete Air
website/OG/horizon and newly requested Air installer. Dependencies/checks are
committed as `27953ff`; installer as `df413b2`; RC documentation is `a870941`. The native app has no new behavior/UI changes in this piece.
626 core tests, fresh Debug/Release builds, 432 website layouts, 34 journeys, GPU
lifecycle/six fallbacks, a checksum-verified native download and final DMG checks
pass. Official yt-dlp frozen runtime retained by explicit user choice; TS6 remains
the supported version. RC is ad-hoc signed, not notarized. The user subsequently
authorized GitHub publication: release tag `9936e47`, exact DMG and checksum file
are public, with matching GitHub SHA-256 digests. The user then authorized website
deployment: Air is live at [drop.cloakyard.com](https://drop.cloakyard.com/), Cloudflare
version `f99e2602` from source `6ac533f`, promoted to 100% traffic. Eighteen live
response hashes, no-transform, 432 layouts / 34 journeys and GPU/six fallbacks pass;
representative live light/dark desktop/laptop/phone captures were visually inspected.
Deployment evidence is committed as `8ce17f9` in Drop. The later authorized
app-colour deployment integrated all released sites through dev → main:
Cloakyard [#11](https://github.com/cloakyard/cloakyard/pull/11) at `4e860f3`,
PDF [#203](https://github.com/cloakyard/cloakpdf/pull/203) at `72f8883`, and
Drop [#40](https://github.com/cloakyard/cloakdrop/pull/40) at `5ee9a01`.
All three Air 1.0.3 colour updates are live and production-verified. Drop main/dev
integration is complete. Resume and IMG colour checkpoints remain local while
their full migrations are unfinished. Resume logo/photo is complete as `9cc74df`;
its shared colour wheel, writing hints, content sections, template library, review and Options/export are now software-validated locally. See the current checkpoint below.
Full release proof: `docs/air/evidence/releases-2026-10-19/releases.json`.

### Four-site production checkpoint — 2026-10-21 (before Resume #41)

**Cloakyard, CloakPDF, CloakDrop and CloakResume are live.** Individual dev → main
PRs merged: Cloakyard #16, PDF #207, Drop #44, Resume #39 and header follow-up #40.
PDF test-readiness/proof follow-up #208 is merged; release records use Cloakyard #17.
Automatic Cloudflare builds and exact live asset checks pass; dev is synchronized
with main in all four repos. See [ROLLOUT.md](ROLLOUT.md) and the exact
[deployment ledger](evidence/deployment-2026-10-21/ledger.json).

Live served-file counts are 13 / 132 / 17 / 104 respectively, all with no-transform
and no injected scripts. Neutral links including hover, angled hyperlinks,
app-coloured GPU horizons and responsive light/dark states pass. Drop passes 432
layouts / 34 journeys. Resume preserves all 34 template/paper captures and four
actual PDF raster/text/geometry/link comparisons; all 17 template families remain.
PDF passes six actual output workflows. The smoke harness now waits for the tool
card to render on a remote connection; the application build is unchanged.

The user explicitly accepted PDF's **existing Compact beta long-document missing-
facts limitation** for this release. Keep that follow-up open; do not relabel the
unchanged failing assertion as passed. No model/prompt/retrieval experiment ships.
The node-forge exception still expires 2026-11-06; Drop's official bundle and TS6
compatibility exceptions remain unchanged. Fresh registry metadata confirms all
63 previously checked latest releases are unchanged at rollout.

**IMG is excluded.** Its remote branches and all 15 local draft hashes are unchanged.
The clean dependency worktree remains available. KERR and the native Drop RC are
unchanged. At this checkpoint Resume's live font/token bridge was still open;
the later #41 correction above completes it. Final target/motion, physical keyboard/
IME/assistive/hardware acceptance and IMG's full redesign remain unfinished.
Continue that tracked work separately; this deployment is not complete Air migration.

All task-owned preview servers are stopped at close. No Cloudflare sign-in is
needed for the completed automatic deployments. The prior preparation checkpoints
below are historical and must not cause another deploy or repeat completed work.

### Earlier release authorization — 2026-10-21 (superseded by four-site scope)

The user now authorizes the final family integration after the remaining work is
complete: update dependencies to their latest stable releases, merge each completed
product into `dev`, open a `dev` → `main` PR, merge after required checks, and prepare
the deployments. Earlier local-only/no-push notes are historical for those pieces;
they do not require another approval for this authorized final sequence. Continue
bounded local work now, finish Resume before IMG, and keep IMG last. Do not publish
unfinished migrations or call unresolved acceptance gates passed.

Audit manifests, lockfiles, build tools, native packages and vendored runtimes using
current upstream metadata. Remove unused packages first; validate upgrades in
bounded commits with feature/output, responsive/theme and build/security checks.
Document any compatibility constraint explicitly. The user-approved official
yt-dlp bundle exception remains in force for Drop's frozen embedded runtime.
Recheck versions immediately before integration, preserve release artifacts, and
record PRs, CI, source/build hashes and deployment readiness in the final ledger.
Initial preflight found 38 outdated direct entries; fresh registry metadata is in
`docs/air/evidence/dependency-preflight-2026-10-21.json`. This is discovery only,
not completed upgrades or a transitive/native/security audit. Latest Astro Check
0.9.11 still supports TypeScript 5/6, so recheck that constraint before upgrading.

### Rollout preparation checkpoint — 2026-10-21 (historical, before deployment)

Read [the rollout ledger](ROLLOUT.md) before integration. Latest user request:
“upgrade and prepare for rollout”. Direct and compatible transitive dependencies,
CI actions, package managers and IMG's vendored codec have been audited against
fresh upstream metadata. Current direct-package checks are empty except Drop's
supported TypeScript 6 constraint. All five deployment dry runs pass.

Passing bounded commits: Cloakyard `78516f5` / `dffebab`, Drop `4e03208` /
`575d430`, Resume `5c3bc0d`, IMG `2718284`. Root/Drop responsive, neutral-link,
GPU and feature checks pass. Resume: 372/372 production tests, 88 responsive
comparisons, 34 template/paper captures and four exact PDF comparisons. IMG:
470/470 tests, 26 tool panels, actual portrait face detection, history/export,
HEIC upload, 88 baseline/current geometry comparisons and actual GPU checks pass.
Its rebuilt libheif 1.23.6/libde265 1.1.3 codec preserves decoded pixels across the
HEIC fixture and nine export round trips; container bytes change. The 15-file
parked Air draft is byte-preserved and excluded from the tested dependency commit.
The clean tested IMG worktree is `/tmp/cloakyard-rollout-2026-10-21/cloakimg-clean`.

**PDF remains held and uncommitted over `1ce863a`.** Check/dead-code/461 units,
16 smoke suites, seven extended suites, real PWA/output and horizon/link checks
pass. A delayed native media-query notification exposed a reduced-motion race;
the consumer now reads a current external-store snapshot. The deterministic
regression fails on old source and passes on the fixed source; no assertion was
weakened. Quality-tier real-model tests pass on both original fixtures, Compact
passes the short fixture, but Compact/multipage fails its three-fact grounded
answer check twice. The pre-upgrade build fails the same check. Baseline failure
is not approval to waive it: resolve it before committing/integrating PDF.
Sanitized results are in PDF `docs/air/evidence/dependencies-2026-10-21.json`;
raw private document logs stay outside Git. No new security exception: PDF's
existing node-forge exception expires 2026-11-06; Drop's official-bundle exception
and TypeScript 6 constraint remain explicit.

**Next:** resolve PDF's real-model gate, then resume the saved Resume font/token
migration and final acceptance, then finish IMG last. Dependency upgrades do not
complete those migrations. IMG's committed baseline still has the old palette /
hyperlinks and coarse-landscape orientation lock; Air conformance remains open.
No push, dev/main merge, PR or deployment was made in this pass. Ten projected
merges of committed heads are conflict-free at recorded fetched refs; recheck after
remaining work. Exact versions, build hashes, branches, dry-run logs and gates:
`docs/air/evidence/rollout-2026-10-21/ledger.json`. Scratch:
`/tmp/cloakyard-rollout-2026-10-21/`. Preserve the held PDF work and IMG draft.

All task-owned preview/test servers are stopped. The clean IMG worktree is retained
for exact candidate review.

Previous migration checkpoint (still next after the PDF gate):
**CloakResume unused foundation cleanup** (`f05f97e`, local, 2026-10-21).
Removed 61 unused token names / 62 declarations, the 241-line unconsumed JSON
mirror and both unreachable non-Air popup skin rules. Air is now the explicit
normative authority in the bridge comments and source tests. Live fonts, document
styles, token consumers, DragList and date placement/presence remain unchanged.
88 responsive comparisons preserve geometry/computed styles; 81 are pixel-exact,
and seven have only rounded-edge antialiasing (at most 57 pixels / 2 channel levels).
256 date layouts, 124 neutral link states / 32 keyboard checks, all 34 template/
paper captures and four actual PDF raster/text/geometry/link comparisons pass.
**372/372 production tests, 10 files, zero skips, 537.78s**. Check/build, 86-source
inventory, 18 portability assertions and exact family sync pass. All 283 recorded
source/config/test/document/asset/build files (105 dist) stayed frozen through
testing and the commit hook. Product worktree is clean.
Evidence: Resume `docs/air/evidence/unused-foundations-2026-10-21.json`.
Next: **live font/token bridge migration, then final product acceptance**. The
remaining 63 token names are traced in the evidence; three transitive orphan
candidates are `--color-ink-2`, `--color-overlay` and `--color-rule`. Archivo still
has base/body/form references; JetBrains remains in Preview loading and the
compiled mono bridge. Preserve the explicit rich-text code font, all 17 template
families and PDF font preparation. Do not delete fonts solely by filename.
Physical/assistive acceptance stays open, and IMG stays last. Final dependency
updates/integration follow the authorization above. Scratch:
`/tmp/cloakresume-air-cleanup/`; owned preview ports 8212/8213 are stopped.

### Previous checkpoint — preview assets and metadata

Previous bounded piece: **CloakResume preview assets and metadata** (`448daea`, local, 2026-10-21).
**372/372 production tests, 10 files, zero skips, 530.12s**. The final complete
run passes after updating one stale README audit-wording assertion to verify
actual Air inventory coverage; historical source/output checks remain intact.
Five repeat/dist asset hashes, eight manifest image decodes, README theme selection,
88 responsive geometry/style comparisons, 124 neutral link states / 32 keyboard
checks, 34 template/paper and four actual PDF comparisons pass. Format/lint/types,
build, 86-source inventory, 18 portability assertions and exact family sync pass.
All 284 recorded source/config/test/document/asset/build files (105 dist) remained
frozen, including after the commit hook. Product worktree is clean.
Evidence: Resume `docs/air/evidence/preview-assets-2026-10-21.json`.
Actual light/dark landing/editor captures replace the old device-named images.
The Air social card uses the canonical mark, pinned CSS and real editor proof.
Manifest colours, screenshot labels/dimensions, social text and README theme
selection agree. Active README/contributor/asset guidance now names Air.
The obsolete `.cr-input` generator selector and 58 lines of unused field skin/
comments are removed. Generators are smaller; no runtime feature or dependency
was added. Live fonts/tokens, date popup and output adapters remain traced in
`docs/air/code-cleanup.md` and [the family cleanup record](CODE_CLEANUP.md).
Next: **full-product cleanup and acceptance**, starting with the exact font/token/
selector consumer audit and remaining inventory/44px target gates. Preserve all
17 templates, paper/JSON/PDF output and validated flows. Physical/assistive gates
remain open. CloakIMG stays last with its parked draft untouched. Final integration
follows the release authorization above after the remaining work passes.
Scratch: `/tmp/cloakresume-air-assets/`. Preview/dev servers 8208/8209/8210 are stopped.

### Previous checkpoint — PWA safety and static recovery

Previous bounded piece: **CloakResume PWA safety and static recovery** (`24c89e6`, local, 2026-10-21).
Neutral in-flow offline/update/busy/error states retain editor space and focus.
Updates flush the final edit before activation and reload, wait for actual worker
activation, preserve this tab during another tab's update, and recover from storage,
delivery and failed-install paths. Short-screen resize keeps focused actions visible.
Root `404.html` now builds with pinned Air CSS, no-script recovery, safe requested
path text and true installed-route 404. Removed the 527-line legacy page, obsolete
`.tb`/toast skins, spinner and timed reload; keep the live date-picker adapter.
384 light/dark/enlarged layouts, 12 forced-colour cases, 104 neutral link states,
28 keyboard checks and 11 focused PWA tests pass. All 34 template/paper captures
and four real A4/Letter PDF comparisons match `54be0f1`. Safari/Firefox real local
updates preserve the final edit; Firefox actual 200% and native recovery checked.
**372/372 production tests, 10 files, zero skips, 544.88s**. All 138 source/config/
asset files and 103 build files remained frozen. The 83-source inventory, 18
portability checks, format/lint/types, build and exact family sync pass.
Owned Safari/Firefox tabs are closed, zoom restored; servers 8206/8207/56491 stopped.
Evidence: Resume `docs/air/evidence/pwa-recovery-2026-10-21.json`.
Maintain [the family cleanup record](CODE_CLEANUP.md) and Resume's
`docs/air/code-cleanup.md`; retained code must have a named live consumer.
Next: **actual OG/PWA/README assets and metadata**, including the stale screenshot
capture selector, then full-product acceptance/cleanup. Physical/assistive gates
remain open. CloakIMG stays last with its parked draft untouched. No push/deploy.
Scratch: `/tmp/cloakresume-air-pwa/`.

### Previous checkpoint — Options/export

Previous bounded piece: **CloakResume Options and export controls** (`54be0f1`, 2026-10-21).
Shared Air dialog/sheet retains every command with readable neutral rows, wrapped
paper choices, background inertness and immediate handoffs. Native JSON picker
cancel/invalid/replacement/same-file paths preserve the draft. PDF actions reserve
busy labels, block duplicates and keep focus with real failure/retry and status.
Keyboard wrap scrolls its target into view; the final Air blue focus outline has
full clearance. Current media-query snapshots prevent stale chrome during resize
and modal dismissal. Removed BottomSheet, unused configuration, 183 lines of obsolete
CSS/six keyframes, the delayed handoff and two unused breakpoint exports.
**361/361 production tests, 9 files, zero skips, 510.69s**; 177 editor cases,
192 layouts and eight unique contrast pairs pass. All 136 recorded runtime/token/
config files and 99 build files stayed frozen. All 34 template/paper captures and
actual A4/Letter PDF raster/text/geometry/link comparisons match the baseline.
Safari handoffs/native-picker cancellation and Firefox actual 200% checked; own
tabs closed and zoom restored. Preview servers 8202–8205 are stopped.
Evidence: Resume `docs/air/evidence/options-export-2026-10-21.json`.
Maintain [the family cleanup record](CODE_CLEANUP.md) and Resume's
`docs/air/code-cleanup.md` each piece; retained legacy code has named consumers.
Next: PWA safety and static 404, then actual OG/PWA/README assets.
Physical/assistive gates remain open; IMG stays last with its parked draft untouched.
No push/deploy. Scratch: `/tmp/cloakresume-air-options/`.

Latest follow-up: **all public-page links stay neutral, including hover**.
The user explicitly included Cloakyard's content links and required the rule in
Air. Version 1.0.6 removes the previous blue-body-link permission, preserves angled
cues/inline underlines and blue focus outlines, and supplies a portable all-anchor
browser checker. Local correction and deployment proof are tracked in
`docs/air/neutral-links-2026-10-19.md`; root/PDF/Drop are live and production-verified.
All 162 deployed files match; 580 live link-state and 202 keyboard checks pass.
Resume/IMG stay local, with Resume’s 303 production tests passing.

Previous follow-up: the user explicitly prefers **angled hyperlinks** and the
approved neutral navigation. Air 1.0.5 supersedes the straight-link decision in
1.0.4. The correction restores angled link cues, fixes Drop's blue Source cascade
and neutral footer credits, and carries the rule across the family. Local checks
and production proof are recorded in `docs/air/hyperlinks-2026-10-19.md`; root/PDF/Drop
are live through PRs #13/#205/#41. Resume/IMG remain local and unfinished.

Previously completed work: app-coloured horizons deployed for Cloakyard/PDF/Drop;
Resume/IMG implementations remain local,
following Drop Air website production deployment (`8ce17f9`),
following dependency/RC preparation and Air installer (`df413b2`),
after Resume logo/photo (`9cc74df`), dates/current-job
(`648842d`), contact/native
selects (`9d4e7f9`), repeated
entries (`bcbf8ff`), writing fields
(`4ba267c`), editor shell (`30696b5`) and entry/recovery
(`eda6df6`), Drop website/OG (`e5f2bac`) and PDF software acceptance (`b9d67a9`).
Human/device gates remain open. Order: **PDF → Drop → Resume → CloakIMG last**.
Resume's next piece is final cleanup/acceptance. IMG stays parked.

### Objective and settled decisions

Refresh the complete Cloakyard web family with **Air**, preserving features and
output fidelity. The user approved the refined design and authorized implementation
and local commits. Do not reopen the design-lock question. Priorities are consistency,
quality, minimalism, a distinctive modern appearance and purposeful playful motion.
Every custom control, editor, canvas surround, overlay and edge state belongs to the
same family; landing-only or token-only work is not a completed migration.

- Canonical source is this repo's `design/air/`; current Air **1.0.6**, contract
  **e7c8a4bcfbc5**. Read root/product AGENTS.md, CLAUDE.md and DESIGN.md before changes.
  Product appendices live in `design/air/products/`. Regenerate with
  `node scripts/sync-air-design.mjs --bundle`, then verify `--bundle --check`.
  Standalone products must work without a sibling checkout or upstream runtime fetch.
- Preserve light/dark, desktop/laptop/tablet/phone, landscape and short screens,
  enlarged text, keyboard/focus, coarse input, reduced motion and forced colours.
  Inputs have one graceful focus contour; custom menus include their popup items.
- PDF uses compact one-row editor chrome, no duplicate page count, compact filename
  disclosure on small screens, and the family logo size. Do not undo those explicit
  user refinements. Use actual product logos on the family homepage.
- The user prefers a **colour wheel**. PDF and the canonical reference use the Air
  hue/saturation wheel, brightness and exact hex. IMG adoption remains open; Resume adoption is software-validated.
- Shaders are implemented in the landing artwork with visible finite motion and
  static/reduced-motion fallbacks. No decorative shader inside an editor. Real-device
  GPU/battery/thermal acceptance is still open; do not claim it from emulation.
- KERR's app and native macOS interfaces stay unchanged. The family home shows KERR
  as an exploration link with no screenshot. Preserve document/template fonts,
  colours, geometry, image pixels/alpha and all actual exported output.
- Keep the code lean: trace consumers, remove superseded skins, flags, helpers,
  assets and references, and retain live seams. No speculative abstraction or extra
  dependency merely for this refresh. Audit dead/dangling code in every piece.
- Work in bounded pieces: implement → inspect rendered states → feature/output
  tests → required checks → evidence/TODO → local commit. Never commit failed gates.
  The user subsequently authorized dev integration, main PRs and release for
  Cloakyard and CloakPDF, then explicitly requested the CloakDrop RC GitHub release.
  Drop RC1 is published through its verified tag. The user then explicitly authorized
  its website deployment, then deployment of the app-coloured shaders. All three
  released sites now have dev integration, merged main PRs and verified production
  builds. Resume/IMG continue locally until the remaining work passes; the latest
  authorization adds final dependency updates and dev -> PR -> main integration.
  No subagent delegation was requested.

### Repository state at handoff

Root uses `codex/air-refresh`, based on deployed main `aa0a1aa` (PR #15).
PDF uses `codex/air-brand-horizons`, based on deployed main `f863471` (PR #206).
Drop uses `codex/air-refresh`, based on deployed main `51f178d` (PR #43).
Local production-evidence commits follow these merges. Resume/IMG remain
on `codex/air-refresh`; their neutral-link checkpoints are `493e4f5` and `8cbc910`.
All five carry the Air 1.0.6 neutral hyperlink rule and portable contract, retaining the app-coloured palette. IMG also has the
parked runtime draft below; its isolated horizon commit preserves that draft. Recheck
before editing; preserve any new user changes. Paths are siblings under
`/Users/sumitsahoo/Developer/`:

| Repository  | Last implementation/checkpoint commit | Current scope                                                                                          |
| ----------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| cloakyard   | `e66bcf9`                             | Air source/deployed home; current cleanup and authorized dependency/integration handoff commit follows |
| cloakpdf    | `1ce863a`                             | Software acceptance complete; human/device and additional inference combinations remain open           |
| cloakimg    | `8cbc910`                             | Parked uncommitted landing/import draft; full product migration and wheel adoption pending             |
| cloakresume | `f05f97e`                             | Unused foundations removed; live font/token bridge and final product acceptance next                   |
| cloakdrop   | `1f6461d`                             | Website/OG/horizon deployed; 1.0.0-rc.1 published with Air installer; signing/device gates open        |

The preceding PDF foundation commit is `7bed615`; wrappers/history is `b9738c0`.
Fill form, Auto-fill, Select text, N-up, modals and the other editor interiors already
have dated implementation/evidence below. Do not restart those from stale early lists.
The inventory now covers 95 PDF surfaces including static/artwork/root HTML. The
91 prior sources remain implemented; the new OG/metadata entries are validated as
static artifacts. Root `404.html` now replaces the retired public entry and is implemented.
Interactive final `validated` flags remain false pending device/assistive acceptance.

### Neutral hyperlink text and hover — deployed on 2026-10-19

Air 1.0.6 (`e7c8a4bcfbc5`) requires neutral public-page link text in every state,
including hover. Inline links stay underlined; directional links retain ↗; blue
is reserved for keyboard focus outlines/active markers, with system forced colours.
All five portable specifications and the shared checker agree. The checker uses
OS-created temporary evidence directories; the CodeQL finding is resolved.

- cloakyard: PRs #14 and #15, main `aa0a1aa`, Cloudflare `565c336f` at 100%.
- cloakpdf: PR #206, main `f863471`, Cloudflare `eb28ae8d` at 100%.
- cloakdrop: PRs #42 and #43, main `51f178d`, Cloudflare `467ce2a7` at 100%.
- All release checks report success. Production proof covers 162 matching files, three
  missing routes, 580 link-state cases and 202 keyboard checks. Desktop/laptop/phone
  light/dark captures, content links and actual policy views were inspected.
- Resume’s 303 production tests pass; its neutral-link and checker commits remain
  local (`493e4f5`). IMG’s isolated contract/checker checkpoint (`8cbc910`) passes;
  the neutral landing rule remains in its parked draft. Do not publish IMG yet.
- Evidence: each repo’s `docs/air/neutral-links-2026-10-19.md` and dated production
  folder. Next remains Resume’s colour wheel, then IMG last. Human/device gates
  remain open. Native apps, RC DMG and release tags are unchanged.

### Approved angled hyperlinks — deployed on 2026-10-19

The user explicitly reconfirmed angled hyperlinks and preservation of the main Air
appearance. Air 1.0.5 (`94c5e537752f`) restores that cue, preserves forward action
arrows, and protects neutral navigation/footer credits. Drop's generic body-link
rule had overridden Source; CSS ordering now matches the family header. Its browser
suite catches colour drift and duplicate compact navigation, including forced colours.

- cloakyard: candidate `6fabe23`, PR #13, main `8abac04`; Cloudflare `7ba3d015` at 100%.
- cloakpdf: candidate `350efbb`, PR #205, main `8f801c3`; Cloudflare `5f3bbb89` at 100%.
- cloakdrop: candidate `78cd914`, PR #41, main `e3edf4e`; Cloudflare `f55dfdb2` at 100%.
- Remote checks pass. All 162 production files match, three missing routes and
  72 live viewport/theme/text cases pass. Live light/dark desktop/laptop/phone
  headers/footers were inspected. Local evidence covers 120 family link cases,
  PDF 461 units plus search/editor handoff, Drop 432 layouts/34 journeys, Resume
  303 production tests, and IMG 470 isolated / 475 combined-draft tests.
- Resume `f1c49cd` remains local. IMG `c38e204` commits only the portable contract,
  canonical angled glyph and evidence; header and neutral compact/footer styling
  remain with the parked draft. Two pre-existing draft formatting failures remain
  outside the isolated passing commit. Do not publish the unfinished IMG migration.
- Audits: each repo's `docs/air/hyperlinks-2026-10-19.md`; deployed evidence is in
  `docs/air/evidence/hyperlinks-2026-10-19/production/`. Release tags and the Drop
  RC DMG are unchanged. Next remains Resume's colour wheel, then IMG last.

### Landing navigation consistency — deployed on 2026-10-19 (superseded)

- Air 1.0.4 (`0f6ea38f83a9`) standardizes forward landing links on straight right
  arrows, including external header/content/footer links. Hover moves horizontally;
  keyboard focus and reduced motion stay still. Back/download/disclosure and
  editor-document/citation icons preserve their semantics. Destinations are unchanged.
- Root implementation `f69472a` merged through PR #12 as `41a8f4b`; Cloudflare
  build `2f2916ad-d35e-4a91-9ffe-2c09c68198a6`, version `b442b862`, 100% traffic.
- PDF implementation `bf8d1a4` merged through PR #204 as `d9ba375`; Cloudflare
  build `7fb3d0a2-151d-4e29-86da-9bc771ac9f5a`, version `4a482d95`, 100% traffic.
- All required local checks and remote CI pass. PDF 461 units plus landing search
  and real home/merge-to-editor routing pass; Resume's full 303 production tests pass.
  Five local landings pass 120 responsive/theme/enlarged-text cases. Root/PDF's
  145 live files match the tested build; no-transform and missing routes pass.
  All 48 live responsive/theme/enlarged-text cases pass; live navigation captures
  were visually inspected in desktop/laptop/phone light/dark states.
- Resume's arrow change is committed locally (`6420ce3`). Drop's portable contract
  checkpoint is `cff7bc7`, with no runtime change. IMG's portable contract is
  `583b809`; its one-line header fix stays with the parked uncommitted Air draft.
  The isolated IMG commit passes all checks; the combined draft passes 475 tests
  and build. Two pre-existing untracked draft formatting failures remain outside
  that commit. Do not include or publish the parked migration accidentally.
- Per-repository audit: `docs/air/link-arrows-2026-10-19.md`, with production
  evidence under root/PDF `docs/air/evidence/link-arrows-2026-10-19/production/`.
  Release tags and the published Drop RC artifact remain unchanged. Resume's
  colour wheel remains next; full IMG migration remains last.

### CloakDrop RC handoff — published on 2026-10-19

- Artifact: sibling `cloakdrop/apps/macos/build/RC-1.0.0-20261019/CloakDrop-v1.0.0-rc.1.dmg`;
  48,181,551 bytes. SHA-256
  `c363dc38e9cd48ade60b74458f0f3f83c5dd666f60332af274134086556c9471`.
- Adjacent `SHA256SUMS.txt` and `build-manifest.json`; release notes
  `cloakdrop/docs/releases/v1.0.0-rc.1.md`, audits dated 2026-10-19 for dependencies,
  installer and RC. The repository audit manifest preserves exact source SHAs.
- Current compatible versions: Astro7.4.0, Wrangler4.151.2, TS6.0.3, GRDB7.11.1,
  FFmpeg9.0.2, official yt-dlp2026.08.19, Shaders4.0.4. Zero npm audit findings.
  Removed redundant overrides/install allowances; CI checks website build/audit.
- User-requested installer artwork is the only native-delivery design extension;
  SwiftUI controls and native app behavior are unchanged. Canonical product appendix
  documents its fixed light bitmap. Twenty inventory records, 18 portability checks,
  exact sync and normal Finder layout inspection pass. Screenshot in Drop's audits.
- Optimized native core: 626 tests / 87 suites; lint/localization, Debug and Release
  builds pass. Direct DMG launch shows 1.0.0 (20261019), actual 8 MiB download verified.
  All 295 app file/link entries and nested signatures match after the Air DMG rebuild.
- No Developer ID identity exists here. The RC uses teamless sandbox/hardened runtime,
  is not notarized, and does not certify App Group/Share Extension delivery. The
  user reconfirmed the official frozen-runtime exception. No custom PyInstaller build.
- Published after explicit authorization at 18:13:28 India time. Tag `v1.0.0-rc.1`
  resolves to `9936e47c24fa7264eeaa7790f97f80bf58a1bf2f`; DMG and SHA256SUMS are public.
  GitHub asset sizes/digests and exact release notes verified. Publication proof:
  Drop `docs/audits/evidence/2026-10-19-rc.1-publication.json`.
- Initially only the release tag was pushed. The later authorized website deployment
  pushed `codex/air-refresh` at `6ac533f`, built and promoted version `f99e2602` to
  100% production traffic. Main/dev were subsequently integrated in PR #40. Preserve this exact candidate/
  checksum; do not retag or rebuild the published RC in place.
  The preparation manifest's `published:false` is historical; use the publication
  record for status. Do not repeat finished dependency or installer work.

### CloakDrop website deployment — complete on 2026-10-19

- Source `6ac533ffc8dc2a7a5094223dd6d180300ab16ed7`; Cloudflare Worker `cloakdrop`,
  version `f99e2602-7fef-4351-8d53-d51b90c0a455`, build
  `3edba187-3214-4435-9980-4b63375f7fb7`, 100% traffic on the existing custom domain.
- Existing Git integration: production branch `main`, non-production builds enabled,
  root `apps/site`, watch include `*`. Build `npm run build`; branch upload
  `npx wrangler versions upload`; production deploy `npx wrangler deploy`.
  No credentials, permissions or deployment settings changed.
- Live 18 byte-matched responses with no-transform, home/privacy200, unknown404;
  432 layouts / 34 journeys / 35 captures, no console errors or foreign runtime
  requests; real GPU lifecycle and six fallback profiles pass. Live desktop/laptop/
  phone light/dark and phone privacy/recovery visually inspected. Local build/check/
  dry run, exact sync, 20 inventory / 18 portability and remote checks pass.
- Drop audit: `docs/audits/2026-10-19-website-deployment.md`, compact evidence and
  representative captures in `docs/air/evidence/deployment-2026-10-19/` (`8ce17f9`).
  Subsequent PR #40 completed main/dev integration before the colour deployment
  below. No native app or RC artifact was changed. Physical/assistive/device
  gates remain open; do not repeat the completed deployment.

### App-coloured landing horizons — local checkpoint on 2026-10-19

Local commits: PDF `b67e32d`, Drop `a28264f`, Resume `4c302da`, IMG `e29495d` plus background integration `512c720`.
Root contains the canonical contract, palette, gallery, home and family evidence.

- The user explicitly selected **all family landing pages**: Cloakyard/PDF blue,
  Drop teal, Resume green and IMG coral. Canonical Air 1.0.3 owns artwork-only
  `--air-light-{app}` tokens from original logo primary/highlight stops. Shared
  UI accent/focus and neutral planes remain unchanged. SVG uses `currentColor`,
  the same computed value consumed by the unchanged shader/runtime.
- All five pass 60 viewport/theme cases and ten real GPU theme checks, with
  desktop/laptop/phone light/dark visual review. Root checks/types/build, five runtime
  tests, exact generated sync and all five isolated portability gates pass.
  PDF: 461 units, dead-code/build, 68 horizon layouts, lifecycle and all 16 smoke
  suites (documented synthetic fixtures). Drop: Astro/build, 432 layouts / 34
  journeys and six static fallbacks. Resume: all 303 production tests / eight
  files, zero skips. IMG: isolated clean tree 470 tests / 46 files, build/assets,
  GPU/pointer/offscreen/editor disposal and five restricted profiles; 64×48 PNG
  export preserves exact RGBA pixels/alpha and dimensions. Shader remains lazy,
  licensed, below 350 kB gzip and outside PWA precache.
- IMG previously had no horizon. Its bounded addition is kept separate from the
  parked landing/import draft; full IMG product migration remains last. The
  existing draft is preserved in its checkout. Its build and all 475 tests also
  pass, along with twelve theme/layout cases, real GPU and exact PNG output. The
  horizon blends into the Air page; the legacy background is scoped only to
  `.cloak-site` until the full IMG landing migration removes it. Do not claim
  that parked migration completed or publish it.
- Evidence/audit in each repo: `docs/air/brand-horizons-2026-10-19.md` and
  `docs/air/evidence/brand-horizons-2026-10-19/`. The root contains the repeatable
  family runner `scripts/test-air-brand-horizons.mjs`. Full scratch logs/captures:
  `/tmp/air-brand-horizons-2026-10-19/`. Physical GPU/battery and assistive gates
  remain open. The initial checkpoint was local; the subsequent authorized
  Cloakyard/PDF/Drop deployment is recorded below. Resume/IMG remain local.

### App-coloured production deployment — complete on 2026-10-19

- Authorized dev → main PRs: Cloakyard #11/main `4e860f3`, PDF #203/main
  `72f8883`, Drop #40/main `5ee9a01`. Production trees match their validated
  candidates. All PR/main checks and Cloudflare builds pass.
- Active versions at 100%: Cloakyard `eaecf313`, PDF `afe96c45`, Drop `38ca8179`.
  All 162 deployed files match local SHA-256 and no-transform; three missing-route
  checks pass. Thirty-six responsive/theme cases, six real GPU themes and idle
  checks pass. Desktop/laptop/phone light/dark captures were visually inspected.
  PDF's six standalone output workflows also pass, including independent signature
  verification. Published release tags and the exact Drop RC DMG remain unchanged.
- Each deployed repo contains `docs/air/brand-deployment-2026-10-19.md` and
  `docs/air/evidence/brand-deployment-2026-10-19/`. Root family-deployments.json
  maps all three exact main/source/build identities. Scratch: `/tmp/air-brand-deploy-2026-10-19/`.
- Cloakyard's existing non-production version command is also `npx wrangler deploy`;
  a dev push can affect production before main. No settings were changed. Account
  for this existing configuration before future branch pushes; the final active
  version is the main build above.
- Resume and IMG were neither pushed nor deployed. Resume wheel remains next;
  IMG's parked draft is preserved. Physical GPU/battery/thermal and assistive gates
  remain open. Do not repeat these completed deployments.

### Exact next bounded piece: CloakResume final cleanup and acceptance

1. Read both repositories’ instructions, complete DESIGN and current inventory/
   validation. Entry through PWA/static recovery and actual preview assets are
   implemented locally. Do not repeat the finished PWA or image migration.
2. Trace every remaining compatibility selector, token/font registration and
   public asset through runtime, templates, export, lazy/loading and test paths.
   The unused JSON mirror and 61 dead token names are already removed. Start
   with the remaining `index.css`, `cloak-family.css`, `tokens.css` and
   Archivo/JetBrains references. Record the live consumer or remove the unused
   definition and asset together; preserve document typography and print geometry.
3. Keep MonthYearField’s live `useAnimatedPresence` / `.cr-popover` adapter until
   replaced deliberately. ToolbarCenterBridge, Editor, GithubIcon and the lazy
   exporter/font preparation also have named consumers; do not delete by filename.
4. Reconcile every pending inventory row and Phase 5 gate with actual evidence.
   Repeat the remaining coarse-pointer 44px target sweep, enlarged/short-screen,
   input, error/empty/long-content and complete saved-file/export journeys. Keep
   browser zoom separate from root-font stress; real touch/software keyboard,
   OS IME, spoken assistive and GPU/battery gates cannot be closed by emulation.
5. Keep cleanup bounded. For every changed surface inspect desktop/laptop/tablet/
   phone light/dark and affected native/forced-colour states; compare all 17
   templates, both papers and real PDF raster/text/geometry/link output where
   typography or shared selectors could affect it. No template restyling.
6. Run check/build/design/portability and the full serial production suite:
   `CLOAKRESUME_BROWSER_BUILD=production vp test run --no-file-parallelism`.
   Freeze runtime/dist until completion, with zero required skips. Regenerate
   real preview assets only if a changed visible surface makes them stale.
7. Keep TODO/evidence/handoff/cleanup current and commit each passing piece
   locally. Do not claim full-product acceptance while required gates remain.
   CloakIMG stays last and its dirty draft remains untouched until its turn.
   Final dependency audit and dev → PR → main integration follow only after the
   remaining migrations and required gates pass; see current release authorization.

Completed Resume Options/export (`54be0f1`, 2026-10-21): shared Air sheet, immediate handoffs,
real busy/recovery, native JSON cancellation/replacement, responsive paper/focus,
scroll-visible keyboard wrap and swipe/cancel. Removed the legacy sheet, 183 lines
of unused CSS, delayed handoff and two unused breakpoint exports. Air dialogs now
use the shared blue focus rule. Evidence: Resume
`docs/air/evidence/options-export-2026-10-21.json`; scratch `/tmp/cloakresume-air-options/`.

Completed Resume review (`ed2a25d`, 2026-10-21): Air persistent lazy frame,
all four panes, complete report text, actual download/scan status and timestamps,
retry/stale/duplicate guards, keyboard/responsive focus and field/JD handoffs.
349 tests, 1,154 layouts/14 contrast pairs, native Safari/Firefox actual 200% and
exact 34 template/paper plus actual A4/Letter PDF output comparisons pass. Runtime
and dist stayed frozen. Evidence: Resume `docs/air/evidence/resume-review-2026-10-21.json`.
Physical/assistive gates remain open. Scratch: `/tmp/cloakresume-air-review/`.

Completed Resume template library (`5a001e5`, 2026-10-21): Air shared wide dialog,
compound search and neutral choices, actual previews with metadata first, complete
matching/clear/no-results, composition handling, sample fallback only for untouched
drafts, inertness, keyboard/swipe/nested recovery and responsive state/focus fixes.
338 tests, 386 distinct layouts/eight contrast pairs and exact output comparisons
pass; native Safari/Firefox 200% reviewed. Evidence and implementation notes are in
Resume `docs/air/evidence/template-library-2026-10-21.json` and `validation.md`.

Completed Resume content sections (`b75eb76`, 2026-10-21): all 13 source compositions
reviewed with empty/populated/custom/imported values. Reflowed Award/Certification
year and Stats/Extras fields, ordinary group headings, neutral JD note/action and
associated Profile help. Removed unused legacy label CSS. Explicit Analyze opener
focus fixes native Safari pointer return. Schemas, rich text, dates, logo/photo,
hints, CSV, reorder/removal, grammar and JSON/PDF output are preserved; JD remains
outside the existing Harper scan.

**323/323 tests in eight files, zero skips, 443.4s**; 143 editor cases and all
34 template/paper cases with five fixtures each. **1,666 distinct layouts and 16
contrast pairs**, plus 130 final JD rechecks after correcting its icon to 18px/1.6.
Native Safari and Firefox actual 200% reviewed; zoom reset and own tabs closed.
All 34 before/after captures and geometry records and both exported PDF raster
hashes match. Check/build, 79-source inventory, 18 portability and exact family sync
pass. Evidence and full-suite log: Resume `docs/air/evidence/content-sections-2026-10-21.json`.
Runtime/dist stayed unchanged through the full suite. Initial new-test failures
were a fixture caret assumption and a programmatic focus-visible assumption;
those now use an explicit end caret and real keyboard Tab, with no weakened checks.
Scratch: `/tmp/cloakresume-air-sections/`; all 13 raw matrix in `layouts/`, final JD
matrix in `jd-final/`. This turn's previews 8191/8192/8193 are stopped; older servers
remain untouched. Local only; full product and physical/assistive gates stay open.

Completed Resume writing hints (`f334b66`, 2026-10-21): Air trigger/popover, readable
semantic kind and untruncated phrase/reason, neutral explicit replacements and
visible close. All six consumers preserve first-match replacement, rich text,
later occurrences and autosave/reload. Opening is non-destructive. Escape/close,
Tab exit and outside pointer/focus work; applying returns to the surviving field,
and a refreshed report stays closed. Review jumps now focus the field; the old
decorative glow is retired. Removed duplicate placement/animated presence, tiny
mono/uppercase chips, tinted replacement skin and unused .popover rules.

**318/318 in eight files, zero skips, 421.01s**; 138 editor cases and 34
17-template/two-paper cases with five fixtures each. **452 layouts, 26 contrast
pairs**, native Safari and Firefox actual 200%. All 34 before/after captures and
geometry records plus A4/Letter exported PDF raster hashes match exactly.
Check/build, 79-source inventory, 18 portability checks and exact six-document sync
pass. Eighteen proof PNGs and the full-suite log accompany the compact evidence.
The final production build was unchanged throughout the full suite. Early targeted
runs caught an Awards helper that assumed textareas, then a hidden photo-input
selector; both were fixed. The real missing review-jump focus was fixed without
weakening the assertion. Source tests follow shared placement and Air focus now;
no timeout increase or functional assertion removal.
Scratch: `/tmp/cloakresume-air-hints/`; raw matrix:
`/var/folders/k0/mzs4nsyn7k78t1j1xlsxq1q40000gn/T/cloakresume-hints-tHtuA6`.
Native review tabs closed, Firefox zoom reset; this turn's preview on 8190 is stopped.
Existing preview servers remain untouched. Local only; physical/assistive and full
product gates are still open.

Completed Resume primary colour (`a31e681`, 2026-10-21): shared canonical HSV mapping,
208px wheel, Brightness, exact hex and independent native precision ranges.
Presets and saved colours survive untouched until explicit editing; black/grey
memory, pointer cancel/lost capture, keyboard shortcuts and invalid-hex recovery
are covered. Desktop Tab exit and compact modal focus/inertness/return share one
portal, with retained phone swipe dismissal/cancellation. Closed details content
is excluded from the shared modal Tab order. Removed HSL/lightness math, clamping,
old slider CSS/tokens, global pointer listeners and unused colour-event bridge.

**310/310 in eight files, zero skips**, 130 editor and 34 template/paper cases;
195 layouts, 14 contrast pairs, Safari and Firefox actual 200%. All 34 exact
before/after template/paper renders and two Poppler-rendered PDF exports match.
Check/build/79-source design/18 portability/exact sync pass. Fourteen proof PNGs
and compact evidence/full-suite log live in Resume's colour-controls evidence.
The first full run exposed two stale source-location/count assertions; they now
follow the shared component and current source count. No assertion removed,
feature skipped or timeout increased. Full migration remains unfinished.
Scratch: `/tmp/cloakresume-air-colour/`; native review tabs closed, Firefox zoom
restored. This turn's preview servers (8188/8189) are stopped; pre-existing servers remain untouched.

Completed Resume logo/photo (`9cc74df`): Air search/selection/clear and
photo actions; stable icon names/80-result cap, visible unknown imported names,
exact photo bytes and original validation/race/cancel handling. Keyboard focuses
search, touch focuses the surface, and disappearing actions return usable focus.
Search keeps stable target geometry for quick touches. Shared date/logo placement
removes duplication; obsolete cr-control skin and logo presence motion are removed.

**303/303 in eight files, 372.83s, zero skips**; 123 editor and 34 template/paper cases.
320 layouts, 20 contrast pairs, 256 shared-date layouts, forced/reduced states,
emulated touch cancellation, native Safari and Firefox actual 200% pass.
Check/build/78-source design/18 portability/exact sync pass. Eleven PNGs and compact
proof/log: Resume `docs/air/evidence/logo-photo-2026-10-19.json`.
Two old source-location assertions were updated to follow the shared helper after
the first full run passed 301/303; all requirements remain asserted and the final
full run passes. Native review tabs closed and Firefox zoom restored.
Latest review preview: 8161. Local commits only; full Resume migration unfinished.

Completed Resume dates/current-job (`648842d`): Air trigger/clear actions, popup,
month/year grid and checkbox row; reflowed date and role/company pairs. Keep raw
imported dates, month/year/year-only/empty/Present and previous-end restoration.
Year choice and clear return to surviving focus; Escape closes years before popup,
Tab leaves the non-modal surface, and closing content is inert. Imported years
outside the usual range stay available. Short screens use more viewport space.

**300/300 in eight files, 381.21s, zero skips**; 120 editor and 34 template/paper
cases (17 × two papers × five fixtures). 256 layouts, 20 selection/clear journeys,
52 contrast pairs, emulated touch cancellation, forced/reduced states, Safari and
Firefox actual 200% pass. Check/build/78-source design/18 portability/exact sync
pass. Six PNGs and compact proof/log in Resume
`docs/air/evidence/date-controls-2026-10-19.json`; full local records and next prep
in `/tmp/cloakresume-air-dates/`. Native review tabs closed and Firefox zoom reset.
Latest preview 8154; earlier task ports 8145–8153 also remain. Local commits only.

Pixel review exposed legacy 6px corners and 4px focus extent overriding the new
popup; legacy selectors now exclude Air popovers, retaining other live consumers.
The final grid reflows into two columns at 320px/32px text, and short viewports
scroll the surface. A forced-colour probe now waits for actual popup focus before
Tab. No feature assertions removed, timeout budgets raised or output sources changed.
Safari's existing preference skips buttons with ordinary Tab; Option-Tab/Space
verified full-control navigation without changing browser preferences.

Completed Resume contact/native selects (`9d4e7f9`): labelled Air kind/value fields,
all nine kinds and original validation/autofill/type semantics; shared native select
with custom imported proficiency and responsive field pairs. Removed the nested
contact skin, tiny uppercase labels and duplicate arrow. Native menus keep their
browser/OS appearance when customizable selects are unsupported. No output change.

**298/298 in eight files, 374.85s, zero skips**; 118 editor and 34 template/paper
cases (17 × two papers × five fixtures). 128 layouts, 20 keyboard/popup journeys,
28 contrast pairs, forced colours, Safari and Firefox actual 200% pass. Check/build/
78-source design/18 portability/exact sync pass. Six PNGs and compact proof/log in
Resume `docs/air/evidence/contact-selects-2026-10-19.json`; full local records in
`/tmp/cloakresume-air-selects/`. Native review tabs closed and Firefox zoom reset.
Latest preview 8153; earlier task ports 8145–8152 also remain. Local commits only.

The first focused run caught test timing before committed focus styles and a
helper that expects Profile first; both were corrected without weakening assertions.
Native single-line inputs legitimately scroll long text; their bounding boxes must
remain contained. Pixel inspection caught a two-line select arrow caused by the
writing-field display rule; final selects use only canonical `air-field` styling.
The final 128-layout matrix and full suite were rerun after that correction.

Completed Resume repeated entries (`bcbf8ff`): open headings, Air Add/empty and
44px contextual move/remove actions; one removal owner and three consolidated
nested bullet editors. Stable UI-only keys preserve duplicate strings, selection
and formatting. Saved schema/output is unchanged. Guarded `aria-disabled` boundaries
retain focus; Safari pointer activation explicitly focuses its action. Escape,
survivor/Add recovery, nested internal drag and native external text drops pass.

Off-screen announcements initially escaped their scrolling list and created a
blank enlarged-phone pane. Positioning the list contains them; a focused regression
and the final matrix verify the parent cannot scroll. Confirm is visible at its
action. Screenshot centering previously moved the root by 32px; captures now scroll
only the writing pane. Old sub-card CSS, compact/stack flags, duplicate removal
state and nested bullet markup are removed. No dependency/template/PDF/font change.

**297/297 in eight files, 361.26s, zero skips**; 117 editor cases and 34
complete template/paper cases (17 × two papers × five fixtures). 640 populated/
confirmation and 240 empty layouts, 37 contrast pairs, forced colours/reduced motion,
Safari and Firefox actual 200% pass. Check/build/78-source design/18 portability/
exact sync pass. Six PNGs and compact evidence/log: Resume
`docs/air/evidence/repeated-entries-2026-10-19.json`; full local proof and pre-fix
diagnostics `/tmp/cloakresume-air-entries/`. Native tabs closed; Firefox zoom reset.
Latest native preview 8151; earlier task preview ports 8145–8150 also remain.
Individual section widgets are still partial. Local commits only; no push/deploy.

Completed Resume writing fields (`4ba267c`): Air text/CSV/textarea, labels/help,
validation and scoped formatting. Removed invisible hint rows, compact APIs and
retired CSS. Handler cleanup prevents stale formatting from resurrecting a removed
bullet. No template/PDF/font/schema/data/dependency source change. `SelectField`,
contact and custom widgets and hint popup interiors remain partial. Repeated-entry
chrome has since been completed in the checkpoint above.

384 layouts across six consumers × 16 sizes × themes × 16/32px text; 32 contrast pairs;
invalid/selected/forced colours; native Safari pointer and Firefox actual 200%
keyboard formatting pass. All **290/290 in eight files**, no skips, including 110
editor and 34 template/paper cases. First complete run had four obsolete focus-
baseline failures; tests now explicitly assert Air's field contour and retain the
legacy contact clipping/validation gate. Focus measurements wait for committed
render; new tablet tests assert coarse capability. No assertions/timeouts weakened.
Durable proof: Resume `docs/air/evidence/writing-fields-2026-10-19.json`, checks log
and five PNGs; larger captures/diagnostics `/tmp/cloakresume-air-fields/`. Current
native preview is 8148; review tabs closed, Firefox zoom restored. Local commits only.

Completed Resume shell (`30696b5`): Air header/rail/section frame/picker, 360/420px
writing panel, paper/view segments, and dock outside document scrolling. The original
mark is 32px within a 44px link. Short compact landscape uses side-by-side panes;
portrait preserves equal panes and expanded preview. Rotation blocker/keyframes,
old shell skins and unused geometry tokens are removed. No template/PDF/font/data
source change or dependency. Three rich-format/bullet rows now wrap after the full
suite caught a genuine 320px containment regression; original assertions are intact.

324 layout observations, ten full 13-section/zoom/paper journeys, 60 contrast pairs,
emulated pinch, forced colours, native Firefox actual 200% keyboard and Safari
section/paper/privacy return pass. Full **287/287 in eight files**, zero skips,
including unchanged 107 editor and 34 template/paper cases (17 × two papers × five
fixtures). Two obsolete static geometry checks were consolidated into one Air check;
feature tests were not removed. Evidence: Resume `docs/air/evidence/editor-shell-2026-10-19.json`
and log/five PNGs; larger captures and pre-fix failure log `/tmp/cloakresume-air-shell/`.

The legacy Ready Offline notice is oversized at 32px root text. It remains a pending
PWA defect, explicitly excluded from shell geometry certification. Preview ports
8145/8146/8147 serve the task's production build; 8147 was the latest native review.
Native tabs are closed and Firefox zoom restored. No browser data was cleared.

Completed Resume entry (`eda6df6`): 341 layout cases (home/menu/privacy/confirmation/
real render error), 14 journeys, 124 contrast pairs, native Safari and Firefox actual
200% zoom. Blank/sample/import/restore, malformed/pending/duplicate file handling,
replacement cancel/confirm, background inertness, privacy swipe/cancel and denied
clipboard recovery pass. Full 288 production tests pass, including 107 editor cases
and 17 templates × two paper sizes × five fixtures. No output/template/font source
change; no dependency added. Five sources are Air-implemented, not fully physically
validated. Durable record: Resume `docs/air/evidence/entry-recovery-2026-10-19.json`
and checks log; full captures in `/tmp/cloakresume-air-entry/`.

The test harness fixes are substantive synchronization fixes: responsive remounts
returned detached-node focus styles, and font-driven auto-grow changed field height
after the original scroll baseline. Wait for those committed states, retain all
assertions/timeouts. The screenshot harness also reopens dialogs after capability
emulation reloads and explicitly requires each measured modal. Native Safari
pointer-openers now focus explicitly so Escape returns to their real button.

Resume preview ports: 8145 (automation), 8146 (latest native-browser review).
The optional shader uses the shared finite runtime, is excluded from precache and
retains SVG fallback. Local idle/reduced/offscreen/unmount checks pass; physical
GPU/battery/thermal acceptance remains open. Editor/PWA legacy styling is deliberately
still visible beyond the completed entry boundary; this is not a whole-product claim.

Completed Drop website (`e5f2bac`): all home/policy/404/header/footer/install/download
surfaces use Air; native in-flow menu and policy contents preserve keyboard/no-JS
navigation. Native Firefox anchor continuation was reproduced and fixed, then
verified in Firefox at 200% and Safari. 432 layouts, 34 journeys, 374 contrast pairs,
18 policy active links, sync/Astro/build/design/18 portability pass. OG is a new
1200×630 Air composition with the unchanged actual Mac screenshot. Old fonts,
palette, stats/Kicker/unused icons, overlay menu and scroll/reveal code are removed.
Policy, logos, native screenshot bytes and Swift source are unchanged. Durable
proof: Drop `docs/air/evidence/website-air-2026-10-19.json`, log and four PNGs; full
captures `/tmp/cloakdrop-air/`. Physical touch/spoken assistive and native install/
runtime checks are not claimed. Preview is `http://127.0.0.1:8144/`; avoid reused
8134, where native Firefox has an earlier PDF service worker. Do not clear user data.

Completed PDF AI checkpoint (`b9d67a9`): Compact/Quality × sample/multipage all
pass initial/warm loads, grounded facts, keyboard tier swap/cancel, a generated
summary and memory release/reload. 256 picker layouts, 192 synthetic modal layouts,
459 units, code/dead/build/131 assets/design/18 portability pass. Exact host:
M2 Max/32 GiB/macOS 27.0.1/Chrome 155, available Apple Metal 3 WebGPU. This is not
fresh-download, mobile inference or other-engine/hardware certification. Imperfect
generated phrasing and one interrupted run are recorded without overstating quality.
Evidence: PDF `docs/air/evidence/ai-acceptance-2026-10-19.json` and checks log.

Parked IMG draft (HEAD `aa9f6f8`): landing Header/Footer/Features/Landing, DropZone
and tests, new `src/styles/air-entry.css`, `scripts/test-air-entry.mjs`, index/no-JS,
landing orientation allowance, old landing CSS removal and DropZone prop consumers.
It has 475 passing units, build and 203 browser observations from before a final
background-height fix. That fix and its new assertion are **not revalidated**.
Privacy/editor/OG and broader tool/HEIC/output/native checks remain unfinished. Do
not label or commit this as a passed slice. Local evidence `/tmp/cloakimg-air-entry/`;
logs `/tmp/cloakimg-air-{check-edit,unit,build,entry}.log`. Reproduce the saved Adjust
Cancel/re-entry finding before touching editor commit controls when IMG resumes.

Completed PWA safety (`c3d3264`): reproduced pending metadata lost on Update now;
updates now defer throughout editor/standalone views, explain save/download/home,
retain Later and return-home availability, and guard other-tab activation plus
route-handoff races. Real waiting workers, output download and 44 responsive/theme/
text cases pass. All sixteen production smoke suites and 459 units pass; build/
code/dead/design/portability are green. Evidence: PDF
`docs/air/evidence/pwa-update-2026-10-19.json`. No new stylesheet/dependency.

Completed static recovery (`82762c4`): build-owned shared Air CSS, real host 404
before/after install, no-JS keyboard/home recovery and valid offline root/index
navigation. All 66 layout/theme/text cases, 458 units, sixteen production smoke
and seven extended suites pass. Safari light/home and Firefox actual 200%/home
reviewed. Evidence: PDF `docs/air/evidence/recovery-page-2026-10-19.json`.

Completed preview piece (`02552f1`): four actual Annotate captures with synthetic
Studio notes content, theme-aware README, Air manifest colours, truthful dimensions/
labels, composed 1200×630 OG card and matching metadata. Do not regenerate unchanged
logos. Reproduction instructions: PDF `docs/og-image.md`; evidence:
`docs/air/evidence/previews-2026-10-19.json` and matching log/PNGs. Required checks,
458 units/47 files, six standalone output workflows, routing/search and 176 tool
selections + 176 navigation layouts pass. Built manifest/nine PNG responses and
Chromium installability pass. No native/physical-install acceptance claimed.

### What follows, in order

1. **CloakResume:** full landing/editor/sections/templates/ATS/format/export migration;
   align its existing wheel, correct tablet targets/contact typography, preserve all
   17 templates, pagination, printable fonts/colours and exports.
2. **CloakIMG last:** resume and fully validate the parked entry draft, then complete
   editor/canvas/layers/history/tool/AI/export migration. Adopt the wheel while preserving
   RGB, recents, eyedropper, preview/apply/cancel, undo, pixels/alpha and output formats.
3. **Family closure:** matched widths/themes, remaining legacy/dependency/reference
   searches, portable adoption/drift, feature/output regression, budgets/privacy/shader
   fallbacks, evidence and final commit ledger. Complete remaining PDF/Drop/device gates.

Remaining human/device acceptance includes physical touch/software keyboards,
actual OS IME, spoken assistive technology, final-size QR scanning and physical
shader GPU/battery/thermal checks. Keep them explicit; emulation is not a pass.
Existing OCR limitations are separately tracked: wider Unicode font embedding and
scanned regions mixed with existing native text. Unsupported output fails explicitly;
do not silently omit words or treat these as already implemented redesign work.

### Verification and durable evidence

Latest PDF AI slice: **459 unit tests / 47 files**, four real-model combinations,
256 picker and 192 synthetic modal observations;
all required code/dead/build/asset/design/portability/root/sync gates pass.
Previous registry baseline: **456 unit tests / 47 files**, **25 distinct browser suites** (16
production smoke, seven extended, focused recovery/N-up), 176 tool selections
(22 × four device classes × light/dark), 176 navigation layouts, 141 recovery
captures, 70 N-up layouts and 23 real output sheets. All required code/dead/build/
asset/design/18 portability and exact six-document sync gates passed.

The registry/lifecycle fix prevents queued work from starting after editor exit,
discards late transform output and retires previews already generating. It does not
interrupt computation already running. Seven standalone components remain lazy;
unknown/inherited ids are rejected and live stage/provider seams remain intact.
Editor bundle **327.18 / 98.80 kB raw/gzip**, CSS **132.38 / 22.81 kB**;
126 assets / 75 PWA entries. Latest build hashes match the browser-tested build.

- PDF durable evidence: `docs/air/evidence/registry-lifecycle-2026-10-19.json`,
  `registry-lifecycle-checks-2026-10-19.log`, `registry-desktop-2026-10-19.png` and
  `registry-phone-dark-2026-10-19.png`; summary in `docs/air/validation.md`.
- Root: `docs/air/validation.md`, `UX_REFRESH_TODO.md`,
  `docs/air/IMPLEMENTATION_PLAN.md`, `design/air/COMPONENTS.md`, and per-app
  `docs/air/surfaces.json` / `surface-inventory.md`. Preserve earlier evidence.
- Large temporary fixtures/captures/logs: `/tmp/cloakpdf-air-review/registry-*`.
  These may disappear; committed evidence is the durable source.
- The latest IAB review covered Stamp overlay cleanup, Metadata Save/Undo and
  retained Page 2. Native Safari/Firefox review belongs to the preceding foundation
  slice, not a new run for the registry slice. Harness failures/interrupted attempts
  and the final passing serial runs are recorded honestly in the evidence.

PDF required commands: `pnpm exec vp check`, `pnpm check:dead`, `pnpm test:unit`,
`pnpm build`, `pnpm design:check`, `pnpm design:portability`, plus applicable browser
and real-output suites. Full regression commands are `pnpm test:e2e:smoke` and
`pnpm test:e2e:extended`; focused tests live in `tests/e2e/`. Run heavy suites
serially. Production smoke used `E2E_URL=http://127.0.0.1:8132`; source-importing
harnesses used a fresh dev server on 8133. Use synthetic fixtures and isolated browser
profiles; do not clear the user's real app storage. Inspect package scripts first.

Root checks: `pnpm exec vp check`, `pnpm exec tsc --noEmit`, `pnpm build`,
`pnpm design:check`, `pnpm design:portability`, and
`node scripts/sync-air-design.mjs --bundle --check`. Read each sibling's commands
before working there. Re-run affected checks after actual changes; do not repeat
already-passing broad suites merely to fill time. Evidence logs are ignored by git;
force-add only the exact intentional log file when committing.

### Session state and resuming

Last known servers: Air reference8120, family home8131, PDF dev8122 and production8132.
Test-only PDF dev8133 was stopped. Recheck availability; tool session IDs and browser
bindings are not portable to another conversation. Preserve existing browser tabs
and user work. Last IAB tab2 showed a synthetic three-page PDF in Metadata on8132;
tab1 was an older form review. These ids are historical hints, not future selectors.

The original conversation `01a12abe-1cfd-7980-bf8e-f585aee286a5` owns the full-family
goal. Its stored status is `blocked` from an older checkpoint; the exposed API cannot
resume it. The user repeatedly authorized continuation, and implementation is not
currently blocked on a new design approval. Use the saved objective and files to
continue; never mark the entire family complete because one slice is finished.
This handoff does not create a new chat or schedule any automatic work.

Suggested prompt for the new conversation:

> Continue the Cloakyard Air refresh from `/Users/sumitsahoo/Developer/cloakyard/docs/air/RESUME.md`.
> Read its “Start here in a new conversation” section first, then AGENTS.md, CLAUDE.md,
> DESIGN.md and UX_REFRESH_TODO.md. The design is approved; implementation and local
> commits are authorized. Start with CloakPDF's static 404 and
> closure reconciliation, then follow the saved rollout order. Keep the code lean, remove
> obsolete references, preserve features/output, validate responsive light/dark
> states and applicable tests, and commit each passing bounded piece. Do not push
> or deploy. Keep the TODO, evidence and handoff current.

---

## Latest checkpoint — 2026-10-19 (tool registries/session lifecycle)

PDF **`00bdee0`** completes the bounded dispatch/lifecycle audit. Both rosters
derive route identities and require complete implementation maps; inherited/unknown
ids are rejected. Removed standaloneOnly flags/filter, redundant lazy aliases and
obsolete contributor references. All seven standalone components stay lazy. The
navigation event accepts only the standalone routes it handles; editor search and
constructor handoff remain intact. Live stage/provider/entry seams remain.

Reproduced abandoned queued work running after unmount. The existing session revision
now guards queued work, status and transform output; late preview URLs are retired.
Already-running computation may finish, but its result cannot install after departure.
No dependencies added. Editor 327.18/98.80 kB raw/gzip (-0.53 gzip); CSS 132.38/22.81
unchanged. 126 assets/75 PWA entries. Air remains 1.0.2 / bb90f52e0b0a; only PDF's
product appendix and portable DESIGN changed, with no shared bundle change.

456 units/47 files; 176 tool selections (22 tools × desktop/laptop/tablet/phone ×
light/dark), 176 navigation layouts, 141 recovery captures, 70 N-up layouts/23 real
output sheets pass. Complete 16 production smoke + seven extended + recovery/N-up
= 25 distinct browser suites. Baseline queued-task bug reproduced; harness context/
responsive heading errors fixed, route exit waits for layout, interrupted concurrent
recovery replaced by a passing fresh serial run. No weakened output assertions.
Required PDF code/dead/build/assets/design/18 portability and root code/types/build/
design/portability/six-document sync pass. All 91 inventory sources are now reviewed/
implemented; final validation remains false pending device/assistive acceptance.

Inspected responsive/theme screenshots. Production IAB confirms Stamp overlay cleanup,
Metadata Save/Undo and retained Page 2. Safari/Firefox were covered by the preceding
foundation piece, not rerun here. Physical touch/software keyboard, actual OS IME
and spoken assistive acceptance remain open. Full PDF/family migration is unfinished.

**Next bounded piece:** replace legacy `public/screenshots/iPhone.png` and `iPad.png`,
which still show Workbench. Both feed the PWA install preview; iPad also appears in
README. Audit manifest colours, dimensions, labels and old design references. Use
real Air app captures; keep existing output fonts and native/KERR unchanged. Then
finish full-PDF acceptance and IMG/Resume wheel adoption/family rollout.

Evidence: PDF `docs/air/evidence/registry-lifecycle-2026-10-19.json`, desktop/phone
PNGs and `registry-lifecycle-checks-2026-10-19.log`; full logs/captures under
`/tmp/cloakpdf-air-review/registry-*`. Existing PDF dev8122/production8132 remain;
test-only dev8133 stopped. IAB tab2 is on production Metadata with the synthetic
three-page PDF; tab1 is the older form review. Stored family goal remains blocked
from the old checkpoint and the API cannot resume it; human continuation authorizes
work. Do not duplicate or complete the full-family goal. Local commits only.

## Previous checkpoint — 2026-10-19 (PDF foundation and Select)

PDF **`7bed615`** completes the bounded legacy foundation cleanup. The root,
editor shell, processing scrim and modal stack now consume Air directly. Deleted
tokens.css, retired Workbench/Ocean Blue aliases and unused label/selection/pulse/
scrollbar/motion rules. Select opens immediately for pointer and keyboard, retains
complete wrapping labels and a readable viewport-bounded popup. Removed animation
and placement-only state; no dependency added. Frequent select feedback follows
the existing Air rule; landing shader/artwork motion is unchanged.

Removed two unused UI fonts (75,332 bytes). All 42 document TTF faces for eleven
embedded families are unchanged and exactly match CSS/registry variants; real
annotation export still embeds Roboto. fonts.css is an output-preservation surface.
Air remains 1.0.2 / bb90f52e0b0a. Only PDF's product appendix/standalone DESIGN
changed; canonical shared assets and other product repositories are unchanged.

453 units/46 files, 70 N-up layouts/23 real output sheets, 141 recovery captures,
complete 16 production smoke and seven extended suites pass (25 distinct browser
suites). No failed/retried validation run for this piece. Desktop/laptop/tablet/
phone light/dark, enlarged text, forced colours/reduced motion reviewed. Safari
production select/Escape/Apply/Undo and Firefox actual 200% selection/lower action
access pass. Native review tabs closed and Firefox zoom restored. Physical touch/
software keyboards, actual OS IME and spoken assistive acceptance remain open.

Required PDF code/dead/build/assets/design/18 portability and root code/types/
build/design/portability/six-document sync pass. Final rebuild preserves the exact
tested editor/CSS hashes. Editor 326.91/99.33 kB raw/gzip, CSS 132.38/22.81;
126 assets/75 PWA entries. PDF inventory retains 91 surfaces and earlier evidence;
registry.tsx is the only remaining source marked not Air-implemented, as a
non-visible dispatch map whose consumers still need the final audit.

**Next bounded piece:** audit src/editor/registry.tsx with editor/tools.ts,
config/tool-registry.ts and live stage/lifecycle consumers. Confirm every tool is
reachable, dispatch/cleanup ownership is valid and no obsolete registrations or
dangling references remain. Do not restyle output fonts or delete live seams just
to reduce file count. Continue remaining full-PDF feature/device acceptance, then
IMG/Resume colour wheel adoption and family rollout. Full migration is unfinished.

Evidence: PDF `docs/air/evidence/foundation-2026-10-19.json`, desktop/phone PNGs and
`foundation-checks-2026-10-19.log`; full logs, fixtures, native proofs and captures
in `/tmp/cloakpdf-air-review/foundation-*`. PDF dev8122 and production8132 remain;
fresh test-only dev8133 is stopped. IAB tab2 shows the current production N-up
dropdown with the synthetic study; tab1 is the older form review. Stored family
goal remains blocked from the earlier checkpoint; API cannot resume it. Human
continuation authorizes work; do not duplicate or complete the full-family goal.
Local commits only, no push/deployment.

## Previous checkpoint — 2026-10-19 (editor wrappers/history)

PDF **`b9738c0`** commits the bounded provider/entry/stage/overview audit. Undo/Redo/
Reset retain focus at history boundaries; pointer/keyboard activation is guarded
and provider history calls reject synchronously while busy. Responsive panel mounts
retain surviving toolbar focus. N-up composes PrimaryAction directly and supplies
a settings focus fallback for Safari. Canonical Air aria-disabled icon styling now
keeps hover/press inert and the keyboard focus contour at full strength; all five
standalone bundles are synchronized. Air stays 1.0.2 / bb90f52e0b0a.

Removed unused provider commit/jumpTo, history base/size/jumpTo/labels and
WholeDocPanel/danger. Live dispatch/provider/stage seams remain. No dependencies.
PDF editor 327.04/99.39 kB raw/gzip, CSS 138.43/24.05; 128 assets/77 PWA entries.
The PDF appendix/standalone DESIGN and 91-surface inventory reflect the changes.

453 units/46 files, 176 navigation states and 70 N-up layouts/23 real output sheets
pass. Select text's provider harness covers same-frame/already-busy history guards.
The full 16-suite production smoke and seven extended suites pass (25 distinct
suites including N-up and Select text). Shared bundle commits: IMG `aa9f6f8`,
Drop `0a3a5b5`, Resume `286f57b`. IMG's 470 tests, Drop's Astro/asset checks and
Resume's full serial production suite (288 tests/eight files, 361.10s) pass, along
with each product's build/design/18 portability gates. Resume's initial dev run
reached 287/288; its unchanged timeout case passed alone before the complete
production pass. Native Safari apply/history and Firefox actual 200% review pass;
the final IAB proof on dev8122
shows the full-strength disabled Undo focus ring. Physical touch/software keyboard,
actual OS IME and spoken assistive acceptance remain open.

Validation caught responsive focus stealing, Safari pointer focus and the dimmed
focus contour. The AI modal test now records real native animation creation before
clicking, avoiding a late snapshot after its 240ms entrance. The timing assertion
and animation execution are unchanged. Extended runs on the long-lived dev8122
failed with a destroyed compression context and a rotation fixture that did not
open. The unchanged complete seven-suite command passes on fresh dev8133; that
temporary server is stopped.

**Next bounded piece:** src/index.css and tokens.css legacy aliases/selectors, then
font/output exceptions and non-visible registry/lifecycle consumers. Ocean Blue
utility aliases and cloak-mono-label appear unused; Select still uses
cloak-popover-motion, so migrate it deliberately before removal. fonts.css is live
annotation output data tied to FONT_FAMILIES; preserve preview/export parity.
Continue full PDF closure before family rollout; IMG/Resume wheel adoption is
separate. Evidence/log/proofs: PDF `docs/air/evidence/editor-wrappers-2026-10-19*`
and `editor-wrappers-checks-2026-10-19.log`. PDF dev8122 and production8132 remain
running. IAB tab2 shows the synthetic N-up study with focused unavailable Undo on
8122; tab1 is the older form review. Native review tabs are closed and Firefox zoom
is restored. Stored family goal remains blocked from an earlier checkpoint; the API
cannot resume it. Human continuation authorizes work; do not duplicate or complete
the full-family goal. Local work only, no push/deployment.

## Previous checkpoint — 2026-10-19 (Select text)

PDF **`eacefdd`** completes the bounded Select text pass. Shared Air actions,
read-only excerpt, loading/retry/no-text/OCR, clipboard feedback/manual copy and
focus-scoped keyboard selection replace the legacy panel. Exact-byte/page ownership
retains valid selections across tools/layouts and rejects stale reads/results.
Failed writes retain selection. Marks apply explicitly; Cancel clears pending
selection, Undo/Redo reverses committed PDF changes. Pending privacy marks pause
source-text selection. Deferred redaction/export semantics stay explicit.

Independent Poppler review found baseline-only boxes leaving descenders exposed.
Selection geometry now uses font ascent/descent, transformed corners (including
shear), visible crop and page rotation. The correction is opt-in; other geometry
consumers retain their bounds. Rotated/cropped/UserUnit real outputs preserve
geometry/title; redacted text is absent from extraction and rendered pixels.

453 units/46 files, focused selection plus Auto-fill/search-scrub, 16 production
smoke and seven extended suites pass (26 distinct suites). The initial parallel
smoke missed an AI modal's brief entrance; unchanged isolated and final serial
assertions pass. 52 required/breakpoint theme regions, six text200, forced colours,
reduced motion and 44px coarse targets inspected. Safari apply/focus/Undo and
Firefox actual 200% reviewed; physical touch/software keyboard, actual OS IME and
spoken assistive acceptance remain open. Complex multi-column logical order remains
an existing spatial heuristic. This is not full PDF/family completion.

Removed private button/palette/readSlice/HILITE, duplicate selection payload and
unowned copy timer. No dependency. Editor 327.17/99.50 kB raw/gzip, CSS 138.20/24.02
(previous gzip 98.39/24.64); 128 assets/77 PWA entries. Required code/dead/build/
asset/design/portability and six-document sync pass. Air 1.0.2 / bb90f52e0b0a unchanged;
canonical PDF appendix and standalone DESIGN updated. Source table regenerated to
reconcile completed Auto-fill/Fill form/controls entries.

Evidence/log/proofs: PDF `docs/air/evidence/select-text-2026-10-19*`. Full captures,
source and outputs in `/tmp/cloakpdf-air-review/`. PDF dev8122 and production8132
remain running. IAB tab2 shows the final selected synthetic text study; tab1 is the
older synthetic form review. Native review tabs closed and Firefox zoom restored.
Local commits only; no push/deployment.

**Next bounded audit:** EditorContext, EditorToolStage, EditorView, OverviewMode,
WholeDocPanel and stage.tsx, followed by remaining legacy-style consumers. Check
focus when Undo disables its initiating button. N-up already migrated on 2026-10-14;
do not repeat stale handoff next steps. IMG/Resume wheel adoption and remaining
family rollout are separate. Stored family goal remains blocked from an earlier
checkpoint; API has no active/resume mutation. Human continuation authorizes work;
do not create a duplicate or mark the whole goal complete.

## Previous checkpoint — 2026-10-19 (Fill form)

PDF **`7c8723d`** completes the bounded native Fill form pass. Air text/multiline,
custom choices, native multi-select/check rows and flatten switch share Auto-fill's
layout. Required/max-length/read-only/unsupported values are truthful. Existing
custom dropdown answers and all selections survive. XFA refuses explicitly.

Exact-byte drafts survive tool/page/layout changes. Read errors retry separately
from empty forms; abandoned reads are ignored. Save writes changed writable values,
clears choices and reports field-specific failures without losing work. Apply/mobile
Done awaits output and deduplicates; Undo/Redo/Cancel and privacy gating pass. Native
review caught success feedback bound to temporary writer bytes: both form tools now
bind to the committed render, hide it on Undo and preserve form focus after Save.

444 units/46 files, 25 distinct browser suites (Fill form + Auto-fill + 16 production
smoke + seven extended), required check/dead/build/asset/design/18 portability and
sync pass. Final affected-focused and production editor smoke reruns cover the
feedback/focus fix. Eleven sizes × two themes × three regions (66 captures), six
text200 cases, forced colours/reduced motion and >=44px emulated coarse targets.
Safari and Firefox (actual 200%) native review complete; final Save/Undo at normal
Firefox zoom confirms the fix. Editable/flattened PDFs preserve values/flags,
geometry/catalog; independent two-page Poppler renders match pixel for pixel.

Removed final Labeled/Toggle/SwitchTrack, retired switch CSS, duplicate form parser
and dead export bridges. PositionGrid, Rgb and transparency checker remain live.
No dependency or family contract change: Air 1.0.2 / `bb90f52e0b0a`. The PDF appendix
and standalone DESIGN include the new form rules. Evidence/log/two proof PNGs:
PDF `docs/air/evidence/fill-form-2026-10-19*`. Full captures/source/output:
`/tmp/cloakpdf-air-review/`. Final bundle sizes are in the evidence JSON.

N-up was already implemented/validated on 2026-10-14. The previous handoff's next
N-up entry was stale. **Next: Select text**, then remaining wrapper/stage/provider
and legacy-style consumer audits. IMG/Resume wheel adoption remains separate.
Physical touch/software keyboards, OS IME and spoken assistive acceptance stay open;
this is not full PDF/family completion. The stored family goal remains blocked from
an earlier checkpoint; the goal API has no active/resume mutation. User continuation
has authorized the work here. Do not create a duplicate or mark it complete.

PDF dev8122 and production8132 remain available. IAB tab1 shows Fill form with a
synthetic two-page PDF; native review tabs closed and zoom restored. The older
IAB tabs described below no longer exist. Local commits only; no push/deployment.

## Previous checkpoint — 2026-10-15 (Auto-fill)

PDF **`58ac944`** migrates the printed-form Auto-fill interior to Air:
open detection/profile/answer groups, complete labelled fields, page actions and
one scrolling inspector. Profile values are validated on load; failed storage
retains the draft and shows retry guidance. Profile fill changes only empty answers
and keeps focus when complete. Re-detection preserves manual/empty matching values.

Scans/answers belong to exact document bytes; cancellation, exit and newer edits
reject stale results. Failed/empty scans preserve valid answers. No-text/no-blanks
states explain OCR/manual alternatives; pending privacy marks block detection and
filling. Promised Apply/mobile Done preserves failed drafts and deduplicates output.
Successful previews retire, Undo/Redo restore exact bytes, stale success feedback
clears after Undo and Cancel restores the checkpoint. Preview/writer share physical
layout and explicit shrink/ellipsis semantics. Unsupported text fails atomically.

432 units in 45 files, focused Auto-fill lifecycle/output suite, all 16 production
smoke suites, seven extended suites, check/dead/build/asset/design/18 portability
and exact design sync pass. Native Safari and Firefox actual 200% review found two
small feedback/focus defects; focused regressions pass after fixing them. 44
required size/theme regions, six enlarged-text cases and forced colours/reduced
motion reviewed. Physical touch/software keyboard, actual OS IME and assistive
speech remain open; inventory stays validated:false.

Removed the final TextField adapter/useId, unused FieldFill export bridge and
retired Auto-fill styles. Keep Labeled/Toggle for FillForm, PositionGrid for Bates/
PageNumbers and Rgb for FindAct/Redact. No dependencies. Editor 317.04/96.88 kB
raw/gzip (+0.09); CSS 142.66/24.92 (-0.10); 128 assets/77 PWA entries. Air remains
1.0.2 (`bb90f52e0b0a`); only the PDF product appendix/standalone DESIGN changes.

Evidence/log/two proofs: PDF `docs/air/evidence/autofill-2026-10-15*`; full captures,
synthetic source and output in `/tmp/cloakpdf-air-review`. IAB tab19 on 8132 now
shows Auto-fill with three synthetic answers, profile untouched. Old tab12 draft
preserved. Native review tabs closed, Firefox zoom restored and synthetic profile
name cleared. Existing servers remain available. Local commits only; no deploy.

Next bounded PDF piece: **FillFormTool**, then **NupTool**. Migrate remaining custom
controls, empty/errors, raw values, output and awaited mobile completion, validating
all sizes/themes and actual PDFs. IMG/Resume wheel adoption remains separately
tracked; do not expand this completed Auto-fill slice into a full-family claim.

## Previous checkpoint — 2026-10-15 (shared colour wheel)

PDF **`917ae41`** replaces the colour square in every direct picker consumer with
one Air hue/saturation wheel, brightness track, hex field and optional native
precise axes. All nine tools share it. Pointer cancellation restores the starting
colour; secondary pointers cannot cancel the active drag. External values update
the cursor; black/grey retain useful hue through brightness edits. A wheel choice
from pure black becomes visible. Invalid hex never changes output. Near-red hue
rounding stays inside the native range. Removed obsolete square/point CSS and
per-axis callbacks; no dependency added.

Family **Air 1.0.2**, contract `bb90f52e0b0a`: upstream anatomy/rules, opt-in CSS,
shared `colour.mjs` + types and inline `components.html#colour-study`. All six
portable DESIGNs and five bundles/inventory versions synchronized. The colour
math is shared by the PDF adapter and reference. IMG/Resume runtime pickers remain
pending; preserve their RGB/recents/eyedropper and document output during adoption.
Drop receives the bundle only; native/KERR unchanged.

PDF checks: 429 units, all 25 distinct browser suites (wheel, 16 production smoke,
7 extended, privacy panels), check/dead/build/asset limits/design/18 portability
pass. The final red-seam refinement and revised keyboard order also pass focused
wheel + production interactions. 22 required size/theme, six text200, forced
colours/reduced motion reviewed; actual coarse input and touch/cancel emulated.
Safari wheel/black/brightness/reopen/focus and Firefox precise keyboard/error/
focus at actual 200% pass. Physical touch/software keyboards and spoken assistive
acceptance remain open. Root math checks cover cardinal mapping, inverse cursor
geometry and 4096 byte-exact RGB round trips. Editor 315.68/96.79 kB raw/gzip
(+0.23 gzip); CSS 143.18/25.02 (+0.24); 128 assets/77 PWA entries.

Bundle commits: IMG `d8a3259`, Drop `a42e8b1`, Resume `76d311c`.

Sibling gates: IMG check/470 tests/build, Drop Astro check/build, Resume
check/build/288 production tests pass. Resume development runs had isolated prism
timeout and contact-focus timing failures; isolated retry, four production focus
cases and full production suite pass without changing code/assertions.

Evidence and checks: PDF `docs/air/evidence/colour-wheel-2026-10-15*`; all captures
`/tmp/cloakpdf-air-review/colour-wheel-*`. New IAB review tab19 on 8132 has the
synthetic document and wheel open; old tab12 draft was preserved. Native temporary
tabs closed, Firefox zoom restored. All existing servers remain available.

Next PDF piece remains **FillFormTool**, then AutoFillTool and NupTool. Track the
new family wheel requirement in IMG/Resume migrations; do not mark those pickers
implemented merely because their portable bundle changed. Continue feature/output,
size/theme checks, consumer-aware cleanup and local commits. Full family refresh
is unfinished; no push/deploy.

## Previous checkpoint — 2026-10-15 (Annotate inspector)

PDF **`0c30b05`**: Air tool/style groups, full-width font selector, named colours,
switches and precise size/opacity entry. A custom placed-annotation selector reaches
marks across pages. Selected text/shapes/icons show their own settings; fill/glyph
controls stay accessible in Select mode. Raw invalid drafts survive tool/layout
changes. Drawing/text remain arm-once; icons preserve repeated stamping. Output
keeps vector marks, selectable text, embedded fonts and original catalog data.

Apply/mobile Done awaits output, retains failure selection/objects, deduplicates
retry and removes overlays only on success. Undo restores them, Redo reapplies.
Style/nudge timers use moveObject's optional expectedPayload guard: stale callbacks
after Undo/Cancel/removal/Apply cannot create history. Style edits no longer advance
the tool Cancel checkpoint. Existing immediate moveObject callers are unchanged.

Removed final RangeField export/consumer, private StyleToggle/FontControls skins,
redundant colour labels and old selected-card markup. No dependencies. Editor
315.12/96.56 kB raw/gzip (+0.19 gzip), CSS 142.03/24.78 (-0.43); 128 assets, 77 PWA
entries, inventory 92. Contract 1.0.1 unchanged; canonical PDF appendix/portable DESIGN
synced. Verified remaining controls.tsx consumers: Labeled/Toggle in FillForm,
Labeled/TextField in AutoFill, PositionGrid in Bates/PageNumbers, Rgb in FindAct/
Redact; WholeDocPanel remains live in N-up. Do not delete them prematurely.

429 units / 45 files, **24 distinct browser suites** (focused annotation, 16
production smoke, seven extended), check/dead/build/design/17 portability/exact sync
pass. Updated old smoke assumptions (Pen before colour picker; selector instead of
removed “Mark selected” card). Rotation test now waits for the export dialog to
close before rotating again and respects the configured profile; both 90°/180°
assertions and the complete extended rerun pass. No output assertion weakened.
110 region/size/theme captures, 18 text200 cases and forced-colours/reduced-motion
inspected. Coarse/fine input actually emulated; no overflow or uncaught errors.

Safari native chooser, font menu typeahead, underlined inline text, invalid-size
recovery, Apply/focus, Undo and restored font/size pass. Firefox native chooser at
actual **200%** browser zoom, pointer icon placement, Down/Return selection, glyph
editing in Select mode, Done/focus and Undo pass. Reset zoom and closed native review
tabs. Physical touch/software keyboard, OS IME and assistive speech remain open.

**Next bounded piece: FillFormTool** (`src/editor/panels/FillFormTool.tsx`). Migrate
field types, custom selectors/switches, empty/unsupported states and fill/flatten
options. Preserve field geometry, values, raw drafts across reflow, existing form
semantics and actual PDF output. Apply currently voids applyTransform; fix awaited
mobile completion/failure/retry, Undo/Cancel. Then AutoFillTool and NupTool. Continue
source/dead-code audits and all required size/theme/feature gates before each commit.
Full PDF/family migration remains unfinished. Local commits only; no push/deploy.

Evidence: PDF `docs/air/evidence/annotate-2026-10-15*`; full captures/contact sheets
and synthetic PDF `/tmp/cloakpdf-air-review/annotate-*` / `Air annotations.pdf`.
Servers unchanged: 8122/8132 PDF, 8120 Air reference, 8131 family homepage. IAB tab12
was already on the homepage at first read (the prior code draft absent); updated
to current production build and now holds Air annotations.pdf, one selected pending
Helvetica text “A little clarity.” on page1, Annotate active, no viewport override.
Other product repos unchanged. Preserve this review draft when continuing.

## Previous checkpoint — 2026-10-15 (QR / barcode)

PDF **`2c3b901`**: Air type/payload/colour/caption controls, associated errors and
neutral preview surround. Keyboard placement/selection/move/resize/remove shares
`PlacementActions.tsx` with signatures. Complete quiet zones stay inside the page;
all-pages copy preserves physical proportions on mixed sizes and skips occupied
pages. Barcode caption baseline/raster rounding matches vector output; long preview
width caps at 4096px. Settings affect new placements. Apply returns its promise;
mobile Done waits, failed reads retain objects, retry deduplicates, Undo restores
pending objects and Redo reapplies. Cancel restores the checkpoint.

Removed the old WholeDocPanel Segmented implementation, its measurements/observer/
thumb animation, CodeStampTool legacy imports/skins and duplicated signature buttons
and CSS selector. No new dependencies. Editor 315.07/96.37 kB raw/gzip (+0.47 gzip),
CSS 144.17/25.21 (-0.04); 128 deployment assets, 77 PWA entries. Inventory now 92.

429 units / 45 files and **24 browser suites** pass: focused codes, 16 production
smoke and 7 extended. First smoke stopped on AI modal pointer timing with no active
animation sampled. The unchanged isolated retry and subsequent complete clean smoke
both pass; no assertion weakened or modal runtime change. All required check/dead/
build/design/17 portability assertions/exact sync pass. 101 focused captures include
88 state/region/size/theme views, 12 text200 and forced-colours/reduced-motion.
Coarse/fine input is actually emulated and asserted. Real PDF module/quiet-zone
pixels, vector operators, caption, original text/catalog, draft/error/retry/Undo/
Redo/Cancel checked. No uncaught errors.

Safari native chooser, barcode validation/recovery, place/resize/copy/Apply/focus/
Undo pass. Firefox native chooser, QR place/resize/copy, custom selection with
Down/Return and mobile Done pass at actual **200% browser zoom**. Review tabs closed;
Firefox zoom reset. Physical touch/software keyboard, actual OS IME, assistive
speech and final-size real-device scan acceptance remain open.

**Next bounded piece: Annotate inspector** (`src/editor/panels/AnnotateTool.tsx`):
text/font/weight/style, drawing and shape controls, stroke/fill/opacity precision,
selected-object editing and empty/disabled states. Preserve canvas geometry,
keyboard editing, per-object settings, font embedding, Apply/export fidelity and
Undo/Cancel. Audit all sizes/themes before commit; then FillFormTool, AutoFillTool,
NupTool and remaining legacy consumers. `controls.tsx` still serves Labeled/Toggle/
TextField/RangeField/PositionGrid/Rgb consumers; WholeDocPanel remains live in N-up.
Do not delete live adapters or claim full PDF/family completion.

Canonical PDF appendix and portable DESIGN synced; family contract stays Air 1.0.1.
Evidence: PDF `docs/air/evidence/codes-2026-10-15*`; full captures `/tmp/cloakpdf-air-review/codes-*`.
Servers remain 8122/8132, reference 8120, homepage 8131. IAB tab12 now holds synthetic
Air codes.pdf, QR payload https://cloakyard.com, one pending code on page1; no viewport
override. User's former Bates draft was already absent at the first read this turn
(the tab showed the homepage). Other product repositories unchanged. Local commits
only; no push/deploy. Keep testing and removing replaced code in each bounded piece.

## Previous checkpoint — 2026-10-15 (Editor loading / saved-session recovery)

PDF `8b181bf`: shared Air file intake, reading/preview progress, error and
saved-session notices, and processing surface. Failed restore retains source bytes,
saved draft and retry; success/discard hands focus to Export. Latest file request
owns progress, install, security recheck and draft lookup. Exit during read/restore
releases late previews; StrictMode succeeds. Removed Spinner, one-off coloured
banners, legacy intake skins and applyDraft wrapper; no dependencies added.
Editor 313.87/95.90 kB raw/gzip (-0.37 gzip), CSS 144.28/25.25 (-0.25).

429 units / 45 files and 26 distinct browser suites pass (16 production smoke,
7 extended, focused editor recovery, preview recovery and Bates). Full smoke rerun
after restore-exit guard; final presentation adjustments checked by focused recovery,
production entry/motion and build as recorded in evidence. 141 captures cover eleven
sizes, both themes, real coarse-pointer emulation, 30 enlarged-text states and one
measured-progress state. Keyboard scrolling at 320px/200%, forced colours/reduced
motion, no uncaught errors and zero leaked thumbnail URLs pass. Required check/dead/
build/design/17 portability assertions/exact sync pass; 128 assets, 77 PWA entries.
Canonical PDF appendix and portable DESIGN synced; family contract stays Air 1.0.1.

**Native diagnosis:** Both Safari and Firefox now open PDFs through native file
selection. The disabled Firefox chooser is no longer reproduced. Safari's real-editor
failure/retry/focus and Bates Apply pass when visible; one instrumented stalled reload
reported visibility hidden, 0/1 delivered frames, 2/2 reads complete and no PNG encoding.
Initial load does NOT use runBusy, contrary to the prior hypothesis; PDF.js also uses
animation frames for display rendering. No renderer/scheduler workaround was added.
Do not attribute every earlier stall to this without its own trace. Firefox recovery,
Return activation, success focus and discard pass at actual 200% zoom. Native review
tabs closed and zoom reset; temporary diagnostic files removed. Physical touch/software
keyboard, real OS IME and assistive speech remain open.

**Next bounded piece: QR / barcode** in `src/editor/panels/CodeStampTool.tsx`.
Replace Labeled/TextField/Toggle and legacy WholeDocPanel Segmented use with Air
payload/type/caption controls. Preserve scannability, QR quiet zones, Code128 caption
geometry, vector output, placement/move/resize/all-pages, draft persistence, Apply/
mobile Done/failure/Undo/Cancel ownership. Audit error/empty/long payload and every
size/theme. Then annotation/form interiors and remaining dead-code cleanup. Keep
controls.tsx and WholeDocPanel adapters with live consumers until their migrations.
Do not claim full PDF/family completion. Local commits only; no push/deploy.

Evidence: PDF `docs/air/evidence/editor-recovery-2026-10-15*`; full screenshots
`/tmp/cloakpdf-air-review/shell-*.png`. Development/preview servers remain 8122/8132,
Air reference 8120, homepage 8131. Existing in-app tab 12 (8132) was preserved with
its synthetic Air Bates.pdf, CASE- / -A, six digits, start 1, size 9, margin 36,
bottom-right, pending preview; no viewport override. Other product repos unchanged.

## Previous checkpoint — 2026-10-15 (Bates numbering)

PDF commit `9a4b56a`: Air full-width affixes, minimum-digit segments, shared
position/colour/precision controls and nine-digit Start at entry. One formatter
and Courier geometry keep identifiers complete/selectable across digit boundaries.
Writer checks exact fit on every visible page, encoding, single-line affixes and
safe sequence precision. Raw invalid numeric drafts persist; Apply/mobile Done
awaits output and keeps failed drafts, success retires the byte-scoped preview,
Undo/Redo do not resurrect it, restart is explicit and Cancel restores checkpoint.
Removed StampTools.tsx, ColorRow and duplicate/unused position type; other shared
controls still have live consumers. No dependencies. Editor 314.55/96.27 kB raw/gzip
(+0.33 gzip), CSS 146.06/25.50 (+0.03). 128 assets, 77 PWA entries.

429 units in 45 files, 25 browser suites (16 production smoke, seven extended,
Bates and page geometry), check/dead/build/design/portability/exact sync pass.
Reviewed 44 regions across eleven sizes/both themes, twelve enlarged-text cases,
forced colours and reduced motion. Firefox actual 200% keyboard/affixes/nine-digit
entry, validation, slider recovery, Apply/focus/Undo/re-arm pass using an in-memory
synthetic File in the real production app.

**Open native checks:** Safari remained at Opening PDF before Bates opened, even
with reload, a clean origin and an in-memory synthetic fixture. Window Raise and
Bring All to Front did not resolve it; inspector did not yield actionable diagnostics.
Cause is not established. Inspect runBusy's double-rAF scheduling as a hypothesis,
then document creation/preview loading; do not assume or claim a root cause. Firefox's
native file chooser kept Open disabled for both new and older synthetic PDFs, even
with its All Files filter; its in-memory workflow passed. Rerun native file selection.
Unavailable engine/device checks remain open per the rollout plan, not marked passed.

Next bounded piece: **shell loading/error/restored-draft states**, starting with
these native loading diagnostics and recovery. Then QR/barcode controls and remaining
annotation/form interiors. Keep required checks green before every local commit;
remove replaced code without deleting live adapters. Physical touch/software keyboard,
actual OS IME and assistive speech acceptance remain open. No full migration claim.

Canonical product appendix and standalone DESIGN synced; Air 1.0.1 unchanged.
Evidence/log/two proofs: PDF `docs/air/evidence/bates-2026-10-15*`. Full captures in
`/tmp/cloakpdf-air-review/bates-*.png`. Temporary in-memory fixture harness removed
from dist, 8133 server stopped, native temporary tabs closed, Firefox zoom reset.
Servers remain PDF dev 8122/preview 8132, Air 8120, homepage 8131. In-app tab 12 at
8132 holds synthetic Air Bates.pdf with CASE- prefix/-A suffix, six digits/start 1,
size 10/margin 36, bottom-right, pending on page 1; default split, no viewport override.
Other three product repos unchanged. Local commits only; no push/deployment.

## Previous checkpoint — 2026-10-15 (Header & footer)

PDF commit `f467a87`: Header & footer now uses Air Header/Footer segments, three
full-width alignment fields per group, explicit token target/expanded preview,
shared colour/precision controls and the Air cover switch. All six fields and raw
invalid numeric drafts persist across tool/layout changes. Output uses the actual
PDF title and one captured preview clock. Shared geometry checks every visible
page with exact embedded-font widths; overlap, clipping, multiline/unsupported
text, empty expansion and an excluded only page fail without changing the source.

Apply/mobile Done awaits output, retains failed drafts and panel focus, retires
successful previews before Undo and explicitly re-arms another header/footer.
Cancel restores the checkpoint. Stamp shares TextTokens and the title/clock reader;
removed old TripleRow, HeaderFooter UI/stage/default reader, duplicate layout and
native-setter token insertion. No dependencies. Editor 95.94 kB gzip (+1.02); CSS
25.47 (unchanged). Air 1.0.1 remains locked; product appendix/portable DESIGN synced.

420 units in 44 files, 26 browser suites (16 production smoke, 7 extended, focused
Header/footer/Stamp/geometry), check/dead/build/design/portability/exact sync pass.
All 44 region captures + 12 enlarged-text states reviewed, both themes, forced
colours/reduced motion. Safari insertion/keyboard/Apply/focus/Undo/re-arm and Firefox
actual 200% zoom/error recovery/Apply pass. Temporary native tabs closed; zoom reset.
Compression smoke's timestamp-dependent byte comparison now fixes/restores the
creation clock while preserving explicit date parsing; strict comparisons pass.
Compact evidence, log and two proof PNGs are in PDF's dated validation/evidence.

Next bounded piece: **Bates numbering** (the only remaining consumer in
StampTools.tsx). Migrate prefix/suffix, sequence/digit width, colour and precision
controls; preserve raw drafts, exact output geometry and selectable identifiers.
Audit sequence overflow, fit/encoding, Apply/mobile Done/failure retention, preview
ownership, Undo/re-arm and Cancel. Reuse existing Air adapters and rename/remove
obsolete StampTools/WholeDocPanel/Segmented/controls only after checking all live
consumers. Then continue remaining custom panels and shell loading/error/restored-
draft states. Keep validation before each local commit. No push/deployment.

Physical touch/software keyboard, actual OS IME and assistive speech remain open;
full PDF/family migration is unfinished. Servers unchanged: PDF dev 8122, preview
8132, Air reference 8120 and homepage 8131. In-app tab 12 at 8132 holds synthetic
Air header-footer.pdf, Header & footer active with `{title}` in Header left and
`Page {page} of {total}` in Footer center, size 10/margin 36, unsaved preview.
Default split, no viewport override. Other three product repositories unchanged.

## Previous checkpoint — 2026-10-15 (Page numbers)

PDF commit `b7e0c69`: Page numbers now has Air position, format, colour and precise
sequence/size/margin controls. First page and Start at expose existing writer
settings; raw invalid values survive tool/layout changes. Preview/output share one
formatter. The writer rejects invalid values and text that cannot fit a mixed-size
visible page. Apply/mobile Done awaits output, retains failed drafts and panel
focus, and retires the byte-scoped preview before Undo. Explicit Start another
numbering re-arms settings; Cancel restores the tool checkpoint.

Stamp and Page numbers share PrecisionField and its styling. Both numeric groups
now have real 16px separation (a missing nested flex layout was caught visually).
Bates shares the revised Air 3×2 position picker. Removed old PageNumbers UI/stage,
default reader, duplicate formatter and Stamp-specific numeric skins. No dependency
added. Editor 94.92 kB gzip (+1.87), CSS 25.47 (-0.03); 128 deployment assets/77 PWA
entries. Air 1.0.1 stays locked; canonical PDF appendix and portable DESIGN synced.

412 units in 43 files, sixteen production smoke + seven extended + focused Page
numbers/Stamp/geometry pass (26 distinct browser suites). Smoke now waits for a
ready Apply button and actual completion instead of racing initial disabled state
and a brief spinner. Reviewed 44 size/theme regions, twelve enlarged-text cases,
forced colours/reduced motion and Stamp precision regressions. Native Safari and
Firefox pass; Firefox tested production at actual 200% zoom. Temporary native tabs
closed and zoom reset. Check/dead/build/design/portability/exact sync pass. Evidence
is in PDF's validation record and `docs/air/evidence/page-numbers-2026-10-15.json`.

Next bounded piece: **Header & footer** in StampTools.tsx. Replace cramped TripleRow
and legacy TokenBar/RangeField/Toggle controls. Its preview currently uses an empty
title and a fresh clock while output uses metadata; own one context for both. Audit
text overlap/fit and encoding errors, raw numeric drafts, awaited Apply/mobile Done,
failed-draft recovery, preview retirement, Cancel and Undo. Reuse PrecisionField;
keep WholeDocPanel/Segmented and remaining controls until their live consumers move.
Then Bates and remaining shell loading/error/restored-draft states. Physical touch/
software keyboard, actual OS IME and assistive speech stay open. Full PDF/family
migration is unfinished. Local commits authorized; no push/deployment.

Servers unchanged: 8122 PDF dev, 8132 PDF preview, 8120 Air reference, 8131 homepage.
In-app tab 12 at 8132 holds synthetic `Air numbers.pdf`, Page numbers open, pending
Page 1 of N / first page 1 / start 1 / size 12 / margin 36, default split, no viewport
override. Native review tabs closed; no new server. Other product repos unchanged.

## Previous checkpoint — 2026-10-15 (Stamp interior)

PDF commit `3a9eef1`: Stamp now has a dedicated WatermarkTool adapter with Air text,
field insertion, shape/finish segments, colour and precise numeric/slider controls.
Invalid drafts persist through layout/tool changes; actual PDF title and a captured
preview time reach output. Token insertion retains the caret without stealing focus
from a later field. Applied previews retire before Undo; Start another stamp re-arms
settings. Mobile Done waits, failed saves retain the draft and busy focus stays in
Stamp text (verified in native Safari/Firefox).

Ink previews now share the exact supersampled output buffer. Fractional cache keys
remain distinct; caches have a 16-million-pixel total/12-entry/8192px-side bound and
release buffers on eviction/tool exit. Oversized text gets a recoverable error.
Removed the old Stamp UI/painter, void Apply, obsolete imports/comments and unused
null branch. Numbering still uses live WholeDocPanel/Segmented/controls: keep them
until their remaining consumers migrate. No dependencies added. Editor 93.05 kB
gzip (+1.92), CSS 25.50 (+0.36); Air 1.0.1 remains locked and portable.

405 units in 42 files, 16 production smoke + seven extended + focused Stamp and
page geometry suites pass (25 distinct browser suites). Final focus/caret/visual
refinements reran focused Stamp and production motion, with a final production
Stamp preview check. Inspected 44 size/theme region captures, twelve enlarged-text
cases, forced colours and reduced motion. Native Firefox passed at actual 200%
zoom; Safari's discovered focus issue was fixed and rechecked. Native tabs closed
and Firefox zoom reset. Check/dead/build/design/portability pass. Product validation,
JSON, three proof images and complete check logs record evidence. The evidence PDF
contains an applied APPROVED plus a pending CONFIDENTIAL stamp deliberately.

Next bounded piece: **Page numbers** in StampTools.tsx, then Header & footer and
Bates. Audit precise values, live preview/token metadata, draft ownership, awaited
Apply/mobile Done, failure/retry, output and Undo. Then remaining custom panels and
shell loading/error/restored-draft banners. Continue dead-code checks each slice.
Physical touch/software keyboard, real OS IME and assistive speech stay open; full
PDF/family migration is unfinished. Local commits authorized; no push/deployment.

Servers 8122 (PDF dev), 8132 (PDF preview), 8120 (Air reference) and 8131 (home)
remain. In-app tab 12 on 8132 is the production Stamp review with a synthetic PDF.
No server was added. The other three product repositories remain unchanged.

## Previous checkpoint — 2026-10-15 (Signature interior)

PDF commit `24a1965`: Signature now uses Air source segments, labelled switches,
colour controls, an object selector and keyboard placement/move/resize/remove.
Drawing has one focus contour, preserves completed strokes through tool/layout
changes, handles single taps/final segments and ignores cancellation from another
pointer. The pad caps its display size without stretching ink, including short
landscape. Draw and Choose keep separate drafts. Image preparation reports errors,
retains the previous image for retry, supports same-file retry and aborts abandoned
reads. Existing transparency/white ink survives; opaque paper becomes transparent.

Copy to remaining pages preserves aspect on mixed sizes. Apply awaits PDF embedding;
failed mobile Done retains the tool/placements for retry, and Undo restores exact
prior bytes/objects. PDF.js confirms raster ink, selectable text, metadata and
attachments. Removed old skins, unused Switch/focusRing, ignored payload property,
global Delete handling, silent decode fallbacks, void Apply and stale standalone
references. No dependencies added; editor 91.13 kB gzip (+1.43), CSS 25.14 (-0.09).

405 units in 42 files, 16 production smoke + seven extended + focused Signature and
page-geometry suites pass (25 distinct browser suites). Inspected 44 source/size/
theme cases, twelve enlarged-text cases, expanded short-landscape, forced colours
and reduced motion. Native Safari and Firefox pass, including actual Firefox 200%
zoom. Final display refinements were rerun through focused Signature and production
motion. Check/dead/build/design/portability pass. Evidence is in PDF's validation
and `docs/air/evidence/signature-panel-2026-10-15.json`. Air 1.0.1 remains locked;
canonical PDF appendix and standalone DESIGN are synchronized.

Native review tabs are closed; Firefox zoom restored. In-app tab 12 at 8132 holds
synthetic `Air signature.pdf` with Signature open for review. Servers 8122 (PDF dev),
8132 (PDF preview), 8120 (reference), 8131 (homepage) remain; no new server was added.

Next bounded piece: **Stamp/numbering interiors** in `StampTools.tsx` — start with
Stamp (WatermarkPanel), then page numbers/header-footer/Bates. All four still use
legacy WholeDocPanel/Segmented and void `applyTransform` callbacks. Migrate controls,
draft/Apply/failure ownership and actual output; keep those adapters until their
last consumers migrate. Then remaining custom controls/panels and shell loading/
error/restored-draft banners. Keep the source/dead-code audit and green-check commit
gate. Physical pen/touch/software keyboards, real OS IME and assistive speech remain
open. PDF/family migration is unfinished. Local commits authorized; no push/deploy.

## Previous checkpoint — 2026-10-15 (Crop and Strip furniture)

PDF commit `9f64243`: Crop and Strip furniture interiors use Air fields, scope
segments, full sample rows and explicit feedback. Crop now has keyboard percentage
entry, shared pointer geometry and cancellable/owned content suggestions. Furniture
selections survive tool/layout changes; preview bands derive from the selected
result without duplicate state. Both tools await mobile Done and retain failed
drafts for retry. Applied drafts retire before Undo. Busy focus stays in the panel.

Straighten preserves the catalog/page references and original rotated/CropBox/
UserUnit geometry instead of rebuilding everything and applying rotation twice.
Changed native annotated/widget pages are rejected before writing; pending marks
block automatic adjustments. Actual raster rows, untouched text/forms, metadata,
attachments and exact no-op bytes are tested. Crop's data-retention limits remain
explicit. Old skins, void apply chains, duplicate state and obsolete comments are
removed. No dependencies added; editor 89.70 kB gzip (+1.36), CSS 25.23 (-0.06).

404 units in 41 files, all 16 production smoke + seven extended + focused crop/
furniture and geometry suites pass (25 browser suites). All 44 tool/size/theme
combinations and 12 enlarged-text cases were inspected. Forced colours/reduced
motion and native Safari/Firefox pass, including actual Firefox 200% zoom. Check,
dead-code, build, design and portability pass. Evidence is in PDF's dated validation
and `docs/air/evidence/crop-furniture-2026-10-15.json`. The smoke now waits for actual
scan/apply completion instead of rail labels/static help. Canonical PDF appendix
and standalone DESIGN are synchronized; Air 1.0.1 remains locked.

Native review tabs are closed and Firefox zoom restored. In-app tab 12 at 8132
holds synthetic `Air crop.pdf`, Crop controls expanded, Top = 8% as an unapplied
review draft. No new server was started; 8122 dev and 8132 production remain.

Next bounded piece: **Signature interior** — its shared legacy source toggle,
image upload/background controls, canvas input, promised apply/failure/retry and
output/Undo. `WholeDocPanel.Segmented` still has live Signature/Stamp consumers;
do not delete it until each migrates. Then Stamp/numbering interiors, remaining
panels and shell loading/error/restored-draft banners. Keep dead-code audit in every
slice and commit only after all applicable checks. Physical touch/software keyboards,
real OS IME and assistive speech remain open. Full PDF/family migration is unfinished.
Local commits authorized; no push/deployment. Do not mark the family goal complete.

## Previous checkpoint — 2026-10-15 (Attach)

PDF commit `8fcdbe8`: Attach now uses Air open rows, complete filenames, sizes and
40/44px actions, explicit read failure/retry, retained byte-scoped selections,
discard/Cancel and immediate undoable changes. Duplicate Unicode names have
separate identities. Nested trees, unique sorted keys, standard AF/annotation
cleanup, shared streams and physical removal of unshared bytes are tested.
Malformed trees and unsupported surviving references fail without changing the PDF.
Shared busy focus now returns to the initiating control or surviving Attach action;
closed dialogs keep their Export fallback. Pending privacy marks are protected.

400 units in 40 files, 16 production smoke + seven extended + focused Attach and
Bookmarks pass (25 browser suites). All 22 required layouts/themes, 16 empty/read/
failure/retry examples, enlarged text, forced colours/reduced motion and Safari/
Firefox native checks pass, including actual Firefox 200% zoom. Final production
add/remove/Undo reviewed. Check, dead-code, build, design and portability pass.
Evidence: PDF `docs/air/evidence/attachments-2026-10-15.json` and dated validation.

Old panel skins, name-only removal, unused exports and a redundant graph traversal
are removed. No dependencies added; editor 88.34 kB gzip (+0.05), CSS 25.29 kB gzip
(+0.05). Canonical PDF appendix and portable DESIGN are synchronized. Temporary
native tabs are closed, Firefox zoom reset and server 8138 stopped. Preview 8132
contains a synthetic PDF with two attachments and expanded Attach controls.

Next bounded slice: **Crop and Strip furniture interiors**. Their callbacks still
return void before `applyTransform` finishes; review mobile Done/failure retention,
invalid numeric drafts, shared WholeDocPanel/Segmented controls, safe crop geometry
and output/Undo. Keep shared controls with live Signature/Stamp consumers until
migrated. Then remaining tool interiors and shell loading/error/restored-draft
banners. Continue source/dead-code audit and commit only after applicable checks.

Air 1.0.1 remains locked. Full PDF/family migration, physical touch/software keyboards,
real OS IME and assistive speech remain open. Local commits are authorized; no push
or deployment. Do not call the family goal complete.

## Previous checkpoint — 2026-10-15 (Bookmarks)

PDF commit `3163a35`: Bookmarks is implemented and validated with Air fields,
shared nesting menus, keyboard reorder and remove/restore, explicit target
validation, retained drafts, cancellable/owned heading detection and safe contents
insertion. Pending overlays are protected. Applied drafts retire; Cancel discards.
A shared pending-apply bug is fixed: validation failure keeps Done ready for retry,
and concurrent flushes await one operation. No silent target clamping remains.

390 units, all 16 production smoke suites, seven extended suites and focused
Bookmarks/Metadata pass (25 browser suites). All 22 required layouts/themes,
six container-boundary cases, 12 empty/pending/failure states, enlarged text,
forced colours and native Safari/Firefox (actual 200% zoom) reviewed. Check,
build, dead-code, design and portability pass. Evidence is in PDF's dated
validation record and `docs/air/evidence/bookmarks-2026-10-15.json`.

Removed legacy panel skins/cycling controls, unused imports/global row counter,
obsolete target helper and unused outline-node properties. No dependencies added;
editor +1.32 kB gzip, CSS +0.03 kB gzip. Keep live legacy shared controls until their
remaining consumers migrate. The in-app production preview on 8132 is updated,
with the synthetic Air review PDF and expanded Bookmarks controls. Native review
tabs are closed and Firefox zoom restored; temporary server 8138 is stopped.

Next bounded slice: **Attach**. Audit found failed reads masquerading as empty
lists, void asynchronous actions, loss of failed file selections, Unicode display
name/name-tree key mismatches, unsupported nested Kids and duplicate-name identity.
Verify add/remove/retry, retained bytes, safe embedded-stream removal, output and
Undo before committing. Then remaining custom tool interiors and shell loading/
error/draft banners. Use the exhaustive TODO and keep cleanup in each slice.

Air 1.0.1 remains locked. Other products and physical touch/software keyboards,
real OS IME and assistive speech gates remain open. Full PDF/family refresh is
unfinished. Local commits remain authorized; no push or deployment.

## Previous checkpoint — 2026-10-15 (Metadata and date/time)

PDF commit `76b2d42`: the Metadata/date-time slice is implemented and validated. Metadata has Air fields
and an open report, explicit read/retry, byte-scoped drafts, safe failure recovery,
clear/save/undo/Cancel and promised mobile Done. Saving retires the applied draft.
The full calendar/year/hour/minute/AM-PM control uses Air with seven 44px columns,
320px full-width layout, immediate keyboard focus and nested-menu dismissal.

384 units, 16 production smoke suites, seven extended suites and focused acceptance
pass, alongside check/build/dead-code/design/portability. Required layouts/themes,
narrow-calendar breakpoint neighbors, long filenames, error/loading, 200% root text,
Safari and Firefox actual 200% zoom reviewed. No dependency added; date code is
76 lines shorter, the unused old popover skin is gone and modal suspension now
recognises actual Air surfaces. Evidence is in CloakPDF's dated validation record.

Next bounded slice: **Bookmarks and Attach**. Audit already found silent page clamping,
void asynchronous callbacks and failed attachment reads shown as empty lists. Keep
output/undo, nested outlines/contents pages, duplicate filenames, retained retry input,
stale detection and code cleanup in scope. Then remaining tool interiors and shell
loading/error/draft banners. Other products and physical touch/software keyboards,
OS IME and assistive speech remain open. Air 1.0.1 is unchanged. Local commits are
authorized; no push/deployment. Do not mark PDF or the full family complete.

## Previous checkpoint — 2026-10-15 (search and scrub)

PDF commit `fcd913a`: Find & Act and Scrub now use Air throughout their panel interiors. Search retains
query/results/inclusions after failure, cancels safely and ties matches to exact
bytes. Scrub reports failure/retry and selected-category readiness, with explicit
bookmark/form loss and annotation limitations. Mobile Done waits for promised
apply completion; failure keeps the tool open and repeat activation cannot apply
twice. Desktop primary actions consume reported failures.

384 units, all 16 production smoke suites, seven extended suites and two focused
search/privacy suites pass. 44 required layouts, 16 error/busy/long-term states,
200% root text and native Safari/Firefox including actual Firefox 200% zoom reviewed.
Real highlight/box/scrub outputs and undo/retry pass. Required checks, build,
dead-code, provenance and isolated portability pass. Removed 127 unused legacy
CSS lines and stale motion references; no dependency added. Air 1.0.1 is unchanged.

Next bounded slice: **Metadata, Bookmarks and Attach panel interiors**. Continue
checking the remaining tool callbacks that return void before their asynchronous
apply completes, shared controls and shell loading/error/draft banners. Keep source
and output cleanup in each piece. Physical touch/software keyboards, OS IME and
assistive speech remain open; full PDF/family migration is unfinished. Local commits
are authorized; no push or deployment. Product evidence lives in the dated PDF
validation record and `evidence/search-scrub-2026-10-15.json`.

## Previous checkpoint — 2026-10-15 (privacy marks)

Air 1.0.1 remains locked. PDF commit `c0ac5c0` gives Redact and Smart Erase Air choices, search,
colour controls and a shared pending-mark list. Cancelled/stale scans cannot add
boxes to another byte revision. The shared colour picker keeps invalid drafts,
keyboard axes, touch targets and focus; its popup stays reachable during zoom.
No dependency was added. Replaced skins and duplicate lifecycle/list code are gone.

384 units, 16 production smoke suites, seven extended suites and privacy/geometry
integrations pass. The focused privacy suite covers 44 panel/theme states, 22
picker states, enlarged text, failure/cancel/retry, mark undo and real erase output.
Native Safari/Firefox pass, including actual Firefox 200% zoom. Evidence and the
portable PDF appendix are recorded in CloakPDF and the main refresh TODO.

Next bounded slice: **Find & Act and Scrub panel interiors**, including real output
and cleanup. Other interiors, shell loading/error/draft banners and other products
remain pending. Physical touch/software keyboards, OS IME and assistive speech
remain open. Continue one validated piece per local commit; no new design approval
is needed. No push or deployment is authorized.

## Previous checkpoint — 2026-10-14

Air 1.0.1 remains the locked baseline. PDF preview recovery is committed as
`a2935ac`; the separately tested AI preparation-cancellation fix is `cf2cbed`.
Retry keeps valid bytes, forms, page plans, OCR review, marks and undo/redo; missing
pages are named, preview memory is bounded, and obsolete render/encode paths are
removed. 384 units, 28 browser suites, 44 new layout/theme states and native
Safari/Firefox recovery pass, including Firefox 200% zoom. Evidence lives in
CloakPDF's dated validation record and `preview-recovery-2026-10-14.json`.

Next bounded slice: **Redact and Smart Erase panel interiors**, including custom
controls and destructive-output checks. General shell loading/error/draft banners,
other tool interiors and the other products remain tracked in `UX_REFRESH_TODO.md`.
Physical touch/software keyboards, OS IME and assistive speech remain open. Continue
one validated, cleaned-up piece per commit; no new design approval is needed.
No push or deployment has occurred.

## Earlier checkpoints

2026-10-13: the user authorized one final agent review followed by implementation.
The review is complete; **Air 1.0.0 is locked**. Do not restart broad design studies
or ask for another design approval. `DESIGN_FREEZE.md` records the decision.

**AIR-04 is committed as `39c08f9`**: the complete Cloakyard homepage imports the
canonical CSS, with open product rows, system typography/themes, in-flow mobile
navigation, focus-safe anchors, KERR exploration links, principles/footer and a
new social image. Legacy font assets, old cards/pipeline/KERR artwork and competing
CSS are removed. The live Shaders renderer is now a separate lazy production
chunk with a finite 900ms arrival, pointer response and complete static fallback.
The design gallery and overlay demo bundles do not enter production.

The local preview is `http://127.0.0.1:8131/` (production build); the development server on port 8130 was stopped after verification.
Existing reference/product servers are untouched. Evidence is in
`evidence/home-2026-10-13.json` and the dated section of `validation.md`.

Passing: check/type/build, 76 layout/theme/text cases, keyboard/menu/Escape/hash/
back-forward/malformed hash/skip-link/coarse target checks, reduced motion/forced
colours, no-JS links, production local-only requests, 13 remote destinations, native
Safari 27.0.1 and Firefox 157.0.1 checks (including real 200% zoom), all five bundles
and 75 portability assertions. See the entry checkpoint below for subsequent PDF
runtime adoption; IMG, Resume and Drop product UI remains unchanged.

The user subsequently instructed **“commit then continue”** after the two remaining
checks were explicitly reported. This authorizes the current local commit with
those gaps documented. Physical-touch and screen-reader speech/navigation remain
unverified; `validated: false` is retained rather than claiming they passed.
Design lock commits: Cloakyard `ea26823`, PDF `e59bcd5`, IMG `0182ec0`, Resume
`b91e39e`, Drop `f507724`. Homepage implementation: `39c08f9`.

Cloakyard now uses the four real local product marks at a consistent 36px. All
22 size/theme cases pass; KERR remains a text exploration link. Sources and update
rules are in `../brand-assets.md`. The user's subsequent shader activation request is implemented in the homepage
hero. Reference and production share `light-runtime.mjs`; the actual renderer is
lazy, finite and capped. Evidence: `evidence/live-shader-2026-10-13.json` and the
recorded pointer-response GIF. Production payload is 294.3 kB gzip with a 350 kB
build ceiling. Physical battery/thermal acceptance remains open.

**CloakPDF entry is committed as `dc20fe6`**: homepage/search, shared navigation/footer, privacy,
file intake, encrypted-file recovery and PWA notices. Check/dead-code, 355 units,
build, 88 layout cases, dev/production search and routing, six synthetic standalone
workflows, mobile editor smoke and serial responsive-motion checks pass. Native
Safari and Firefox 200% checks pass. The original standalone scanned/guide fixtures
are absent; generated demo fixtures were used explicitly. Physical touch/software
keyboard and screen-reader speech remain open. Full evidence is in CloakPDF's
`docs/air/validation.md`; production preview is `http://127.0.0.1:8132/`.

The first migrated product exposed an isolated portability-fixture bug: the fixture
retained product inventory entries without their source files. The canonical test
now selects its bundled CSS entry only; real repository inventory checks remain
complete. All five bundles pass all 75 assertions. Synchronized fix commits: IMG `d6f4cdb`,
Resume `f361733`, Drop `5d79ab9`; PDF includes it in `dc20fe6`. Fresh IMG checks and
470 tests, Resume checks and 288 tests, and Drop asset/Astro check/build all pass.

CloakPDF utility headers, global error boundary and route loading are committed
as `70e0b70`. Recovery copy failure, retry focus, reload, 132 utility header cases
and 88 recovery/loading cases pass. All six synthetic standalone output workflows
and home-to-editor hand-offs pass again. The later constructor checkpoint below
removes the phone orientation overlay; deeper utility/editor surfaces remain pending.

The reusable light lifecycle and its TypeScript declarations are synchronized in
IMG `a894c1d`, Resume `e22f441` and Drop `bb02e6f`; PDF includes them in `70e0b70`.
All 85 portability assertions and each product's applicable checks pass. This
handoff's Cloakyard commit contains the production shader and recorded evidence.
Temporary audit tabs and emulation are cleared; the existing homepage preview
was refreshed to the live shader. Product editor tabs and preview servers remain.

Next: **CloakPDF remaining utility-specific options/results**, then editor chrome, every
panel, canvas and overlays. Continue IMG → Resume → Drop website →
family comparison using `IMPLEMENTATION_PLAN.md`. No further general design
approval is needed. Shared adapters/corrections return to Cloakyard first. KERR
and native macOS UI remain unchanged. No push or deployment is included.

## Latest bounded implementation — PDF constructors

CloakPDF `aba5643`: Merge and Images to PDF share one Air queue with
natural sorting, preserved manual order, explicit/keyboard moves, persistent Undo,
wrapped names and image previews. Shared action/segment/error/progress controls use
the pinned skins; busy actions retain focus/geometry and guard repeated dispatch.
File intake and queue changes are locked during work; late results cannot download
or open an editor after navigation. Obsolete queue skins, motion and the standalone
orientation gate are removed. A crop tool-switch registration defect found during
regression testing is fixed and covered by the existing editor workflows.

Passing: 112 final layout/theme/text cases, six landscape entries, reordered output
page dimensions, sorting/Undo focus, real held-work lifecycle, native Safari/Firefox
200% shared-component checks, 355 units, all six standalone outputs, desktop/mobile
editor smokes, three-fixture placement/preview, extended interactions, routing/motion, build/dead-code/design and
17 portability assertions. Physical touch/software keyboard and screen-reader
speech remain open. Full evidence: PDF `docs/air/validation.md` and
`docs/air/evidence/constructors-2026-10-13.json`.

This constructor checkpoint was followed by the Extract Images slice below. Preview
remains `http://127.0.0.1:8132/`. No user editor tab was reloaded; no push/deployment.

## Prior bounded implementation — Extract Images (2026-10-14)

CloakPDF `b25ae2c`: image selection/results, shared selected-file identity,
full-resolution PNG/ZIP delivery and complete empty/error/busy/recovery states use
Air. Cancel scan aborts obsolete work and releases PDF.js/canvas resources; replacement
survives late callbacks. Busy downloads guard repeated dispatch, preserve geometry
and focus, retain selection on failure and suppress delivery after navigation.
Unused spinner/file-info styles and references are removed. Canonical tokens and
control skins are unchanged; no sibling runtime change is required.

Passing: 176 DOM size/theme/text cases plus representative reviewed screenshots;
Safari/Firefox actual 200% zoom with real extracted images; keyboard, forced colours,
reduced motion, encrypted/corrupt recovery; PNG resolution, full/partial ZIP
names/counts and sampled byte equality, retry and cancellation lifecycle checks.
355 units, all six standalone production flows, check/type, dead-code, production
build/PWA/139-file limits, design inventory/integrity and 17 PDF portability assertions
pass. Explicit synthetic fixtures substitute for absent original scanned/guide PDFs.
PDF evidence is in `docs/air/validation.md` and `evidence/extract-2026-10-14.json`.
Physical touch/software keyboard, screen-reader speech and loaded-model AskPDF
integration remain open. Inventory `validated` remains false.

This checkpoint was followed by Password below. The active checklist is in
`UX_REFRESH_TODO.md`.
PDF preview 8132 and dev 8122 are running. Earlier home/reference servers were not
restarted or verified during this checkpoint. Own test tabs/emulation were cleaned
up; no user tab was reloaded. No push or deployment.

## Previous bounded implementation — Password (2026-10-14)

CloakPDF `5770f7b` completes the Password option/result slice: single-contour Air
fields, inset visibility focus, explicit permissions, detection/corrupt recovery,
one wrong-password error and truthful completion. Busy work preserves drafts,
blocks duplicate dispatch and prevents late output after leaving. Cancelled
security detection cannot replace a newer file. A corrected mismatch clears while
typing; the old input/disclosure/mono/tint code is removed.

Passing: 264 state/size/theme/text geometry observations and 44 final icon geometry
rechecks, reviewed representative screenshots, native Safari/Firefox 200% zoom,
forced colours and reduced motion. Production feature tests verify permission bits,
AES-256, source-stream equality through protection/unlocking, wrong/empty-password
handling, editor handoff and cancellation/replacement. Check/dead-code, 355 units,
all six standalone flows, build/PWA/135-asset limits, inventory, design integrity,
17 portability assertions and canonical synchronization pass. PDF evidence:
`docs/air/validation.md` and `evidence/password-2026-10-14.json`.

This checkpoint was followed by Digital Signature below. Air 1.0.0 remains
unchanged. Physical touch/software keyboard and screen-reader acceptance stay open;
inventory `validated` stays false. PDF preview 8132 and dev 8122 are running.
Own tabs/zoom/emulation and synthetic download were cleaned up, without reloading
user tabs. No push or deployment.

## Previous bounded implementation — Digital Signature (2026-10-14)

CloakPDF `109baea` adopts Air for certificate import/generation, password visibility,
existing/loaded metadata, optional details and result/recovery. It removes replaced
skins, mono/uppercase/tinted presentation, obsolete imports and redundant async state.
Cancellation terminates the crypto worker; new imports complete before an obsolete
read resolves, without a dangling shared-action guard. File replacement, focus,
error-input retention, duplicate dispatch and late output are covered.

Validation exposed and fixed padded signature parsing and Unicode certificate/CMS
issuer encoding. Generated and imported signatures, certificate chains and empty
passwords pass independent OpenSSL CMS verification plus ByteRange, page count and
exact source-stream checks. All six standalone production workflows pass alongside
359 unit tests, format/lint/type, dead-code, build/PWA/129-asset limits, design checks,
17 isolated-portability assertions and canonical synchronization.

484 geometry observations cover every contract size, both themes and 16/32px text
across eleven states. Representative screenshots, forced colours/reduced motion
and native Safari/Firefox 200% zoom are recorded in the PDF validation/evidence files.
Physical touch/software keyboard and screen-reader acceptance remain open;
`validated` stays false. Own test tabs/emulation/downloads were cleaned up.
No user tab reload, push or deployment.

The Compare slice is now complete; see the latest checkpoint below.

## Saved checkpoints

- Cloakyard `0f32115`: shared motion and portable bundle integrity; `b2fbee4`:
  locally bundled Shaders light study. Current reference is served at
  `http://127.0.0.1:8120/docs/air/components.html` while the existing server runs.
- CloakDrop `4124a5b`: complete website baseline source/visual/functional audit and
  opt-in Air bundle. All 18 production source files reviewed; 19 inventory entries
  include the shared CSS. Evidence records 90 layouts, 24 header journeys,
  370 computed text pairs, 12 text-stress cases and 16 reviewed screenshots.
  Dark skip-link contrast and narrow enlarged-text home/404 layouts fail; the
  source-linked audit tracks these as migration requirements. Astro gates pass.
- The 2026-10-12 Cloakyard landing refinement adds native compact navigation,
  relative landing typography, short-landscape composition and a static family
  mark. The validation record contains 96 layout + 96 text-bound cases, keyboard,
  no-JS, touch emulation, field contours and 12 editor-dialog smoke checks.

- The 2026-10-12 dropdown/motion refinement gives all reference selects a shared
  native custom picker, inset arrow, neutral selected row/blue checkmark and
  viewport-constrained scrolling. The light has a stronger finite 900ms sweep;
  completion settles from 8px/.90 over 240ms. Evidence and remaining browser
  support gates are in the select/motion section of `validation.md`. No product
  migration or sibling commit is included in this checkpoint.

- The component-foundations checkpoint makes main-repo ownership explicit in
  `design/air/README.md`, the portable contract and bundle provenance. Both local
  validators are synchronized. Expanded fields/choices have working validation,
  read-only/disabled/multiline states, mixed checkboxes and native radio segments.
  `design/air/COMPONENTS.md` is the component coverage/next-work map. Production
  adoption and user visual sign-off remain open.

- The compound-fields/action-states checkpoint adds clearable template filtering,
  a bounded numeric unit field with visible retained applied value, and explicit
  busy/success/failure/retry/cancel controls. Shared shells preserve one field
  contour, a 44px clear target and stable translated action dimensions. The
  outcomes are simulated; no product file is processed. Evidence is in the dated
  validation section and `air-03-compound-actions-2026-10-12.json`.

- The floating-controls checkpoint adds settings popovers, named/hoverable
  tooltips, equivalent action/context menus, invalid rename and safe remove/restore
  dialogs. 56 viewport/theme/text configurations cover four surfaces each, with
  keyboard/focus journeys, text-stress traversal and lazy-load recovery. Canonical
  React adapters use unstyled Base UI 1.9.0; their generated local reference module
  and licenses are portable. Product runtime imports remain unchanged.

## Next bounded pieces

1. Finish Export and command-palette interiors, then Ask PDF chat/indexing/citations. AI setup/model dialogs, entry, constructors, shared utility controls,
   landscape handling, policy/encrypted/PWA, utility headers and recovery are implemented.
2. Proceed through PDF editor chrome, every tool panel, overlays and exported
   output checks. Then IMG → Resume → Drop website → full-family comparison.
3. Shared corrections return to Cloakyard first and propagate as a pinned revision.
   Run available required feature/build/design checks before each local commit;
   record physical-device/assistive follow-ups without reporting them as passed.

The commit-all checkpoint is saved: PDF `f960092`, IMG `2a639c4`, Resume `5367f46`
and Drop `9340c6d`; Cloakyard's reference is `340aee8`, followed by the implementation
plan checkpoint. Each repository passed its applicable gates before commit.
Resume's fresh full serial suite passes **288/288 in eight files, 386.58s**, with
zero skips or weakened assertions/timeouts. This supersedes the previous failing
latest-run gate. Historical intermittent failures are not claimed fixed; entry
failure capture now preserves UI state/screenshots before rethrowing. The complete
log is committed in Resume's `docs/air/evidence/precommit-suite-2026-10-12.log`.
All runtime Air adoption and product-specific migration gates remain open.

The task's CloakDrop preview server was stopped and its browser tab closed.
Temporary Air audit tabs/viewport/touch/media/font overrides were restored or
closed. Existing user/reference/editor servers and the user's Air tab remain.

Final base portable checkpoints (2026-10-13): PDF `dea80e8`, IMG `68b0828`, Resume
`4fb514c`, Drop `f44a492`; the Cloakyard commit containing this handoff owns the
canonical change. Contract `c6ec55c0fe59`, CSS `80fb336bb4eb`, collection module
`0bbea11f0a18`. All checks pass; Resume's complete serial gate is 288/288 in
386.12s. Evidence and five reviewed screenshots are in the collection section of
`validation.md`. Next: close the candidate's visual review, then AIR-04.

## Latest bounded implementation — Compare (2026-10-14)

CloakPDF `f1d99d5`: both input regions, persistent file identities, comparison modes,
page/difference controls, thumbnail navigation and recovery now use Air. Different
page sizes retain their geometry. Cancellation closes both PDF.js tasks; partial
failures, replacement and unmount release canvases and every temporary URL. The
shared mobile-editor page stepper adopts Air and drops obsolete size/variant props.

Passing: 366 units, six expanded standalone production workflows, desktop/mobile
editor smoke, format/lint/type/dead-code, build/PWA/128-asset limits, design integrity,
17 isolated portability assertions and canonical sync. 484 layout observations,
representative pixel review, 44px coarse controls, forced colours/reduced motion
and native Safari/Firefox 200% zoom pass. Two proof screenshots are committed;
the larger local set is referenced by the compact evidence record. No dependencies
or shared contract changes. Physical/assistive gates remain open. No push/deploy.

Next: AI setup/model-management components and consent, followed by Ask PDF chat
and then the editor. The user explicitly asked to continue after Compare and keep
the codebase lean: remove replaced code and unused APIs, inspect actual consumers,
run dead-code checks, avoid unnecessary abstractions/dependencies and record bundle
cost per piece. Use the central TODO; do not count setup-only work as full AI migration.

## Latest bounded implementation — AI setup and dialogs (2026-10-14)

PDF `74e32ed` implements setup/tier selection and one complete-bundle loader.
PDF `747aa44` implements the shared Air modal frame, consent/progress/error,
model details/storage actions, tier picker and loaded-model bar. Pointer dialogs
retain focus/inertness through exit; keyboard/reduced motion is immediate. Safari
Tab traversal and trigger return, explicit memory release/reload, cancelled warm
loading, IDB transaction failure and pending tier reset are corrected.

268 layout cases, both themes, enlarged text, coarse targets, forced colours and
native Safari/Firefox 200% zoom reviewed. Required checks, 366 units, real AI
questions/extraction/warm-return/switch/reload, storage failure/retry, modal stacks,
command palette, responsive motion and three-fixture editor features pass. No new
dependencies; 791 net production lines removed. Ask PDF is 596.20/179.08 kB raw/gzip.
Only two proof PNGs and compact evidence/log enter Git. Larger local captures live
in the task's `air-ai-modals` visualization directory; model-picker captures include
private fixture replies and must not be published. No push or deployment.

Next: **Export dialog interior**, then **command palette interior**, followed by
Ask PDF chat/indexing/citations and every remaining editor surface. The user called
out modals explicitly; finish those interiors before returning to chat. Their shared
frame is implemented, not their full migration. Physical-device/assistive speech
acceptance stays open. Preserve the lean-code and validate-before-commit workflow.

## 2026-10-14 — Export interior checkpoint

PDF `5f8ab8c` migrates all six Export formats, PDF modifiers, compression
segments, progress/error/retry and the compact trigger. Native Air choices replace
numbered ledgers and accent strips. Export retains settings and focus on failure;
duplicate work is guarded. Existing processing is not cancellable, so dismissal
is protected with explicit status until settlement. Global document shortcuts
cannot escape a modal; the command palette keeps its toggle shortcut.

320 layout cases pass across all Air sizes, 640/1024px neighbors, light/dark and
16/32px root text. Safari/Firefox native keyboard and actual 200% zoom inspected.
Real outputs cover all formats/modifiers and combinations, exact source/history
preservation, grayscale pixels, form flattening, metadata removal and redaction
across every format. Required checks, 366 units, build/PWA, dead-code and applicable
modal/editor/output suites pass. No dependencies or contract changes. Obsolete
Export styles, helper and imports removed. Compact evidence plus two synthetic
proof PNGs live in PDF's `docs/air/evidence/`; larger captures stay local.

Next bounded slice: **command palette interior** — search, grouped/selected/empty
results, key hints, scrolling and safe handoffs. Then Ask PDF chat/indexing/citations,
followed by remaining editor chrome/canvas/panels. Physical touch/software-keyboard
and assistive speech acceptance remain open. Commit only after the same validation
and cleanup gates; no push or deployment is authorized.

## 2026-10-14 — Command palette checkpoint

PDF `343bc00` completes the next modal interior: Air compound search, neutral
result rows, readable category labels/hints, phone sheet and empty recovery. IME
filtering/confirmation, fresh reopen and focus return across replaced desktop/mobile
triggers are covered. Old numbered/mono/tinted styling and reset effects are removed.
No dependency or portable-contract change. Editor JS decreases 0.19 kB gzip; CSS
adds 0.23 kB gzip. Compact evidence and two synthetic-document screenshots are saved
in PDF's `docs/air/evidence/palette-2026-10-14.json` and adjacent proof files.

192 palette layouts, 366 units, required checks/build/dead-code/portability and real
command/history actions pass. Export outputs (320 layouts), AI states (192 layouts),
modal stack and responsive motion regressions pass. Native Safari/Firefox keyboard
and actual 200% zoom inspected. Physical touch, software keyboard, real OS IME and
assistive speech acceptance remain open; no full-product migration claim.

Next bounded slice: **Ask PDF chat, indexing, citations and recovery**, then remaining
editor chrome/canvas/panels/overlays. Continue removing replaced code, validate real
features and all required sizes/themes before each local commit. No push/deployment.

## 2026-10-19 — Active-work PWA safety checkpoint

PDF `c3d3264` completes the integration gap found during acceptance reconciliation.
The local Workers server started for the 404 checks has been stopped; pre-existing
PDF preview 8132 and dev 8122 were preserved. Native Safari/Firefox review tabs were
closed and Firefox zoom restored. All new evidence uses disposable local content.
This session also committed previews/OG (`02552f1`) and recovery (`82762c4`), with
root checkpoints `c5660e5` and `d67c503` plus this handoff save. No push/deployment.
