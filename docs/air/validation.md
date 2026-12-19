# Air refresh — validation evidence

## Web typography

Air Glass 1.15.3 · 18 December 2026 · [Type contract](../../design/air/contract.md#type) · [Measurements](evidence/air-glass/web-type.csv) · [Validation register](#validation-register)

**The title shares its first line with Close.** The title can wrap while
the button stays beside the first line. In compact windows the title is
18px at normal text size. At 768px wide and 500px tall or larger, use
20px when a touch pointer is available and 22px for pointer-only input.
The system picks the local UI face. The role sizes scale with user text.

[![CloakIMG Export, CloakPDF Export and CloakRésumé Actions at 390px. Each row shows the previous header on the left and the current header on the right.](evidence/air-glass/type-titles.webp)](evidence/air-glass/type-titles.webp)

Read each row from left to right. The previous headers used different
title sizes and offsets. All three now use the same line height, weight
and tracking. In the two-column PDF view, centring the whole heading
added a second offset. The split view and preview now align the first
line with the corner actions. The dismissal target stays 44px. Buttons and
segments use 14px. Help, errors and units use 13px, leaving 12px for
supplementary metadata. Fields use 16px in compact or touch layouts
and 14px on larger pointer-only screens. The one-row PDF toolbar reserves
space for one caption below the icon and remains 64px at normal text size.
The two-row layout allows 44px per target. These sizes apply to the web
interface. Paper, PDF content and image pixels retain their own styles.

The [alignment measurements](evidence/air-glass/type-alignment.csv) use
the vertical centre of the first line box minus the vertical centre of
the button target, in CSS pixels. All 184 rows measured zero offset from Close.
For the touch rows, open **Export → Preview final PDF**. Measure both
Back and Close at 320 × 568, 390 × 844, 667 × 375 and 768 × 1024 in both
appearances at normal and doubled text. All 16 preview rows also measured
zero offset from Back. Back returns to the original export settings.

### Keep short labels intact

[![CloakIMG at 320 by 568 with doubled text. The left view breaks WebP and Download between letters. The right view keeps the full names and stacks the footer.](evidence/air-glass/type-reflow.webp)](evidence/air-glass/type-reflow.webp)

Both views use enlarged type. The left view isolates a layout problem
after the title correction. On the right, each format owns an equal cell
and its selected background. The action row wraps before a word breaks.
The Scan button moves below its explanation. Check the text inside each
control as well as its outside bounds. A button can fit while its label
splits into individual letters.

### Reproduce the audit

| Check                                                 | Coverage                                                                                                                                                                                         |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Type roles](../../scripts/test-air-typography.mjs)   | 15 samples across seven roles in 160 layouts. Checked the system fallback, size, weight, line height and tracking at normal and doubled text, with touch and mouse input in both appearances.    |
| [Dialogs](../../scripts/test-air-dialogs.mjs)         | 168 layouts across the PDF and image exports and the résumé template chooser. Check first-line alignment within 1px, intact short labels, scrolling, dismissal and focus.                        |
| [Editors](../../scripts/test-air-editors.mjs)         | 540 control states across 36 layouts matched the reference at rest, on hover and on focus. The three editors used widths of 320, 390, 844 (landscape), 768, 1280 and 1440px in both appearances. |
| [Docks](../../scripts/test-air-docks.mjs)             | 28 layouts with simulated safe areas, checking 44px targets, single-row height and complete words at 100% and 200% text.                                                                         |
| [Actions](../../scripts/test-air-compact-actions.mjs) | 148 phone and tablet menus. Check the same first line, focus return, motion and static states.                                                                                                   |
| [Family](../../scripts/test-air-family.mjs)           | 840 home and 360 secondary layouts across the seven production builds. The shared public header keeps its wordmark scale.                                                                        |
| [Public links](../../scripts/test-air-links.mjs)      | 2,924 layout and state checks plus 1,070 keyboard checks across 25 routes, including the additional CloakTools pages.                                                                            |
| [Browser zoom](../../scripts/test-air-web-zoom.mjs)   | 100 layouts in Chromium at 200% and 400% across both appearances. Public menus remain keyboard accessible and the three editors keep a label above the focused field.                            |

Run `node scripts/test-air-typography.mjs` with Playwright and Chromium.
Set `AIR_EVIDENCE_DIR` to write the CSV. The 17 reference sizes include
phones, tablets and desktops. The additional 767 × 800, 768 × 499 and
768 × 500 windows straddle the width and height boundaries. The role
test measures the portable stylesheet in isolation.

For integration checks, serve the production builds locally. Set
`AIR_EDITOR_URLS` and `AIR_DIALOG_URLS` to the same three comma-separated
origins in PDF, IMG, Résumé order. Set `AIR_FAMILY_URLS` in the
[family order](#mobile-headers) and `AIR_PDF_FIXTURE` to a local PDF.
Use `AIR_BROWSER=chromium AIR_INSETS=1` for simulated cutouts in dialogs.

The production résumé suite passed all 170 combinations of template,
paper and content. An earlier development run with screenshot capture
timed out entering Classic Sidebar on Letter. The production run kept
the same content and layout assertions.
See [print isolation](#résumé-print-isolation) for the separate output checks.

The browser results leave native font rendering, software keyboards and
spoken labels for [device checks](#physical-device-checks).

## Validation register

**64 of the 334 open web entries closed in this review.** The
[decision log](evidence/air-glass/validation-review-1.15.3.csv) preserves the
tested revision, checked scope and decision for each of the original 334.
The [live register](evidence/air-glass/validation-register.csv) lists the
270 remaining entries in 56 product workflows. Filter by product and
`remaining_check` to run one workflow across the files it covers.
The source paths and evidence paths start at each product root.
A fragment in a validation JSON reference names a key under `groups`.

| Suggested review                            | What to verify before accepting the relevant entries                                                                                          |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Public navigation, reading and recovery     | Enter from a deep link. At enlarged text, open the menu, follow a link, return and recover from an invalid address.                           |
| Shared interface, overlays, installed app   | Review focus order, nested dismissal, safe areas, the software keyboard and a deferred update with an edit in progress.                       |
| Intake and batch, consent and review        | Start, cancel and retry a file or model operation. Check permission text, a late response and recovery without losing the working file.       |
| PDF tools, image tools, writing and preview | Exercise each tool with a representative document, edit and undo, resize, switch input methods and return to the original selection.          |
| PDF output, image output, résumé output     | Save and reopen the real result. Check text, pages, dimensions, chosen format, privacy settings and any excluded editor chrome as applicable. |

Run `node scripts/air-validation-register.mjs --family /path/to/checkouts`
with all seven review branches present. The check resolves evidence paths,
requires recorded states and viewports and detects a stale register. Review
the actual results in each product before changing its `validated` flag.
Use `--write` to refresh the live CSV after an inventory change. Keep the
dated decision log unchanged. A test result never changes an inventory flag.

## Focus across layout changes

Air Glass 1.15.4 · 19 December 2026 · [Header contract](../../design/air/contract.md#mobile-headers) · [Route results](evidence/air-glass/navigation-focus.csv)

**The menu stays closed after the header expands and contracts.** Previously
the browser moved focus to the document when it hid the menu. Switching
back reopened it. This happened on 19 home, privacy and recovery pages.
The two recovery pages with a direct home link have no menu.

Use `watchNavigationFocus` from the portable motion module with the header’s
native disclosure. Keep its cleanup function for unmount. The observer
follows the rendered layout so each app can keep its own breakpoint.

| Before the change in width  | Focus after the change                     |
| --------------------------- | ------------------------------------------ |
| A link in the open menu     | The visible link with the same destination |
| Menu itself                 | The home link                              |
| A wide link that disappears | The closed Menu control                    |
| A link in the footer        | The same footer link                       |

Chromium 156 on Linux passed 46 round trips across 23 routes, including
Install, Support, Source and License in CloakTools. Each route ran at
390 → 1024 → 390px in light appearance with normal motion and at
320 → 1440 → 320px in dark appearance with doubled text and reduced
motion. Each run included Enter, Tab, Space, Escape and a simulated tap.
The direct links in CloakPDF and CloakRésumé recovery also took focus.

[Orca output](evidence/air-glass/orca-navigation.json) records the
screen reader’s generated words for expansion, the first link and Escape
on the seven homepages. Orca 48.1 used Chromium’s accessibility tree in a
private Linux desktop session with automatic page reading off. The test
read the speech log with synthesis disabled. It did not evaluate audio
quality, VoiceOver or TalkBack.

CloakRésumé also passed composition cancellation with Japanese text and
a separate composition committed after a width change. The search kept
focus, filtered to Prism, dismissed without applying and then saved the
chosen template with the original draft, colour and paper size intact.
The starting widths were 390, 768 and 1440px. Chromium supplied the
composition events. A physical keyboard, OS input method and software
keyboard still need [device review](#physical-device-checks).

Run the following commands with the seven built origins in `AIR_FAMILY_URLS`
and a fresh `AIR_EVIDENCE_DIR`. Set `AIR_EDITOR_URLS` to the PDF, image and
résumé origins in that order and `AIR_FAMILY_ROOT` to the checkout directory.
For the last command, start Orca in a separate English-language desktop
session. Set `AIR_ORCA_LOG` to its live, line-buffered debug log. Use a
dedicated test profile and keep raw logs private.

```sh
node scripts/test-air-navigation-focus.mjs
node scripts/test-air-template-composition.mjs
node scripts/test-air-orca-navigation.mjs
```

The [mobile navigation run](../../scripts/test-air-mobile-navigation.mjs)
passed 224 phone layouts across all seven products with simulated safe
areas and touch. The [installed app run](../../scripts/test-air-installed.mjs)
used fresh Linux Chromium profiles. Each of the three PWAs restarted
offline twice. All 24 home layouts and 24 update layouts passed at 390,
820, 1280 and 1440px in both appearances. PDF and image editing deferred
updates and retained work through download. The résumé editor recovered
the saved draft after applying its update. The checks also covered focus
in forced colours.

These checks add evidence for the open workflows. The register still
contains 270 sources in 56 workflows. No device result was inferred.

### Writing across layouts

CloakRésumé keeps unfinished text in the focused field. The résumé,
autosave and logo results continue to use the last committed value.
Escape cancels the candidate. Accepting it updates the draft. Keep the
same editor mounted when a tablet switches between split and wide layouts
so the selected range stays available to the formatting toolbar.

The [60 writing checks](evidence/air-glass/resume-composition.csv) cover
15 fields in 13 sections. The phone and laptop layouts used light mode
at 390×844 and 1280×720. The tablet and desktop used dark mode at
768×1024 and 1440×900. Each row compares the stored value during input,
after cancellation and after reopening a committed edit. Before the fix,
pausing could save the unfinished sequence `u00e9` in the draft.

To repeat the check, start with a disposable draft in Chromium on Linux
using GTK 3 simple input. At the end of each field press Ctrl+Shift+U,
type `00e9` and wait 540 ms, longer than the autosave delay. Check the
stored value, press Escape and check it again after the same delay.
Repeat, accept with Enter and reopen the draft. Only the final edit should
add `é`. Verify that the template, paper size and existing bullets survive.

In Summary, select the new character and apply bold. The same selection
kept focus across 390 → 844, 768 → 1024, 1280 → 720 and 1440 → 900px.
In logo search, entering `c` and composing `o` kept all 80 results until
commit. Completing `code` returned three matches. Clearing restored the
full list and Escape returned focus to the opener at all four widths.

At double text size, the focused line could move below the pane. Scroll
the writing pane only when the active line falls outside it. A second
[selection check](evidence/air-glass/resume-selection.csv) kept the same
range visible through 12 layouts at normal text size and 12 at double
size, including 320×568 and 844×390. Both runs also checked the section
picker, preview and skip link. Browser printing at the four original sizes
kept the sample name and summary without editor controls.

The editor now inserts a temporary measurement element only when a
page split needs it. In one [71-character typing comparison](evidence/air-glass/resume-typing.csv)
at 1440×1000, browser layout passes fell from 355 to 142 in Contact and
from 500 to 286 in Summary. These counts describe the two test runs.
They do not predict input latency on a device.

All nine contact types passed validation and reload checks. A separate
test changed the same contact through all nine types in 4.4 seconds.
The rapid typing test checked the order of all 1,080 keyboard and input
events and kept all 360 characters in 10.1 seconds. Both tests used
the original 15-second deadline.

On a blank draft, all 17 template cards used to render the full
multi-page demonstration résumé. The gallery now uses one short example
for comparison. A draft with any content still uses that content. Opening
the separate demo still creates the full sample. In one paired Chromium
run at 1440×900, the time from launching the browser to choosing Prism
and verifying an empty draft fell from 17.6 to 7.0 seconds. These figures
include startup and automation. The earlier sample was randomly generated.

In the [template library speech check](evidence/air-glass/resume-library-orca.json),
Orca announced search, the single matching template and whether Prism
was selected. Applying the template returned focus to More actions in
compact layouts and to the template button in wide layouts. Escape
restored focus to the opener in all four layouts. That last check
used browser focus because the spoken response varied.

The [case log](evidence/air-glass/resume-browser-checks.csv) covers 500
CloakRésumé checks in 16 files. The first run passed 488. Twelve timed out
during setup, an interaction or teardown. All 12 passed on targeted
reruns after the gallery and test setup changes. The tests still require
the real writing engine, saved edits after reload and anonymous PDF
inspection. No test or hook deadline changed. Durations include setup
and teardown. The results span multiple invocations.

To repeat, build with `pnpm run build`, set `CHROME_PATH` to Chromium and
`CLOAKRESUME_BROWSER_BUILD=production`, then run
`vp test run --no-file-parallelism --reporter=verbose`. The initial run
used Chromium 156 on Linux. Reruns also used its matching Headless Shell.
The PDF inspector uses its own Vite server. On the final build, the
gallery showed all 17 cards with one selection, focus inside the dialog
and no horizontal overflow at 320, 390, 768, 1280 and 1440px in both themes.
Escape left storage empty. Selecting Prism kept the draft blank.

The composition run used XTest key events through the Linux input method. Screen sizes
and touch were simulated. Verify rotation with an open software keyboard,
spoken field names, validation messages and recovery on the
[physical devices](#physical-device-checks).

## Mobile headers

Air Glass 1.15.2 · 18 December 2026 · [Header contract](../../design/air/contract.md#mobile-headers) · [Measurements](evidence/air-glass/mobile-headers.csv)

[![Seven public headers followed by the PDF, image and résumé editors, captured at 390px in light and dark appearances](evidence/air-glass/mobile-headers.webp)](evidence/air-glass/mobile-headers.webp)

At 320px the product name now fits beside the mark at default text size.
When text enlargement leaves less than 17rem of container width, the mark
keeps its full accessible name. Menu opens below the row. Its two lines
meet in a cross at the centre of the existing target. The compact editors
keep their task controls and end with Export and More.

| Surface                                                                         | What remains visible                                        | What the checks cover                                                                                |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Cloakyard, CloakPDF, CloakIMG, CloakRésumé, CloakDrop, CloakRoll and CloakTools | Product identity and one Menu control                       | 42 closed header measurements and tap cycles at 320, 390 and 430px across both appearances           |
| Public pages                                                                    | Existing destinations, keyboard focus and section targets   | 840 home and 360 secondary layouts. The link checks also cover the four additional CloakTools pages. |
| Phone navigation                                                                | The safe area above the row and space around the open links | 224 layouts with simulated insets at 100% and 200% text size, plus 34 navigation motion checks       |
| CloakPDF editor                                                                 | Page navigation                                             | 320, 390, 430, 568 and 768px in both appearances                                                     |
| CloakIMG editor                                                                 | Document name and undo / redo                               | The same five widths and both appearances                                                            |
| CloakRésumé editor                                                              | Preview                                                     | The same five widths and both appearances                                                            |
| Editor action sheets                                                            | The original focus target on dismissal                      | 148 layouts including 74 animated and 12 static round trips                                          |

The 72 measured rows were 64px tall without insets. The 36px mark and
trailing control sat 16px from their respective edges. Export and More
had 44px targets on 48px centres. The tablet checks caught a wider gap in
CloakPDF and a 4px shift of the CloakRésumé mark when its name returned.
The enlarged text check caught excess line height in the public wordmark.
All three measurements now match the contract.

Use [the header test](../../scripts/test-air-mobile-headers.mjs) with
`AIR_FAMILY_URLS` in the order Cloakyard, PDF, Drop, Résumé, Roll, IMG,
Tools. Supply `AIR_PDF_FIXTURE` and `AIR_EVIDENCE_DIR`. The [family](../../scripts/test-air-family.mjs),
[phone inset](../../scripts/test-air-mobile-navigation.mjs),
[menu motion](../../scripts/test-air-menu-motion.mjs) and
[editor](../../scripts/test-air-editors.mjs) checks exercise the built pages.
The isolated editor reference checks the app-coloured Export symbol, neutral
More symbol and both circular faces in default, hover and keyboard focus states.

These results use Chromium and emulated touch input. Repeat on physical
phones and tablets in Safari, Android browsers and installed windows.
Device gestures, screen readers and individual tool workflows remain
separate acceptance checks.

## Web review and remaining checks

18 December 2026 · [Zoom measurements](evidence/air-glass/web-zoom.csv) · [Editor screenshots](evidence/air-glass/web-zoom.webp) · [Physical device checks](#physical-device-checks)

All 401 web sources have a source review. **131 have completed their
applicable validation.** These are file counts. Multiple files can share a
single workflow. Open entries include checks that need devices, assistive
technology or output inspection. An open entry alone does not indicate a defect.

| Web product | Web sources | Open before | Closed this pass | Validated | Still open |
| ----------- | ----------: | ----------: | ---------------: | --------: | ---------: |
| Cloakyard   |          23 |          20 |                9 |        12 |         11 |
| CloakIMG    |         106 |         105 |                4 |         5 |        101 |
| CloakPDF    |         111 |         102 |                6 |        15 |         96 |
| CloakRésumé |         103 |          86 |               30 |        47 |         56 |
| CloakDrop   |          21 |          13 |                9 |        17 |          4 |
| CloakRoll   |          15 |           8 |                6 |        13 |          2 |
| CloakTools  |          22 |           0 |                0 |        22 |          0 |
| **Total**   |     **401** |     **334** |           **64** |   **131** |    **270** |

### Validation decisions for 1.15.3

[Decision log](evidence/air-glass/validation-review-1.15.3.csv) · [Remaining checks](evidence/air-glass/validation-register.csv) · [Public measurements](evidence/air-glass/validation-public.csv) · [Screenshots](evidence/air-glass/validation-public.webp)

The review combined new Chromium runs on Linux with the earlier state and
viewport evidence listed in each product. The checked scope belongs to
the named source only. For example, the PDF font record covers embedding
and the résumé template records cover output. Their editing controls,
the system file dialog and spoken feedback have separate checks.
The 67 previously accepted records kept their status.

- **Public pages.** All seven sites passed 161 checks of home, policy and
  recovery layouts plus seven home fallbacks without scripts. Verified
  text enlargement, forced colours, landscape, keyboard menu traversal,
  Escape and focus return, simulated taps, policy fragments and the 404
  return link. The scroll suite exercised 44 layouts per site. Reviewed the
  screenshots at phone, tablet, laptop and desktop sizes. Drop and Roll
  also loaded the correct mark in each theme. Drop's sample checksum
  disclosure exposed matching hashes and its illustration matched both.
  The phone artwork run covered 14 moving layouts, 30 fallback cases
  and six animation lifecycle journeys.
- **Cloakyard.** Jumping to Web apps left the first logo above its
  button at widths of 320, 390, 430 and 768px. The animation now includes
  the root scroll padding reserved for sticky navigation as well as the
  section margin. The first logo reached its button in both appearances
  at seven widths, including the short window without a sticky header.
  [Review the measurements](evidence/air-glass/directory-anchor.csv) or
  [compare the 390px views](evidence/air-glass/directory-anchor.webp)
  with the original on the left and the correction on the right.
  The directory link suite passed 340 layout and 122 keyboard checks.
- **CloakPDF.** Six standalone tools passed, including real merge, image
  conversion, extraction, comparison, password and independently verified
  digital signature output. The mobile editor applied six tool changes
  and exported Markdown. The font picker showed 14 families and an exported
  PDF contained a Roboto subset. The command palette passed 192 cases.
  The navigation suite verified 176 layouts and 176 tool selections,
  including the “capture chart” shortcut to Copy a figure. See
  `docs/air/evidence/registry-routes-1.15.3.csv` in CloakPDF. A waiting
  service worker exercised 44 deferred-update layouts and two-tab recovery.
- **CloakIMG.** The 26 tools produced 244 panel observations in light and
  dark. The batch run covered 88 states and 22 real ZIPs. Each archive
  contained two distinct JPEGs with the expected names, dimensions and
  CRCs. Six PNG downloads preserved alpha. Unedited RGB matched an
  independent Display P3 round trip and exposure changed the edited pixels.
  Disposable workers exercised 132 notice layouts. See
  `docs/air/evidence/download-checks-1.15.3.csv` in CloakIMG.
- **CloakRésumé.** All 52 representative edits across 13 sections survived
  reload in four layouts. The original bullets, template and paper size
  remained intact. All 17 templates produced standard and compressed PDFs
  on both A4 and Letter. Each of the 34 pairs passed page count, dimensions,
  multilingual text, live links and size checks. The earlier print matrix
  covers pagination, grouping and editor isolation. The update and
  recovery suite passed 384 layouts. For busy-state measurements only,
  the test holds the activation timeout callback until the layout sweep
  finishes, then requires the retry action. The app still uses 15 seconds.
  The separate entry and recovery suite passed 335 layouts and 14 journeys. See
  `docs/air/evidence/section-edits-1.15.3.csv` and
  `docs/air/evidence/application-exports-1.15.3.csv` in CloakRésumé.

All 491 PDF unit cases passed. Of 510 image cases, four timed out
under concurrent load. Rerunning the four affected files with one worker
passed all 87 cases in those files. The résumé checks covered 170 unit
cases and 53 selected browser cases. Two of the browser cases, rapid
typing and jumping to a writing suggestion, passed in isolation after
timing out under load. These reruns kept the original deadlines.

For local reproduction set `AIR_FAMILY_URLS` to seven comma-separated
production preview origins in Yard, PDF, Drop, Résumé, Roll, IMG and Tools
order. Set `AIR_EVIDENCE_DIR` to a fresh directory. Use `CHROME_PATH`
for a system Chromium and `PLAYWRIGHT_MODULE` for an external Playwright
module. Run `node scripts/test-air-public-journeys.mjs`. For scroll checks,
run `node scripts/test-air-landing-reveals.mjs` per product with
`AIR_PRODUCT`, `SITE_URL` and separate output directories. For the artwork
run use `AIR_SMOKE=1 AIR_BROWSER=chromium node scripts/test-air-artwork-browsers.mjs`.
Run `scripts/test-air-links.mjs` on Cloakyard with `AIR_ROUTES=/,/privacy/,/404.html`.
Product runs
and limitations are recorded in `docs/air/evidence/validation-1.15.3.json`
in each repository with reviewed entries.

Keep physical touch, installed keyboard and IME behaviour, VoiceOver,
TalkBack, printed barcode scans and device performance open until measured.
The browser used synthetic files and emulated mobile input. No new AI
model downloads, hardware approval, native release or deployment are
included in these totals.

Run `node scripts/check-air-glass.mjs --family /path/to/checkouts` to
compare the inventories with the [view registry](evidence/air-glass/views.json).
It lists ten extra sources separately. Eight HTML entry, privacy and
recovery files belong to the public route checks. CloakTools also has
two SVG sources, `ActionStudy.astro` and `GlassSamples.astro`, for named
illustrations and hidden material definitions. The three native installer
backgrounds are outside these web counts.

### High zoom and short editors

[![CloakPDF Metadata, CloakIMG Watermark and CloakRésumé Profile at 400% zoom in light and dark. Each field has a visible label. The first two headers pair Cancel with Apply and the third has only Close.](evidence/air-glass/web-zoom.webp)](evidence/air-glass/web-zoom.webp)

At 400% browser zoom the Watermark panel previously had no space to
scroll. The Profile editor allowed 40.6px for a 42px field. The fixed
Metadata heading could obscure its field label. The short layout now
reserves a complete input row before assigning the remaining height to
the preview. CloakIMG keeps Tools in the heading while the dock is
hidden. Each focused field had 30px clear above it and 6–7px below it in
the 320 × 240 desktop viewport. These measurements describe the desktop
zoom test. Keep the touch targets from the [layout rules](../../design/air/glass-web.md#phone-and-tablet-layouts).

Run [the zoom check](../../scripts/test-air-web-zoom.mjs) against local
production builds. Use the [public route test](../../scripts/test-air-glass-surfaces.mjs)
order for `AIR_FAMILY_URLS`. The defaults use localhost ports 8470–8476
for Yard, PDF, Drop, Résumé, Roll, IMG and Tools. Supply `CHROME_PATH`,
`PLAYWRIGHT_MODULE`, `AIR_PDF_FIXTURE` and a fresh `AIR_EVIDENCE_DIR`.
The image fixture is CloakIMG’s `scripts/fixtures/orange.webp`.

- Four disposable Chromium profiles separate light and dark at 200% and
  400%. The script checks the CSS viewport, pixel ratio and visual scale
  to distinguish browser zoom from text enlargement and pinch zoom.
- All 100 page layouts fit without horizontal overflow. Tab reached 392
  links in 92 menus. Escape returned focus to the trigger. The remaining
  eight layouts are PDF and Résumé recovery pages without a menu.
- Twelve editor runs opened Actions, checked return focus, edited a field
  and checked dismissal. PDF and IMG also checked the paired header,
  restored tool access and reached Download and Close in Export.
- The ordinary layout pass covered 200 public layouts, 42 editor layouts
  and 192 simulated keyboard and inset cases. These runs used Chromium.

### Résumé print isolation

Browser Print could include the editor name and writing help alongside
the résumé. Hide the editor controls, remove the preview frame and start
the first page at the paper origin in both compact and wide layouts. Keep
document typography, artwork and paper colours independent of the UI.

The [browser PDF check](evidence/air-glass/browser-print.csv) used the
compact draft with every template on A4 and Letter. All 34 PDFs kept the
expected page counts. Across 68 pages, extracted text contained the sample
name and availability in each file with no editor labels. With print layout
isolated, all 68 compact pages matched the original paper colour values
pixel for pixel in Chromium. The template
suite separately checks 170 combinations of content and paper size. Browser
Print and the in-app PDF exporter have independent acceptance checks.

### Remaining acceptance

Start with the PDF and image editors and the résumé preview. Reconcile
existing feature and browser evidence with the pending rows in each
product’s `docs/air/surfaces.json`. Retest changed behaviour, record
hardware and assistive results in the [device checklist](#physical-device-checks)
and obtain owner verification of exported files, platform behaviour and
release metadata. The web review does not approve a release.

## Air Glass 1.15 on the web

18 December 2026 · [Current web spec](../../design/air/glass-web.md#one-place-to-close) · [Corner measurements](../../design/air/glass-proportions.md#corner-actions) · [Header examples](evidence/air-glass/close-placement.webp)

**1.15.1 header correction.** The primary header action takes the right
slot. Place Cancel × to the left of the title when Apply ✓ is on the right.
A standalone Close stays on the right, including when the primary action
appears below the header. Mirror the whole row for RTL. A labelled footer
keeps Cancel before Apply. This replaces the earlier fixed dismissal slot.

The patch checks used Chromium. CloakIMG and CloakPDF kept the action
order, keyboard sequence and standalone Export dismissal at 390, 820,
1024, 1280 and 1440px in both themes. The [portable gallery](components.html)
kept the same order in 32 combinations of compact and labelled actions,
text size, reading direction and viewport. The [installed study](evidence/air-glass/motion/standalone.mjs)
passed 62 layouts and hit areas. The 100 corner layouts include mirrored
pairs and standalone dismissal with asymmetric safe areas.

The table below records the broader 1.15 review and retains its original
test scope.

| Surface                                                         | Verified on the 1.15 review builds                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Seven public sites](../../scripts/test-air-glass-surfaces.mjs) | 200 layouts across 25 routes, two themes and four sizes from phone through desktop. Checked navigation during scroll and fallback preferences.                                                                                                                                                                                                 |
| [Three editors](../../scripts/test-air-editors.mjs)             | 24 combinations at 390×844, 820×1180, 1280×720 and 1440×900 in light and dark. Checked PDF and IMG Export, Resume Actions and the template library. Measured the target against the usable panel width, excluding the scrollbar.                                                                                                               |
| [Compact menus](../../scripts/test-air-compact-actions.mjs)     | 148 layouts, 74 animated and 12 static round trips. Checked the fixed trailing slot while scrolling and enlarging labels.                                                                                                                                                                                                                      |
| Compact tools                                                   | Eight PDF journeys through download. All 26 IMG tools opened. The project and export dialog audit passed on phone and desktop. Crop & rotate, Watermark and Color picker passed 18 layout and theme combinations including enlarged text. Full PDF and IMG unit runs passed 491 and 510 tests. The two targeted Resume suites passed 51 tests. |
| [Installed web apps](../../scripts/test-air-installed.mjs)      | Two offline restarts per editor and 24 update layouts. Checked the notice inset, forced-colour focus, pending work, draft recovery and explicit reload.                                                                                                                                                                                        |
| [Offline guide](evidence/air-glass/guide/verify.mjs)            | 1,008 checks of 63 illustrated states across 21 families, plus 14 interactive studies. Checked 104 component indexes, 144 study headers, keyboard return, nested Escape, theme and contrast.                                                                                                                                                   |
| [Alpine Lake](evidence/air-glass/experience/verify.mjs)         | 14 viewport sizes in both themes. Verified the update and export edges, resize, tint, draft preservation and JPEG, PNG and WebP downloads.                                                                                                                                                                                                     |
| [Motion](evidence/air-glass/motion/verify.mjs)                  | 100 corner layouts, 168 text reflows, 56 proportion checks and 80 recovery layouts. Tested mirrored headers, asymmetric insets, interrupted actions and reduced motion. The standalone check covered 62 layouts and hit areas.                                                                                                                 |

The [renderer](evidence/air-glass/render.mjs) reads CloakIMG's primary
colour from the web profile. Its export title uses equal space on each
side and wraps before reaching the hit area. The 136 geometry cases are
separate from browser interaction tests. The interactive study also matched
the [pressed colours](evidence/air-glass/press.png) at 1× and 2×.

These checks used Chromium and emulated devices. Physical iPhone and iPad
installation, VoiceOver, Safari and split view still need device review.
The [1.14 ledger](evidence/air-glass/web-1.14.csv) records the earlier
full inventory. This pass retested the shared surfaces and the workflows
above. Native apps and installers use their own platform guidance.

## Air Glass 1.14 on the web

[Product layouts](evidence/air-glass/web-1.14.webp) · [Per-view checks](evidence/air-glass/web-1.14.csv) · [Control contract](../../design/air/contract.md)

These results cover seven local production builds on the web review branches.
The [public route test](../../scripts/test-air-glass-surfaces.mjs) checked
25 pages in both themes at 390 × 844, 768 × 1024, 1280 × 720 and
1440 × 900. All 200 layouts had visible main content and fit the viewport.
The home header was clear at rest, halfway in at 24px and fully in at 244px.
It released the viewport at 844 × 390. Increased contrast and reduced motion
disabled filtering. Separate phone checks covered the menu, safe insets,
skip link and return to the page.

Astro's minifier combined the animation and scroll timeline in a shorthand
that Chromium discarded. Explicit longhands preserve the scroll response
in all seven builds. The optional displacement filter uses an 80-row map
and no capture of documents or artwork. A browser may choose CSS blur.
The scroll test checks the computed filter and opacity, not GPU performance.

The [selector test](../../scripts/test-air-control-states.mjs) measured 84
positions across two to five buttons, tabs and radio choices in both reading
directions. An explicit first grid cell keeps the moving face one choice wide.
It used to span the row and could extend the export dialog past its edge.
The [installed test](../../scripts/test-air-installed.mjs) reopened each of
the three editors offline twice and exercised the update notice in both
themes at four widths. PDF and IMG protect open work. Resume restores a draft.

The [ledger](evidence/air-glass/web-1.14.csv) records the scope of every view.
The registry check now catches missing and out-of-order entries. The screens
use local fixtures. Compact editor checks use an 820px tablet alongside the
768px tablet used for tool reviews.

| Workflow      | Observed coverage                                                                                                                                                                                                                                                                                                     |
| ------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| PDF           | All 22 tool selections in eight layouts preserved the source and history. Three additional search actions opened the expected tool. All six export formats were selected and the PDF proof rendered. All seven utility entry points fit. Six non-AI workflows ran with local files, including signature verification. |
| IMG           | 26 inspectors in both themes at four widths, including 488 measured states. Tested file properties, failed decoding and cancelling model consent. Eight two-file batches produced valid ZIPs.                                                                                                                         |
| Resume        | 208 empty and populated section layouts, 50 library checks including the gallery of 17 templates, and 120 scan states. Eight grayscale PDF downloads had a PDF header.                                                                                                                                                |
| Site examples | Keyboard principle selection, all three filmstrip frames, the checksum disclosure and the sample rule were exercised in both themes at four widths.                                                                                                                                                                   |

The AI checks stop before model download or inference. A successful gallery
layout does not certify the printed output of each template. The public route
test waits for theme-specific images to decode before taking screenshots.

These are Chromium browser checks with emulated viewport, input and media
settings. Repeat on Safari and installed iOS and iPadOS devices with a real
keyboard, VoiceOver, reduced transparency and split view. Native windows,
installers and the operating system updater are outside this web pass.
Historical checks below retain their original scope.

## Product colour on glass

[Export example](../../design/air/glass-web.md#glass-where-surfaces-overlap) · [Web actions](evidence/air-glass/experience/actions.webp)

The [action test](../../scripts/test-air-actions.mjs) inspected a real primary
control on each of seven local builds at 390, 820, 1280 and 1440 CSS pixels,
in light and dark. Across 56 layouts the lowest text contrast against the
computed base fill was 5.51 to 1. At 1280px the test also included hover,
press, focus and hit area stability. The check excludes the decorative edge.
Normal and forced colours both kept the action free of gradients. The desktop preview used all seven
website palettes. The native apps retain Apple’s system colours.

Run `node scripts/test-air-actions.mjs /path/to/checkouts` against sibling
production builds with Playwright and Chromium. Product-specific captures
keep their actual pigment. The separate notice comparison sets a common
action pigment to isolate unintended differences in the panel.

## Alpine Lake export

[Web example](../../design/air/glass-web.md#keep-the-subject-in-view) ·
[Phone](evidence/air-glass/experience/phone.webp) ·
[Landscape](evidence/air-glass/experience/landscape.webp) ·
[Tablet](evidence/air-glass/experience/tablet.webp) ·
[Desktop](evidence/air-glass/experience/desktop.webp)

The standalone example ran in Chromium at the [14 required sizes](../../design/air/contract.md#6-responsive-and-accessibility-contract)
in light and dark. At default text size all 28 layouts fit without scrolling.
The checks measured a minimum 44px hit area, equal format widths, separate
range and switch targets, the uncropped photo’s aspect ratio and alignment of the visible Close circle with
both the corner radius and the file row. Five widths from 320 to 1280px
also passed a horizontal fit check at 200% root text size. Enlarged content
can scroll vertically. The same geometry checks ran during a resize through
thirteen intermediate sizes, including a 480×800 split view, a square window
and both orientations at 820×1180 and 1024×1366. Both menus stayed inside the
viewport. The boat stayed clear of the panel. A shorter window
narrower than 480px keeps the full controls and permits vertical scrolling.

The layout check allowed one backdrop filter where controls overlap the
photo and required a solid face in short landscape. The Chromium example
installs a displacement map after sizing. Moving **Glass tint** from Clear
to Solid removes the filter. Moving it back restores the map without
changing the panel bounds. Setting displacement to zero while keeping
the blur changed the rendered pixels in the desktop check. The other
controls have no backdrop filter.

[Compare the three tint settings](evidence/air-glass/experience/tint.webp)
at 820×1180 and 2× scale. A separate Chromium run at that size disabled
displacement support. The panel used CSS blur and respected reduced
transparency. The disabled tint control yielded focus to Review update.

At 390×844, the test changed product colours, checked keyboard and touch
input, cancelled a swipe, repeated a short off-centre switch drag and
confirmed a longer drag. It checked focus return, settings after a simulated
update, stable panel bounds, reduced motion, solid surfaces, more contrast
and forced colours. JPEG at 1800×1200 and PNG and WebP at 900×600 matched
the displayed file sizes after rounding. A pointer run at 1280×720 checked
release outside the selector, right-to-left format order and switch drag.

Run with Playwright and Chromium. Set `PLAYWRIGHT_MODULE` and `CHROME_PATH`
for external installations. Set `AIR_EVIDENCE_DIR` to save the screenshots.

```sh
node docs/air/evidence/air-glass/experience/build.mjs /tmp/Air-Glass.html
node docs/air/evidence/air-glass/experience/verify.mjs /tmp/Air-Glass.html
```

This exercise covers the offline example. It uses emulated touch. Physical
devices, installed PWAs, other engines and real update delivery remain
separate checks.

## Web updates and sharing

17 December 2026 · Air Glass 1.13.0 for web

[Installed editors](evidence/air-glass/installed/notice.webp) ·
[Update dialog](evidence/air-glass/installed/dialog.webp) ·
[Sharing cards](evidence/air-glass/installed/social.webp)

### When a new version arrives

Keep the editor active. IMG and PDF explain how to save the current work
before reloading. Their blocked button keeps a visible focus ring and neutral
fill. Resume can apply the update once its draft is saved. All three use one
notice with a 44px dismiss target and a 32px face. Its title, action and
dismiss control remain inside the same opaque surface. Resume reserves a
space on its start page for the short cache confirmation.

**App update → Review update** in the offline guide demonstrates a separate
user-initiated modal. Checked the close target, focus, overflow and return
at 320×568, 390×844, 820×1112, 844×390, 1280×800 and 1440×900 in light
and dark at 100% and 200% text. The study uses a local journal example.
No software is installed by the study.

### Installed editor checks

The [installed test](../../scripts/test-air-installed.mjs) used three disposable
Chromium profiles on Linux with production builds on loopback. The test
installed each PWA, stopped its server, closed Chromium and launched the
installed window offline. It then changed only the service worker revision,
checked for a waiting worker and exercised reload protection. A second
offline restart verified recovery.

| Editor | Verified result                                                                                          |
| ------ | -------------------------------------------------------------------------------------------------------- |
| IMG    | Defer with an edit pending. Restore the resize and check a 300×200 download.                             |
| PDF    | Defer while editing metadata. Reopen the source, restore edits and verify the downloaded document title. |
| Resume | Apply an update with a saved draft. Reopen offline and check the saved name.                             |

The run covered 24 opening layouts and 24 notice layouts across 390×844,
820×1112, 1280×800 and 1440×900 in both themes. It also checked forced-colour
focus. These are installed desktop windows at different sizes. The
[physical device checks](#physical-device-checks) remain open.

To repeat the run, build the three editors in sibling directories and keep
CloakPDF’s development dependencies installed. Use Chromium with PWA commands
and Playwright. Set `CHROME_PATH` to the Chromium executable, `PLAYWRIGHT_MODULE`
to a local Playwright installation if needed, and `AIR_EVIDENCE_DIR` to a
scratch directory for captures.

```sh
node scripts/test-air-installed.mjs /path/to/checkouts
node scripts/test-air-notices.mjs
```

### Website cards and Mac installers

The seven local sites passed the [social checks](social-previews.md) on
25 built HTML pages. Each 1200×630 card uses the website’s resting artwork.
The image URLs include the current revision. Third-party caches and live
responses still need release checks.

Air Glass applies to websites and installed web apps. Native Mac dialogs use
Apple’s Liquid Glass guidelines and the standard Sparkle updater. Keep the
[Finder artwork](../../design/air/installer/guidance.md) separate. The three
1520×1140 previews were composed on Linux with Liberation Sans. Re-render with
AppKit and the system font on macOS. Check actual icons, selection and label
clearance in mounted disks at both display scales. This run did not package
a disk, launch native dialogs or change update signing.

## Air Glass in WebKit

17 December 2026 · [Phone widths](evidence/air-glass/webkit/phone.webp) ·
[Tablet widths](evidence/air-glass/webkit/tablet.webp) ·
[Checks by view](evidence/air-glass/webkit/views.csv) ·
[Tab positioning](../../design/air/glass-web.md#keeping-tabs-with-their-panel)

The third tab in the guide could settle almost a pixel off centre. In a 368px
group WebKit moved it 242px across a 242.65625px span. In short landscape
with doubled text it overshot by 0.671875px. The guide now measures the span
once when fitting the tabs, avoiding layout reads on each press. The
180ms slide still reverses in flight and reduced motion still changes instantly.

The guide check found 168 alignment errors in 1,512 illustrations before
the change. All 1,512 passed with the tolerance tightened from 0.6 to 0.05
CSS pixels on both axes. The check used 63 states, six sizes, two themes and
100% and 200% root text. At 390, 820, 1280 and 1440px, 96 further readings
covered all three tabs in both reading directions at 100%, 125%, 160% and
200% text. The largest offset was 0.0078125px. Keyboard selection and
reversal passed at all four widths. The Chromium `--sweep` run passed
5,040 illustrations and all 14 studies without external requests.

### Product and workflow checks

These runs used local production builds, synthetic files and WebKitGTK
2.54.3 on Linux. WebKitWebDriver exercised a desktop pointer and keyboard
in viewports of 320 × 568, 390 × 844, 844 × 390, 820 × 1112, 1280 × 720
and 1440 × 900 CSS pixels. Product checks paired light appearance with
normal motion and dark appearance with reduced motion for the layout
and editor runs. Blank cells in the view log mean that a check did not
run at that size or the page did not have that control.

- **Seven landing pages** passed 84 layout checks. At normal and doubled
  text, the page stayed within the viewport, as did visible header links,
  menu triggers and primary Air buttons. All 28 compact menus returned
  focus on Escape from the first link. Each page reached its footer and
  returned to the top. At 390 and 820px, the heading returned to its
  original size and line breaks after restoring text size.
- **Three editors** passed 24 runs at 390, 820, 1280 and 1440px. IMG
  recovered from a broken PNG. Resume kept the parent dialog open during
  composition and repeated Escape. The wider layouts also checked the
  date, colour and logo pickers and PDF’s N-up list. The first press outside
  a picker dismissed it and a separate press opened Export. Composition
  and repeat events were synthetic. The tested close targets were 44px
  square with a 20px symbol, inside 24px phone or 26px larger corners.
- **Five guide studies** passed 50 runs across both appearances at 320,
  390, 820, 1280 and 1440px. These covered writing, drawing, search,
  permission recovery and deferring an update.
- **Cached reopening** passed on IMG, PDF and Resume. Each production
  service worker activated and controlled its page. After the local server
  began dropping connections, navigating away and back restored the
  heading, worker control and 26px dialog token in the same browser session.
- **Exported content** was captured from each app’s download link at
  1280 × 720 in light appearance with reduced motion. The test intercepted
  the file before the system save dialog. The 900 × 600 WebP retained
  its dimensions with a mean absolute difference of 0.93 per 8-bit RGB
  channel. The unedited four-page Letter PDF matched the source byte for
  byte. The one-page A4 résumé contained only the synthetic profile and
  experience. No editor controls appeared in the rendered files.

The [device checks](#physical-device-checks) remain open. This run covers
the named paths in desktop WebKitGTK. It cannot verify Safari, installed
launch after a restart, native file handling or assistive technology.

## Air Glass web controls

17 December 2026 · [Air 1.12.0](../../design/air/contract.md) · [Workflows](../../design/air/glass-states.md#five-workflows) · [Product tests](../../scripts/test-air-glass-products.mjs)

The directory, three web apps and three Mac sites activate the same web
profile on their review branches. The previous [layer audit](#air-glass-product-layer-audit)
documents the original symptoms. These checks used local builds in Chromium
with generated data. Live services, installed apps and native windows are outside this run.

| Build                | Browser exercise                                                                                                    | Result                                                                                                                              |
| -------------------- | ------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Cloakyard            | Mobile directory at 24 layouts and six fallbacks                                                                    | Caption uses the selected platform. The registry lists Drop RC 5 and Roll public beta on macOS 26+, Tools public beta on 27+.       |
| CloakIMG             | Decode a broken photo. Tab in both directions, try the command shortcut and return.                                 | Only Back to start is available. Focus returns to Browse files.                                                                     |
| CloakResume          | Open the removal confirmation inside Local drafts. Compose text, hold Escape, release, then press again.            | One scrim is visible. Each fresh Escape dismisses one layer. A representative offline notice reserves space above the landing page. |
| CloakResume editor   | Open Years inside the date picker, hold Escape, then press Export. Repeat with logo and colour. Check preview zoom. | The date picker survives the held key. The dismissal press does not export. Zoom remains reachable.                                 |
| CloakPDF             | Open N-up on a generated PDF. Press Export underneath an open list, then press again.                               | The first activation closes the picker. The second opens Export. The modal suite also checks cancellation and unsaved changes.      |
| Drop, Roll and Tools | Build each product site, verify the shared profile and measure the first screen in both themes.                     | No horizontal overflow at the tested widths. The native apps, packages and signing information are untouched.                       |

The seven-build run covers 390 × 844, 820 × 1112, 1280 × 720 and 1440 × 900
in light and dark (56 page checks). Small layouts use touch emulation.
The two larger layouts use mouse in light mode and touch in dark mode.
Dark mode uses reduced motion. The editor date, logo, colour and PDF picker
exercises run on the two larger layouts. The offline banner check injects
the notice markup into the real layout. This run blocks service workers.

The [landing scroll suite](../../scripts/test-air-landing-reveals.mjs)
passed 44 layouts per site across all seven sites. The 308 checks cover
scroll timing, focus, fragment navigation, reduced motion and privacy.
The [control check](../../scripts/test-air-control-states.mjs) passed 32
cases across the two profiles, touch and pointer layouts, light and dark
themes, normal and forced colours and two font sizes.

The [editor checks](../../scripts/test-air-editors.mjs) compared text fields,
export actions and dialog controls with the shared reference in 24 editor
layouts. In the first visual pass, two product dialog wrappers still read
the earlier corner token. The web profile now sets that token directly.
The check measures the panel, Close symbol and target in the rendered app.
[Compare the three phone dialogs in both appearances](evidence/air-glass/app-dialogs.webp).

The [offline guide](../../design/air/glass-states.md) has 63 illustrations and
14 studies. The guide check passed 1,008 illustration cases, all 14 studies
and the no-network check. It exercised the five new studies at 320, 390, 820, 1280 and 1440px,
in both themes at 100% and 200% text. The signature check reads the exported
SVG. Permission and update examples simulate failures locally. The separate
editor study passed 168 text layouts, 100 corner layouts and 56 proportion
checks, plus keyboard, forced colours, live motion changes, resize, nested
dismissal, PNG geometry and 40 recovery layouts each for mouse and touch.

### Repeating the web checks

Use Node 24, Playwright and local production builds. Serve the directory,
IMG, Resume, PDF, Drop, Roll and Tools on seven loopback origins in that
order. In CloakPDF first generate synthetic files with
`python3 scripts/generate-demo-fixtures.py`. Set `AIR_PDF_FIXTURE` to
use another local multipage sample. Set `CHROME_PATH` and `PLAYWRIGHT_MODULE`
for an external browser and module. Set `AIR_EVIDENCE_DIR` to retain captures.

```sh
node scripts/sync-air-design.mjs --bundle --check
node scripts/check-air-glass.mjs --family ..
node scripts/check-air-pwa-manifests.mjs ..
node scripts/test-air-control-states.mjs
export AIR_GLASS_URLS=http://127.0.0.1:8730/,http://127.0.0.1:8731/,http://127.0.0.1:8732/,http://127.0.0.1:8733/,http://127.0.0.1:8734/,http://127.0.0.1:8735/,http://127.0.0.1:8736/
node scripts/test-air-glass-products.mjs ..
```

### Physical device checks

Keep a separate result for each device, OS, browser, build and installed mode.
Record orientation, input, text size, appearance, motion preference, expected
outcome, observed outcome and an anonymised capture for any failure.

- [ ] On iPhone Safari, iPad Safari in split view and Android Chrome, install and reopen the three PWAs. Test offline launch, update deferral, save, restart and draft recovery with real service workers.
- [ ] Rotate while typing in a dialog. Enlarge text, open the software keyboard, dismiss it and return by system gesture. Verify safe areas, focus, scroll position and reachable actions with an external keyboard as well.
- [ ] Repeat the three product handoffs above with VoiceOver and TalkBack. Check the spoken control names, selected state, announcements and one dismissal per gesture.
- [ ] Compare switch reversal, preset cancellation, slider takeover and landing scroll on a real display in normal and reduced motion. Record a performance trace including dropped frames and input delay against that display’s refresh interval.
- [ ] In Safari on macOS, check reduced transparency, increased contrast, keyboard traversal and screen reader order. Save and reopen the PDF, image and résumé through the system file dialog. Compare their content and dimensions with the [WebKitGTK exports](#product-and-workflow-checks).

No physical devices were attached. Record hardware results separately from
the Chromium and WebKitGTK checks.

## Air Glass product headers

Review 62 · 17 December 2026 · [Product navigation](../../design/air/glass-landing.md#product-navigation) ·
[Before and after](evidence/air-glass/landing/navigation-compare.webp) ·
[Six openings](evidence/air-glass/landing/navigation-family.webp) ·
[Three layouts](evidence/air-glass/landing/navigation-layouts.webp) ·
[Scroll and return](evidence/air-glass/landing/navigation.mp4) ·
[Header measurements](evidence/air-glass/landing/navigation.csv)

The earlier capsule grouped both links and the app name inside 400px on
a laptop. The new header uses the same margins as the opening text and
artwork. At 1280px the links are 40px from the sides. At 1440px they
sit 120px in. At 390px the two 44px icon targets sit inside 16px gutters.
The product mark is 36px in every layout. The 64px row leaves the first
heading in place. The comparison uses the earlier build at `439ddf7`.

Run [the header check](evidence/air-glass/landing/verify-header.mjs)
against the [offline study](../../design/air/glass-landing.md#try-the-scroll-study).
The 108 rows cover six products, two appearances and nine windows from
320×568 to 1440×900. Check both accessible names, hit areas, centring
and the switch from icons at 479px to labels at 480px. Check the full
width of the backing and the absence of a corner radius, shadow and
displacement map.

On the 96 sticky visits, backing opacity measured 0, 0.5 and 1 at 0,
24 and 240px of scroll. Returning to the top restored zero. At 568×320
the row left the viewport in all 12 visits. For those rows `sticky` is
zero and the opacity columns report the CSS default for an unpainted
pseudo-element. The film shows two 390×704 visits at double pixel density
with scripted scroll positions sampled at 25 frames per second.

Separately, check CloakResume with a 47px top inset, then with 47px side
insets in landscape. At 320×568, test the second line at 200% root text,
the static backing with reduced motion, and the solid fallback and Tab
focus with forced colours. Repeat the opening, example, selection and
navigation checks. These are offline Chromium 156 checks on Linux with
emulated inputs. Safari, Firefox and installed windows on real devices
still need review. The production sites and Air controls are unchanged.

## Air Glass first screen

Review 61 · 17 December 2026 · [Opening layout](../../design/air/glass-landing.md#the-first-screen) ·
[Watch the six openings](evidence/air-glass/landing/opening.mp4) ·
[Before and after](evidence/air-glass/landing/opening.webp) ·
[Phone comparison](evidence/air-glass/landing/openings.webp) ·
[504 paired measurements](evidence/air-glass/landing/opening.csv)

At 568×320 the Mac requirements on CloakRoll ended 27px below the screen.
The photographs had yet to appear. Both now fit with 18px below the
requirements and 42px below the artwork. At 640×360 the last 14px of
CloakResume’s example button were out of view. Both actions now sit on
one row with 75px below them. At 768×580 the bottom of the CloakPDF
folder frame moved from 134px below the viewport to 225px inside it.

Across six products, two appearances and 42 window and input combinations,
the earlier layout put part of an action below the screen in 14 cases,
the copy block in 36 and the artwork frame in 212. These sets overlap.
The revised layout kept all three in view in every case. The smallest
bottom clearances were 34px for the actions, 14px for the whole copy
block including requirements and 13px for the artwork. The smallest
gap between the copy and the 4∶3 frame was 16px.

**Reproduce the comparison.** Run [the opening check](evidence/air-glass/landing/verify-opening.mjs)
against the [full offline study](../../design/air/glass-landing.md#try-the-scroll-study).
Run the same checker with the study built at `febdbbb` and append
`--measure-only`. Pair rows by window, input, appearance and product.
Bottom clearance is the viewport height minus the lower edge of each
box in CSS pixels, rounded down. A negative number indicates clipping.
The artwork measurement excludes the surrounding glow.

- At default text size with reduced motion, resize the open visit across
  35 touch and seven mouse layouts without scrolling. Check two title
  lines, a single action row, horizontal fit and a full illustration.
  Test the centre 1px inside the top and bottom of each 44px target
  and measure the painted faces separately.
- With motion enabled at 1280×800, press both CloakResume actions in
  each appearance. Check the 120ms change in tone and shadow, unchanged
  label, arrow and target bounds, and immediate restoration on release
  outside. Tab to the example and check the 2px outline with 3px clearance.
- Separately inspect CloakResume at 320×568 with forced colours and with
  200% root text. At the larger size both actions remain reachable in
  a vertical stack. Check CloakTools at 844×390 with simulated 47px
  side and 21px bottom insets. Repeat the [396 example jumps](#air-glass-example-framing).

The film samples the opening animations at 25 frames per second and
uses a scripted scroll on the last pair. It illustrates timing and
placement. Measure frame delivery on hardware. These checks used the
offline proposal in Chromium 156 on Linux. Safari, Firefox, physical
touch, installed windows and live Mac requirements still need review.
Production Air controls and product sites are unchanged.

## Air Glass example framing

Review 60 · 17 December 2026 · [Frame the example](../../design/air/glass-landing.md#frame-the-example) ·
[Landscape film](evidence/air-glass/landing/framing.mp4) ·
[CloakRoll and CloakDrop](evidence/air-glass/landing/framing.webp) ·
[CloakResume and CloakIMG](evidence/air-glass/landing/sheets.webp) ·
[396 paired measurements](evidence/air-glass/landing/framing.csv)

**Try the example** used to align the heading. At 740×360 that put the
top of the résumé drawing 14px above the viewport. At 568×320 the
entire movie selector was below the screen. The new target includes
the illustration, explanation, choices and result. The heading still
receives focus. A shallow window can use the width beside the drawing.

The previous visit left part of the example outside the available area
in 150 of 396 checks. In 104 of those cases the selector extended past
the bottom edge. The revised visit kept the whole example visible in
all 396 checks. The smallest measured clearances were 23px at the top,
18px below the example and 16px between the explanation and drawing.

**Reproduce.** Run [the framing check](evidence/air-glass/landing/verify-framing.mjs)
on the [full offline study](../../design/air/glass-landing.md#try-the-scroll-study).
Use the same checker with the file from commit `98e59c1` and append
`--measure-only` for the earlier dimensions. Pair the printed rows by
window, input, appearance and product. The ledger records CSS pixels
rounded down. Top clearance starts below the header when it stays visible.
Bottom clearance ends at the viewport edge. Negative values indicate
clipping. The strip measurement excludes the result below it.

- At default text size with reduced motion, test six products in both
  appearances across 29 touch and four mouse configurations. The window
  sizes span 320×480 to 1440×900. The check activates the jump without
  scrolling a test locator into view and checks focus and horizontal fit.
- With motion enabled, activate the button and check for intermediate
  scroll positions at 320×568, 568×320, 768×580 and 1280×800. After
  scrolling ends, Tab reaches the checked radio. Right Arrow changes
  the selection without moving the page. Repeat the 72 [choice](#air-glass-landing-comparisons)
  and 72 [navigation](#air-glass-navigation) visits.
- Additional checks in both appearances used CloakRoll at 844×390 with
  47px side insets and a 21px bottom inset, plus 568×320 with 200% root
  text. The larger text used a scrolling stack with visible keyboard
  focus. The one-screen measurements apply to default text only.

The 13.88s film uses browser frames from a 568×320 window at double
pixel density with edited scroll timing. Tests used offline Chromium
with emulated input. Safari, Firefox, hardware rotation and installed
phone and tablet windows remain open. Production pages are unchanged.

## Air Glass landing comparisons

Review 59 · 17 December 2026 · [Compare by touch](../../design/air/glass-landing.md#compare-by-touch) ·
[Phone film](evidence/air-glass/landing/compare.mp4) ·
[Six examples](evidence/air-glass/landing/examples.webp) ·
[72 comparisons](evidence/air-glass/landing/choices.csv)

The previous examples used a 44px group with a 38px highlight on every
screen. A choice moved after the click. The new study separates the
visible face from the hit target and lets a visitor try the drawing
before confirming. The print guides now hold their stroke width as the
artwork shrinks. In paired illustrations the quieter file stays visible
at 70% opacity.

| Emulated window       | Input | Group | Face | Hit height |
| --------------------- | ----- | ----: | ---: | ---------: |
| 320×568 and 740×360   | Touch |    36 |   30 |         44 |
| 390×844               | Touch |    40 |   34 |         44 |
| 820×1112              | Touch |    44 |   36 |         44 |
| 1280×800 and 1440×900 | Mouse |    48 |   40 |         48 |

Run the [offline checks](../../design/air/glass-landing.md#try-the-scroll-study)
against the same file. The [choice check](evidence/air-glass/landing/verify-choices.mjs)
prints one row per product, window and appearance. Dimensions are CSS
pixels at default text size. Indices start at zero. Change counts are
cumulative within each visit. Each of the 72 rows recorded one change
on release and still one after a second drag ended outside the group.

- Drag the selected face, cross a gap, reverse into it and release. The
  reflection changes sides. The mark and live result wait for release.
  The face keeps its width. The labels, target rectangles and reader’s
  position stay put. Probe both ends of each target by hit testing.
- Check keyboard focus and the immediate mark with Home or End. In
  CloakRoll also check a fresh tap inside a gap, vertical scroll from
  the strip, pointer cancellation and Escape. Reverse the strip with
  an explicit right-to-left direction and check the glass and Right arrow.
  The build previously inferred direction from language alone.
- Repeat the [navigation checks](#air-glass-navigation), including
  reduced motion and the forced colours, Save Data and memory fixtures.
  Additional CloakRoll checks covered changing the motion preference
  during a drag, increased contrast and a 320px window with 200% root
  text. The selected row, glass and keyboard focus aligned in the stack.

The [three frames](evidence/air-glass/landing/compare.webp) and 14.64s
film use a 390×844 viewport at double pixel density with edited pacing.
This review used offline Chromium 156 with emulated input. It checks
the live region’s text. Actual speech, installed windows, OS gestures,
Safari, Firefox and physical touch remain to be tested. The six
examples use sample content and leave shipping controls unchanged.

## Air Glass navigation

Review 58 · 17 December 2026 · [Moving between apps](../../design/air/glass-landing.md#moving-between-apps) ·
[Phone film](evidence/air-glass/landing/return.mp4) ·
[Screen sizes](evidence/air-glass/landing/routes.webp) ·
[Headers](evidence/air-glass/landing/headers.webp) ·
[72 visits](evidence/air-glass/landing/routes.csv)

The previous study returned focus to the platform heading after a
fragment jump. On a narrow screen this could leave the selected app
several screens away. The connected build now remembers the app link.
Opening a product from its mark selects the same app as its name.

**Repeat the [family check](evidence/air-glass/landing/verify-family.mjs).**
Visit both platforms from their opposite headings, then open all six
apps from a directory with a fragment. Test a browser return, Escape
and both All apps buttons. Check the app link, scroll offset, header
targets, control size, stable choice and cleanup of the two visit
filters. Also run the directory-only verifier to cover motion in both
directions, platform jumps and the static fallback.

The ledger covers both appearances at 390×844, 820×1112, 1280×800
and 1440×900, plus reduced motion in both appearances at 740×360 and
320×568 with 200% root text on the latter. In the 48 normal visits,
record the header rectangle and example heading after the jump in
CSS pixels. The header stayed in place and the heading cleared it.
The return scroll offset matched the departure within one pixel.
The other 24 visits check the in-flow header without recording
geometry. The [film](evidence/air-glass/landing/return.mp4) uses
edited pacing at 25 fps.

**Additional Chromium checks.** With reduced motion, tap each original
mark at its painted centre at 320, 375, 390, 428, 740 and 820px widths.
All 36 taps selected the intended product. Enter CloakRoll through
its shelf mark, change from 390×844 to 820×1112, switch appearance,
enable and clear forced colours, then restore reduced motion. The
lenses cleared and returned. All apps brought the link into view
at the new width. Forward and Back retained the return target.
Arrow keys and Tab reached the stationary marks and caption under
forced colours, Save Data and the 4 GiB memory fixture too.

This was an offline, in-memory Chromium review with emulated input
and viewports. Repeat on physical touch screens and in Safari and
Firefox. Check installed window insets, the platform back gesture
and screen reader navigation. The sample scope and external links
are unchanged from the [connected study](#air-glass-connected-pages).

## Air Glass connected pages

Review 57 · 17 December 2026 · [Direction and build](../../design/air/glass-landing.md#follow-an-app) ·
[Walkthrough](evidence/air-glass/landing/family.mp4) ·
[Phone journey](evidence/air-glass/landing/visit.webp) ·
[All six examples](evidence/air-glass/landing/visits.webp) ·
[Tablet](evidence/air-glass/landing/visit-tablet.webp) ·
[72 visits](evidence/air-glass/landing/visits.csv)

The optional family build combines the directory with the six products’
opening posters and frame sheets from the [revisions below](#air-glass-landing-blueprint).
It shares the original artwork lifecycle and the illustrations and
timelines in [chapters.html](evidence/air-glass/landing/chapters.html).
The product visits are shorter than the reviewed landing pages. The film
uses frames from the prototype at edited pacing. It shows CloakPDF and
CloakRoll, including a change of page order and three moments from one
Live Photo. Use the interactive build to judge how it feels to stop and
reverse.

**Chromium with emulated viewports.** The
[family verifier](evidence/air-glass/landing/verify-family.mjs) follows
the six shelf links in light and dark at 390×844, 820×1112, 1280×800
and 1440×900. It repeats the visits with reduced motion at 740×360
and 320×568, with 200% root text in the narrowest case. The ledger uses
CSS pixels from the top of the viewport to the drawing before and after
**Try the example**. Blank geometry means a reduced-motion interaction
check without a screenshot. The 72 visits
check page width, unique visit IDs, primary link targets, the example
jump, radio targets of at least 44×44 CSS pixels, keyboard changes,
stable control and document dimensions, choice retention, focus and
return position. Measure departure at activation because the shelf ink
can still be rising when it first enters view.

- A vertical touch trace beginning on the first mark scrolled without
  selecting it or leaving it held. Tapping the mark and the stationary
  caption entered the PDF visit. Escape returned focus to the caption.
- Captured the openings and both example states in the 48 standard
  visits. Checked the original frame sheets reached completion in
  both appearances. At 820px the browser openings stack while the Mac
  openings share a row. The example gets a separate centred drawing.
- A separate mobile pass started at `#visit-pdf`, returned to the
  directory and sampled each drawing before, during and after scroll.
  PDF, Resume, IMG and Tools returned to the starting pose. Drop and
  Roll held the result. Forward reopened Tools. Changing to reduced
  motion retired the running timeline.
- Checked a sample choice with forced colours, Save Data and a reported
  4 GiB of memory. The [directory verifier](evidence/air-glass/landing/verify.mjs)
  still checks both appearances at all six sizes, travel in both
  directions, platform jumps, static links and the no-script fallback.

Chromium policy blocked direct `file:` navigation here. Playwright served
the generated HTML from memory with the network disabled. The studies
made no additional requests. External product, release and source links
were left unopened. This pass does not exercise real file operations,
installed PWAs, hardware gestures, VoiceOver, Safari or Firefox. Check
those separately before rollout. The Mac release copy still needs the
reconciliation described below.

## Air Glass landing blueprint

Review 56 · 17 December 2026 · [Direction](../../design/air/glass-landing.md) ·
[All 56 view pairs](evidence/air-glass/landing/views.csv) ·
[Scroll film](evidence/air-glass/landing/scroll.mp4) ·
[Six frames](evidence/air-glass/landing/story.webp)

The public domains were unreachable from this environment. Built the
seven home routes from isolated copies of the GitHub revisions below.
Each repository’s `main` and `dev` tips agreed at capture. The Mac rows
cover `apps/site`. These are local production builds, with no assertion
about the revision currently deployed. The [earlier component study](#air-glass-landing-page)
remains a separate test of selection and keyboard interaction.

| Landing route                                                                                                     | Revision  | Reveal blocks | Positions sampled | Current behaviour to preserve                                 |
| ----------------------------------------------------------------------------------------------------------------- | --------- | ------------: | ----------------: | ------------------------------------------------------------- |
| [Cloakyard](https://github.com/cloakyard/cloakyard/tree/5e11b15243e332696faa7cc5f0e900ab2bea05da/src)             | `5e11b15` |            11 |               136 | Moving marks, directory ink, KERR, folio and closing assembly |
| [CloakPDF](https://github.com/cloakyard/cloakpdf/tree/cc0fbca6b1346ef9d134461e4029c37670f44165/src)               | `cc0fbca` |             4 |                56 | Binding, signature, answer and filing                         |
| [CloakResume](https://github.com/cloakyard/cloakresume/tree/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src)         | `94b7708` |             7 |                56 | Sample career and split outputs                               |
| [CloakIMG](https://github.com/cloakyard/cloakimg/tree/090bd9795bec8a105dace86c1f040c7478296512/src)               | `090bd97` |             8 |                68 | Loupe, manual saturation and print copies                     |
| [CloakDrop](https://github.com/cloakyard/cloakdrop/tree/dbd2c4cd99c15149d3c9c6d84415de55738367c0/apps/site/src)   | `dbd2c4c` |            11 |                90 | Align the receipt and finish the check                        |
| [CloakRoll](https://github.com/cloakyard/cloakroll/tree/c2c2448d86ac02f8852d2c0bdf56b47691896cad/apps/site/src)   | `c2c2448` |            13 |               110 | File the still and motion originals                           |
| [CloakTools](https://github.com/cloakyard/cloaktools/tree/7dd9d7bc6d650bf1bee9878b784aa8aa7709ce1c/apps/site/src) | `7dd9d7b` |            13 |                96 | Resolve each sample action locally                            |

**Current pages.** In Chromium, exercise 390×844 and 820×1112 with
emulated touch, then 1280×800 and 1440×900 with a pointer. Repeat in
light and dark. Sample the top, chapter approaches, end and return for
612 positions. After three animation frames, no visible pending or
entering block had its top past the middle of the window. Changing
to reduced motion cleared every pending reveal. No horizontal overflow
or page exception appeared. Sampling establishes poses and reading
order. It does not measure frame rate or continuous gesture quality.

**Design comparisons.** [Directory](evidence/air-glass/landing/directory.webp) ·
[Browser apps](evidence/air-glass/landing/web.webp) ·
[Mac sites](evidence/air-glass/landing/mac.webp) ·
[Dark phones](evidence/air-glass/landing/phones.webp) ·
[Light tablets](evidence/air-glass/landing/tablets.webp).
Apply the [study styles](evidence/air-glass/landing/scene.css) only to
the rendered builds. Use the [offline build](evidence/air-glass/landing/build.mjs)
for the directory. Capture the six product openings in their settled
state, and the interactive directory with the scroll cue. The current
stills show the reduced-motion state. Test motion separately before
settling. All 56 study views fit their widths. The first pass let the
light extend past the document edge. Clipping at the main content
boundary fixed the excess while leaving the travel layer independent.

The last CSV column lists observed animations in the product pages.
For the directory it records moving copies during descent, after
docking, during reverse and at the top. All eight sequences read
`6>0>6>0`. The receipt and the file pair retired their timelines
on the first completed pass. The film uses sampled browser frames
at an edited pace. Use the interactive study for actual timing.

**Directory regression check.** [Run the verifier](../../design/air/glass-landing.md#try-the-scroll-study)
in both themes at those four sizes plus 740×360 and 320×568 with 200%
text on the latter. At high magnification a wrapped caption moved
the shelves by up to 35px. Reserve the widest and tallest labels
in a shared grid. Focusing the first mark also sent the two farthest
marks into flight too early. When the artwork begins below the fold,
start release at 22% of viewport height from the top instead of 40%.
All six destinations were then reachable in order without a change
in document height. Tab reached the chosen link. Both platform jumps
focused their headings. Back returned to the recorded position,
including when the action started below the fold. Reducing motion
mid-flight cleared the travel layer. Forced colours, 4 GiB memory
and Save Data kept the six links, and the script-free fallback kept
nine product, exploration, source and privacy links.

**Touch and chapters.** In a 390×844 light viewport and an 820×1112
dark viewport at 2× density, direct touch at each mark’s measured
centre chose the right destination. All twelve targets measured at
least 44px in each direction. A swipe outside the handles launched
six marks and the return swipe restored them. In the standalone
[chapter examples](evidence/air-glass/landing/chapters.html), check
the approach, complete drawing and reverse at 320×568, 390×844,
820×1112 and 1280×860. Four drawings reverse and two stay settled.
Reduced motion clears the animation timelines. These examples use
the original drawings with shorter captions for review.

**Before adoption.** Resolve Drop’s RC versus directory Beta label
and the shared macOS 27 copy. Check real Safari, Firefox, iOS and
Android hardware, installed windows, slow loading, live releases,
clipboard and file errors, restore and download flows. These checks
cover the home routes and a design prototype. No editor, app binary,
native UI or production controller changed.

## Air Glass landing page

Review 55 · 17 December 2026 · [Laptop and phone](evidence/air-glass/landing.webp) ·
[Tablet and reading](evidence/air-glass/landing-reading.webp) ·
[Landscape](evidence/air-glass/landing-short.webp) ·
[Motion](evidence/air-glass/landing.mp4) ·
[Design](../../design/air/glass-web.md#finding-an-app)

The old hero linked to the start of the directory. A Mac visitor had
to pass all three browser apps. The study links directly to either
group and offers the other platform at each heading. The shared Mac
caption also said macOS 27 for every app. Preview and listing now use
the same registry field, including 26+ for CloakDrop and CloakRoll.

The [guide checks](evidence/air-glass/guide/verify-landing.mjs) cover
20 windows in both appearances at 100% and 200% text. The 80 layouts
include the host header. Each selects all six marks and compares the
destinations, sources, status and requirements with the registry.
Sixteen of the [21 families](../../design/air/glass-coverage.md#what-the-guide-demonstrates)
now have working examples. Five have illustrations only.

- At 320px the original hit rectangles overlapped. The revised targets
  measure at least 44px on both axes and remain separate. At enlarged
  text every link fills the same caption bounds. Check the whole target
  when the Mac requirement wraps.
- The first compact Menu covered the brand. The revised header gives
  them opposite ends of the row. At 740 × 360 both platform actions and
  the app preview fit. A wrapped Public beta label previously offset one
  description. The three descriptions, requirements and source rows now
  align at tablet width.
- Touch, arrow keys and Tab reached the selected destination. Escape
  closed Menu or a principle before returning to the guide. Collapsing
  from inside each principle restored focus within one pixel of the
  starting line. Only the summary chevron turned. The second interaction
  pass used forced colours.
- In the standalone file, Skip, both platform fragments, Back, Forward
  and reload reached their targets. Both platform actions fit in the
  first viewport at ten sizes from 320 × 568 through 1920 × 1080,
  including 536 × 320. At 390 × 844 with JavaScript disabled the directory,
  Mac link and Privacy disclosure worked in both appearances.
- The recording samples the mark animation every 40ms, pauses on each
  choice, then steps through the scroll to the Mac heading. Use the
  [standalone file](../../design/air/glass-motion.md#try-the-study)
  to judge browser scroll timing.

These checks used offline Chromium with simulated touch. Destinations
were compared as links. Live app launches, native downloads, screen
reader speech, Safari and physical devices remain unverified. The
study covers navigation and reading. It uses static artwork for the
folio and closing mark and leaves the production animation unchanged.

## Air Glass colour picker

Review 54 · 16 December 2026 · [Light and dark](evidence/air-glass/colour.webp) ·
[Landscape](evidence/air-glass/colour-landscape.webp) ·
[Sampling and Undo](evidence/air-glass/colour.mp4) ·
[Design](../../design/air/glass-web.md#choosing-a-colour)

The first short layouts clipped the wheel and left little room for
the slider values. In the 740 × 360 guide, both rails and the hex field
now fit beside the wheel. At 200% text the panel stacks the controls
and scrolls below its heading. The dark solid thumb now stays light
over the darkest part of the brightness rail. A correction beside the
hex label keeps the field in place when both phrases fit.

The [colour checks](evidence/air-glass/guide/verify-colour.mjs) cover
12 window sizes from 320 × 320 to 1600 × 960, light and dark with
Solid selected in dark, 100% and 200% text, inspector and sampler.
The 96 layouts include the guide bar. The [offline guide](../../design/air/glass-states.md#review-the-examples)
now has eight studies. [Fifteen families](../../design/air/glass-coverage.md#what-the-guide-demonstrates)
link to working examples and six have illustrations only.

- A separate canvas decoded the same 1800 × 1200 image. The sampler
  matched the centre, the point after moving ten pixels up and one
  right, and all four corners. The current sample survived rotation.
  Escape during a drag restored the previous point. Cancel restored
  focus to Sample image. Forced colours suppressed the fade.
- A partial hex entry kept the last valid swatch. A valid replacement,
  Undo and Redo kept opacity at 10%. Brightness returned from black to
  red. A wheel drag starting at black produced cyan and took one Undo
  to return to black. The hue and saturation ranges worked by keyboard.
- The recording samples the standalone study every 20ms, with 40ms
  steps during drags and pauses for reading. Both appearances sampled
  `#D08C71`. At 63% opacity, entering `#20` left the colour unchanged.
  Two Undo actions restored opacity, then the starting blue.

This is a Chromium check with simulated input. The study samples its
bundled sRGB image. Wide-gamut output, device colour management, screen
reader speech, Safari, physical touch and installed PWAs remain open.
Product curve and level editors need separate checks. Production Air
controls are unchanged.

## Air Glass file intake

Review 53 · 16 December 2026 · [Ready and rejected](evidence/air-glass/intake.webp) ·
[Landscape at 200%](evidence/air-glass/intake-zoom.webp) · [Replacement recording](evidence/air-glass/intake.mp4) ·
[Design](../../design/air/glass-web.md#replacing-an-image)

At 640 × 320 with enlarged text, both Preview and Browse fell outside
the original card. The revised layout gives details more width, keeps
Browse in reach and scrolls the details independently. A rejection
brings the explanation into view without moving keyboard focus.

The [file checks](evidence/air-glass/guide/verify-intake.mjs) run inside
the [offline guide](../../design/air/glass-states.md#review-the-examples).
They cover 12 window sizes from 320 × 320 to 1600 × 960, light and
dark, 100% and 200% text, ready and rejected. The 96 layouts include
the guide header.

- A PNG selected through Browse replaced the sample. An empty selection,
  a PDF named as a JPEG, an undecodable JPEG and an empty file left
  the last valid image and details intact. The same held for a two-file
  drop and an oversized paste. The 12 MB limit belongs to this study.
- The test paused the reader at seven bytes and checked both Stop and
  Escape. It also held a decoded PNG until a newer JPEG had opened.
  Releasing the older result preserved the JPEG’s dimensions and long
  mixed-direction name. Removal returned focus to Browse. Use sample
  restored the lake.
- The preview kept background paste out. Escape and Close both returned
  focus to Preview. A second Escape restored the guide opener. Forced
  colours suppressed the preview fade.
- Dropping on the guide bar left the study open. At 320 × 320, pasting
  a PDF with the scrolling details focused revealed the error and
  preserved both focus and the previous filename.
- The recording samples the 390px standalone study every 20ms with
  pauses for reading. It holds the decoder to show the checking phase.
  The replacement is a JPEG crop of the bundled image.

The [phone comparison](evidence/air-glass/guide-controls.webp) uses the
current guide labels. The offline checks covered all seven studies,
5,040 layouts of the 63 illustrated states, 104 index layouts, 144
study headers and 224 hint layouts. Chromium made no external requests.
[Fourteen families](../../design/air/glass-coverage.md#what-the-guide-demonstrates)
link to a live interaction and seven have illustrations only.

The source inventory matched the 141 recorded views across seven
products. The branch uses Air 1.11.4 and the separate product checkouts
use Air 1.9.1. Comparing those versions directly reported ten differences.
All ten 1.11.4 documents regenerated and passed in isolation. The ten
product documents passed against their own 1.9.1 contract.

These checks use offline Chromium with simulated input. Native chooser
dismissal, physical drag and paste, screen reader speech, Safari and
installed PWAs still need device checks. Production Air is unchanged.

## Air Glass hints and example coverage

Review 52 · 16 December 2026 · [Layers](evidence/air-glass/guide-hints.webp) ·
[Enlarged text](evidence/air-glass/guide-hints-zoom.webp) · [Keyboard sequence](evidence/air-glass/guide-hints.mp4) ·
[Hint design](../../design/air/glass-web.md#hints-for-icon-buttons)

The [coverage table](../../design/air/glass-coverage.md#what-the-guide-demonstrates)
now supplies each family’s study link and task. The build checks the
names against the illustrated families and the study list. Of 21 families,
13 link to a related interaction. Eight have illustrations only. The
seven product inventories still match the 141 recorded views. That
comparison checks source coverage. Product behaviour needs separate tests.

The [offline guide](../../design/air/glass-states.md#review-the-examples)
passed 5,040 illustrated layouts, 104 component index layouts, 144
study headers and all six studies. The [hint checks](evidence/air-glass/guide/verify-hints.mjs)
cover four guide controls and three Layers controls at eight window
sizes, in each appearance at 100% and 200% text, for 224 layouts.

- The hover test advanced a controlled clock to 399ms, then 400ms.
  It held the pointer in the gap and over the hint for 600ms each.
  Leaving early cancelled the pending hint. Escape preserved the
  button’s existing description.
- A single tap opened More. Keyboard focus exposed its hint without a
  delay. Escape hid only the hint. Returning from the menu kept it closed.
  With forced colours, Tab exposed an outlined hint without animation.
- Removing Emblem changed the Undo hint to **Restore Emblem**.
  Undo restored the selection and kept focus on the toolbar button.
  Redo then described the removal. The recording samples the standalone
  study at 20ms intervals with reading pauses. The enlarged comparison
  shows the solid fallback in the embedded study.

These results cover Chromium with simulated input. Safari, physical
touch devices, installed mobile PWAs and screen reader announcements
remain open. Production Air controls are unchanged.

## Air Glass study navigation

Review 51 · 16 December 2026 · [Phone comparison](evidence/air-glass/guide-study.webp) ·
[Tablet](evidence/air-glass/guide-study-tablet.webp) · [Landscape](evidence/air-glass/guide-study-landscape.webp) ·
[Motion](evidence/air-glass/guide-study.mp4) · [Layout rules](../../design/air/glass-web.md#returning-from-a-full-screen-study)

The old study bar hid the title at 640px and below. At 390×844 the
revised bar fits Back and Editor in the same 56px, leaving 788px for
the work. At 320×568 with 200% text, Export recovery wraps to two lines
in 93px. The chevron stays level with the first line.

- The [guide sweep](../../design/air/glass-states.md#review-the-examples)
  passed 5,040 illustrations, 104 index layouts and all six studies
  offline. The 144 header layouts combined nine window sizes, light
  and dark, touch and mouse, 100% and 200% text and both reading
  directions. The mirrored case included a 30px right inset.
- Holding Escape in the picker closed one layer. Separate presses
  returned focus to Format, Export and the original study opener.
  Reversing the fade at 60ms preserved opacity. Immediate reopening
  left one active study. Reduced motion and forced colours skipped
  the fade. The clip samples browser animations at 20ms intervals
  with pauses between actions.
- Increasing text size after a failure could hide the explanation.
  At 320×568, 390×844, 640×320 and 740×360, the revised study showed
  the full message with both documents at 200% text. The check measures
  the text inside the status row. Tabbing to Format revealed the field.
  Back and Retry stayed fixed as the message scrolled into view again.

These checks used Chromium emulation. Safari, installed mobile PWAs,
device gestures and screen reader announcements still need direct review.

## Air Glass state tabs

Review 50 · 16 December 2026 · [Phone comparison](evidence/air-glass/guide-tabs.webp) ·
[Tap and keyboard](evidence/air-glass/guide-marker.webp) ·
[Motion](evidence/air-glass/guide-tabs.mp4) · [Layout rules](../../design/air/glass-web.md#keeping-tabs-with-their-panel)

Open **Segmented choices** in the [offline guide](../../design/air/glass-states.md#review-the-examples).
The earlier layout stacked the tabs whenever the available width fell
below 18rem. It also placed Try editor between the tabs and the preview
when the action wrapped. Compare the top of the artwork at the same
screen size and text setting.

| Window   | Text | Example           | Previous top | Revised top |
| -------- | ---: | ----------------- | -----------: | ----------: |
| 320×568  | 100% | Select            |        331px |       283px |
| 390×844  | 125% | Segmented choices |        434px |       289px |
| 390×844  | 200% | Segmented choices |        790px |       742px |
| 820×1180 | 100% | Segmented choices |        236px |       236px |

At 390px the tabs stay in one row at 125% and stack at 200%.
In the browser sweep, all 5,040 illustrations passed the checks for
equal slots, label clearance and action placement. All 104 component
index layouts and the six working studies also passed offline.

- Use End and Home, then Back and Forward. The old guide could leave
  focus on a tab outside the tab order. The restored tab now owns both
  focus and selection. Resize with Try editor focused, open the study,
  resize again and return. Check that focus follows the action.
- Reverse a tap at 60ms. The new slide begins within 0.6 CSS pixels of
  the interrupted position. Changing component families clears the
  slide immediately. Repeat with reduced motion and forced colours.

The 5.64-second clip samples scripted input in Chromium every 20ms
during each 180ms slide. The two 390×844 captures use 125% text at 2×.
Pauses allow time to read. Device frame rates, Safari and physical
touch and keyboard input remain unverified.

## Air Glass component navigation

Review 49 · 16 December 2026 · [Before and after](evidence/air-glass/guide-index.webp) ·
[Motion in both appearances](evidence/air-glass/guide-index.mp4) ·
[Tablet](evidence/air-glass/guide-index-tablet.webp) · [Desktop](evidence/air-glass/guide-desktop.webp)

At 390×844, opening Components from **Privacy & recovery** used to focus
Search and put the current row 1,115px from the top of the window.
The revised sheet opens on Close. The current row starts at 662px and
ends at 706px. Its position follows the available list height. Rotating
the open sheet to 740×360 leaves the entire row visible. At 200% text,
check the top of **Rich writing** under Search. The remaining space goes
below the last row so the fade clears the lettering.

Run the [guide sweep](../../design/air/glass-states.md#review-the-examples)
offline. Alongside 5,040 illustrations, the navigation checks cover 13
window sizes from 320×320 to 1600×960, light and dark appearances, touch
and pointer input and 100% and 200% text. Across those 104 cases, check
the visible row, field and Clear target. For the modal also check the
first label, centred title and 32px Close face within a 44px target.

- Select part of a query backwards. Switch between the dialog and sidebar
  and back. Keep focus, value, range and selection direction. Holding
  Escape clears one query. A fresh press dismisses the dialog. Enter
  during text composition leaves the list open.
- Dismiss 96ms into the 240ms entry. The first exit frame starts within
  half a CSS pixel of the interrupted position. The panel is inert while
  the native dialog still blocks the page. Check reduced motion during
  the 160ms exit and immediate scrim dismissal in forced colours.

The comparison uses 390×844 Chromium captures at 2×. The clip samples
the guide animations every 20ms with pauses for reading. These are
offline browser checks. Safari, installed apps, physical keyboards on
touch devices, software keyboards and screen readers still need device
review.

## Air Glass appearance

Review 48 · 16 December 2026 · [Before and after](evidence/air-glass/guide-appearance.webp) ·
[Glass and solid](evidence/air-glass/guide-finishes.webp) · [Rendering rules](../../design/air/glass-rendering.md#switching-between-glass-and-solid)

On a light system, choosing dark appearance and solid surfaces in the
guide used to open a light, transparent example. All six examples now
start in the requested appearance. Explicit settings travel with the
study when it opens. Automatic appearance still follows the system.
The guide and the study keep separate controls and documents.

### What to compare

The phone plates use 390×844 Chromium windows at 2× with the same
bundled image. The upper row of the first plate shows Framing checked,
with the mixed parent and one third of the bar filled. The lower row
shows the recovery example with keyboard focus on Close. Compare the
gutter, title, thumbnail and Retry button. Only the exposed top of
the attached sheet catches the light. Detached dialogs keep their rim.

The [guide checks](evidence/air-glass/guide/verify.mjs) compare computed
ink, theme button state, backdrop filters and allocated maps in the
embedded document with the requested settings. They also check the
sheet edge, return focus, selected tab and the size of the example
after changing its finish. The privacy illustration stays opaque
when the rest of the guide switches back to glass.

- Reviewed Image review and Export recovery in both finishes and
  appearances at 320×568, 390×844, 740×360, 820×1180, 1366×900 and
  1600×960. The 48 combinations include narrow portrait and short
  landscape layouts.
- At the same six sizes, kept each of the 63 illustrations open at
  100% and 200% text. Switched from light glass to light solid, dark
  solid, dark glass and back. Across 3,024 changes, the illustrated
  elements and selector buttons retained their exact CSS bounds.
- Refreshed [all 21 families](evidence/air-glass/guide-controls.webp).
  The eight opaque cases pictured used no filters or displacement maps.
  The others used the panel lens or the CSS finish.
- Checked 728 label samples over ten backgrounds and pressed actions
  with the [editor test](evidence/air-glass/motion/verify-material.mjs).
  The lowest contrast was 5.28:1. The [optical checks](evidence/air-glass/motion/verify-optics.mjs)
  preserved the centre of the moving split at 1× and 2× in both themes.
- Repeated the table and layer studies across 160 layouts each,
  including keyboard, touch, cancellation and recovery.

### Density mismatch

In one emulated 2× phone the sandbox reported 1×. Both the displaced
filter and plain CSS blur covered only the top left quarter of Image
review. With matching scales the panel rendered across its full area.
The study now compares the two ratios at launch and uses the opaque
finish for a mismatched instance. Repeated with matching 1×, 2× and
3× scales and the original mismatch. The check concerns these Linux
Chromium examples. Physical iOS, Android and mobile Safari remain open.

## Air Glass control alignment

Review 47 · 16 December 2026 · [All 21 families](evidence/air-glass/guide-controls.webp) ·
[Before and after](evidence/air-glass/guide-comparison.webp) · [Field rules](../../design/air/glass-proportions.md#fields-in-context)

The guide painted the entire 44px touch area of a phone field. The
working editor left part of that area transparent. The guide also
showed Exposure in a full-width text box and lost the moving selection
when three tabs became a column. The revised guide uses the editor’s
field, numeric entry, rail, thumb, selection and marker styles. The
comparison uses 390×844 Chromium captures at 2× density. The board
shows one representative state per family at the same scale.

### Measured fields

The [table study](evidence/air-glass/motion/table.html) uses a full
field for both a column width and a cell value. Measurements include
the focus stroke. The gap starts at the bottom of the caption line
box and ends at the visible top edge of the field.

| Window                 | Input   | Field face | Target height | Caption gap |
| ---------------------- | ------- | ---------: | ------------: | ----------: |
| 320×320 and 536×320    | Touch   |       36px |          44px |         8px |
| 390×844                | Touch   |       38px |          44px |         8px |
| 820×1180               | Touch   |       40px |          44px |         8px |
| 1366×900 and 1600×1000 | Pointer |       40px |          40px |         8px |

The table’s plain heading now has the same padding above and beside
it. Copy fallback associates the instruction with the visible text
area. The [table checks](evidence/air-glass/motion/verify-table.mjs)
open both kinds of entry across 160 layouts and exercise keyboard,
touch, pointer, cancellation, copying and forced colours.

### Review coverage

- The [guide checks](evidence/air-glass/guide/verify.mjs) compare
  63 illustrations across 20 sizes, two appearances and two text
  scales. The 5,040 cases check the active slot, field paint and
  targets, corner curves, named footer actions, marker dimensions,
  thumb position, switch size and the 60% fill. A second pass resized
  open pages and changed theme and text scale between measurements.
- The selector kept the highlight in its slot with horizontal and
  stacked navigation. Keyboard checks included mirrored Left and
  Right, Up and Down in a column, Home, Back, reduced motion and
  forced colours. All six embedded examples opened offline.
- The [editor](evidence/air-glass/motion/verify.mjs) covers 868
  viewport, input and text-size combinations. Its 100 corner checks,
  168 reflow cases and 56 proportion checks include the compact
  controls and enlarged text. The [installed study](evidence/air-glass/motion/standalone.mjs)
  covers 62 layouts with simulated inputs and safe areas.

These results cover the web studies in Linux Chromium. The family
inventory check compares the seven source trees with the existing
141-view ledger. Product interaction tests, physical phones and
tablets, Safari and screen reader review remain separate. Air 1.11.4
and the shipping controls are unchanged.

## Air Glass header alignment

Review 46 · 16 December 2026 · [Previous and revised](evidence/air-glass/header-spacing.webp) ·
[Full phone layouts](evidence/air-glass/header-phone.webp) · [Enlarged text](evidence/air-glass/typography.webp)

The previous circles shared the corner centres but extended past the
body by 8px in Adjust and 10px on the Export sheet. The new [header
rule](../../design/air/glass-proportions.md#corner-actions) uses the
gutter to place each face and derive the exposed corner. Close leads,
the first title line sits level with the symbols and the body supplies
the centre line. Compact Adjust puts Reset beside Preview.

| Window                | Surface                           |          Face inset | Centre from top | Body alignment                                     |
| --------------------- | --------------------------------- | ------------------: | --------------: | -------------------------------------------------- |
| 390×844               | Adjust                            |                16px |            32px | Both ends of the tab strip                         |
| 390×844               | Export                            |                20px |            36px | Thumbnail                                          |
| 536×320               | Export with a 44px left safe area | 50px left, 16px top |            32px | Thumbnail with the full target clear of the cutout |
| 820×1180 and 1280×800 | Export                            |                24px |            40px | Outer edge of the preview column                   |

The comparison uses the same 390×844 browser at 2× density. At normal
text, Adjust grew from 298 to 300px. In the 536×320 safe area test,
the first revision put 2px of the form below the fold. Reducing bottom
padding in the short two-column body restored the full row. The touch
targets remain 48px in compact Adjust and 44px in Export.

- The [corner checks](evidence/air-glass/motion/corners.mjs) passed 100
  layouts. They compare actual body bounds, title centre, first line,
  glyph, face, hit area and curve, including mirrored and asymmetric
  layouts. The [editor](evidence/air-glass/motion/verify.mjs) passed
  168 text cases, 56 control checks and 868 viewport, input and scale
  combinations. Reset kept focus and the draft across compact and wide
  layouts for touch and pointer.
- The [installed study](evidence/air-glass/motion/standalone.mjs) passed
  62 Chromium layouts. The [focus check](evidence/air-glass/motion/verify-focus.mjs)
  checked 200 outlines with 176 captures. The [component guide](#air-glass-component-guide)
  passed all 5,040 illustrations and its six embedded studies.
- The layout check covered 136 cases at 17 sizes. Replaying the pinned
  Glassloom shaders changed the six reference plates showing Export.
  The other nine reproduced byte for byte.

The [iOS comparison](../../design/air/glass-proportions.md#what-we-take-from-ios)
used published copies of Apple’s [Sheets guidance](https://github.com/realmaitreal/Human-Interface-Guidelines/blob/main/Components/Presentation/Sheets.md)
and WWDC25 transcripts for [the design system](https://github.com/akash-sisodia/WWDC-Transcripts-2000-2026/blob/main/wwdc2025/356.en.txt)
and [Landmarks](https://github.com/akash-sisodia/WWDC-Transcripts-2000-2026/blob/main/wwdc2025/323.en.txt).
Direct access to Apple’s site was unavailable. The measurements are
from the web study in Linux Chromium. Physical iOS devices, Safari
and installed mobile apps still need review. Shipping Air is unchanged.

## Air Glass component guide

Review 45 · 16 December 2026 · [Desktop](evidence/air-glass/guide-desktop.webp) ·
[Tablet](evidence/air-glass/guide-tablet.webp) · [Phones](evidence/air-glass/guide-phone.webp)

The [guide](../../design/air/glass-states.md) brings together the
component map, measurements, text roles, motion, ownership, state rules
and review checks. Each of the 21 families has three illustrative frames.
The primary action is blue on glass and uses Air’s action pair on solid
surfaces. Ordinary icons and corner symbols now have distinct size rules.

The [browser check](evidence/air-glass/guide/verify.mjs) loaded the packed
HTML on an intercepted origin in offline Linux Chromium. Direct file
navigation was blocked by the managed browser. No external resource
requests were observed.

- **Illustrations.** The sweep visited 63 frames at 20 sizes, including
  all 14 contract sizes, in both appearances at 100% and 200% text.
  These 5,040 cases check state identity, targets, equal tab widths,
  sheet edges, corner positions and horizontal overflow.
- **Interactions.** At 390px and 1280px, checks exercised search,
  clearing an empty result, keyboard tab changes, Back, theme and
  material switches, reduced motion, forced colours and focus return.
  In the six embedded studies they opened Export, closed recovery,
  checked all items, opened a layer menu, invoked a table divider and
  changed the glass background.
- **Reuse.** All six standalone studies built byte for byte identically
  before and after exposing their packer to the guide. The contract
  check validates the family order, state names and illustration coverage.

The frames are visual references. This review does not establish product
conformance, screen reader behaviour or physical device performance.
Safari, installed mobile apps and device testing remain open. Shipping
Air and native controls are unchanged.

## Air Glass corner actions

Review 44 · 16 December 2026 · [Header comparison](evidence/air-glass/corner-actions.webp) ·
[Press and focus](evidence/air-glass/corner-detail.webp) · [Phone layouts](evidence/air-glass/corner-phone.webp)

The previous 390×844 Adjust panel placed Cancel and Apply 32px and
40px from their respective sides and 30px below the top. At 200% text
they moved down to 79px. Export placed Close 42px from the end on
that phone and 46px on the laptop.

The geometry at this checkpoint, superseded by [review 46](#air-glass-header-alignment),
centres the 32px faces 24px from both edges in Adjust and 26px in
Export. A sheet moves Close inward when a safe inset reaches the target.
The comparison uses the same 390px browser at 2× density. The detail
shows actual 4× captures from a phone and tablet layout.

- The [corner checks](evidence/air-glass/motion/corners.mjs) covered
  100 layouts at 100% and 200% text, including forced colours. They
  checked the centred glyph, paint, native target and space for labels
  in both directions. The sheet checks simulated unequal side insets.
- The [viewport sweep](evidence/air-glass/motion/viewports.mjs) covered
  868 input, size and text combinations. The [installed-window check](evidence/air-glass/motion/standalone.mjs)
  covered 62 Chromium layouts with emulated safe areas and input.
- The [keyboard review](evidence/air-glass/motion/verify-focus.mjs)
  checked 200 outlines, sampling pixels on all four sides in 176 cases.
  Ten pointer comparisons at 390, 820 and 1280px in both themes kept
  target and face geometry fixed on press and restored the resting
  colour and shadow on leave.
- The drawing checks covered 136 Export layouts across 17 sizes. The
  [fixed renderer](evidence/air-glass/render.mjs) replayed all 15 plates
  with its pinned Glassloom shaders. Six illustrating Export changed
  with the header geometry. Nine reproduced byte for byte.

These are Linux Chromium checks. Safari, physical devices and installed
mobile apps still need review. The Air 1.11.4 controls are unchanged.

The sibling checkouts use Air 1.9.1, so the 1.11.4 cross-check reports
ten version differences. All ten files pass against their own 1.9.1
source. Generating them separately from reviews 43 and 44 produced
identical 1.11.4 files. Neither run wrote to a product checkout.

## Air Glass liquid surfaces

Review 43 · 16 December 2026 · [Phone comparison](evidence/air-glass/liquid-phone.webp) ·
[Moving landscape](evidence/air-glass/liquid-pan.mp4) · [Neutral surface](evidence/air-glass/liquid-neutral.webp)

Glassloom `dev` at [`c143c94`](https://github.com/cloakyard/glassloom/tree/c143c9452864bc1eae7c83737bdec02930db3800)
retains the glass and copy shaders from the previous review. The 15
original reference images reproduced byte for byte. [The new finish](../../design/air/glass-rendering.md#one-lens-per-surface)
changes how the web study uses those references. A single lens now spans
each eligible panel. Previously the two panel coats covered 92.4% of
the backdrop. The new panel tints cover 50% in light and 66% in dark
after tone mapping and diffusion. The recording uses a 390×740 viewport
and keeps the panel at 358×298 for all four seconds, with 48 frames per
theme at 24fps. Review 42 appears on the left and review 43 on the right.

### Measured surfaces

[Compare the three renderings](evidence/air-glass/liquid-bench.webp).
The reference applies the same 40% or 58% tool tint to Glassloom Regular.
Each cell reports mean absolute sRGB channel difference from the tinted
reference, first in the outer 4px and then across the centre. The unit is
one level out of 255. These figures describe tools at 180×52 CSS pixels
and 2× scale. The larger panel uses a separate diffusion rule.

| Input         |  Light lens |   Dark lens |    Light CSS |     Dark CSS |
| ------------- | ----------: | ----------: | -----------: | -----------: |
| Curved stripe | 3.55 / 1.44 | 6.02 / 1.53 | 14.16 / 2.32 | 17.17 / 2.43 |
| Sharp split   | 3.36 / 0.98 | 6.62 / 2.00 |  9.71 / 1.11 | 12.97 / 2.29 |
| Neutral grey  | 5.30 / 2.01 | 5.80 / 1.28 |  9.20 / 2.79 |  9.01 / 1.15 |
| Lake          | 3.82 / 1.47 | 5.45 / 1.41 | 13.26 / 2.85 | 12.25 / 2.33 |

The [label check](evidence/air-glass/motion/verify-material.mjs) samples
up to 16×12 pixels beneath each of 18 labels on ten scenes, then samples
pressed Cancel and Apply on white. It repeats with both themes and both
material paths in Linux Chromium 156. The minimum in 728 readings was
5.28:1 under Adjust on green. This is a sampled result. Recheck the
actual background, foreground and interaction in each implementation.

[The editor checks](evidence/air-glass/motion/verify.mjs) measure the
full image before cropping the text region. A pre-render crop erased
part of the backdrop. For example, light Mono on black at 390×844
measured 2.74:1 with that crop and 6.39:1 in the complete image.
The lowest pressed Export sample was 5.16:1. The original opaque button
plate still matches at 1× and 2× with reduced transparency.

The [optical checks](evidence/air-glass/motion/verify-optics.mjs)
exercise the moving split, shared groups, thumb, resize and solid modes.
The layout sweep covers 868 viewport, input and text combinations.
The table and Layers studies each cover 160 layouts. The CSS path was
exercised in Chromium. The new finish still needs verification in Safari,
Firefox, WebKitGTK and installed mobile apps, including frame times
on physical devices. The examples use bundled artwork. Production Air
1.11.4 remains unchanged.

## Air Glass menu fit

Review 42 · 16 December 2026 · [Before and after](evidence/air-glass/command-fit.webp) ·
[Keyboard comparison](evidence/air-glass/command-fit.mp4) · [Split window](evidence/air-glass/command-scroll.webp)

Glassloom `dev` at [`83fa579`](https://github.com/cloakyard/glassloom/tree/83fa57977fc97868a07fbcea7384c2116bd3c670)
fits [row menus](https://github.com/cloakyard/glassloom/blob/83fa57977fc97868a07fbcea7384c2116bd3c670/ports/web/layout.css)
within the dynamic viewport and checks the anchor on a delayed scroll.
The [web proposal](../../design/air/glass-proportions.md#layer-menu-fit)
keeps Air’s 16px minimum edge clearance and fixes the preview and layer
name above the commands. The glass and copy shaders matched review 41.
All 15 reference images reproduced byte for byte.

At 536×320 with 200% text, the earlier 504×116px menu hid the name
when focus reached Remove. The revised 212×277px menu shows the name
and all four commands beside the inspector. At 320×568 the menu fits
above it. At 320×320 the Emblem menu gives the commands a 109px scroll
area below the 51px heading. The full names remain available for
keyboard search and in the accessibility tree.

With simulated safe areas of 44px on each side and 21px below, the
568×320 window leaves a 184px column. The system colour border initially
wrapped the last letter of Lettering onto a second line. An inset
outline preserves the whole name and all four actions. At 536×320
with the same insets the menu moves below Emblem. The focused action
fits inside a single scrolling row.

The [browser checks](evidence/air-glass/motion/verify-layers.mjs) opened
More and all three row menus in 160 layouts in Linux Chromium 156.
The matrix covers 20 window sizes, both themes, mouse and touch, and
100% and 200% text. The checks follow focus through every command.
The replay also covers a scroll during a press, a delayed scroll after
opening, loss of the source row, a replaced identifier and Space within
and outside a search. Typing “To back” initially ran the first move at
the space. The corrected search leaves history untouched.

The 60fps comparison samples the same scripted keys in both studies,
with review 41 above review 42. It does not measure device frame times.
Safari, physical touch and screen reader announcements remain unverified.
Production Air 1.11.4 is unchanged.

## Air Glass layer commands

Review 41 · 16 December 2026 · [Context and selection](evidence/air-glass/commands.webp) ·
[Held release](evidence/air-glass/commands.mp4) · [Landscape zoom](evidence/air-glass/commands-zoom.webp)

Glassloom `dev` at [`533616b`](https://github.com/cloakyard/glassloom/tree/533616b1627e26c1ad52c8ac55abd7e30eba4cf6)
checks that a held row still owns the contact and excludes the reorder
grip. The [web study](../../design/air/glass-motion.md#holding-a-layer)
adopts its 500ms hold and 10px movement allowance. Both shader sources
matched review 40. All 15 reference images reproduced byte for byte.

In the 536×320 landscape window, enlarging text to 200% with the menu
open initially left 192px of its width offscreen. Measuring the menu
again moves its left edge from 224px to 16px. The 504px width now leaves
16px on both sides. At default size all four commands fit beside Layers.

The [browser checks](evidence/air-glass/motion/verify-layers.mjs) opened
More and a row menu in each of 160 layouts in Linux Chromium 156 across
20 viewport sizes, both themes, touch and mouse, and 100% and 200% text.
The replay covered release over Remove, a second contact, paused grip,
disabled moves, independent selection, Undo, Shift+F10, typeahead, Tab,
Escape during entry, outside dismissal and focus after resize.

The recording samples a scripted 390×888 viewport at 60 frames per
second. The circle shows touch location in the recording only. Physical
touch delivery, Safari, screen reader announcements and device frame
times remain unverified. This study does not change production controls.

## Air Glass layer reordering

Review 40 · 16 December 2026 · [Lift and release](evidence/air-glass/reorder.webp) ·
[Recording](evidence/air-glass/reorder.mp4) · [200% text](evidence/air-glass/reorder-zoom.webp)

Glassloom `dev` at [`17acbac`](https://github.com/cloakyard/glassloom/tree/17acbac08bf06cc27a69453a3cbe8842f9a29359)
uses a [dedicated grip](https://github.com/cloakyard/glassloom/blob/17acbac08bf06cc27a69453a3cbe8842f9a29359/docs/integration.md)
for moving a row. Its web port keeps scrolling under a stationary
contact and restores the scroll offset on cancellation. The glass and
copy shaders match review 39. The [Air Glass adaptation](../../design/air/glass-motion.md#dragging-a-layer)
shows the actual row moving within the inspector. The postcard changes
only on release. The study covers one layer at a time.

The [Chromium checks](evidence/air-glass/motion/verify-layers.mjs) passed
160 layouts across 20 window sizes, both themes, touch and mouse, and
100% and 200% text. A 44px grip and an independent 44px eye fit beside
the layer name. At 320×320 and 200% text, the scroll window measured
91px for three 44px rows. Holding 3px from an edge reached the other
end. Escape restored both starting offsets, 0 and 41px.

The replay also covered reversing through the original slot, release
outside, a second contact, a cancelled pointer, a fresh tap, moving
an unselected layer, one-step Undo, reduced motion and forced colours.
The 390×588 recording samples a scripted touch sequence at 60 frames
per second. It illustrates motion and document order. Physical touch,
Safari, screen reader output and device frame times remain unverified.

## Air Glass table widths

Review 39 · 16 December 2026 · [Touch preview and exact entry](evidence/air-glass/table.webp) ·
[Recording](evidence/air-glass/table.mp4) · [Design rule](../../design/air/glass-web.md#resizing-table-columns)

Glassloom `dev` at [`00276c8`](https://github.com/cloakyard/glassloom/tree/00276c8540506cfcd2fa3e2c21447dce17c05ae9)
previews two widths during contact and reports a changed pair once on
release. The [web study](../../design/air/glass-motion.md#moving-a-column-divider)
uses a fictional timetable and a separate exact entry sheet. This is a
display adjustment only. Both shader files matched the reference pin
and all 15 optical plates reproduced byte for byte.

| Default layout | Pier | Arrive | Leave | Grip target |
| -------------- | ---: | -----: | ----: | ----------: |
| 320×568 touch  |  103 |     79 |    80 |       44×44 |
| 390×844 touch  |  138 |     97 |    97 |       44×44 |
| 820×1180 touch |  221 |    138 |   139 |       44×44 |
| 1280×800 mouse |  221 |    138 |   139 |       40×40 |

Measurements are in CSS pixels at default text size. In the 390×588
recording, Pier narrows from 138 to 105, then grows to 156. Leave stays
at 97. The sheet sets Pier to 120. The recording samples scripted input
and sheet motion at 60 frames per second. Selected text uses surface on
accent, giving 5.94:1 in light and 8.92:1 in dark with the Air tokens.

The [browser checks](evidence/air-glass/motion/verify-table.mjs) passed
160 layouts in Linux Chromium 156. They cover 20 window sizes, both
themes, touch and mouse, and 100% and 200% text. The checks exercise
scrolling beneath sticky headers, off-centre drags, a second finger,
cancellation, keyboard limits, invalid drafts through a window resize,
cell corrections and copying with a simulated clipboard and manual fallback.
The study also passed a forced-colour layout check with each input.
On-screen keyboards, Safari and assistive technology announcements
still need checks on physical devices.

## Air Glass layer rows

Review 38 · 16 December 2026 · [Phone comparison](evidence/air-glass/rows.webp) ·
[200% text](evidence/air-glass/rows-zoom.webp) · [Interrupted tap](evidence/air-glass/rows.mp4)

Glassloom `dev` at [`8b115fb`](https://github.com/cloakyard/glassloom/tree/8b115fbf0703c8d7d61d334f7b81f5c3df8fa746)
keeps [row spacing](https://github.com/cloakyard/glassloom/blob/8b115fbf0703c8d7d61d334f7b81f5c3df8fa746/crates/glassloom/src/collection.rs)
stable when the input device changes. Its direct touch path checks the
original action and bounds. The [web adaptation](../../design/air/glass-motion.md#following-an-item-through-an-edit)
keeps the browser's own click and scroll handling. Both shader sources
matched the pin and all 15 reference plates reproduced byte for byte.

| Window in CSS px | Row before | Row after | Panel before | Panel after |
| ---------------- | ---------: | --------: | -----------: | ----------: |
| 320×568 touch    |         48 |        44 |          260 |         248 |
| 390×844 touch    |         48 |        48 |          260 |         260 |
| 820×1180 touch   |         52 |        48 |          292 |         280 |
| 1280×800 pointer |         52 |        44 |          292 |         268 |
| 1600×960 pointer |         52 |        44 |          292 |         268 |

The table measures heights at default text size. At 320×320 with 200%
text, the earlier panel clipped Lettering above Emblem. The new view
fits two complete 44px rows. The visibility button occupies the trailing
44px of each row for its full height. The native radio's label covers
the remaining width, including the preview.

In the 390×615 recording, Emblem starts selected. Hold the eye beside
Lettering, press Up with the keyboard and release. Chromium delivered the
old click to Emblem, hiding it. The revised example keeps both layers
visible and preserves the new order. The blue circle shows the contact.

The [browser checks](evidence/air-glass/motion/verify-layers.mjs) passed
160 layouts at 100% and 200% text, with mouse and touch in both themes.
The touch replay also covered a resize, reversal over a preview, taps
near the eye's upper and lower edges, list scrolling and keyboard focus.
We used Linux Chromium with emulated mobile viewports. Safari, physical
touch hardware and product adoption remain open.

## Air Glass keyboard focus

Review 37 · 16 December 2026 · [Phone comparison](evidence/air-glass/keyboard.png) ·
[Keyboard motion](evidence/air-glass/keyboard.mp4) ·
[Design rule](../../design/air/glass-web.md#keyboard-focus)

Glassloom `dev` at [`d3445a5`](https://github.com/cloakyard/glassloom/tree/d3445a5557946ecc8e1b2acab9dc9bcc4d1055dc)
added a [larger tap area around a button](../../design/air/glass-proportions.md#installed-windows).
The glass shader and copy pass stayed unchanged. All 15 pinned reference
plates reproduced byte for byte in Chromium 156.0.8078.79.

At 320px the previous 2px ring around Vivid left 8px above and below the
30px face and 1px at its ends. It surrounded the full 44px target. The
revised ring leaves 3px on all sides. At 390px the Apply ring measures
46px across a 36px face inside its 48px target. The phone comparison uses
the same artwork and 390 × 844 viewport at 2× in both columns.

The [offline check](evidence/air-glass/motion/verify-focus.mjs) inspected
11 focus positions in Chromium in each appearance. It covered 320 × 568,
390 × 844, 844 × 390, 820 × 1180, 1280 × 800 and 1600 × 960 at default
text size. We repeated 390 × 844 at 200% text and separately in forced
colours. Eight further samples followed Apply across a resize.
All 184 checks kept the target stable during focus and used a single 2px
focus outline at a 3px offset. The 162 ordinary-colour captures showed four
consecutive accent samples at each midpoint at 2×, with one device pixel
of tolerance on the starting position. The 22 forced-colour cases used
the system Highlight colour. We inspected the system borders separately.

Following [Glassloom’s toolbar comparison](https://github.com/cloakyard/glassloom/blob/d3445a5557946ecc8e1b2acab9dc9bcc4d1055dc/evidence/interaction/adaptive-toolbar/focus/README.md),
we sampled Apply after two animation frames and again 300ms later without
refocusing. The ring moved to the header tick at 767px and back to the
footer at 768px. At 320px, touch one pixel inside the top edge activated
Cancel and Apply separately without leaving a keyboard ring.

At 33ms into a keyboard change from Vivid to Warm, the 390px example
put the mark and focus on the same slot while the face still had 22.8px
to travel. The earlier mark crossed the ring. The film samples five
keyboard changes at 60 frames per second, including End and Home.
The study retains the pointer and touch motion on release.

The layout sweep covered 868 viewport, input and text combinations,
100 corner layouts and 62 installed Chromium layouts. The phone and
tablet results use browser emulation. Physical keyboards on mobile
devices, Safari and delivered frame times remain open.

## Air Glass browser finishes

Review 36 · 16 December 2026 · [Matched surfaces](evidence/air-glass/engines.png) ·
[Phone controls](evidence/air-glass/browser-controls.png) ·
[CSS recipe](../../design/air/glass-rendering.md#glass-without-displacement)

Glassloom `dev` at [`aa75b51`](https://github.com/cloakyard/glassloom/tree/aa75b510f447911b256f4d8ac9bdff9f8bc1621f)
retained the [review 35](#air-glass-reflection) glass shader and copy pass.
We used the same four input scenes, fixed Air tint, 180 × 52px geometry
and 2× reference captures. Both browsers accepted `url(#air-lens-0)` on
the [previous controls](https://github.com/cloakyard/cloakyard/tree/1ea1e10bf8c390e904903815294690ed55855184/docs/air/evidence/air-glass/motion).
The colour split remained sharp and texture was visible right under the
labels. The revised controls use a single CSS backing in these engines.

| Engine and appearance     | Rim before | Rim now | Centre before | Centre now |
| ------------------------- | ---------: | ------: | ------------: | ---------: |
| Firefox ESR 153.5.1 light |      45.71 |   10.99 |         19.64 |       1.60 |
| Firefox ESR 153.5.1 dark  |      25.34 |   13.32 |          6.74 |       1.81 |
| WebKitGTK 2.52.6 light    |      45.33 |   11.97 |         19.86 |       1.55 |
| WebKitGTK 2.52.6 dark     |      24.76 |   14.62 |          6.74 |       2.16 |

Values are the mean absolute differences from the reference in 8-bit RGB
levels. Measure the first 4 CSS px separately from the remaining interior.
The [check](evidence/air-glass/motion/verify-finish.mjs) allows fewer than
21 levels at the rim and 5 in the centre per scene for CSS. The split
must still show a red change of 8–50 levels across 1.5 CSS px. Firefox
gave 23 and 16. WebKitGTK gave 44 and 32. The stricter Chromium bend
checks still pass, including the 36 and 17 level reference steps within
five levels.

We captured composited windows in virtual displays on Linux. The headless
Firefox screenshot and WebKit view snapshot omitted backdrop effects,
including a plain CSS blur on the test boundary. Inspect the actual window
when a capture looks unfiltered. The [reproduction steps](../../design/air/glass-rendering.md#reproduce-the-plates)
describe the crop and how to score saved images.

At 390 × 844 and 2×, the Export press changed only the painted button in
both engines and both appearances. The button remained 44px high. In
Chromium with maps blocked, measured label contrast over black and white
was at least 5.26:1 at rest, 4.86:1 during preset travel and 4.79:1 on
held Export. The sweep passed 868 viewport, input and text combinations
and 62 installed layouts. We also inspected the CSS finish in both themes
at 320, 390, 820, 1280 and 1600px in Chromium. Safari, mobile hardware
and delivered frame times remain open.

## Air Glass reflection

Review 35 · 16 December 2026 · [Matched surfaces](evidence/air-glass/reflection.png) ·
[Phone controls](evidence/air-glass/dock.png) ·
[Material and reproduction steps](../../design/air/glass-rendering.md#matching-glassloom-regular)

The [reference renderer](evidence/air-glass/render.mjs) ran the Glassloom
`dev` shader at [`2204cd0`](https://github.com/cloakyard/glassloom/tree/2204cd0c5c601d1f3b1f3bd3e58b33b4077bc91a)
with Air's Regular lighting and fixed 60% light or 68% dark tint. Both
shader hashes matched the pin and all 15 existing plates reproduced byte
for byte. The [browser check](evidence/air-glass/motion/verify-finish.mjs)
placed empty 180 × 52px tools over the same curved stripe, colour split,
grey and lake at 2× in Chromium 156. The [previous study](https://github.com/cloakyard/cloakyard/tree/cbf175811ef1639de68630f2693f5cebf69310e3/docs/air/evidence/air-glass/motion)
used the same inputs and positions.

| Mean absolute difference from the reference, 0–255 | Previous | Refined |
| -------------------------------------------------- | -------: | ------: |
| Light rim                                          |    21.04 |    4.52 |
| Light centre                                       |    19.04 |    0.95 |
| Dark rim                                           |    23.71 |    6.46 |
| Dark centre                                        |     5.67 |    1.43 |

Average the absolute differences across RGB channels and pixel centres
inside the CSS capsule. The first 4 CSS px form the rim. The remaining
pixels form the centre. Exclude the outer shadow and foreground. Each
region improved on every background. The regression check allows fewer
than 10 levels at the rim and 3 in the centre **per scene**. These are
fixture tolerances. They do not measure perceived quality or frame time.

To catch detail loss in a narrow area, sample red 0.75 CSS px either
side of the teal and cream split. The difference was 36 levels in light
and 17 in dark on the reference. The previous browser finish gave 15 and 12. The revised finish gave 34 and 17. The check allows a difference of
five levels from the reference in either theme.

Switching the original page to dark matched a fresh dark capture exactly.
In the [moving split test](evidence/air-glass/motion/verify-optics.mjs),
disabling displacement alone kept the centre identical at 1× and 2× in
both themes. The nine simultaneous lenses stayed within 0.004 mean levels
of the isolated sample. Solid preferences removed the filter and map.

The editor retained the same toolbar heights of 36, 40, 44, 48 and 48px
at widths of 320, 390, 820, 1280 and 1600px. Against black and white,
minimum ink contrast reached 5.53:1 on a resting preset, 5.12:1 on held
Export and 4.92:1 under the moving selection. The 3× phone captures use
the study's 2× map cap. Chromium passed 868 viewport, input and text
combinations, 62 installed layouts and touch replay in both appearances
from 320 × 568 to 1024 × 768. Safari, Firefox, physical touch and
delivered frame times remain unverified.

## Air Glass format picker

Review 34 · 16 December 2026 · [Previous and refined](evidence/air-glass/picker.mp4) ·
[Gesture](../../design/air/glass-motion.md#sliding-through-a-picker) ·
[Material](../../design/air/glass-rendering.md#one-highlight-inside-a-picker)

In [review 33](https://github.com/cloakyard/cloakyard/tree/abdb94557efa78b2dc5fbcaa46a5b107489d3ed5/docs/air/evidence/air-glass/motion),
dragging from JPEG to PNG left JPEG selected and the list open.
A mouse drag could also select the label text. The comparison replays
the same path through WebP and back in both appearances. The dot marks
contact. These are sampled Chromium frames at 390 × 844 and 2×, with
holds for inspection. The 159 frames play at 24 fps.

The [touch replay](evidence/air-glass/motion/touch.mjs) covered 320 × 568,
390 × 844, 768 × 1024 and 1024 × 768 in both themes. The active row
changed as the finger moved. JPEG stayed checked and Quality remained
available until release. A second finger cancelled the preview. An arrow
key took over from WebP without committing a format. At 820 × 1180 a
simulated pen changed target 15ms into the 120ms transition. The highlight
kept its 44px height and its top stayed at 50.38px across that input.

At 200% text a vertical swipe scrolled through all 28px of overflow at
568 × 320 and 2px at 740 × 360. Neither swipe changed the format.
At 390 × 844 we tapped PNG directly over the centre of Download with
normal and reduced motion. The [dialog check](evidence/air-glass/motion/verify.mjs)
guards against the synthetic click that previously stole focus during
development. Focus returned to Format and Tab reached Cancel. The parent
received no click and no download started.

The Chromium sweep passed 868 viewport, input and text combinations,
62 installed layouts and 160 layer cases. Physical touch and pen,
assistive technology, Safari and Firefox remain open.

## Air Glass slider control

Review 33 · 16 December 2026 · [Previous and refined](evidence/air-glass/slider.mp4) ·
[Gesture](../../design/air/glass-motion.md#taking-over-a-slider) ·
[Material](../../design/air/glass-rendering.md#glass-over-a-rail)

In [review 32](https://github.com/cloakyard/cloakyard/tree/34706a02147e466b258bdbcc3325472fd079205c/docs/air/evidence/air-glass/motion)
a mouse press 9px right of centre added 0.2 EV at 390 × 844 and
1280 × 800. The same press now holds zero. Moving a quarter of the rail
ends at 1.0 EV. Previously, releasing a finger after pressing Right
reverted 1.1 EV to 1.0 EV. The keyboard edit now survives release and
cancellation. The comparison pairs Chromium frames at 390 × 844 and 3×,
with holds for inspection. Its 213 frames play at 24 fps. Values come
from the range's accessible text.

The [touch replay](evidence/air-glass/motion/touch.mjs) caught Reset
24ms into its 180ms return from either side. At 320 × 568, 390 × 844,
768 × 1024 and 1024 × 768 in both appearances the centre stayed within
0.1px on pickup. The next movement reached the nearest step. Cancel
restored the original image. Simulated pen drags on Exposure, Contrast,
Saturation, Hue and Quality also preserved the edge grip and recovered on
Escape at 390, 820, 1280 and 1600px wide.

The [material check](evidence/air-glass/motion/feedback.mjs) compared
the held switch and slider body and edge colours. The
[optical check](evidence/air-glass/motion/verify-optics.mjs) captured the
whole thumb at 4×, then sampled a column 4px right of centre. At half
the red-channel difference between the rail and its surroundings,
displacement reduced the visible span from 5 to 3.75 CSS px in light
and from 4.5 to 3.25 in dark. Both use the same 5px rail and the same
0.4px blur. The thumb bounds stayed fixed. The solid preferences kept
the thumb opaque without stretch or displacement.

All 15 optical plates matched the repository byte for byte using
[Glassloom `dev` at `a876f70`](https://github.com/cloakyard/glassloom/tree/a876f7007815ea9579661e6d616e47f48163f652).
These are local Chromium results. Physical touch and stylus, Safari
and Firefox still need separate verification.

## Air Glass switch pickup

Review 32 · 16 December 2026 · [Previous and refined](evidence/air-glass/pickup.mp4) ·
[Gesture](../../design/air/glass-motion.md#picking-up-a-switch) ·
[Material](../../design/air/glass-rendering.md#switch-in-motion)

In [review 31](https://github.com/cloakyard/cloakyard/tree/08eae11ffe9c57465c8ce3fe9c5d2ab2f25cf0ea/docs/air/evidence/air-glass/motion),
starting 8px left of the thumb centre and dragging 7px left moved the
thumb 15px. The track stayed fully blue and release turned Preview off.
The same drag now moves it 7px. At 11px of 18px travel the accent opacity
is 0.611. Release keeps Preview on. The comparison uses Chromium at
390 × 844 and 5× in both themes. The dot marks the pointer. We sampled
and held frames for inspection, with 194 frames at 24 fps.

The [touch replay](evidence/air-glass/motion/touch.mjs) checked both ends,
reversal and cancellation in both themes at 320 × 568, 390 × 844,
768 × 1024 and 1024 × 768. At each stop, the centre and the travel
implied by tint were within 0.1px of each other. A second gesture caught
the thumb 12ms into a tap and cancelled without changing the committed
side. The [feedback check](evidence/air-glass/motion/feedback.mjs) sampled
the 120ms transition. At 16ms the face had 38% opacity and the rim
exceeded 75% opacity. Reversal at 24ms preserved both colours and position.

We also inspected the editor through 1600 × 960 and repeated the
off-centre pull with a mouse. At 390 × 844 the moving body stayed opaque
under emulated reduced motion, reduced transparency, increased contrast
and forced colours. Safari, Firefox and physical touch remain open.

The viewport sweep passed 868 combinations and the installed layout
check passed 62. All 15 optical plates matched the checked-in files byte
for byte with the [Glassloom shaders at `bab90ad`](https://github.com/cloakyard/glassloom/tree/bab90adc3af20c67c78d833ddb0b3c060d1380e1).
The switch motion is confined to the interactive study. We checked the
ten generated Air 1.11.4 documents in isolation. The separate product
checkouts still match their own 1.9.1 contract.

## Air Glass selection in motion

Review 31 · 16 December 2026 · [Previous and refined](evidence/air-glass/scrub.mp4) ·
[Gesture rules](../../design/air/glass-motion.md#between-two-choices) ·
[Moving rim](../../design/air/glass-rendering.md#light-on-a-moving-selection)

In [review 30](https://github.com/cloakyard/cloakyard/tree/20c22917b91650df42a95899dc3d57a72f72d706/docs/air/evidence/air-glass/motion),
moving a finger from Warm into the gap before Cool restored Vivid.
Releasing there discarded the preview. The same contact now keeps Warm.
Approaching from Cool keeps Cool. The recording pairs the same gestures
at 390 × 844 and 2×. Rings indicate contact. The 222 frames play at
24 fps with holds and a slowed release for inspection.

The [touch check](evidence/air-glass/motion/touch.mjs) runs in both themes
at 320 × 568, 390 × 844, 768 × 1024 and 1024 × 768. It pauses the first
release frame and compares the glass and blue mark with their last
positions before release. Both finish under the committed label. The
Light panel stays open until release from Color. A vertical start followed
by horizontal movement leaves the draft intact. This follows the locked
direction in [Glassloom `dev` at `bab90ad`](https://github.com/cloakyard/glassloom/blob/bab90adc3af20c67c78d833ddb0b3c060d1380e1/ports/web/contact.mjs#L18-L71).
The 15 reference images reproduced byte for byte with that revision.

### Contrast during a drag

The [browser check](evidence/air-glass/motion/verify.mjs) places the
lifted glass halfway from Vivid to Warm. Hide the glyphs and sample a
16px-high strip extending 22px outside each label centre. Check the
original ink against every pixel on black and white. The previous dark
finish reached 2.86:1 over white at 390 × 844 even though it passed
at rest. The new side treatment keeps this band above 4.5:1.

| Minimum contrast at 2× | 320 × 568 | 375 × 812 | 390 × 844 | 820 × 1180 |
| ---------------------- | --------: | --------: | --------: | ---------: |
| Light                  |    5.12:1 |    5.12:1 |    5.12:1 |     5.12:1 |
| Dark                   |    5.36:1 |    5.36:1 |    5.36:1 |     5.36:1 |

Also checked fresh taps and clicks on both sides of the midpoint, with
left-to-right and right-to-left layout and a disabled neighbour. Reviewed
light and dark at 320, 390, 820, 1280 and 1600px wide. The isolated
Chromium study passed 868 layout, input and text-size combinations and
62 installed window checks. Physical devices and other engines remain
open. Production controls are unchanged.

## Air Glass web refraction

Review 30 · 16 December 2026 · [Comparison](evidence/air-glass/refraction.mp4) ·
[Web rendering notes](../../design/air/glass-rendering.md#refraction-in-the-browser) ·
[Build and replay](../../design/air/glass-motion.md#try-the-study)

Compared Glassloom [`dev` at `f9596cb`](https://github.com/cloakyard/glassloom/tree/f9596cb02d3e575937eadc64a1d0f8048bb17f63)
with `100ba76`. Both shader digests match. The offline renderer reproduced
all 15 reference images byte for byte using the development sources. The
[10-second recording](evidence/air-glass/refraction.mp4) shows the browser
study at 2×, sampled at 24 fps with both appearances over the same moving
background. Playback rate describes the recording only.

The [new check](evidence/air-glass/motion/verify-optics.mjs) captured the
packed study in Chromium at 1× and 2× in both themes. It compared 128 × 64,
64 × 88 and 128 × 64 again, then moved a boundary between `#1f5c75` and
`#e9dfcf` behind a 76 × 72 control. The six offsets were −40, −20, 0,
+20, +40 and −40 CSS pixels. Each sequence restored its first capture
exactly. All five distinct positions produced different images.

Repeated each position with the editor's glass on Glassloom's
[520 × 352 layout](https://github.com/cloakyard/glassloom/blob/f9596cb02d3e575937eadc64a1d0f8048bb17f63/site/src/pages/showcase/shapes.astro#L17-L27).
The compact crop on the nine-control board differed from the isolated
crop by less than 0.01 of an 8-bit level on average in every comparison.
The three stationary controls underneath stayed pixel-identical. These
checks compare Air with itself. The separate [lighting measurements](../../design/air/glass-rendering.md#refraction-in-the-browser)
come from Glassloom's comparison with SwiftUI.

To isolate the bend, compare the −20px frame to the same 4px blur with
displacement removed. In the band from y = 26 to 46, the largest increase
in the red channel in the first 12px shows the cream reaching the blue
edge. Over the central 28px, compare all three colour channels.

| Measured change in 8-bit levels | Light 1× | Light 2× | Dark 1× | Dark 2× |
| ------------------------------- | -------: | -------: | ------: | ------: |
| Left edge, maximum red increase |      139 |      164 |     125 |     152 |
| Centre, maximum absolute change |        0 |        0 |       0 |       0 |

At 320 × 568 and 2×, the 36px preset face kept its 44px target. At 150%
text the wrapped strip took the 24px panel corner. At 200% the three-row
group exceeded the study budget and fell back to 8px blur. Restoring
ordinary text restored the original lens. Blocked canvas export also
kept the blur. Increased contrast, reduced transparency and forced colours
removed the maps and filters. The presets still accepted a tap after
restoring these preferences. There were no external requests.

Inspected light and dark editor and comparison layouts at 320 × 568,
390 × 844, 740 × 360, 820 × 1180, 1280 × 800 and 1600 × 960. Checked
the comparison slider, choice alignment and horizontal fit at ordinary
and doubled text. The editor's minimum contrast on black and white was
5.73:1 light and 5.36:1 dark beneath the unselected preset, 5.26:1 and
4.86:1 beneath pressed Export. The touch test now waits for the page to
finish processing cancellation before checking the restored value.

The [touch replay](evidence/air-glass/motion/touch.mjs) dragged Exposure
from 0 to +1 EV and added a second finger before release. The draft and
image returned to their starting state immediately and stayed there on
release at 320 × 568, 390 × 844, 768 × 1024 and 1024 × 768 in both themes.
The installed Chromium check covered 62 layouts and hit areas.

This evidence covers the isolated studies. Safari, Firefox, device frame
times and physical iOS and Android use still need verification.

## Air Glass touch interactions

Review 29 pairs [an 11.5-second replay](evidence/air-glass/touch.mp4)
with the [Glassloom comparison](../../design/air/glass-motion.md#touch-compared-with-glassloom).
The reference for touch is development revision `51a415b`. The optical
plates below still use `100ba76`. The film uses the same Chromium touch
paths on review 28 and the refined example. Rings show contact. Frames
are sampled and assembled at 24 fps, with pauses for inspection.

| Gesture in the packed editor                                | Review 28                                       | Review 29                                                         |
| ----------------------------------------------------------- | ----------------------------------------------- | ----------------------------------------------------------------- |
| Move Vivid 45px towards Warm                                | The face stays put and the other slot shades in | The face follows 45px. The marker stays with Vivid until release. |
| Touch Exposure 9px right of centre                          | 0.2 EV on contact                               | 0.0 EV on contact and after returning to the grab point           |
| Tap Preview initially off with 5px of movement on the label | Remains off                                     | Turns on once                                                     |
| Flick horizontally, then immediately tap Adjust             | Zero of eight clicks                            | Eight of eight clicks                                             |

The last probe used a 320 × 568 dark window, four immediate taps and
four 80ms taps. Both builds received all eight down and up pairs. The
old build recovered when the finger paused for 130ms before release.
The revision cancels the browser's default move only after a one-finger
horizontal edit takes over. It never synthesises a button click.

The [repeatable touch checks](evidence/air-glass/motion/touch.mjs) passed
at 320 × 568, 390 × 844, 768 × 1024 and 1024 × 768 in both appearances.
They include interruption by reduced motion, mouse use on the same
screen, switching tabs, drag reversal, cancellation, keyboard handoff and
a 200% text scroll on the small phone. We also inspected the held controls
at 390 × 844, 820 × 1100, 1280 × 800 and 1600 × 960. Chromium emulation
does not establish physical latency, finger comfort, browser gesture
arbitration on iOS or Android, or assistive technology behaviour.

## Air Glass for web · material review

Review 28 compares [the earlier and refined glass](evidence/air-glass/finish.png).
The [reference plates and measurements](../../design/air/glass-rendering.md)
use the Glassloom development revision `100ba76` in Chromium with SwiftShader.
The raw material and moving split match the previous `7add2b3` plates byte for
byte. The new rim lifts the first interior row on grey by three levels in
each theme and preserves the centre. In the Exposure band, the minimum ink
contrast goes from 2.25:1 on raw Regular to 7.25:1 on Air Glass in dark
appearance and from 5.33:1 to 8.59:1 in light.

The [control study](../../design/air/glass-rendering.md#control-sizes-and-contrast)
uses Glassloom's continuous contour for both refraction and tint. Across three
group sizes, two appearances and two scales, all sampled foreground regions
had full tint coverage. The lowest ink contrast was 7.17:1 in the label
bands and 7.01:1 across all fully covered pixels. The lowest tested accent
contrast in the picker was 5.30:1 for the light check.

The [live CSS checks](../../design/air/glass-coverage.md#glass-over-artwork)
measured at least 5.73:1 in light and 5.36:1 in dark for the preset over
black and white in all four layouts. Applying the full opaque button shift
to both coats of Export gave only 4.40:1 on white while held in dark mode.
Mixing 4% black or white into each coat gave minima of 5.26:1 in light
and 4.86:1 in dark. The additional tint and backdrop blur disappeared
for reduced transparency, increased contrast and forced colours. On the
phone sheet the reflection now follows only the exposed top edge. The
remaining physical-device and browser checks still apply.

Inspected Adjust and Export in both themes at 375 × 812, 820 × 1180,
1280 × 800 and 1600 × 960. Chromium also passed 868 viewport, input and
text-size combinations, 62 installed-window cases and 160 layer layouts.
The separate control feedback checks covered five sizes in both themes.

The [fourth review](../../design/air/glass-coverage.md) maps 21 families
to all 20 contract groups. The documentation check accounts for 150 Air
classes in the main stylesheet, the gallery range and the landing veil.
The linked product snapshots include 401 web inventory entries and three
native installer backgrounds outside scope. The [panel and button study](../../design/air/glass-rendering.md#panels-and-button-faces)
checks essential boundaries, labels and indicators against an 8% colour
contribution, plus the two pressed label colours in each theme.

The [fifth review](../../design/air/glass-coverage.md#responsive-export-checks)
compares the same export draft at all 14 required sizes in both themes.
The 536×320 keyboard case initially left 28px for the body. Reducing
header and footer padding raised this to 48px with touch targets intact.
The 136 layout cases also check the sheet threshold, larger controls and
safe-area clearance. The [plain examples](../../design/air/glass-web.md#feedback-on-a-plain-surface)
separate mixed selection, field errors and progress from appearance changes.

The [sixth review](../../design/air/glass-coverage.md#typography-checks)
assigns [seven text roles](../../design/air/glass-web.md#typography) across
21 families. Chromium measured 136 export cases at normal and double text
size across the current and proposed font stacks. The wider system fallback
exposed a tight first preset. At 320px, the enlarged file details needed a
second line for dimensions. Both now fit. Another 32 samples covered German,
Arabic, Japanese and French text on phone and tablet rows. The [sheet comparison](evidence/air-glass/typography.webp)
shows both ends of the scrolling area with actions pinned.

The [seventh review](../../design/air/glass-motion.md) covers motion for all
21 families. The [standalone example](../../design/air/glass-motion.md#try-the-study)
uses the existing Air presence controller. In headless Chromium, phone and
desktop tests interrupted the opening at 60ms. Both exits began at the
sampled pose. A repeated close kept the same animation. Enabling reduced
motion during exit returned focus to Export. Other cases covered touch
cancellation, a switch reversal, keyboard selection, nested dismissal,
320px enlarged text and forced colours. The layout pass checked the dock,
panel, actions, modal and picker bounds at all 14 inspection sizes.
The [9.7-second film](evidence/air-glass/motion.mp4) uses sampled animation
times. Device frame delivery, battery use and product behaviour remain open.

The [eighth review](../../design/air/glass-web.md#typography) compares
[desktop, phone and tablet controls](evidence/air-glass/inspector.webp).
The study’s computed type matched the reference roles at all 14 sizes and
at 320×568 with a 32px root. At normal size the full Preview row now fits
on that phone. During desktop and phone drags, Exposure kept the same field
bounds and one decimal place through zero. Its accessible value included
the unit. Typing `1` kept the draft intact until blur, then displayed `1.0`.

The [ninth review](../../design/air/glass-coverage.md#typography-checks)
passed 168 reflow cases in headless Chromium. A minimum editor height of
`17rem` grew to 544px on a 320px-high screen with double text. Removing it
kept the [preset bar and panel](evidence/air-glass/reflow.webp) in view.
Longer German labels exposed a narrow Reset button. The commands now wrap
together. Switching from Light to Color also faded the units. The study
now keeps them at full opacity, preserving the [calculated contrast bounds](../../design/air/glass-rendering.md#panels-and-button-faces)
of 5.45:1 in light mode and 6.59:1 in dark mode.

The [tenth review](../../design/air/glass-coverage.md#default-layouts-in-the-interactive-study)
compared four states at 14 sizes in both themes in headless Chromium.
The [536×320 editor](evidence/air-glass/landscape-editor.webp) previously
needed 60px of scrolling to show Preview. At 100% text it now needs none.
Compact Cancel and Apply grew from 44px to 48px. The export dialog grew
from 384px to 576px, and short landscape views regained the image preview.
The picker kept focus and PNG active while WebP stayed selected through
1024, 641, 640, 536 and 768px widths. The [film](evidence/air-glass/motion.mp4)
and [inspector comparison](evidence/air-glass/inspector.webp) show the new layout.

The [eleventh review](../../design/air/glass-coverage.md#resizing-the-editor)
passed 844 combinations in headless Chromium across 211 viewport sizes,
two input modes and two text sizes. The [landscape editor](evidence/air-glass/landscape-editor.webp)
keeps Export reachable with Adjust open. At 900×520 with enlarged text,
the presets previously extended under the panel. They now wrap with a 12px
gap. At 320×320 with 200% text, the export settings gained space from 36px
to 117px by allowing short actions to share a row. Separate resize checks
verified focus transfer, the uncommitted Exposure value and scroll position
for focused fields. The [browser check](../../design/air/glass-motion.md#verification)
includes these cases and an optional sweep.

The [twelfth review](../../design/air/glass-coverage.md#control-edges-and-focus)
reproduced all 13 plates byte for byte with Glassloom `7add2b3`. The old
dark Apply face changed from `#e9eef7` to `#eaeff7` under pressure. The
corrected face reaches `#fdffff`. All 16 interior samples matched the
reference across two actions, two states, both themes and 1× and 2× density.
The CSS reflections remain an approximation.

The [keyboard comparison](evidence/air-glass/focus.webp) shows the gap
between the blue track and the focus outline at 100% text. Chromium
checks covered both switch states in each theme at 1440×900 (1×),
1280×720 (1.25×), 820×1180 (2×) and 375×812 (3×). The footer divider
now sits inside the panel. At 1280×720 the top moved from 181.5px to
182px. The full touch panel fits at 588px high. The viewport sweep
and text cases passed again, including the revised threshold.

The [thirteenth review](../../design/air/glass-web.md#changing-an-export-format)
found that switching to PNG moved Format by 96px on both 320×568 and
390×844 sheets. Reopening the list put it on the opposite side of the
trigger. In the updated [light](evidence/air-glass/format.webp) and
[dark](evidence/air-glass/format-dark.webp) sheets, Lossless takes the
place of the percentage. Format stayed in place across all 844 viewport,
input and text-size cases. The 168 reflow cases also cover PNG.

An outside press could also reach Download on a laptop or tablet. In
headless Chromium, the [interaction checks](../../design/air/glass-coverage.md#changing-format-with-the-picker-open)
verified dismissal, focus return, matching geometry and recovery of 73%
quality at 1280×720, 820×1180, 390×844 and 568×320. A separate pass
paused the 160ms exit halfway. A second press during that exit left
the dialog open and triggered no download at all four sizes.

The [fourteenth review](../../design/air/glass-coverage.md#numeric-entry-and-recovery)
found that leaving Exposure silently replaced `2.5` with the previous
−0.6 EV and allowed Apply. The [correction examples](evidence/air-glass/corrections.webp)
show the retained entries at 100% text. The browser checks cover blur,
Enter, composition signals, Escape, hidden sections and PNG recovery.
Showing a hint during a tap moved Apply or Format away from the pointer
on a 360×760 phone. Waiting until click to move focus kept both actions
working on the first tap. The 168 text cases and 844 viewport, input
and text-size combinations now include invalid Exposure.

The [fifteenth review](../../design/air/glass-coverage.md#system-colours-and-focus)
found 48px of extra scrolling on a 536×320 touch screen in forced colours.
An inset outline restored the full 256px row and removed the scroll.
The [two switch positions](evidence/air-glass/contrast.webp) keep the focus
ring on the track. Panel, field and track bounds stayed fixed at 536×320,
320×568, 820×1180 and 1280×720 with touch and a fine pointer. A system
appearance change now updates the toolbar’s pressed state.

For the CSS study in Chromium at 1×, hide the illustration and put black
behind the light preset bar and white behind the dark one. At 1280×720
the light interior sampled `#a6a6a6`, giving 6.47:1 against `#202329`.
At 1440×900 the dark interior sampled `#5a5c60`, giving 6.03:1 against
`#f1f3f7`. These samples cover unselected labels inside the tint.
The [Glassloom bounds](../../design/air/glass-web.md#proposed-material-values)
use the proposed shader recipe.

The [sixteenth review](../../design/air/glass-scenarios.md#review-evidence)
compared the seven web builds at the revisions in the
[source inventory](../../design/air/glass-coverage.md#product-variants).
The source check matched 401 web entries and eight registries. It also
accounted for eight HTML entry pages and the CloakTools ActionStudy and
GlassSamples illustrations. The three native installer backgrounds were
outside the review.

In Chromium, 141 distinct views and states were opened across four viewport
sizes in both appearances. The 1,128 combinations fit the page width.
The tests used the multipage demo from CloakPDF, CloakIMG’s orange fixture
and a populated local résumé. Model consent was dismissed before downloading.
The follow-up pass waited for the final PDF canvas, populated template
cards and the active tab panel in each of the four résumé review tabs.
It changed all six PDF format choices. The checks did not verify generated
file contents or run a production install.

The [editor comparison](../../scripts/test-air-editors.mjs) used the same
four sizes in Chromium. The 24 editor, viewport and appearance combinations
covered 104 control instances. Across their 312 default, hover and focus
comparisons, the measured styles matched the current portable Air reference.
The controls sampled were text fields, editor export, dialog dismissal,
Download, Copy and Add photo where present. This is a baseline for later
review of an approved refresh.

On the 390×844 phone, internal scrolling left a partial control label in
the Light group. In the [Air Glass example](evidence/air-glass/parameters.webp),
each choice measured 103×44px at 100% text, with no clipped labels. The
328px panel leaves the image visible. This is a static design example,
separate from the current product and interactive study.

### Air Glass layer review

Review 17 compared the [back-to-front order](../../design/air/glass-layers.md)
with the shared CSS and the seven pinned source inventories. The
[diagram](evidence/air-glass/layers.webp) separates the document, tools,
modal and picker from the same 996×620 study. The spacing illustrates
ownership. The [component table](../../design/air/glass-layers.md#component-ownership)
covers all 21 families. The source check verifies its rows, the seven
stacking tokens and the two modal pairs.

In the Chromium study, repeated keydown events from one held Escape could
dismiss the picker, dialog and unfinished Adjust panel. A second Export
opening could leave focus on the document body because the previous exit
still hid the dialog during native autofocus. The study now consumes
repeats, keeps the modal barrier through exit and clears the previous
hidden state before opening.

At 390×844 and 1280×720 the [browser checks](evidence/air-glass/motion/verify.mjs)
verified both fixes, draft preservation and a second Escape during exit.
A document button at recovery level could neither take focus nor intercept
a hit through the native modal. A separate CSS fixture stacked a notice,
two modal pairs and a parent picker in reverse DOM order. The nested
backdrop covered the picker and the nested viewport received the hit.

The [sweep](evidence/air-glass/motion/viewports.mjs) checked 211 window sizes
with dark touch and light fine-pointer input at 100% and 200% text. All
844 combinations passed hit testing, initial focus on Close and return
focus on Export. Visual inspection covered both themes at 390×844, 536×320,
768×1024, 1280×720 and 1440×900. The [product cases](../../design/air/glass-layers.md#product-checks)
are source findings. This pass did not exercise live product portals,
native OS prompts, physical devices or other browser engines.

### Air Glass product layer audit

Review 18 compared the [proposed order](../../design/air/glass-layers.md)
with local builds of the [seven pinned sources](../../design/air/glass-coverage.md#product-variants).
See the [findings and outstanding checks](../../design/air/glass-layer-audit.md)
for all 21 families. No product or reference control changed.

**Settled views.** Open each [registered view](evidence/air-glass/views.json)
with local fixtures in Chromium at 100% text with reduced motion. Use touch
emulation at 390×844 and 768×1024, fine input at 1280×720 and 1440×900,
each in light and dark. Wait for the view, fonts and two animation frames.
Run `page.evaluate(inspectLayers)` with the [probe](evidence/air-glass/inspect-layers.mjs).
It checks the centre of visible enabled controls in the scrollport with
`elementFromPoint`, accepting descendants and associated labels. It skips
boxes under 4px on either axis. For the last visible `:modal` or
`[aria-modal=true]` in document order it also checks active focus and
probes the covered controls. Inspect other blocking panels separately.

The [ledger](evidence/air-glass/layer-checks.csv) lists active centres per
profile followed by totals per view across profiles. It records 16,857
active and 6,152 background probes in 1,128 combinations. No sampled
centre was blocked in the active surface, no background target received
its hit and focus stayed inside all 296 detected modal cases. This samples
one point per eligible box and one moment in the focus sequence.
The checker verifies ledger coverage against the registry. It does not
replay the browser visits.

**Changes of state.** The separate 206 snapshots of open menus, pickers,
queued work, commands and return states exposed eight covered zoom centres
in the laptop colour picker. Disposable service workers exercised four
notice states per editor and profile. Of 96 snapshots, four cache notices
covered a landing action. All 48 checks with Export open kept the notice
under the dialog and focus inside it.

**Repeat the keyboard and pointer checks.** Serve the three pinned editor
builds on loopback. Use Node 24 with Playwright and Chromium. The
[diagnostic](../../scripts/test-air-layer-handoffs.mjs) uses a local image,
a four-page PDF and a temporary résumé. Generate the PDF in a disposable
checkout using Python with Pillow and ReportLab, or skip generation and
set `AIR_PDF_FIXTURE` to an existing sample.

```sh
export AIR_FAMILY_ROOT=/path/to/checkouts
python3 "$AIR_FAMILY_ROOT/cloakpdf/scripts/generate-demo-fixtures.py"
export AIR_EDITOR_URLS=http://127.0.0.1:8511,http://127.0.0.1:8512,http://127.0.0.1:8513
node scripts/test-air-layer-handoffs.mjs
```

URLs are PDF, IMG and Resume in that order. Set `CHROME_PATH` or
`PLAYWRIGHT_MODULE` for external installations. Inspect `handoffs.jsonl`
and screenshots in `AIR_EVIDENCE_DIR` (default `/tmp/air-layer-handoffs`).
The command reports observations, including departures from the proposal,
separately from execution errors. Nine scenarios each differed in all
eight profiles. The four touch checks of Adjustment group matched the
proposal. The loading test pauses image decoding and the composition
test dispatches a synthetic key event.

**Layout and motion.** The [dialog suite](../../scripts/test-air-dialogs.mjs)
passed 168 cases across 14 sizes, two themes and 16px and 32px root text,
including simulated display cutouts. The [compact action suite](../../scripts/test-air-compact-actions.mjs)
passed 148 layouts, 74 animated round trips and 12 static round trips.
One [menu motion](../../scripts/test-air-menu-motion.mjs) run missed an
intermediate frame in CloakPDF. The unchanged suite passed all 34 layouts
on two separate reruns. The cause remains unconfirmed.

This review covers the current web builds in Chromium. Physical devices,
other engines, assistive technology, actual input methods, pen gestures,
live upgrades, model execution and generated output still need separate
verification. Test the proposed controls again after adoption.

### Air Glass export recovery

Review 19 refined the [offline Export example](../../design/air/glass-web.md#recovering-an-export).
Holding the canvas callback originally moved focus from Download to the
document body, left Format editable and kept a reopened dialog waiting
for an earlier request. The revised example keeps focus on the busy action,
locks the affected settings and gives each request its own lifetime.

Run the [packed study checks](../../design/air/glass-motion.md#verification)
with `--sweep` on the default file. The [recovery checks](evidence/air-glass/motion/recovery.mjs)
hold the encoder callback in separate browser pages. They compare Close
and both footer targets in ready, busy and failed states. All 80 cases
passed across 20 sizes at 100% and 200% text with light mouse and dark
touch profiles. The checks include the 640px sheet boundary and a 320px
square split view. At 375×812 with enlarged text, the first version of
the error moved the footer. The message now scrolls inside the body.

Stopping or closing the task invalidated its pending callback. An earlier
success could not download and an earlier failure could not interrupt a
new attempt. The 72% quality setting survived cancellation, Retry and a
round trip through PNG. A failure between press and release initially
started a second request. Repeated Enter and held Space, mouse and touch
now require a fresh activation. Synthetic composition events left the
open list and its active option intact.

The [light](evidence/air-glass/recovery-light.webp) and [dark](evidence/air-glass/recovery-dark.webp)
strips use the same 360×760 Chromium sheet at 2× density. The second
frame holds the encoder and the third supplies a failure. The default
example runs without delays or simulated errors.

The separate `--recovery` file starts at a simulated JPEG failure.
In Chromium, Retry produced a single 1800×1200 JPEG of the sample and
returned focus to Export at 390×844, 768×1024, 1280×720 and 1440×900
in both themes. Checked Back at 200% text at 320×320, 320×568 and
536×320 in both themes. The browser harness loaded the packed HTML
directly. Local file navigation was unavailable in the review environment.
The full study also passed 168 text checks and 844 viewport combinations.
Product adapters, other engines, hardware input and screen reader
announcements still need separate verification.

### Air Glass control proportions

**Review 20 · Relative size.** The earlier study placed 4px rails, 6px
progress bars and 18px choices beside a 44px field. The [matched
comparison](evidence/air-glass/proportions.png) holds labels, values,
centres and field size still. The [scale and component audit](../../design/air/glass-proportions.md)
cover all 21 Air families. The new rail is 6px, progress is 10px and
resting thumbs and choices are 22px. The review keeps the seven type
roles. In the 252px column the two settings now take separate rows.

**Review 21 · Rendering.** Replayed the [pinned shaders](../../design/air/glass-rendering.md)
in Chromium 156 with SwiftShader. Measured fill against the remaining
track before encoding at 4.70:1 in light and 5.78:1 in dark. Compared
light and dark layouts at 14 sizes and ran 136 export geometry checks
and 32 translated text samples. The forced-colour slider previously
painted just 2px of its rail. Its outline now occupies the full height.

**Review 22 · Interaction.** The [packed browser study](../../design/air/glass-motion.md#verification)
passed 56 comparisons across the 14 sizes, two themes and 100% and 200%
root text. Checked slider bounds, switch endpoints, selection mark, field,
chevron and active option. At 1280×720, doubling text previously left
the open list 252px wide over a 528px field. Both now measure 528px with
the list clear of the field and the active option visible. Repeated
Enter leaves the list closed. After dragging a preset, Space retains
that selection. Escape during a held press cancels the release click.
The browser run also passed 168 text reflow cases, 80 recovery layouts
and the 844 viewport, input and text combinations.

Run `node scripts/check-air-glass.mjs` for the family and dimension tables.
The optional `--family` check matched the seven pinned source inventories
and registries covering 141 views. These are source checks. The new
measurements cover the proposal in Chromium. Product screens, other
engines, physical devices and assistive technology still need acceptance.

### Air Glass adaptive sizing

**Review 23 · Visible size and touch area.** The
[four profiles](../../design/air/glass-proportions.md#the-scale) refine
Reviews 20–22. Compare [the same controls](evidence/air-glass/scales.png)
in both themes. In [the 390×844 example](evidence/air-glass/mobile-sizing.webp)
the Adjust panel fell from 376px to 298px and the toolbar from 52px to 40px.
At 320×568 the panel fell from 340px to 290px and the toolbar to 36px.
Touch controls kept 44px targets and compact Cancel and Apply kept 48px.
In forced colours, padding now replaces transparent borders to keep number
fields free of heavy horizontal bands.

**Installed Chromium.** Launched the [packed study](../../design/air/glass-motion.md#verification)
as a temporary standalone app in a separate Linux Chromium 156 profile.
Passed 31 configurations in two themes, including the 14 reference sizes,
safe insets, compact windows with a mouse and a touch laptop. A 536×320
window with a 21px bottom inset previously clipped Preview. The 284px
editor now fits. At 641×320 with two 59px cutouts the dialog keeps the
full form visible. Verified the outer edges of visible actions by hit
testing. At 390×844, dispatched touch events one pixel inside the top
of Export and Format and verified both openings.

**Regression checks.** The [viewport sweep](../../design/air/glass-coverage.md#resizing-the-editor)
covered 217 sizes with two input configurations and two text sizes
(868 combinations). The browser also passed 56 proportion, 168 reflow
and 80 recovery cases. The pinned Glassloom run measured at least 8.71:1
for foreground ink on the 284×36px group at both densities and in both
themes. The layout and type checks covered 136 cases plus 32 translated
text samples. The comparison images use the same illustration and draft.

Device sizes and insets were emulated. The keyboard reserve is a layout
calculation. Physical iOS and Android keyboards, OS text settings, gesture
areas, screen readers and sustained drag performance remain device checks.
This evidence covers the isolated design study. Live controls and web
products remain on the approved Air baseline.

### Air Glass corners and selection

**Review 24 · Curves.** In the [phone comparison](evidence/air-glass/corners.png)
the 68×44px input has 6px of transparent border above and below. A 14px
outer radius left only 8px on the vertical axis of the painted edge.
Compensating for that inset restored a circular 14px corner. In forced
colours the transparent border becomes padding and the compensation goes
away. The [shape table](../../design/air/glass-proportions.md#corner-radii)
covers all 21 families, including attached edges and nested clips.

**Review 25 · Equal choices.** Watch [the two groups](evidence/air-glass/selection.mp4).
The short preset strip previously allocated 64px to Natural and 44px to
Vivid. Five 52px slots now share a 282px strip. None removes the preset.
Glassloom measured a minimum 8.74:1 ink contrast over the compact strip in
both appearances and at 1× and 2×. The same study uses 60px, 64px and
76px slots in the other profiles. The Light and Color tabs control separate
labelled panels. The preset group retains radio selection.

The [browser measurements](evidence/air-glass/motion/corners.mjs) cover
22 sizes in light and dark at 100% and 200% text, plus three sizes in
both forced colour schemes and text sizes (100 combinations). They compare
all four corners, check the 639/640/641px sheet transition and visit every
option. The [motion check](evidence/air-glass/motion/verify.mjs) interrupts
the slide on phone and desktop to check continuity, stationary labels and
immediate state changes. The 62 installed-window cases and 868 viewport,
input and text combinations passed again. At widths of 320, 390, 768 and
1280px a separate check exercised tab activation, keyboard focus, reversed
horizontal arrows in RTL and enabling reduced motion during travel.
The films sample scripted animation time. Physical devices, WebKit,
assistive technology and live product screens still need acceptance.

### Air Glass control feedback

**Review 26 · Motion inside controls.** The [family review](../../design/air/glass-motion.md#component-review)
keeps direct manipulation, editing and focus immediate. The
[six-second comparison](evidence/air-glass/feedback.mp4) pairs the editor
and a separate checklist at 390×566. It samples scripted Chromium frames
at 60fps. The count measures actual checks. The example makes no export
or upload request.

- The switch tint was arriving ahead of the thumb. Matching their timing
  exposed a pale thumb against a pale track on the first frame. Carrying
  the previous rim into the 120ms transition keeps the edge visible.
  The Format chevron folds in place. Reversing either partway preserves
  its current position.
- Reset returns signed fills and thumbs together over 180ms. In the first
  pass a focused thumb could keep moving while its value was already zero.
  Explicitly cancelling the transition on focus fixed this. A pointer
  press during Reset also takes over at the contact point.
- The new tick and radio dot settle in place over 120ms. The mixed dash
  and count change immediately. An increase can fill over 180ms. Clearing
  a check cuts off the previous fill. Short landscape layouts put both
  groups side by side to keep the last radio in reach.

The [feedback checks](evidence/air-glass/motion/feedback.mjs) passed in
both themes at 320×568, 390×844, 740×360, 768×1024 and 1440×900.
They sample intermediate frames and inspect checklist dimensions at
100% and 200% text, 44px targets, native keyboard input, reduced motion
and forced colours. A separate pass checked the bounds of labels, marks
and groups in 88 combinations of layout, input and text size, including
479, 480 and 481px wide at 320px high.

The editor passed 168 reflow, 100 corner, 56 proportion,
80 recovery, 868 viewport and 62 installed Chromium cases again.
The installed check covers the editor. All 15 static figures regenerated
from the pinned Glassloom sources matched the published files byte for
byte. Physical devices, delivered frame times, WebKit and assistive
technology still need separate verification.
No reference control or product implementation changed.

### Air Glass layer moves

**Review 27 · Keeping track of the selected item.** The
[postcard study](evidence/air-glass/stack.mp4) moves the orange emblem
above the lettering and behind the paper. It then hides, shows, removes
and restores it. The 6.5-second recording samples scripted Chromium frames
at 60fps. The list moves independently of the artwork. Selection and
visibility change without waiting for a frame or blocking another command.

In the first pass, a neighbouring row crossed the removal message and
Undo announced the original removal. The revised example reveals the
message as the row clears its space and announces the restored item and
position. A short split window also left too little space for the preview.
Only the list now scrolls there, keeping the selected layer in view and
the history and move controls stationary.

The [browser check](evidence/air-glass/motion/verify-layers.mjs) passed
160 layouts across the 14 inspection sizes and six extra windows at
320×320, 535×320, 536×499, 536×500, 767×640 and 768×640. Each ran with
mouse and touch in both themes at 100% and 200% text. The checks cover
44px targets, interrupted movement and eye strokes, document order,
keyboard selection, hidden layer restoration, empty state, Redo after
selection, reduced motion, forced colours and offline loading.

The editor’s 868 viewport combinations and the separate image review
checks also passed. The [product scenarios](../../design/air/glass-scenarios.md#moving-items)
are proposals. This test covers a small command-driven list. Real drag
gestures, long or virtual lists, screen readers, WebKit, physical devices
and production document history remain unverified here.

## Air 1.11.4 · 2026-12-15

The [phone and tablet motion review](evidence/2026-12-15-motion.md) includes the
menu and drawer checks, visual comparisons and install screenshot verification.

## Air 1.11.3 · 2026-12-15

The [mobile layout audit](evidence/2026-12-15-mobile.md) covers public menus
and safe areas, compact tool panels, draft preservation and dialog reflow.
The report includes links to the navigation, viewport and dialog tests.

## Air 1.11.2 · 2026-12-13

The [control review](evidence/2026-12-13-controls.md) covers selection and
focus in forced colours, precision inputs, busy actions and touch targets.
Run `node scripts/test-air-control-states.mjs` with Playwright and Chromium
to check the shared states independently of the product layouts.

## Air 1.11.1 · 2026-12-13

The [cleanup review](evidence/2026-12-13-cleanup.md) covers unused code,
shared styles, forced colours and the editor and landing page checks.

## Air 1.11.0 · 2026-12-13

The [web refinement and dependency review](evidence/2026-12-13-refinement.md)
records the seven local builds, shared menu feedback and simulated cutout
checks. See the [UI comparisons](evidence/2026-12-13-ui.md) for the landing
pages, toolbars and compact editor changes. Device acceptance remains open.

## 2026-10-26 — Storyline and family chrome

Air 1.2.0 now owns the shared four-product public chrome and approved Resume
Storyline. Corrected marks, wordmarks, navigation/footer typography, spacing,
gutters, neutral link states and recovery routes. All 1,104 Chrome/Firefox layouts
and 824 link-state / 256 keyboard checks pass. Yard lint/types/build, 12 horizon
layouts/both GPU themes/idle, five shared motion tests and all five portable bundles
pass. See [the complete audit](storyline-family-2026-10-26.md). Local only; physical,
assistive and unrelated full-product gates remain open.

Evidence: `docs/air/evidence/storyline-family-2026-10-26/`.

This record distinguishes existing baseline checks, documentation validation,
visual inspection and functional validation. No app is considered migrated until
its source/state inventory and feature gates pass. Dates use Asia/Kolkata.

## 2026-10-25 — family public-page conformance

Compared Yard/PDF/Drop against Air 1.1.0 and corrected typography, focus contours,
gutters, inline links and compact navigation. All 480 Chrome/Firefox layouts and
596 link-state / 202 keyboard checks pass. Native Safari spot review and rendered
desktop/laptop/phone light/dark inspection pass. Yard lint/types/build, 12 horizon
layouts/both GPU themes, shared motion and 20 isolated portability checks pass.
Full findings, limits and captures: [family comparison](family-comparison-2026-10-25.md).
Physical/assistive and unrelated full-product gates remain open. Local only.

## 2026-10-11 — baseline and contract preparation

All five repositories started clean on `dev`; each now uses `codex/air-refresh`.
Starting commits: Cloakyard `b4fb69c`, PDF `ed452d1`, IMG `a613be5`,
Resume `dcf6ef7`, Drop `25ecb7b`.

| Repository  | Command    | Result                                     |
| ----------- | ---------- | ------------------------------------------ |
| Cloakyard   | `vp check` | PASS: 24 formatted files, 13 linted files  |
| CloakPDF    | `vp check` | PASS: 242 formatted, 208 lint/type checked |
| CloakIMG    | `vp check` | PASS: 297 formatted, 271 lint/type checked |
| CloakResume | `vp check` | PASS: 142 formatted, 112 lint/type checked |

PDF units: **355/355 pass**. IMG units: **470/470 pass**. Drop's Astro check:
**19 files, zero errors/warnings/hints**; its production build passes (three routes).
Cloakyard's production build passes.

Resume's initial full run: **286/288 pass**, two 15-second browser timeouts (Contact
CRUD and the 320px scrolling picker). Both pass in the targeted rerun (2/2).
The next full run also exposed resource-sensitive template timing. Full stable
coverage is still required before Resume's contract commit; no timeout is waived.

## Contract/governance validation

- Six portable DESIGN documents share family contract SHA-256
  `d5c2e7f5e07a` (prefix); exact-copy synchronization passes.
- Local contract/inventory checker passes in all five repos and in five separate
  temporary directories containing only each portable document, script and data.
- Regenerating all 284 source records is stable and preserves recorded progress.
- CI checks contract integrity and inventory drift in an independent checkout.
- Local `design:check` and `design:inventory` commands expose the same checks.
- Cloakyard/PDF/IMG/Resume format/lint/type checks pass after the new docs/scripts.
- PDF dead-code check and all 355 unit tests pass with the scripts registered.
- Runtime styles, rendered states and screenshots remain explicitly pending.

This is governance evidence, not a completed app redesign. Detailed local command
logs are retained under `/tmp/cloakyard-air-checks` during the refresh.

## Initial source findings

- Previous per-app specifications mandate the heavy Workbench language and
  prohibit the proposed light treatment. They must be replaced together.
- PDF, IMG and Resume have independent token/alias layers, custom fields and
  overlays. A single landing stylesheet cannot migrate those components.
- IMG's photo-coloured app surfaces and Resume's green controls diverge from
  Air's common neutral shell and blue focus/selection language.
- Phone orientation overlays currently restrict workflows. The responsive audit
  must inspect actual landscape/short-height work, not certify the overlay.
- Résumé templates and rendered PDF/image content need explicit output exceptions
  so global typography/theme changes cannot silently alter exported work.
- The family KERR section contains a CSS orbital simulation with invented readouts;
  the user requires a text exploration link instead.

Rendered editor/component findings and screenshots are pending the full inventory
sweep. Existing historical audits are background evidence, not Air sign-off.

## 2026-10-11 — shared component bundle

The pinned local CSS and working `docs/air/components.html` reference are identical
across the family. They are not yet imported into product screens. Contract/bundle
hashes, palette equality and standalone-copy validation pass. All 15 required and
breakpoint-neighbour viewport sizes have no document overflow in light and dark.
The reference was visually inspected on desktop, laptop and phone, including the
390px dark sheet and 320px light controls. Evidence images are recorded in the
family repository's `docs/air/evidence/reference-*.jpg`.

Verified: field/select editing; checkbox and segment selection; slider keyboard
increment; dialog initial focus, forward/reverse focus wrap, Escape, Done and focus
return; 44px coarse-pointer controls; 16px mobile inputs; zero-duration reduced
motion. Fixed the native dialog's default max-width narrowing the phone sheet.
Contrast calculations: all tested normal text/semantic pairs >=4.5:1; required
field boundaries >=3:1 (light 3.31:1, dark 4.39:1). Source review covers disabled,
busy, hover/press and status variants. Product-specific controls, real app state
sweeps, 200% browser zoom and software-keyboard behaviour remain separate gates.

The CSS is an explicit standalone reference entry for PDF's dead-code tool because
its HTML reference imports it; it is not a dead-code ignore. Product migration will
replace this entry with the application's normal stylesheet import.

## 2026-10-11 — refinement 03, grounded in existing editors

The live Resume, PDF and IMG editors were inspected before this refinement. See
[the existing-editor audit](existing-editor-audit.md) for the actual workflows,
fixtures, sources, 24 layout measurements and seven reviewed captures. This is a
representative audit; no product migration or full feature certification is implied.

The reference now has a 420px left writing panel for Resume (360px compact), and
328/288px right inspectors for PDF and IMG. It includes nine annotation modes,
editable numeric slider values with validation, contact ordering, and product-specific
export choices. A phone tool selector and Done action stay outside the scrolling
panel. Canvas Fit accounts for both available dimensions. All fields use one border;
focus uses a transparent border plus one 2px outline at zero offset, with no shadow.

Reference verification:

- 120 DOM layout checks: three editors × two themes × twenty sizes, including
  320px phones, 844×390 landscape, tablets, laptops, desktop and breakpoint neighbours.
  No document/panel horizontal overflow; sample output fits its stage.
- All 13 representative tool panels render the expected heading; no browser errors.
- Visual review: Resume 1440×900 light and 1280×720 dark; IMG 1440×900 dark;
  PDF 1024×768 light and 390×844 dark; IMG export sheet 390×844 dark.
- Numeric field/range synchronization and invalid-value feedback; contact reorder
  with focus retained on the moved row; profile values retained across mobile tool
  switching and expanded preview; live profile text reflected on the sample paper.
- Export initial focus, forward/reverse wrap, Escape and focus return. The phone
  export actions are visible inside the viewport. Light/dark field focus has exactly
  one outline, transparent border and no box shadow. Coarse fields are 16px/44px.
- Shared contract hash `1699e014b48a` (prefix); six DESIGN documents and five bundles
  synchronized; all five local contract/inventory checks pass (289 source records).

Evidence: `evidence/air-03-layout-checks.json`, `air-03-tool-checks.json` and
`air-03-*.jpg`. Earlier evidence belongs to earlier candidates. Unreliable captures
from rapid background resize sequences were excluded, not treated as visual proof.

Limits: this is a design study with synthetic output and selected interactions.
Actual exports, all custom colour/rich-text/date widgets, AI flows, Safari/Firefox,
physical keyboards/touch devices, 200% zoom and performance still need migration
validation. Reduced motion was enabled for stable capture; the existing motion
specification remains, and further motion review is pending design lock.

Resume baseline update: one serial full run passed 288/288. A later complete run
passed 287/288 and failed the existing browser focus-ring assertion. That remains
unresolved. No production UI, test assertions or test configuration were changed to
hide it, and Resume's required commit gate remains closed. Reference/layout results
must not be reported as a passing Resume feature suite.

Final reference checkpoint checks: Cloakyard `vp check` (52 formatted files, 16
linted) and `vp build` pass. PDF `vp check` (251/210), IMG (306/273) and Resume
(151/114) pass format/lint/type checks. These do not override the unresolved Resume
browser-suite result above. Drop's unchanged site passed Astro check (19 files,
zero errors/warnings/hints) during this refinement. Runtime imports remain unchanged.

## 2026-10-11 — full PDF default-panel audit and signature follow-up

All 22 actual PDF default panels were inspected at 1440×900/light and 390×844/dark,
with conditional annotation and signature states and Metadata's date/time popup.
CloakPDF's `docs/air/editor-audit.md` contains the per-tool preservation requirements,
limits, source progress, accessible snapshots and mobile measurements. No actual
PDF edit or export was applied during that audit.

The Air study now uses the actual nine annotation mode names and Draw/Choose
signature sources. Native switch controls have 44×44px targets, a 40×24px track,
18px thumb and keyboard operation. The signature study supports pointer drawing,
clear, local image preview and retained source/ink/background state across tool
changes. PDF placement/export is deliberately outside this reduced study. A phone
can expand the controls while retaining a 112px preview region, then restore the
split or expanded preview without resetting tool values.

Fourteen signature layout/theme checks (320, 390, 768, 844 landscape, 1024, 1280, 1440) found no page/panel overflow and all switches measured 44×44px. Manual checks
covered Space toggle, clear/draw, PNG source preview, tool-switch persistence,
expanded-controls/split/preview return and no browser errors. Evidence is in
`air-03-signature-checks.json` and the signature desktop/phone captures.

The portable contract also specifies date/time calendars, position grids, insertion
chips, report/list rows and transactional Apply/Cancel semantics. Its writing-width
table now agrees with the 420px/360px editor composition. These detailed patterns
remain design targets: they have not been applied to production apps.

CloakPDF gates for its documentation/opt-in bundle checkpoint: `vp check`,
`pnpm check:dead`, and all **355/355** unit tests pass. Existing production UI is
unchanged; this is not a production E2E certification. Full state/feature/utility
coverage remains pending and is named in the per-app audit.

The follow-up also passed Cloakyard `vp check` (54 formatted/16 linted) and build,
and PDF production build including PWA generation. All five local design checkers
and exact-copy sync pass at contract hash `2b0b13f20830` (prefix). Existing large-chunk
warnings in PDF's build remain warnings; no runtime chunks were changed by this
opt-in bundle. PDF checkpoint: `4830570`. All 13 reference tool headings were
rechecked after the names changed, and expanded controls were checked in all three
editor variants. Switch focus has one contour around the track, with no outer box.

## IMG audit and precision-control refinement — 2026-10-11

Inspected all 26 existing IMG desktop default panels (1440 × 900 / light) and
25 mobile picker tools (390 × 844 / dark / coarse pointer). Also inspected mobile
Adjust sliders, first-use AI consent/decline, selected text/layer/history and the
colour picker DOM. Per-tool requirements, raw snapshots, evidence and remaining
states are in IMG's `docs/air/editor-audit.md`. A mobile exposure value persisted
after Cancel/re-entry; this is a recorded baseline finding to reproduce before
product migration, not a passing rollback test. No export or model download was run.

The shared contract and reference now define signed domain values, aligned units,
compact precision rows, editable curve points, layer action separation and explicit
commit/rollback boundaries. IMG's study uses Adjust, Crop & rotate, Spot heal,
Levels and Selective color. It replaces inaccurate percentage exposure, generic
brush strength and an invented adjustment-layer example. Actual processing remains
in the product; this checkpoint does not import Air into any application runtime.

Reference verification:

- 70 panel cases: five IMG tools × seven sizes × two themes. No page/panel horizontal
  overflow; inspected number fields meet fine/coarse height and coarse font rules.
- 14 final curve cases at 1440 × 900, 1280 × 800, 1024 × 768, 768 × 1024,
  390 × 844, 320 × 568 and 844 × 390, both themes. The square plot and precise
  value fields fit inside the study's working panel; coarse point targets ≥44px.
- Exact signed exposure, invalid-value retention, curve keyboard/Shift movement,
  numeric editing, add/remove/reset, protected endpoints, pointer dragging and
  tool-switch persistence checked. Levels reject crossed input bounds; colour-band
  values remain independent. Compact curve selection expands controls; Restore
  split view works and reopening the curve expands it again.
- Focus is one 2px solid replacement contour, offset 0, transparent border and no
  shadow in light/dark. All 14 current reference tool headings render correctly.
- Visually reviewed new desktop/light adjustment, tablet/light curve, phone/dark
  curve and focused phone-field captures. Evidence is in
  `evidence/air-03-img-controls-checks.json`, `air-03-tool-checks.json` and the new
  `air-03-img-*.jpg` files.

These are fixed-height reference frames in a scrolling study page. They do not
validate production full-screen short-height layouts, physical software keyboards
or assistive technology. The in-app browser cannot inject native touch cancellation;
its handler was source-reviewed, and physical cancellation remains pending.

Checks passed: Cloakyard `vp check` and `vp build`; IMG `vp check`, 470/470 unit tests
and `pnpm run build` including the 100-file / 25 MiB deployment asset gate. Existing
large-chunk warnings remain. All five portable contract checks and exact-copy sync
pass at contract hash `80ae0cf6d1d6` (prefix). Product feature/E2E/model/codec/PWA
probes remain required when those production surfaces change; no such coverage is
claimed by this documentation and opt-in reference checkpoint.

## Resume section audit and structured-writing contract — 2026-10-11

The existing Resume editor now has 104 default-section geometry cases: 13 populated
sections at 1440×900, 1280×800, 768×1024 and 390×844 in both themes. Phone and tablet
used touch emulation. No measured page/panel horizontal overflow; this does not
certify scrolled descendants, output or untested states. Per-app evidence names
tablet 40px targets, 10px desktop contact selectors and 40px phone review actions as
baseline defects to correct during migration.

Twelve conditional observations cover month/year lists, mobile options/colour,
template/icon search, all four review tabs and inline writing hints. The local
writing-engine loading and completed review were observed. No document content
was edited and no export was initiated by this manual audit. Two baseline images
were visually reviewed; they are not proposed Air styling or design approval.

The canonical contract now defines rich-text toolbar scope, caret/scroll stability,
open repeated entries, partial dates and distinct hint/error states. Touch targets
cannot shrink at desktop breakpoints. Resume's appendix preserves its actual
template/colour/paper and direct PDF/JSON workflows. Bringing the reduced Resume
study into line with those detailed requirements remains explicitly in the TODO.
This checkpoint changes documentation, not runtime UI or the reference rendering.

Cloakyard `vp check` and `git diff --check` pass. All five standalone design
checkers and exact-copy sync pass at contract hash `982f0e18a380` (prefix). The
portable release gate also carries the required legacy-design cleanup into every
app's contract. Resume
format/lint/type and production build pass. Its full serial suite initially passed
287/288 with a Horizon PDF-symbol timeout; the eight symbol cases and four earlier
contact-focus cases pass in targeted runs. Resume's validation record retains the
full-suite result and commit gate separately; a targeted pass is not a waiver.
The subsequent isolated run finished 286/288: all 107 editor-browser cases passed,
but Modern Minimal/Letter and Prism/Letter timed out in the template harness's
Resume editing click (`tests/template-layouts.spec.ts:125`). Resume remains
uncommitted pending diagnosis and a complete passing run. Assertions and timeouts
are unchanged.

## Resume reference refinement and motion acceptance — 2026-10-11

The opt-in study now uses the audited Resume writing patterns: multiline headline,
scoped bold/italic/underline/code tools above one-contour fields, open repeated
experience groups, month/year and year-only dates, retained end dates, keyboard
reordering and undoable removal. The document options are paper and primary colour;
PDF export and JSON saving are represented separately. The speculative text-size
slider and keep-sections switch were removed, including their obsolete IDs.
The two template treatments are explicitly labelled as simplified studies.

Evidence: `evidence/air-03-resume-study-checks.json` records 70 panel cases (five
panels × seven sizes × two themes), 14 date-dialog cases and 23 functional checks.
Sizes: 1440×900, 1280×800, 1024×768, 768×1024, 390×844, 320×568 and 844×390.
The five smaller configurations used touch emulation. No measured horizontal
page/panel overflow; inspected fields and formatting actions satisfy fine/coarse
size rules. Date choices are at least 44px and dialogs remain in the viewport.
Single-contour focus and white document paper pass in both themes.

Functional checks include multiline formatting/native undo, scoped entry editing,
reorder/focus return, removal/undo, month/year/year-only/clear/invalid/Escape paths,
previous end-date restoration, long-text preservation, valid/invalid document
colour, paper state, separate save/export views and immediate reduced-motion
export. Keyboard focus now wraps inside the date dialog. A discovered JSON-save
routing error was corrected before recording the final passing result.

The field labels now use the contract's 13px/1.4 with an 8px field gap; ordinary
inspector field text is 14px (16px coarse). The phone swatch rule no longer overrides
44px touch targets. `evidence/air-03-shared-field-checks.json` records another 196
cases across all 14 PDF/IMG/Resume default panels, seven sizes and both themes,
with no measured overflow, undersized fields or undersized editable text.
Four final `air-03-resume-*.jpg` captures were visually reviewed. The growing white
sample paper was corrected to contain long content. No browser console errors
were observed.

These checks cover the reference only. The study has a scrolling page with fixed
editor frames, simplified paper without pagination, one line per experience
highlight, and no actual file output. Production templates, separately editable
nested bullets, real import/export, physical keyboards/IME, software keyboards,
Safari and assistive-technology checks remain migration gates. Resume's production
baseline still has two browser-entry timeouts; no Resume commit or product feature
pass is claimed here.

The user reiterated the Shaders requirement. The portable contract and TODO now
require a working locally bundled Shaders light treatment before design sign-off,
including dark/light, deliberate pointer response, short arrival and static,
reduced-motion and no-WebGPU alternatives. At that earlier checkpoint the hero remained static and the
shader requirement was incomplete. No dependency was installed in that checkpoint.

Cloakyard `vp check`, `vp build`, inline-script syntax and `git diff --check` pass.
All five standalone design checkers and exact-copy sync pass at contract hash
`a14c9aca33ee` (prefix). The shared reference remains opt-in; production UI imports
are unchanged. Sibling bundles are synchronized but retain their own commit gates.

## Working Shaders light study — 2026-10-11

The opt-in reference now includes a real custom composition using Shaders 4.0.4,
with two overlapping planes, a 600ms arrival and a bounded pointer-following light.
Light and dark share geometry and semantic colour tokens. The reference includes
Replay arrival and Still artwork controls; technical rendering notes stay outside
the simulated product. Production imports and build output remain unchanged.

The local renderer is lazy, has no telemetry or remote media, caps effective DPR
at 1.5 and submits at most 30 frames/second while responding. It stops submitting
frames at rest and disposes its renderer/device offscreen or hidden. Abort handling
covers initialization in flight and its late completion. Rapid intersection
updates use the latest observation. An elapsed-time bound prevents a stalled
compositor animation from keeping the light active. The previous static ribbon
markup/styles and current-reference placeholder wording were removed.

Validation recorded in `evidence/air-03-light-checks.json`:

- **14/14** final layout cases: 1440×900, 1280×800, 1024×768, 768×1024,
  390×844, 320×568 and 844×390, in light and dark. No horizontal overflow;
  artwork aligns with the hero edges; touch controls are at least 44px.
- Initial arrival and deliberate pointer response settle. An idle frame count
  remains unchanged. Offscreen exit removes the live canvas; return initializes
  it again. Still artwork and five rapid disable/enable cycles recover correctly.
- Rapid replay retains one animation and its current opacity. Keyboard replay
  leaves zero animations. Coarse pointers do not wake pointer-following motion.
  A 1318×200 CSS canvas renders at 1977×300 on DPR 2, confirming the 1.5 cap.
- Reduced motion loads no shader asset and submits zero frames. Re-enabling motion
  requests only the local shader asset. The observed requests contain no external
  destinations. Simulated missing WebGPU, low memory/core count, Save-Data and
  hidden visibility select the fallback. Simulated adapter failure recovers via
  Retry light using real WebGPU.
- Four `air-03-light-*.jpg` captures were inspected: desktop light/dark,
  tablet light and phone dark. No browser console errors were observed.

During iteration, the browser retained a Node environment check in the first
library build; the build now replaces it explicitly. Mobile artwork initially
extended 4px beyond its container; it now shares the hero's exact edges. Rapid
visibility and initialization transitions were corrected before this checkpoint.

Local starts observed during this session were approximately 39–111ms, with
roughly 0.4–0.8ms average CPU submission. These are local/reloaded measurements,
not cold-network benchmarks or GPU timings. The final self-contained renderer is
2,248,986 bytes / **368,564 bytes gzip** (SHA prefix `1af6866d8cde`). The 400 kB
study build ceiling does not approve that payload for production. Real-device
GPU/battery/thermal checks, slow-network startup, Safari/Firefox and visual sign-off
remain open. Hidden/device capability tests above are simulations, not proof of
physical-device behaviour. The full family motion audit remains open as well.

The reproducible build is documented in `design/air/LIGHT.md`. The pinned catalog
adapter is guarded by its exact source hash and interface; renderer/std source is
unchanged. All included MIT notices are shipped beside the asset. The controller,
renderer and license files are copied to each standalone reference with hashes in
`bundle.json`. Generated assets are excluded from formatting/lint, and validated
through the deterministic rebuild and hash checks.

Cloakyard `vp check`, `vp build`, deterministic shader rebuild, exact-copy bundle
sync, all five standalone design checkers and `git diff --check` pass. Contract
hash: `c309bd4e4f44` (prefix). This checkpoint commits only Cloakyard's design study;
sibling synchronized files retain their independent validation/commit gates.

## Shared motion and isolated portability — 2026-10-11

The reference now shares native-dialog and completion motion through `motion.mjs`.
Interrupted exits preserve the current desktop or phone-sheet pose; repeated close
requests keep the existing exit. Completion replay continues from its current pose
with the remaining duration. Keyboard actions, release and theme/control colours
are immediate. A live reduced-motion change settles active motion immediately.
Native dialog focus and modality remain intact. See [the motion review](motion-review.md).

`evidence/air-03-motion-checks.json` records 42/42 PDF/IMG/Resume export-dialog cases:
seven viewport classes, both themes, no measured horizontal overflow, dialog
containment, focus entry/restoration, and 40px fine / 44px coarse buttons and text
fields. The documented numeric-slider value exception remains 32px on fine
pointers. Another 21 observations cover interrupted/repeated actions, native focus
wrapping, Enter/Space, Escape, pointer press/release, hover gating, reduced-motion
changes and shader startup. Final desktop-light and phone-dark captures were
visually inspected. These checks use browser emulation, not physical-device proof.

The current reference's unused rail spacer, old workspace class naming, duplicate
inline animation handlers and duplicate timing values were removed. A CSS-class
consumer search found no remaining orphan inline-style classes; the inline module
also passes a separate lint check. Historical migration references remain explicit.
Production cleanup is still required for every migrated piece.

Each standalone manifest now hashes the HTML, shared modules, renderer and licence
asset. `scripts/check-air-portability.mjs` copies only the required bundle into an
isolated temporary directory and verifies the baseline, omitted motion hash,
altered motion code, missing manifest and restored bundle. All five checks pass
for each product (25/25). Browser checks of both flat and nested-site copies loaded
their own CSS, motion and real WebGPU assets without foreign requests. The test
servers and temporary copies were removed afterwards. CI runs the portability gate.

PDF, IMG and Resume format/lint/type checks pass with no warnings. Generated vendor
assets are excluded from those tools; shared source modules remain checked and
generated assets retain deterministic rebuild and integrity gates. The stricter
checkers exposed floating startup promises in the light controller; `mount()` now
returns its actual in-flight promise and background callers explicitly discard it.

Real touch/software-keyboard behaviour, Safari/Firefox, production adapters and
full product feature suites remain separate gates. Resume's previously recorded
286/288 baseline has not been rerun or resolved in this checkpoint. No sibling
commit or production UI migration is claimed here. User visual sign-off remains open.

Final Cloakyard `vp check`, `vp build`, inline-module syntax, deterministic shader
rebuild, exact-copy bundle synchronization, all five standalone checkers and
`git diff --check` pass. The 25 isolated portability assertions were rerun after
the startup-promise correction and pass. Contract hash: `be2cbc3b068b` (prefix).
The production build remains 242.40 kB JS / 28.52 kB CSS with no Air imports.

## Landing navigation and text refinement — 2026-10-12

The user explicitly chose to keep refining Air before production rollout. The
landing study now retains all navigation on phones through a native in-flow
Explore disclosure. Its open content pushes the page down instead of covering it.
The brand and chevron render without JavaScript. Summary/home targets are at least
44×44px; navigation links are at least 44px high on desktop and touch layouts.
The 40rem navigation and 22rem compact-mark boundaries respond to enlarged text.

Landing type uses relative units, display tracking/leading matches the contract,
body prose wraps naturally at 16px reference size, and actions wrap without
shrinking. Short landscape reduces ornamental spacing and the light field; the
primary action fits within the 844×390 landing composition (the study's own
control bar is outside this composition). The native family mark is now one static
SVG source, reused by the editor study; there is no new external asset.

`evidence/air-03-landing-checks-2026-10-12.json` records:

- 96 closed-menu layout cases: 24 viewport/breakpoint sizes × light/dark ×
  100%/200% root font. No measured document or landing-descendant overflow.
- 96 open-menu text-bound checks at the same settings. No text outside the
  containing experience or brand/summary collision.
- Enter/Space, Tab to the first destination, Escape/focus return, same-page
  dismissal and a no-JS anchor journey. Keyboard disclosure has zero animations.
- Coarse-pointer emulation at 320px/1024px: every visible header target ≥44px in
  both dimensions. These are browser simulations, not physical-device tests.
- Four field-focus checks: transparent border, one 2px outline at zero offset and
  no shadow on desktop/phone in both themes. Twelve PDF/IMG/Resume export-dialog
  checks retain focus inside a contained dialog and the family mark.
- Nine saved, visually inspected `air-03-landing-*.png` captures covering desktop,
  laptop, tablet, phone, short landscape, menu, enlarged text and no-JS. An initially
  stale desktop capture was replaced after settling. No console errors/warnings.

The 200% setting is root-font stress, not browser zoom. Shared editor/control text
still needs relative-unit refinement and enlarged-text coverage. Physical touch,
software keyboards, Safari/Firefox, assistive technology, real GPU/battery costs
and final visual review remain open. This is a bounded landing-reference pass.
Production UI, KERR and native macOS remain unchanged.

CloakDrop's separate audit checkpoint `4124a5b` records 90 existing-site layouts,
24 header journeys and source-linked migration findings. Its dark skip link fails
contrast and narrow home/404 fail enlarged text. These remain explicit pending
work; baseline audit completion does not certify Air conformance.

The shader licence generator now emits exactly one trailing newline. This fixes
the first-add whitespace gate in standalone repositories without changing licence
text or renderer bytes. The bundle and contract are synchronized to all products.

Final Cloakyard gates pass: `vp check`, `vp build`, extracted inline-module syntax
and lint, deterministic shader rebuild, exact-copy synchronization, all five
standalone design checkers and isolated portability. Contract hash prefix:
`5ad8bd070341`. The final matrix also checks the enlarged summary stays within
its header. Production output remains 242.40 kB JS / 28.52 kB CSS, with no Air
imports. Sibling reference synchronization retains separate commit gates.

## Dropdown and motion visibility refinement — 2026-10-12

Scope: the canonical opt-in Air reference and synchronized portable design bundle.
Production screens, KERR and native macOS are unchanged. The native custom picker
uses `appearance: base-select` with shared Air field/menu tokens; the browser owns
keyboard navigation, focus, typeahead, form values and top-layer placement.
[MDN's customizable-select documentation](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select)
records limited browser support. Unsupported engines retain an inset-arrow native
fallback; an established accessible adapter and cross-engine visual verification
are explicit pre-rollout requirements, not a claimed pass.

Dropdown changes: 12px arrow inset, fixed 16px chevron, one field contour, opaque
light/dark menus, 8px menu inset, neutral selected row, blue trailing checkmark,
keyboard outline, disabled choices and 40px fine/44px coarse minimum rows. Pickers
follow trigger width with a viewport-capped 15rem readable minimum. Long labels
wrap; native anchor placement and `max-block-size: stretch` constrain scrolling
to the available space. A first short-landscape check exposed clipping; that
constraint corrected it before the final matrix was recorded. Inspector selects
now respect relative font sizing without changing document artwork.

`evidence/air-03-select-motion-checks-2026-10-12.json` records:

- 16 final reference menu cases: eight sizes (1920×1080, 1440×900, 1280×800,
  1024×768, 768×1024, 390×844, 320×568, 844×390), both themes. No page overflow;
  menu panels remain within the viewport. Offscreen rows inside scrollable menus
  are intentional and are not panel-overflow failures.
- Four additional 200% root-font cases at 320×568/844×390 in both themes. The
  select font is 32px, panels remain contained and End selects WebP while skipping
  the disabled last option. A separate compact IMG check wraps Selective color,
  retains the arrow and shows the selected row within the scrolling picker.
- Space/arrow/Enter selection, End skipping disabled choices, Home/Escape
  cancellation, typeahead, Tab dismissal and disabled-control exclusion.
- Twelve PDF/IMG export-menu cases across laptop/phone/landscape and both themes.
  Native modal layering and menu bounds pass. IMG export keyboard selection,
  PDF/IMG/Resume tool switching and focus return pass; Resume's paper select
  changes the preview to US Letter. Resume exports PDF directly and has no format
  select, so it is not counted among export-picker cases.
- Real pointer completion uses 240ms; Enter and reduced motion have no animation.
  Interrupted completion retains one animation and its current pose. The light's
  arrival uses 900ms; live reduced motion releases it; rest submits no frames;
  pointer response settles; still and offscreen states release readiness.
- The final renderer draws and settles at laptop/phone sizes in both themes.
  Fresh reduced motion makes zero shader requests. No external HTTP requests or
  console warnings/errors. Inline SVG data resources are local, not network calls.
- Five saved and visually inspected captures: `air-03-select-laptop-light.png`,
  `air-03-select-export-phone-dark.png`, `air-03-select-text200-phone-light.png`,
  and `air-03-light-refined-laptop-{light,dark}.png`.

The finite shader now uses stronger light-theme contrast, larger initial plane
offsets and a traveling light concentration. Generated bundle: 2,249,127 bytes /
368,615 gzip, SHA-256 prefix `f375a59db6e1`; the 400kB study ceiling still passes.
The controller's 30fps/DPR1.5, lazy-loading, interruption and disposal limits are
unchanged. Physical GPU/battery/thermal and slower-network measurements remain
open. Emulation and root-font stress do not certify real touch or browser zoom.

Remaining broader work includes relative text throughout other controls, complete
state/assistive-technology coverage, cross-engine select adaptation, the user's
visual review and all per-app migration/feature gates. Resume's existing 286/288
baseline remains unresolved; no sibling commit or feature-suite pass is claimed.

Final gates pass: Cloakyard `vp check` (71 formatted, 23 linted), `vp build`,
extracted inline-module syntax/lint, deterministic shader rebuild, all five
standalone contract checkers and 25/25 isolated portability assertions. Contract
hash prefix: `5f24d99e3a9a`. Production output remains 242.40kB JS / 28.52kB CSS;
no Air runtime import was added. Temporary browser test tabs and overrides were
removed. The user's reference tab and existing servers were left in place.

## Component foundations and canonical ownership — 2026-10-12

Cloakyard's main repository is now the explicit upstream authority in the contract,
root README, `design/air/README.md` and every derived DESIGN document. Product
appendices add domain constraints; wrappers adapt APIs without changing the skin.
The central `design/air/COMPONENTS.md` records component coverage and remaining
state/browser/feature work. Candidate revisions remain under design review.

Bundle provenance identifies the source repository/directory, review status and
exact contract SHA-256. The standalone checker rejects mismatched provenance or
versions in addition to existing CSS/module drift. In the main repository it
also compares canonical contract, CSS and study assets to their generated copies,
so forgetting to synchronize a source edit fails the same CI command. Both validators synchronize to
each app. The HTML uses a stylesheet URL pinned by its content hash: the browser
was observed holding an earlier unversioned stylesheet after a reload, and the
versioned URL loaded the correct custom primitives. This is a preview cache fix,
not a runtime dependency on the source repository.

The portable contract now defines field/choice/overlay anatomy and acceptance in
detail. Shared primitives use relative body/label/help/editable tokens. Fields have
read-only and multiline treatment; checkbox/radio glyphs share Air's boundary,
geometry and selection colours while retaining native semantics. Segmented choices
use native radio groups. Forced-colour mode restores native glyphs and system
selection colours. The export dialog has relative type, wrapping actions and
scroll containment/padding. A native skip link reaches the reference's main region.

### Review findings corrected

Reviewed against the [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md)
with Air's canonical visual rules retained:

- `design/air/air.css:29` — shared fixed-size text did not respond to root-font
  enlargement; component type now uses relative semantic tokens.
- `design/air/components.html:2543` — field help lacked complete programmatic
  associations and required/read-only/disabled/multiline states were absent;
  expanded labelled specimens now connect help/errors and preserve entered text.
- `design/air/components.html:2724` — the standalone alignment buttons had no working
  selection handler; native grouped radios now own selection and arrow traversal.
- `design/air/components.html:4519` — a success message remained after subsequent
  invalid edits during testing; the input boundary now clears stale success
  without validating midway through typing/composition.
- `design/air/air.css:304` — checkbox/radio appearance depended on platform defaults;
  shared geometry now applies, with explicit system-colour fallback.
- `design/air/components.html:2231` — reference navigation lacked a skip destination;
  the visible-on-focus native link now moves focus to the main region.

### Recorded evidence

`evidence/air-03-component-foundations-2026-10-12.json` records:

- 32 layout cases: eight desktop/laptop/tablet/phone/landscape sizes × both themes
  × 100%/200% root font. No page or component horizontal escape; every choice
  label is at least 44px and coarse-pointer segments are at least 44px high.
  Phone editable text measures 16px normally and 32px when enlarged.
- Invalid submit focuses the first invalid field and retains both errors; valid
  correction preserves multilingual multiline text. Editing clears stale success;
  reversed ranges stay invalid. Read-only content resists typing and Tab skips the
  disabled field. Four theme/size focus checks retain one 2px zero-offset contour,
  transparent border, no shadow and visible error text.
- Mixed checkbox/child synchronization, Space selecting all, radio and segmented
  arrow navigation, rendered disabled states and switch Space behavior. Forced-colour
  emulation uses native glyphs (`appearance:auto`, no custom pseudo-content);
  reduced-motion choice interaction creates zero animations.
- 36 PDF/IMG/Resume native export-dialog cases at six sizes and both themes: modal
  state, viewport containment, no horizontal overflow, initial field focus and
  Escape return all pass. Nine additional 200% dark-theme journeys traverse every
  dialog control at laptop, narrow phone and short landscape. Hit testing confirms
  focused controls remain visible instead of hidden beneath sticky actions.
- Four saved, visually inspected captures: `air-03-components-fields-laptop-dark`,
  `air-03-components-choices-laptop-light`, `air-03-components-choices-phone-dark`
  and `air-03-components-fields-text200-phone-light` (all `.png` in `evidence/`).
  No console warnings or errors. Temporary overrides and audit tab were restored.

The field form is explicitly a local interaction study, not a product export.
The central matrix keeps compound fields, busy/retry actions, actual popovers,
tooltips, destructive/invalid overlays and specialised editor states open. Other
editor typography is not certified by the shared primitive pass. Root-font and
forced-colour emulation do not certify real zoom, software keyboards, screen
readers or Safari/Firefox. Production apps remain unmigrated; Resume's 286/288
baseline is unresolved. Sibling candidate sync retains separate commit gates.

Final gates pass: `vp check` (73 formatted / 23 linted), `vp build`, inline-module
syntax/lint, deterministic shader verification, exact-copy synchronization,
all five standalone checkers and 40/40 isolated portability assertions. Contract
hash prefix: `5bd4b3b1f158`. Production output is unchanged at 242.40kB JS and
28.52kB CSS. No product runtime import, push, deployment or sibling commit was made.

## 2026-10-12 — compound fields and action states

Bounded reference refinement; the detailed design remains under review. Canonical
sources are `design/air/air.css`, `components.html` and `contract.md`. The same
candidate contract and bundle are synchronized to all five web repositories;
production imports and real processing flows are unchanged.

### Changes

- Search/clear and numeric-unit fields share one outer boundary. Input focus
  replaces it; clear-button focus identifies only its 44px action with an inset
  ring. The empty clear slot reserves geometry and is absent from tab order.
  The initial inspection found a height change caused by the reference's generic
  hidden rule; a reserved action slot fixes it without overriding hidden semantics.
- The local template search supports clear, no results, accent/case normalization
  and composition completion. Quality accepts native whole-number input within
  1–100, validates on blur/apply, and keeps the applied value visible when an
  invalid draft is being corrected. No image or file is processed.
- The explicit action-state study supports start, success, failure, retry and
  cancellation. All labels reserve their intrinsic dimensions; busy remains
  readable/focusable and guards duplicate activation. A separate live status
  reports outcomes. Study resolution controls return focus before disabling;
  ordinary production completion must not move focus. No new motion or dependency.
- Removed the reference's inert Cancel/Reset sample buttons. Working actions now
  demonstrate their semantics; product async lifecycle and stale-result guards
  remain separate required tests.

### Recorded evidence

`evidence/air-03-compound-actions-2026-10-12.json` records:

- **32 final layout cases:** 1920×1080, 1440×900, 1280×800, 1024×768, 768×1024,
  390×844, 320×568 and 844×390, in both themes at 100%/200% root font. Zero
  page/component horizontal escape. Every action-state label keeps its width and
  height; empty/populated search geometry stays identical. Long queries scroll
  inside the field. Clear targets remain 44×44px; phone input text is 16px/32px.
- **16 interaction records:** native search Tab/Enter and focus return, absent
  empty-clear tab stop, case/accent filtering, no-results recovery, simulated IME
  composition boundary, four invalid numeric submissions, native arrow stepping,
  valid apply, retained applied value, busy duplicate Enter/Space/programmatic-click
  rejection, error/retry/success and cancellation. Values and status messages are
  recorded, not inferred from screenshots.
- **12 focus probes:** both fields and clear action at laptop/phone in both themes.
  Input focus has a transparent outer border, one solid 2px zero-offset group
  outline and no inner outline/shadow. Clear focus has its own inset 2px outline;
  the group outline is `none`. Computed outline width alone is insufficient: this
  browser reports a width even for `outline-style:none`, so style is recorded too.
- A 320px/200% translated-label stress case preserves all action dimensions,
  including wrapped height. A long suffix wraps within half the field without
  overlapping the editable value or escaping its container.
- Forced-colour and reduced-motion emulation preserves readable system colours,
  one focus boundary, a 44px clear action and zero busy-button animations. Shared
  read-only/disabled shell styles were probed; clear remains hidden even without
  the gallery's generic hidden rule. Physical devices/screen readers remain open.
- **18 export-dialog regressions:** PDF/IMG/Resume at laptop/tablet/phone in both
  themes retain native modal state, initial field focus, containment, no overflow
  and Escape focus return. An initial programmatic click probe correctly returned
  to its previously focused search field; the final matrix uses focused native
  Enter activation to exercise the actual trigger journey.
- Four saved and visually reviewed PNGs: `air-03-compound-laptop-dark`,
  `air-03-actions-tablet-light`, `air-03-compound-phone-light` and
  `air-03-number-text200-phone-dark`. No console warnings/errors. Temporary browser
  overrides and the audit tab were removed; the user's reference tab is untouched.

The action outcomes are deliberately manually resolved simulations; they do not
certify product processing, cancellation or race handling. Real search loading,
result selection, native IME/software keyboards, actual browser zoom and other
browser engines remain required. Next component work: popovers/tooltips/context
menus, destructive/invalid overlays, then remaining specialised editor controls.
Resume's 286/288 feature baseline and all product rollout gates remain open.

Final gates pass: `vp check` (74 formatted / 23 linted), `vp build`, inline-module
syntax/lint, exact-copy synchronization, all five standalone contract checkers and
40/40 isolated portability assertions. Contract hash prefix: `9806c42e6fab`.
Production assets remain 242.40kB JS / 28.52kB CSS. No runtime adoption, sibling
commit, push or deployment is included in this checkpoint.

## 2026-10-12 — floating controls and safe action handoffs

This bounded reference checkpoint adds settings popovers, action/context menus,
tooltips, invalid rename and safe remove/restore dialogs. Air's canonical contract,
CSS, interaction source and coverage map remain in the main Cloakyard repository.
All actions affect an in-memory sample; product files and processing are untouched.

### Design and implementation

- Floating planes share opaque theme surfaces, 12px corners, quiet shadow, 8px
  trigger offset and 16px viewport clearance. Menus have inset 40px fine / 44px
  coarse rows, neutral highlight, blue checked marker, visible disabled commands
  and a separated danger action. Relative typography wraps within available space.
- Unstyled Base UI 1.9.0 owns navigation, positioning, dismissal and focus. Air
  owns the appearance. A small Shift+F10/ContextMenu trigger adapter bridges the
  embedded browser's missing synthesized contextmenu event; it does not implement
  menu navigation. More and contextual menus expose the same actions.
- Rename validates whitespace and retains the previous name. Confirmation begins
  on Keep sample and ignores outside presses. Removal focuses Restore sample;
  restoration retains the edited name/review mark and focuses its new More button
  before Restore becomes disabled. That last focus handoff was corrected in testing.
- The tooltip explicitly supplies its role and description association; the
  library alone did not expose the association in this adapter. Hover remains
  hoverable, Escape dismisses, and the trigger works without a touch tooltip.
- The React study is built to one local, lazy module with ten bundled package
  licenses. It costs **557,054 bytes / 142,703 gzip**, within its 150 kB study-only
  ceiling. It adds no production import. Actual app adoption must reuse the app's
  React runtime and pass its own bundle/performance gates.
- Loader and module each carry content revisions. A failed dynamic-import fetch
  initially could not recover because the browser cached the rejection. Deliberate
  retry now uses a fresh URL and restores focus to View settings after mounting.
  The observer disconnects at the first attempt, so failure cannot trigger a loop.

Primary API references consulted: [Base UI Popover](https://base-ui.com/react/components/popover),
[Tooltip](https://base-ui.com/react/components/tooltip),
[Context Menu](https://base-ui.com/react/components/context-menu) and
[Alert Dialog](https://base-ui.com/react/components/alert-dialog). These supply
behavioral primitives; the family contract remains the design authority.

### Recorded evidence

`evidence/air-03-overlays-2026-10-12.json` records:

- **56 layout configurations / 224 surface checks:** 1920×1080, 1440×900,
  1366×768, 1280×720, 1024×768, 768×1024, 844×390, 320×568, 375×812,
  390×844, 430×932, 639×800, 640×800 and 641×800; both themes at 100%/200%
  root font. Each opens settings, the action menu, rename and confirmation. All
  fit the viewport without horizontal escape. Keyboard opening is immediate;
  dismissal returns to the trigger, with surface-first rename focus on coarse
  pointers. Root-font stress is not actual browser zoom.
- **15 interaction records:** keyboard context entry, invalid and valid rename,
  actual-origin focus restoration, checked actions, Home/End/typeahead, safe
  confirmation focus, Escape cancellation, remove/restore, tooltip association
  and dismissal, settings updates, disabled command rejection and outside-press
  protection. The disabled-command probe deliberately focuses an unavailable row
  before Enter to verify its guard; ordinary navigation skips it.
- **15 enlarged-text focus checks** across laptop, 320px phone and short landscape:
  the invalid field and subsequent actions remain visible/reachable as the dialog
  scrolls. Long content scrolls internally; header/footer are not claimed fixed.
- Pointer entrance timing/interruption, immediate keyboard reopen, delayed hover,
  hoverable tooltip, forced-colour focus/borders and reduced-motion emulation.
  The raw CSS/keyframe measurement difference is documented in `motion-review.md`.
- Deferred loading makes no bundle request before the study approaches the
  viewport. A blocked-module test exposes Retry examples; recovery mounts the
  study and restores focus. Normal operation reports no console warnings/errors;
  the deliberate network-block case is kept separate.
- Four saved, visually reviewed PNGs: `air-03-menu-laptop-dark`,
  `air-03-popover-laptop-light`, `air-03-confirmation-phone-dark` and
  `air-03-rename-text200-phone-light`. Temporary audit tabs and viewport/media/touch
  overrides were removed; the user's reference tab remains untouched.

The final matrix uses settled keyboard focus between menu navigation and activation;
an earlier automation sequence advanced before that focus update and was rerun.
Real touch/software keyboards, actual zoom, assistive technology, Safari/Firefox,
nested/stacked overlays and production processing remain open. The complete system
still needs user visual sign-off before rollout. Resume's 286/288 baseline remains
unresolved; sibling candidate synchronization does not authorize sibling commits.

Final gates pass: `vp check` (79 formatted / 27 linted), `vp exec tsc --noEmit`,
`vp build`, deterministic overlay rebuild/license verification, exact-copy sync,
all five standalone contract checkers and **50/50 isolated portability assertions**
(13 files per dependency-free fixture). Contract hash prefix: `dc6032235f40`;
overlay module: `cd7f69ff30c0`. Production output remains **242.40kB JS / 28.52kB
CSS**. No runtime adoption, sibling commit, push or deployment is included.

## 2026-10-12 — commit-all checkpoint and implementation plan

At the user's request, saved the outstanding canonical reference copies, local
contracts, audits and validation tooling in all sibling repositories. Product UI,
KERR and native macOS sources remain unchanged. No push or deployment occurred.

- CloakPDF `f960092`: `vp check`, `pnpm check:dead`, 355/355 unit tests (34 files),
  `vp run build` and 138-file deployment asset gate pass. Knip initially found the
  portability checker unreferenced; adding the actual `design:portability` package
  script fixed it without an ignore. The same useful alias is exposed in all apps.
- CloakIMG `2a639c4`: `vp check`, 470/470 tests (46 files), `vp run build` and the
  100-file deployment asset gate pass.
- CloakDrop `9340c6d`: Astro check (19 files, no errors/warnings/hints), asset sync
  (all seven current) and home/privacy/404 build pass. Native sources are untouched.
- CloakResume `5367f46`: check, TypeScript/build/PWA and the **complete serial
  288/288 tests in eight files, zero skipped**, pass in **386.58s**. The two old
  failing template cases first passed a targeted diagnostic run. Entry failures
  now capture rendered page/focus/button state and a screenshot before rethrowing.
  No timeout/assertion/retry policy or runtime source changed. The old failing
  baseline is superseded by this fresh full pass, not claimed permanently fixed.
- All five contract checkers and 50 isolated portability assertions pass. Exact
  synchronization verifies six standalone DESIGN.md files including Drop's site.
  Post-commit hook formatting is covered by a final sync check.
- Cloakyard `vp check` (80 formatted / 27 linted) and `vp build` pass; production
  output remains 242.40kB JS / 28.52kB CSS.

[IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md) sets the base closure, production
adapter strategy, product order, commit slices, validation matrix, output invariants,
legacy cleanup and final family review. The existing exhaustive TODO remains the
scope tracker. The plan retains detailed visual review before runtime adoption;
this request was to commit and plan, so no product implementation began.

## 2026-10-13 — reading and recovery reference

Canonical `design/air/reading.html`, `recovery.html` and `pages.mjs` add full-page
patterns to the reference. Shared navigation/footer, quiet display typography,
65ch prose, a responsive native contents disclosure and ruled definition rows
extend Air beyond the gallery. Privacy wording is explicitly illustrative; no
product policy, router, processing, persistence or native source is replaced.
The recovery page covers a missing page, preview interruption and an editable
sample note. Storage failure and preview outcomes are labelled simulations;
session saving/restoring, the text backup and unsaved-navigation guard are real.

The portable contract now defines these patterns, keyboard behavior, reading
measure, truthful recovery copy and output boundaries. All five bundles include
the pages and content-versioned behavior module. Gallery links carry the explicit
appearance choice; system remains the default. The integrity checks reject missing
page behavior and altered reading markup in an isolated standalone checkout.

Evidence: [raw observations](evidence/air-03-reading-recovery-2026-10-13.json).

- **136 configurations:** two pages × 17 sizes × light/dark × normal/200% root
  text. Sizes: 1920×1080, 1440×900, 1366×768, 1280×800, 1024×768, 768×1024,
  844×390, 320×568, 375×812, 390×844, 430×932; breakpoint neighbours 639/640/641
  and 959/960/961 at 800px high. Coarse input was emulated at widths ≤1024.
  No horizontal container/text overflow or undersized checked targets; one h1 per
  page. No external network assets. The local inline SVG select arrow is not an
  external request; the measurement excludes data URLs from that classification.
- Keyboard skip/section links move focus to their real targets. Contents Escape
  collapses and returns focus to its summary. Native contents still toggles with
  JavaScript disabled; reading content remains available and unavailable sample
  actions stay hidden. System light/dark, reduced-motion and forced-colour focus
  were checked. Recovery and reading have no ambient animation or shader work.
- Failed save and preview retry preserve exact note text and initiating focus.
  Storage failure does not mark valid note contents invalid. Successful retry
  updates the heading as well as the status; successful save restores on reload.
  An unsaved edit emits the browser's beforeunload dialog and cancelled navigation
  retains the page. Saving clears the guard. A real downloaded UTF-8 backup matches
  the edited note including newlines, accents and Japanese characters byte-for-byte.
- The initial data-URL download did not complete in the embedded browser. Replacing
  it with a temporary local Blob URL and attached download anchor fixed delivery;
  the URL is released after the browser begins reading it. The interface requests
  verification of the downloaded file and does not falsely claim durable saving.
- Gallery appearance handoffs and the existing export dialog pass after settled
  load. The raw record retains an early click that preceded opening, followed by
  the successful focused dialog check. No console warnings/errors were observed.
  Long translated recovery actions also fit 320px at 200% text.
- Final specificity review caught the page link reset overriding primary-link
  text colour. Excluding `.air-button` from that reset restores exact link/button
  parity. Eight rendered checks across laptop/tablet/390px/320px in both themes
  give **14.83:1 light / 13.92:1 dark** primary-action text contrast. Layout bounds
  remain intact; this correction changes colour only.
- Six saved, visually inspected screenshots: laptop reading/light, tablet
  reading/dark, phone recovery/light and dark, 320px reading at 200% text, and
  laptop missing-page/retry actions in dark mode.
  Audit tab and temporary viewport/touch/media/font overrides were removed.

This is Chromium reference evidence. Root-font enlargement is not browser zoom;
Safari/Firefox, physical touch/software keyboard, assistive technology and actual
product persistence/failure flows remain open. The sample's 404 label does not
assert a server status. Detailed user review remains required before rollout.

Scope review found no production Air imports, output-style changes, new external
dependencies or native edits. New page styles are shared and token-based; obsolete
data-URL download code was removed. Existing production styles remain tracked for
removal in their migration slices. The component matrix, exhaustive TODO, handoff
and implementation plan now point to upload/drop and progress/cancel/retry next.

Validation also resolves all **32 local page links and anchors** and checks the
new module and gallery inline script syntax. Final gates:

- Cloakyard: `vp check` (87 formatted / 29 linted), `vp build`, syntax and diff
  checks pass. Production output remains **242.40kB JS / 28.52kB CSS**.
- All five standalone design checkers and **60/60 portability assertions** pass
  with 16 files per isolated fixture. Six complete DESIGN.md copies match the
  canonical contract (`cc0c56b98f5a`); final CSS is `d5d711391750`, page behavior
  `11af689c6047`. These are design-review assets, not runtime adoption.
- PDF: check, dead-code check, **355/355 tests** in 34 files, build and 138-file
  deployment limit pass. Saved as `bf0777a`.
- IMG: check, **470/470 tests** in 46 files, build and 100-file deployment limit
  pass. Saved as `a63b87e`.
- Drop: seven assets current, Astro check (19 files, no errors/warnings/hints),
  three-route build and standalone checks pass. Saved as `e35933c`; no native edits.
- Resume: check, build/PWA and final **288/288 serial tests** in eight files,
  zero skips, pass in **384.00s**. Saved as `e110863`. The first full run had two
  failures: a detached Remove button after viewport reflow and a Classic
  Sidebar/Letter readiness timeout. Both passed a focused diagnostic run, then the
  complete suite passed unchanged. No runtime source, assertion, timeout, retry
  or test was modified. This is a passing commit gate, not a claimed fix for the
  intermittent failures. Logs:
  [initial full run](evidence/resume-reading-gate-failed-2026-10-13.txt),
  [focused diagnostic](evidence/resume-reading-gate-targeted-2026-10-13.txt),
  [final full run](evidence/resume-reading-gate-passed-2026-10-13.txt).

No product redesign, push or deployment occurred. The detailed design review and
remaining component/browser/device requirements still precede rollout.

## 2026-10-13 — file intake and measured progress reference

Canonical `files.html` and `files.mjs` extend the shared page family with one matte
file area and a separate text preview. Browse/drop/paste share validation, selected
names wrap, one action leads each state, and progress uses actual completed bytes.
The reference reads UTF-8 `.txt`/`.json` files up to 4 MiB with a safe, bounded
1,200-code-point preview. It does not parse JSON, decode images, unlock PDFs,
import résumés, upload, persist or modify the original file. Manual halfway pause,
interruption and unknown-total presentation are explicitly labelled study controls.

The source audit reviewed PDF's `FileDropZone.tsx`/`ProgressBar.tsx`, IMG's
`DropZone.tsx` and Resume's `CloakWorkbenchLanding.tsx`. Domain formats, encryption,
HEIC/HEIF MIME fallbacks, batch mode, preview cleanup and saved-JSON validation stay
with their existing adapters. Clipboard denial now has an explicit shared recovery
rule. Those actual product operations still need validation before adoption.

Evidence: [raw file-study observations](evidence/air-03-files-2026-10-13.json).

- **68 configurations:** 17 sizes × light/dark × normal/200% root text. Sizes are
  1920×1080, 1440×900, 1366×768, 1280×800, 1024×768, 768×1024, 844×390,
  320×568, 375×812, 390×844, 430×932, and 639/640/641/959/960/961 × 800.
  Paused progress, selected file, preview and expanded study options were visible.
  No horizontal document/component overflow or undersized inspected targets.
  Coarse pointer emulation applied at widths ≤1024. Long filenames, translated
  actions and unbroken preview text also fit 320px at 200% root text.
- **27 interaction observations:** actual native Browse with known local fixtures,
  exact UTF-8 output, same-file reselection/input reset, malformed UTF-8 failure,
  cancel before a real FileReader callback, manual pause/continue, cancellation
  with retained partial text, retry and focus recovery. Unknown totals omit current
  and maximum values and show bytes/phase without a determinate fill. Keyboard
  cancel returns focus; the skip link reaches the main region.
- Synthetic DataTransfer/ClipboardEvent fixtures verify nested drag stability,
  accepted drop propagation, missed-drop navigation protection, wrong type/count/
  size retaining the valid file, and paste selection. Tab-local clipboard API
  mocks verify denied/empty/successful reads and late results after selection or
  cancellation. These are handler checks, not OS dragging or actual clipboard
  permission evidence. No user clipboard was read or changed.
- Nine deterministic lifecycle tests cover UTF-8 across 3-byte boundaries,
  code-point preview bounds, empty/malformed files, invalid acquisition retaining
  input, measured pause/resume, duplicate starts, cancellation/retry, interruption,
  incomplete reads and late completions after cancel/replacement/removal/disposal.
  Deferred readers intentionally ignore AbortSignal to verify stale results cannot
  publish. Run `node --test scripts/test-air-file-workflow.mjs`.
- Native no-JS content and navigation remain available; unavailable interactive
  controls stay hidden. System light/dark, forced-colour keyboard focus and reduced
  motion pass. No active animation or shader work occurs during reading. Console
  has no warnings/errors; all observed resources are local CSS and two modules.
- Six saved and visually inspected captures: laptop/light full page, laptop/light
  working area, tablet/dark, 390px light/dark and 320px enlarged filename. Final
  captures use the full emulated page surface because the host-panel screenshot
  API cropped/scaled emulated viewports. Layout measurements use the page's actual
  viewport and content bounds. Temporary tab/media/touch/viewport overrides were
  cleared and the audit tab was closed; existing user tabs/server remain.

Shared rules are in the portable contract's **File acquisition and measured
progress** section. The component matrix, TODO and implementation handoff now point
to lists/layers/history and real adapter gates. All 47 local page links/anchors
resolve. Existing production styles remain in place until their tracked migration;
no obsolete alternate upload design, duplicate dependency or compatibility alias
was introduced. No production import changed; Cloakyard output remains
**242.40 kB JS / 28.52 kB CSS**.

This is Chromium reference evidence. Root-font stress is not browser zoom; actual
Safari/Firefox, physical touch/software keyboards, screen readers, OS file dragging,
clipboard permission flows and real format/processing/export invariants remain
open. This checkpoint does not lock the visual system or authorize product rollout.

Repository gates: Cloakyard format/lint, nine lifecycle tests and build pass. PDF
check/dead-code, 355 tests in 34 files, build and 138-file asset limit pass. IMG
check, 470 tests in 46 files, build and 100-file asset limit pass. Drop's 19-file
Astro check, seven current assets and three-route build pass. All five design
checkers and **70/70 isolated portability assertions** pass with 18 files per
fixture, including missing-file-behavior and altered-file-page detection. Resume
check/build/PWA and its complete serial suite pass: **288/288 tests in eight files,
zero skips, 384.70s**, on the first full run of this checkpoint. Historical flakiness
remains a separate concern; no assertions, timing or source were weakened.
[Full serial gate log](evidence/resume-files-gate-passed-2026-10-13.txt).

Final consistency review replaced the native disclosure marker with the existing
Air chevron and Escape/focus behavior, removing duplicate summary styling. The
file disclosure fills its working column rather than inheriting the reading
column's 65ch cap. The 68-case matrix was repeated after the shared-disclosure
change, with a final width-alignment spot check. The lifecycle module was unchanged.
The evidence retains initial and final observations; the six unique screenshots
show the final composition (the filename stress image excludes the disclosure).
All final reference checks and bundle hashes were revalidated before commit.

Final pinned revisions: contract `69673d876d00`, CSS `776013044c75`, file behavior
`7ae954ca6df8`. Local sibling checkpoints: PDF `4dc0eb5` + `fe090e8`, IMG
`df38956` + `d514ae6`, Drop `d65ad03` + `de00cb2`, Resume `60947b9`. The second
PDF/IMG/Drop commits carry the final shared-disclosure consistency correction.
Only reference markup/CSS/cache revisions changed after the product suites;
format/type, standalone integrity, portability and affected UI checks were repeated.
No product runtime or feature behavior changed, and nothing was pushed or deployed.

## 2026-10-13 — collections and final base candidate

The final broad base-pattern pass adds `docs/air/collections.html`. It combines
ruled layer rows, complete names, mixed/filtered selection, a fully custom Base UI
Select, explicit reorder actions, rename/discard, visibility, reversible removal
and branching history. Nested submenus and confirmations use one shared layering
and focus policy. Existing PDF/IMG/Resume code was inspected before defining it;
the product-specific transaction constraints are recorded in the implementation
plan. No product engines or runtime UI imports changed.

[Structured observations](evidence/air-collections-2026-10-13.json) record **76
viewport/theme/text cases**, **16 nested-dialog cases**, **23 interaction
observations**, five reviewed screenshots and final nested-backdrop checks.
Coverage spans 320/375/390/430px phones, 844×390 landscape, 768/1024px tablets,
1280/1366px laptops, 1440/1920px desktops, and both sides of the affected layout
thresholds. Each layout was checked with 16px/32px root text and both themes.
There is no page/control overflow or undersized coarse row action in the final
matrix. Text stress is not real browser zoom; touch/reduced-motion/forced-colour
settings are Chromium emulation, not physical-device or assistive-technology proof.

Interactions cover custom-option selection/typeahead/Enter and focus return,
selection retained outside filters with explicit counts, no results, filtered
reorder disabling, keyboard submenu entry/Escape, a 100th-row keyboard move,
blank/corrected rename, dirty-draft preservation, discard, safe initial focus,
eight settled Tab steps within the nested dialog, removal/Undo focus, undo/redo
branching, no-JavaScript guidance and deliberately blocked module/retry recovery.
Six model tests prove object identity/order, immutable history, branch replacement,
selection reconciliation, invalid/no-op edits and 100-row operations.

Issues found and corrected before this checkpoint: missing Base UI group context,
enlarged-text filter crowding just above tablet width, focus loss after removal or
exhausting Undo, and Base UI's default omission of a nested backdrop. Container
reflow now respects text size; a nested confirmation visibly dims its parent.
The latest mobile sheet capture uses the actual emulated viewport, avoiding a
full-page capture's repositioning of fixed elements. Temporary browser overrides
were cleared and audit tabs closed; the existing user tabs/server were retained.

The attempted combined study exceeded the existing 150,000-byte gzip limit.
It was split into independent per-page lazy modules without increasing the limit:
overlays **142,703 bytes gzip**, collections **147,472 bytes gzip**. Both contain
local pinned dependencies and ten recorded licences. Production apps must reuse
their own React runtime and import individual primitives, never these demo bundles.
The shared loader has versioned URLs and an explicit retry. Standalone integrity
checks now require the collection assets and reject an altered collection page.

Passing gates: Cloakyard `vp check`, explicit TypeScript, `vp build`, six collection
tests, deterministic two-bundle rebuild, exact six-spec sync, all five standalone
checkers, and **75/75 isolated portability assertions** (20 files per fixture).
PDF: check, dead-code, **355/355 tests**, build and 138-file deploy asset check.
IMG: check, **470/470 tests**, build and 100-file deploy asset check. Drop: 19-file
Astro check with no diagnostics, seven current assets and three-route build.
Resume: check/build/PWA and its first complete serial suite, **288/288 tests in
eight files, 386.12s**, with no skips or weakened assertions. Historical timing
flakiness is not claimed fixed.
[Resume gate log](evidence/resume-collections-gate-passed-2026-10-13.txt).

`DESIGN_FREEZE.md` closes broad exploration into one review candidate. Detailed
user approval remains open. Actual browser/device, format/IME/AI/output, shader
performance and specialised product-state gates remain mapped to their owning
implementation. Next after visual lock: **AIR-04 shared foundation + Cloakyard
home**, then PDF, IMG, Resume and Drop. KERR becomes link-only in the home piece.
No production adoption, native UI change, push or deployment occurred here.

## 2026-10-13 — final review lock and first home implementation

The user authorized “One final glance over on design then after that let's start”.
The delegated review is complete. The expanded gallery navigation overflowed at
390px after Collections was added; wrapping/min-width fixes it. Eight checks at
320/390/768/1440px in both themes have no document overflow. Desktop landing and
IMG, phone Resume and tablet PDF were visually reviewed. The final baseline is
Air 1.0.0, contract `4232d7b9e8e0`; this is design approval for implementation,
not a claim that every real product/device state is validated.
[Final glance](evidence/air-final-glance-2026-10-13.json).

AIR-04 is implemented **in the working tree**, with the pinned Air CSS imported
at runtime. Header, hero, open product rows, KERR link-only section, principles,
footer, metadata and social artwork now share the family language. A native
in-flow disclosure replaces the previous floating mobile menu. Hash navigation
handles initial loads, encoded/malformed fragments, keyboard focus and back/forward.
Closing the menu restores trigger focus before a new-tab link, while hash links
handoff to their destination. A six-link no-JS directory remains available.

The home needs CSS/native links/disclosure only: no study bundle, new UI library,
shader payload, external font, remote icon or API is loaded. The horizon retains
the reviewed two-plane geometry, with one finite 900ms CSS arrival. Reduced motion
removes animation and forced colours omit the artwork. Live Shaders are still a
separate planned enhancement; no GPU/battery claim is made. The 704px header
breakpoint is a documented content collision threshold for brand + three labels

- Source; 352px hides the wordmark while retaining the named home link. Container
  queries follow enlarged type, in addition to the shared 640/1024 composition steps.

Passing observations and gates:

- **76 layout combinations**: 11 contract viewports plus 639/640/641, 703/704/705,
  1023/1025; light/dark; 16/32px root text. No document or measured text overflow.
  This is enlarged-text stress, not browser zoom. Native Firefox separately
  verified actual **200% page zoom**.
- Chromium keyboard menu/Enter/Escape, trigger/anchor focus, back/forward,
  malformed and encoded hashes on reload, skip link, 44px coarse targets,
  reduced-motion, forced-colours, and production no-JS directory pass. No console
  warnings/errors were observed. Resource inspection shows only local JS/CSS/mark.
- Real Firefox **157.0.1**: desktop rendering, actual 200% zoom and focused tool
  anchor. Real Safari **27.0.1**: desktop rendering, 390×844 native responsive
  disclosure, Escape focus return and anchor handoff; 768×844 open product rows.
  Browser native accessibility trees expose the links and disclosure state.
- **122 computed text contrast pairs** pass: minimum 5.19:1 light / 8.48:1 dark.
  Desktop light, tablet/phone dark, lower-page/footer, Safari phone/tablet and
  Firefox zoom screenshots were inspected. Social artwork rendered at 1200×630.
- **13/13 public destinations return HTTP 200**, including all apps/KERR, GitHub
  source repositories, author and licence. Existing destinations are preserved.
- `vp check`, explicit `tsc --noEmit`, production `vp build`, `git diff --check`,
  exact six-spec sync, five standalone design checks, **75/75 portability
  assertions**, and **15/15 file/collection reference tests** pass. Sibling runtime
  sources are unchanged; their preceding full-suite evidence is not rerun or
  relabelled as a fresh product test.

Legacy cleanup: removed ToolCard, pipeline/KERR illustration, remote-mark fallback,
old palette/typography/layout rules, unused registry aliases and both WOFF2 assets
(75,332 bytes). Authoritative README/CLAUDE/metadata/artwork now describe Air.
Source search finds no Archivo/JetBrains/font-face/font-path, tool-card, pipeline
or orbital artwork references in the migrated runtime/docs/artwork. Historical
audit records and explicit contract anti-patterns remain as evidence.
The canonical CSS adds shared shells (~45.0 kB raw total CSS versus 28.5 kB before);
JS decreases from 242.4 kB to 234.4 kB. Removed fonts avoid 75.3 kB of raw assets.
[Exact build comparison](evidence/home-build.json),
[baseline](evidence/home-baseline.json).

**Acceptance remains open:** physical-touch interaction and screen-reader speech/
navigation have not been executed. Responsive/touch emulation and accessibility
DOM inspection do not substitute for them. There is no connected physical touch
surface in this session. Under the saved commit gate, the home runtime change is
kept uncommitted and all 13 inventory entries remain `validated: false`. The
reviewed design lock can be committed separately; no push or deployment occurred.
Next: complete these checks, commit AIR-04, then begin PDF entry and shared real
editor adapters. No additional broad design review is needed.

[Layout/interaction evidence](evidence/home-2026-10-13.json) ·
[Destinations](evidence/home-links.json) ·
[Desktop light](evidence/home-desktop-light.png) ·
[Tablet dark](evidence/home-tablet-dark.png) ·
[Phone dark](evidence/home-phone-dark.png) ·
[Footer dark](evidence/home-footer-dark.png) ·
[No-JS](evidence/home-no-js.png) ·
[Safari phone](evidence/home-safari-phone-menu.png) ·
[Safari tablet](evidence/home-safari-tablet.png) ·
[Firefox 200%](evidence/home-firefox-200.png).

Design-lock-only commits: Cloakyard `ea26823`, PDF `e59bcd5`, IMG `0182ec0`,
Resume `b91e39e`, Drop `f507724`. Fresh PDF/IMG/Resume `vp check` and Drop's
19-file Astro check pass. Commit hooks also passed. Runtime implementation and
its evidence remain in the working tree under the outstanding acceptance gate.

### User-authorized local commit and rollout continuation

After the preceding report explicitly identified physical-touch and screen-reader
gaps, the user instructed **“commit then continue”**. The complete AIR-04 working
tree is committed on that authority; those two checks remain open and inventory
validation flags stay false. This supersedes the earlier local-commit hold, not
the evidence itself. Continue with CloakPDF's first bounded production piece.
No push or deployment is authorized or performed.

## 2026-10-13 — real product marks and shader verification

Replaced generic directory glyphs with exact local SVG marks from the four product
repositories. Each renders at 36×36px without recolouring or an extra frame.
Decorative image alternatives are empty because each adjacent heading names the
product. KERR remains a text exploration link. All four assets load in 22 cases
(eleven contract dimensions × light/dark), with no horizontal overflow and unchanged
product/source destinations. Provenance is in `../brand-assets.md`. Check, TypeScript,
production build and the full source validator pass.

The live Shaders 4.0.4 reference passes six desktop/tablet/phone × theme cases, finite
arrival and pointer response, stable idle frame count, still artwork, cold reduced
motion with no renderer request, offscreen disposal, simulated unavailable WebGPU
and immediate keyboard replay. No console warning/error was observed. First draw
on this Mac measured 73–84ms; this is not a GPU or cold-network benchmark. The local
renderer is 2,249,127 raw bytes / 368,615 gzip bytes; its reproducible build and
SHA `f375a59db6e1` pass. This still needs the separate production payload gate.
Production SVG arrival is exactly one 900ms iteration; desktop/phone reduced motion
is fully static, with no shader requests. Live production activation and physical
GPU/battery/thermal coverage remain pending.

The isolated portability fixture initially failed after PDF product sources were
marked implemented: it retained inventory entries for source files not present in
the copied bundle. The fixture now keeps its single bundled stylesheet entry. The
real-repository validator still checks the complete product inventory, and all
negative hash/provenance checks remain. All five repositories pass 75 assertions.
No canonical design token or contract content changed.

[Real mark evidence](evidence/home-real-logos-2026-10-13.json) ·
[Desktop](evidence/home-real-logos-desktop.png) ·
[Tablet dark](evidence/home-real-logos-tablet-dark.png) ·
[Shader evidence](evidence/shader-verification-2026-10-13.json).

CloakPDF's subsequent entry implementation and its feature/output/browser checks
are recorded in its own `docs/air/validation.md`. Homepage base commit: `39c08f9`.
Physical-touch and screen-reader acceptance remain open; no push or deployment.

Continuation commits: PDF `dc20fe6` (entry/recovery); IMG `d6f4cdb`, Resume
`f361733`, Drop `5d79ab9` (isolated portability fixture only). Fresh IMG check +
470 tests and Resume check + 288 tests (292.72s) pass. Drop asset sync, 19-file
Astro check and static build pass. No IMG/Resume/Drop product runtime changes.

## 2026-10-13 — live homepage shader

The user explicitly requested the missing shader before continuing rollout. The
production hero now runs the real Shaders 4.0.4 two-plane composition. The reference
and React adapter share one portable lifecycle. Static SVG renders first; no
shader runs in PDF or other editing workspaces. Corrected the canvas base to match
the page exactly in both themes. React unmount cancels initialization, frames and
observers/listeners. Async draws cannot overlap or drop pointer input arriving
during submission. Resize failure restores the fallback.

Verified 22 viewport/theme cases across all eleven Air dimensions. Native Safari and Firefox
render the light and preserve the tools anchor/focus. Production warm first draw
on this Mac was 53–64ms. Instrumented actual queue submissions completed in
0.5–3.1ms (GPU queue completion plus driver/callback scheduling, not hardware GPU
timestamps); no long tasks were observed in the measured interaction window.
Frames stop at idle. Offscreen and simulated-hidden checks each destroyed their
actual device. Unavailable WebGPU restores the still artwork; cold reduced motion
downloads no renderer. Reference still/replay controls remain functional.

Production output: page entry 75.59 kB gzip; separately requested renderer 294.30 kB
gzip. Build enforces 85/350 kB ceilings and emits the dependency license file. The
large optional-chunk warning remains visible. Five controlled lifecycle tests pass,
covering idle rest, pending-init cleanup, input during draw, reduced motion and
resize failure; browser evidence tests the real renderer separately.

[Evidence](evidence/live-shader-2026-10-13.json) ·
[Recorded pointer response](evidence/live-shader-pointer.gif) ·
[Safari rendering](evidence/live-shader-safari.png).
Physical mobile GPU/battery/thermal measurements remain open. This user-authorized
local implementation supersedes the preceding still-only state, without claiming
those physical checks passed. No push or deployment.

The shared runtime declarations also travel in the portable bundle. All 85
isolated assertions pass across five products. Fresh IMG 470/470 and Resume
288/288 (290.62s) suites and Drop asset/Astro check/build pass; sibling runtime
imports remain unchanged.

Saved continuation: PDF `70e0b70` implements utility headers, route loading and
global recovery with 88 recovery/loading and 132 utility-header layout cases,
355 unit tests, all six standalone output workflows, home-to-editor hand-offs,
dead-code and production build checks passing. Its own validation record and
evidence retain the remaining landscape, deeper-tool and physical-device limits.
Shared lifecycle commits: IMG `a894c1d`, Resume `e22f441`, Drop `bb02e6f`.

## 2026-10-14 — Air 1.0.1 header identity and canvas contrast

The portable rule now fixes the family header mark at 36×36px in landing, reading
and editor headers, including tablet/phone, with at least a 44px interactive target.
The canonical workspace study and CloakPDF editor follow it without increasing
normal toolbar height. The new paper-accent equals the light Air blue in either
appearance, preserving contrast on white document paper. It does not change PDF
content or export colours. Contract hash: `201f7c381b5f`.

All six DESIGN copies and five independent bundles are synchronized. Inventory
scripts read the manifest version to avoid a second version constant. Format/lint,
TypeScript, production build, exact sync, design integrity and portability pass.
Detailed canvas, keyboard, responsive/theme and real-output evidence is in
CloakPDF's `docs/air/validation.md` and `evidence/canvas-2026-10-14.json`.
This patch does not mark other products migrated; physical-device gates remain open.

The reference also removes its old 24px phone override. All six preview presets
(desktop/tablet/phone × light/dark) render a 36px mark without header overflow.
PDF implementation is `7743488`, with final reference copy `f40842a`; IMG portable
copy is `88253d7`, and Drop is `f073a51`. IMG's 470 tests, its build and checks,
and Drop's 19-file Astro check/three-route build pass. Native macOS is untouched.

Resume portable copy `a09ef58`: 288/288 serial tests pass (360.20s), with editor
browser checks against the fixed production build, plus format/lint/types/build.
Its validation record retains the two preceding development-run transients.
All current bundle and portability checks pass; no push or deployment.

## 2026-10-14 — PDF preview recovery checkpoint

PDF `a2935ac` implements one Air recovery strip for missing previews without
resetting document bytes, tool drafts, OCR review, page plans or history. The
canvas fallback remains readable at small fit sizes and enlarged text. Preview
memory is bounded independently of export resolution; unused encoding/rendering
paths and stale OCR references are removed. `cf2cbed` separately fixes a cancelled
AI preparation overtaking a newer retry, found by the required browser gate.

384 units, 28 browser suites, 44 new canvas/grid layouts in both themes,
Safari/Firefox retry and actual 200% Firefox zoom pass. Full output and scope
records are in CloakPDF's `docs/air/validation.md` and compact preview-recovery
evidence. Root lint/types/build, design integrity/isolation and exact six-document/
five-bundle synchronization pass. Air 1.0.1 and its contract hash are unchanged;
the portable PDF appendix now defines recovery. Other panels/products and physical
or assistive acceptance remain open. No push or deployment.

## 2026-10-15 — PDF privacy panels and colour controls

The PDF Redact/Smart Erase slice implements shared Air control anatomy, one pending
mark collection and safe byte-revision ownership for cancellable detection/search.
The shared colour picker removes overlapping targets and hidden-only axes; it
keeps invalid hex drafts, explicit selection and accessible viewport containment.
Native Firefox 200% zoom exposed an offscreen-anchor bug, fixed and rechecked.

44 panel layouts, 22 colour-popup layouts, 200% text, native Safari/Firefox, actual
search/PII, mark undo, stale/cancel/error/retry, all erase methods and geometry
checks pass. 384 units, 16 production smoke and seven extended suites pass; the
final spacing cleanup is followed by the focused layout/behaviour suite. Build,
dead-code, inventory and portability pass. Evidence is in CloakPDF's dated
validation section and `docs/air/evidence/privacy-panels-2026-10-15.json`. The
canonical product appendix and generated DESIGN.md agree; family tokens stay at
Air 1.0.1. Main-repo check/types/build, design and sync/portability pass.

Next: Find & Act and Scrub interiors. Full product/family and physical-device/OS
IME/assistive acceptance remain open. No push or deployment.

## 2026-10-15 — PDF search and scrub checkpoint

The PDF Find & Act/Scrub interiors now use the pinned Air controls and report
styles. Search preserves query/results/inclusion across failure and cancellation,
rejects stale coordinates, and keeps author colours separate from snippet UI.
Scrub has actionable analysis retry, selected-category readiness and explicit
bookmark/form/annotation consequences. Promised mobile apply is awaited before
closing; failures keep work available and repeat Done is guarded.

384 units, 16 production smoke suites, seven extended suites, focused search/scrub
and privacy panels pass (25 browser suites). 44 required layouts and 16 edge-state
examples cover both themes, with enlarged text and forced-colour/reduced-motion
checks. Native Safari and Firefox actions pass; Firefox actual 200% zoom reviewed.
Output tests cover selectable marked text, both annotation modes and scrub category
keep/remove, failure/retry and undo. The final term-padding change receives its own
focused rerun. Full command scope/evidence lives in PDF's `docs/air/validation.md`.

127 lines of unused legacy CSS and dangling motion variants removed. Repository
searches and Knip pass; remaining old shared controls still have real consumers.
No dependency or contract change. Product appendix updated and regenerated; six
portable specs/five bundles remain exact. Main repo check/types/build/design and
portability pass. Physical-device/OS IME/assistive gates remain open. Next: Metadata,
Bookmarks and Attach, including unresolved asynchronous callback contracts in
remaining tool interiors. No full-product completion, push or deployment claim.

## 2026-10-15 — CloakPDF Metadata and date/time

The next bounded PDF slice adopts Air for the document report, metadata fields and
complete calendar/year/time control. Read failure/retry, byte ownership, draft
retention, clear/save/undo/Cancel and mobile Done are tested against real PDF output.
Clearing standard fields retains XMP and says so. Replaced skins, duplicate date
markup and the last legacy popover selector are removed; modal suspension follows
actual Air portals. No dependency added; calendar code is 76 lines shorter.

PDF check/dead-code, 384 units, build/design/portability, all 16 production smoke suites,
seven extended suites and focused metadata/date acceptance pass. Responsive themes,
long text, read/loading failure, calendar targets, nested menus, enlarged text,
native Safari and Firefox actual 200% zoom are reviewed. The production interaction
suite was rerun after the before-paint focus fix. Evidence and screenshots are kept
in CloakPDF `docs/air/evidence/metadata-calendar-2026-10-15.json` and its validation log.
The portable PDF appendix is regenerated from Cloakyard; Air 1.0.1 remains pinned.
Physical-device and assistive-speech acceptance is still open. Bookmarks and Attach
are next; this record does not certify the entire PDF product or web family.

## 2026-10-15 — PDF Bookmarks checkpoint

CloakPDF's Bookmarks panel now follows Air throughout manual/detected entries,
fields, shared nesting menu, reorder/remove/restore, contents options, validation,
cancel/retry and mobile Done. Pending overlays are protected before page insertion.
A shared pending-apply fix retains failed validation for retry and makes concurrent
flush callers await one operation. Applied drafts retire; real output and Undo pass.

390 unit tests, 16 production smoke suites, seven extended suites and focused
Bookmarks/Metadata suites pass. Acceptance covers 22 required layouts/themes,
six container-boundary cases, 12 error/pending/empty states, 200% root text, forced
colours/reduced motion and native Safari/Firefox, including actual Firefox 200%
browser zoom. Physical touch/software keyboards, OS IME and assistive speech remain
open. The full PDF/family migration remains unfinished.

Removed old panel skins/cycling controls, spinner/Toggle imports, global row counter,
silent target clamps and unused outline properties. Existing shared-control consumers
remain intact. No dependencies; editor +1.32 kB gzip, CSS +0.03 kB gzip. The canonical
PDF appendix and portable DESIGN are synchronized; family contract remains Air 1.0.1.
Full evidence is in the PDF repository's dated validation and `bookmarks-2026-10-15.json`.
Next: Attach, including failed-read recovery, retained retry files and name-tree identity.

## 2026-10-15 — PDF Attach checkpoint

PDF commit `8fcdbe8` adopts Air throughout Attach: open rows, complete filenames,
40/44px controls, explicit reading/error/retry, byte-scoped failed selections,
discard/Cancel, guarded immediate actions and Undo. Unicode/duplicate filenames
have distinct identities, nested name trees are supported, additions get unique
sorted keys and removal cleans standard AF/annotation references plus unshared
streams. Shared data survives; unsupported references fail without source changes.
The shared busy overlay now restores the initiating or surviving action instead
of always sending focus to Export. Export regression behavior remains intact.

400 units, 16 production smoke suites, seven extended suites and focused Attach/
Bookmarks pass. All 22 required layouts/themes, 16 edge examples, 200% root text,
forced colours/reduced motion and native Safari/Firefox are reviewed (Firefox at
actual 200% zoom). Final production preview add/remove/Undo passes. PDF check,
dead-code, build/PWA/asset ceiling, inventory and isolated portability pass; root
check/type/build/design/portability and exact six-spec/five-bundle sync pass.

Old skins, name-only removal, unused barrel exports and redundant traversal are
gone. No new dependency; editor 290.52 kB raw / 88.34 kB gzip, CSS 144.58 / 25.29.
Air 1.0.1 is unchanged; canonical PDF appendix and portable DESIGN are updated.
Full details and proof images live in PDF's dated validation and attachment evidence.
Physical-device/OS IME/assistive gates remain open; full product/family completion
is not claimed. Next: Crop and Strip furniture interiors, shared controls and
promised failure/retry handling. No push or deployment.

## 2026-10-15 — PDF Crop and Strip furniture checkpoint

PDF commit `9f64243`: Crop/furniture interiors now use Air throughout their scope, fields, selection,
preview and feedback states. Both await mobile Done and retain failed drafts.
Straighten preserves the catalog and original page geometry, rejecting unsafe
native annotation changes. Full output, cancellation, source ownership and Undo
are covered. Replaced skins, duplicate preview state and void async chains are
removed; no dependency added. 404 units and 25 browser suites pass, alongside
44 size/theme layouts, 12 enlarged-text cases and native Safari/Firefox including
actual Firefox 200% zoom. Product evidence and the portable PDF appendix are updated.
Root checks/types/build/design/portability and exact synchronization pass. Air 1.0.1
is unchanged. Physical-device/IME/assistive gates and remaining tool interiors are
open. Next bounded piece: Signature and its shared controls, then Stamp/numbering
and shell feedback. This is not a complete PDF/family migration.

## 2026-10-15 — PDF Signature interior

PDF commit `24a1965` migrates Signature sources, the drawing pad, background and
placement controls to Air. Strokes survive responsive/tool changes; uploads expose
failure/retry and preserve alpha; mixed-page copies preserve image aspect. Mobile
Done awaits embedding and retains failed placements. Actual PDF raster/text,
metadata, attachments, Undo and Cancel pass. Obsolete skins, Switch/focusRing,
legacy payload property, global Delete listener and void Apply were removed.

405 units and 25 distinct browser suites pass, with 44 mode/size/theme cases,
twelve enlarged-text cases, a contained short-landscape pad, forced colours/reduced
motion and native Safari/Firefox (200% zoom). Final display refinements were checked
again with focused Signature and production motion. Product check/dead/build/design/
portability pass; no dependencies added. Editor 91.13 kB gzip (+1.43), CSS 25.14
(-0.09). Canonical PDF appendix synchronized; family tokens/version remain locked.
Detailed evidence lives in PDF's validation and `signature-panel-2026-10-15.json`.
Physical-device/real OS IME/assistive speech gates and full migration remain open.
Next: Stamp/numbering interiors. Local commits only; no push/deployment.

## 2026-10-15 — PDF Stamp checkpoint

PDF commit `3a9eef1` migrates Stamp to Air with precise fields/sliders, field insertion,
shape/finish and colour controls. Title/time previews match saved tokens; successful
Apply retires its preview before Undo and failed mobile Done preserves the draft.
Native Safari exposed a focus jump; the final adapter keeps focus inside Stamp.
Ink preview/output now share a bounded, released raster cache. Old Stamp controls,
painter, void Apply and dead branches/references are removed; live numbering adapters
remain. No dependencies added; editor 93.05 kB gzip and CSS 25.50.

405 units and 25 distinct browser suites pass, plus focused/motion repeats for final
refinements and a production preview check. Inspected 44 region/size/theme captures,
twelve enlarged-text cases, forced colours and reduced motion. Safari and Firefox
pass, including actual Firefox 200% zoom. Product check/dead/build/design/portability
and root checks/types/build/design/portability/exact sync pass. Product evidence lives
in its `stamp-panel-2026-10-15.json`, check log and three images. Portable PDF appendix
is synchronized. Physical device/IME/assistive gates remain open. Next bounded piece:
Page numbers, then Header & footer and Bates; full PDF/family refresh is unfinished.

## 2026-10-15 — PDF Page numbers and shared precision controls

PDF commit `b7e0c69` completes Air Page numbers: named 3×2 positions, a custom format
menu, colour and precise first-page/start-label/size/margin controls. Preview/output
share formatting; invalid drafts persist and text-fit failures identify the page.
Apply/mobile Done waits, preserves failed work and focus, retires previews before
Undo and offers explicit re-arming. PDF text, cover skipping, metadata, attachments,
geometry and exact Undo restoration are verified.

Stamp and Page numbers share one PrecisionField adapter; inspection corrected a
missing flex layout so numeric rows have 16px separation. Bates shares the Air
position grid. Removed replaced PageNumbers code, duplicated formatting and old
Stamp numeric skins; remaining legacy controls still have live consumers. No new
dependency. Editor gzip 94.92 kB (+1.87), CSS 25.47 (-0.03).

412 units/43 files and 26 browser suites pass: sixteen production smoke, seven
extended and focused Page numbers/Stamp/page geometry. The smoke test now waits
for readiness and confirmed completion instead of racing a disabled control and
brief spinner. All 44 layout regions and twelve enlarged-text cases were inspected,
plus forced colours/reduced motion. Native Safari and production Firefox at actual
200% zoom pass. Native tabs closed, zoom reset; the in-app preview contains a
synthetic PDF and pending Page 1 of N. Evidence and full logs are stored in PDF's
`docs/air/evidence/page-numbers-2026-10-15.*` with three proof images.

PDF and family checks, dead-code audit, build, exact synchronization and portability
pass. Canonical product rules and the standalone DESIGN agree; Air 1.0.1 is unchanged.
Next: Header & footer, then Bates and remaining shell states. Physical touch/software
keyboards, real OS IME and assistive speech remain open. Full PDF/family migration is
unfinished; no push or deployment. The other product repositories remain unchanged.

## 2026-10-15 — PDF Header & footer checkpoint

PDF `f467a87` implements grouped full-width text fields, named token destinations,
shared Stamp field/clock controls, precise Size/Margin and Air Skip first page.
Preview/output use one captured clock and real title; exact output-font metrics
reject overlap/clipping and unsupported/empty text. Drafts survive failures and
reflow; promised Apply/mobile Done, focus, Undo retirement/re-arm and Cancel pass.
Old panel/stage/default reader, TripleRow and native-setter token insertion removed.

420 units in 44 files and 26 browser suites pass, including real PDF text/catalog,
rotation/CropBox/UserUnit, mobile wait/failure/retry, Stamp regressions and all core
features. Reviewed 44 size/theme regions plus twelve enlarged-text captures, forced
colours/reduced motion, Safari and Firefox at actual 200% zoom. Existing compression
comparison is now deterministic against PDF creation timestamps; assertions remain
strict. No dependencies. Editor 95.94 kB gzip (+1.02); CSS 25.47 (unchanged).

Root check/types/build, family design/standalone portability/exact sync and PDF
check/dead/build/design/portability pass. Canonical PDF appendix regenerated into
portable DESIGN; Air 1.0.1 stays unchanged. Evidence, log and two synthetic proof
images live in PDF's `docs/air/evidence/header-footer-2026-10-15*`. Next: Bates, then
remaining editor/shell surfaces. Physical touch/software keyboard, real OS IME and
assistive speech remain open. Local commits only; full refresh is unfinished.

## 2026-10-15 — PDF Bates implementation checkpoint

PDF `9a4b56a` brings Bates affixes, minimum digits, position, colour and precision
controls into Air. Complete/selectable identifiers share preview/output formatting
and geometry, with exact page fit and actionable encoding/sequence validation.
Raw drafts, awaited Apply/mobile Done, failure retry, Undo/Redo retirement, explicit
restart and Cancel pass. Removed StampTools, unused ColorRow and duplicate position
types; retained only shared adapters with live consumers. No dependencies added.

429 units in 45 files, 25 browser suites, format/lint/types/dead code, build/asset
limits, design/17 portability assertions and exact canonical synchronization pass.
Reviewed 44 required size/theme regions, twelve enlarged-text captures, forced
colours/reduced motion and Firefox actual 200% workflow. Editor 96.27 kB gzip
(+0.33); CSS 25.50 (+0.03). Evidence/log/two proofs are in PDF's Bates evidence.

Native checks remain open: Safari stalled at Opening PDF before reaching Bates,
including a clean-origin in-memory fixture; cause is unconfirmed. Firefox native
file selection stayed disabled, while the real app's in-memory fixture workflow
passed. Neither unavailable check is marked passed. Temporary harness/server removed,
native tabs closed and zoom reset. Physical touch/software keyboard, actual OS IME
and assistive speech remain open. The in-app 8132 preview shows pending Bates on a
synthetic PDF. Next: shell loading/error/restored-draft audit, then QR/barcode and
remaining interiors. Canonical PDF rules/portable DESIGN updated; Air 1.0.1 unchanged.
No push/deploy; full PDF/family migration remains unfinished.

## 2026-10-15 — PDF loading and saved-session recovery checkpoint

PDF `8b181bf` brings initial/error intake, measured preview preparation,
error/saved-session notices and processing into Air. Failed restores retain the
original and retry action; later files and departed sessions reject stale results
and release thumbnails. Discard isolation, focus handoffs and StrictMode pass.
Removed legacy Spinner, coloured banners/intake skins and a one-use restore adapter.
No dependencies. Editor 95.90 kB gzip (-0.37), CSS 25.25 (-0.25).

429 units, 26 distinct browser suites and 141 layout/text captures pass, including
verified coarse-pointer targets, keyboard scroll access and forced colours/reduced
motion. Root/PDF check, types, build, dead-code audit, design/17 portability assertions
and exact canonical sync pass. See PDF's evidence for final reruns after presentation
polish. Air 1.0.1 remains unchanged; portable product rules updated.

Native file selection/loading passes in Safari and Firefox. Recovery failure/retry/
focus passes in the real editor in both; Firefox also at actual 200% zoom and discard.
Safari visible Bates Apply passes. One stalled reload reports a hidden page, waiting
animation frame, completed reads and no preview encoding; earlier stalls remain
unattributed without their own trace. No speculative scheduling workaround added.
Temporary harnesses removed, review tabs closed, Firefox zoom reset. Physical touch/
software keyboard, actual OS IME and assistive speech remain open. Next: QR/barcode,
then annotation/form interiors and final legacy cleanup. No full migration claim;
local commits only, no push/deployment. Evidence/proofs/log live in PDF's dated record.

## 2026-10-15 — CloakPDF QR / barcode

PDF `2c3b901` migrates code payload/type/colour/caption and placement controls to Air.
Shared PlacementActions removes duplicated signature buttons; unused WholeDocPanel
Segmented measurement/observer/animation code and QR legacy skins/imports are gone.
Edge placement keeps quiet zones intact; mixed-page copying preserves proportions.
Awaited Apply/mobile Done, retained failures, deduplication, Undo/Redo and Cancel
pass against real output. QR module and quiet-zone pixels match on three mixed
pages; exports remain vector and retain captions/text/catalog data.

429 units, 24 browser suites (16 production smoke, 7 extended, focused codes),
101 focused visual captures, native Safari and Firefox actual 200% pass. An initial
AI modal timing sample found no active animation; unchanged isolated retry and the
full clean smoke run pass. Required check/dead/build/design/17 portability/sync gates
pass. No dependencies; Editor +0.47 kB gzip, CSS -0.04. Canonical product appendix and
portable DESIGN updated, Air 1.0.1 unchanged. PDF evidence/log/proofs live under
`docs/air/evidence/codes-2026-10-15*`. Annotation/form interiors and physical touch,
software keyboard, OS IME, assistive speech and final-size scanning remain open.
Full PDF/family migration is unfinished; local commits only, no push/deployment.

## 2026-10-15 — CloakPDF annotation inspector

PDF **`0c30b05`** migrates tool/font/style/colour/fill/background/glyph controls to
Air and adds cross-page custom annotation selection. Raw numeric drafts and selected
object values survive reflow; selected shape fill and icon editing stay available.
Apply/mobile Done awaits completion and retains failed work. Guarded deferred style/
nudge snapshots preserve Undo/Cancel ownership. All drawing modes, repeated icon
stamping, inline text, vector output and embedded-font fidelity remain intact.

Check/dead, 429 units, build/asset limits and **24 distinct browser suites** pass:
focused annotations, 16 production smoke, seven extended. Legacy panel selectors
were updated; rotation test waits for export-modal exit before the next edit. The
complete reruns pass without relaxing PDF output assertions. 110 responsive regions,
18 enlarged-text states, forced colours/reduced motion, native Safari and Firefox
actual 200% reviewed. Physical touch/software keyboard, real OS IME and assistive
speech remain open. Editor gzip +0.19 kB to 96.56; CSS -0.43 to 24.78; no dependencies.
Retired RangeField and private annotation skins; retained live form/N-up controls.

The PDF product appendix and standalone DESIGN match; contract remains Air 1.0.1.
Root format/lint/types/build/design/17 portability and exact six-document sync pass.
Evidence/log/two PNGs in PDF `docs/air/evidence/annotate-2026-10-15*`; full captures
in `/tmp/cloakpdf-air-review/annotate-*`. Next: FillFormTool, AutoFillTool, NupTool.
This is a bounded migration; the complete PDF/family refresh is still unfinished.

## 2026-10-15 — Air 1.0.2 shared colour wheel

PDF **`917ae41`** adopts the wheel across all nine tools with direct colour controls.
The family source now defines its anatomy, exact polar mapping, brightness/hex,
native precise axes, keyboard/touch and cancellation semantics. Shared opt-in CSS
and `colour.mjs`/types back the working reference and PDF adapter. All six DESIGNs,
five bundles and inventory versions are pinned to 1.0.2 (`bb90f52e0b0a`). IMG and
Resume receive the portable pattern; their live picker migrations remain open.

PDF: check/dead, 429 units, build/asset limits and 25 browser suites pass (wheel,
16 production smoke, seven extended, privacy panels). A final hue-range edge and
keyboard-order assertion pass in focused wheel and production interaction reruns.
Twenty-two required size/theme captures, six text200, forced colours/reduced motion,
actual coarse/touch emulation inspected. Safari pointer/brightness/reopen/focus and
Firefox keyboard/hex recovery at actual 200% pass. Root's three math tests cover
4096 RGB round trips and spectrum/cursor geometry. Portable isolation/drift checks
now include the colour module: 18 assertions per repository. Physical touch,
software keyboards and spoken assistive acceptance remain open.

No dependency added. Removed the old PDF colour plane/point and redundant handlers.
Editor gzip 96.79 kB (+0.23), CSS 25.02 (+0.24). Root format/lint/types/build/design
and exact sync pass. IMG check, 470 tests and build pass. Drop asset sync, Astro
check (zero diagnostics) and build pass. Resume check/build and the complete
production suite pass: 288 tests in eight files (272.96s). Development runs each
had one isolated failure (prism PDF-symbol timeout, then contact focus-ring timing);
the isolated prism retry, all four production focus cases and the full production
run pass without product-code or assertion changes. Its pass log is saved in
Resume `docs/air/evidence/colour-wheel-contract-2026-10-15-tests.log`.
Evidence/proofs/check log are in PDF `docs/air/evidence/colour-wheel-2026-10-15*`.
Portable bundle commits: IMG `d8a3259`, Drop `a42e8b1`, Resume `76d311c`.
Full product/family refresh is still in progress; local commits only.

## 2026-10-15 — CloakPDF Auto-fill

PDF **`58ac944`** replaces the remaining printed-form detection/profile/answer
interior with Air groups, full-width fields and named page actions. Scans/answers
belong to exact bytes; cancelled/stale work cannot replace newer drafts. Failed
rescans and Apply preserve answers; profile storage failures remain explicit and
profile fill never overwrites manual values. Apply/mobile Done awaits output;
Undo/Redo/Cancel and shared preview/output text fitting are covered.

432 units, 24 distinct browser suites (focused Auto-fill, 16 production smoke,
seven extended), check/dead/build/asset/design/18 portability and exact sync pass.
44 size/theme regions, six enlarged-text cases and forced colours/reduced motion
reviewed. Native Safari and Firefox 200% interaction review found stale Undo feedback
and a profile-fill focus loss; both now have passing focused regressions. Physical
touch/software keyboard, actual OS IME and spoken assistive acceptance remain open.

No dependencies. Removed TextField/useId, unused FieldFill re-export and replaced
panel skins; retained controls with live consumers. Editor gzip +0.09 kB to 96.88,
CSS -0.10 to 24.92; 128 assets/77 PWA entries. Only PDF appendix/standalone DESIGN
changes; family Air 1.0.2 remains unchanged. Root format/lint/types/build/design/
portability and sync pass. Evidence/log/proofs in PDF `docs/air/evidence/autofill-2026-10-15*`.
FillFormTool/NupTool and full family work remain open. Local commits only.

## 2026-10-19 — CloakPDF native Fill form

PDF **`7c8723d`** migrates the native AcroForm inspector to Air, including multiline,
custom/multiple choices, editable answers, read-only/unsupported/XFA states and
field-level correction. Exact-byte drafts survive tool/layout changes. Changed-only
writes, empty-choice clearing, promised Apply/mobile Done, failures, Undo/Redo/Cancel
and privacy gating are verified. Native review found and fixed hidden success
feedback in both form tools; Save now retains form focus and Undo clears feedback.

444 units/46 files and 25 browser suites pass (two focused, 16 production smoke,
seven extended), plus final focused and production editor-smoke reruns. 66 size/theme
regions, six enlarged-text views, forced colours/reduced motion and emulated 44px
targets checked; Safari and Firefox actual 200% reviewed. Editable/flattened output
preserves fields/flags/widget geometry, rotated/CropBox/UserUnit pages and catalog.
Independent Poppler renders match exactly across both synthetic pages. Physical
touch/software keyboard, actual OS IME and spoken assistive acceptance remain open.

No dependency; removed final legacy input/switch wrappers, duplicate parser/name
walking and unused export bridges. Editor 322.57/98.39 kB raw/gzip; CSS 141.01/24.64.
The product evidence JSON records the final measured build. Required code/dead/build/
asset/design/18 portability, root checks/build and six-document sync pass. Air stays
1.0.2 (`bb90f52e0b0a`); PDF appendix/standalone DESIGN now specifies these form rules.

Proofs, compact results and command log: PDF `docs/air/evidence/fill-form-2026-10-19*`.
The production review tab on 8132 shows the synthetic form. N-up was already
implemented/validated 2026-10-14; the previous next-step prose was stale. Next:
Select text, then remaining wrapper/stage/provider and obsolete-style consumer
audits. Full PDF/family refresh is unfinished. Local commits only; no deployment.

## 2026-10-19 — CloakPDF Select text

PDF **`eacefdd`** replaces the remaining selection panel skin with shared Air
controls, a copyable excerpt, explicit read/clipboard recovery and keyboard range
selection. Exact byte/page ownership prevents stale actions and retains valid
selection across reflow/tools. Failed writes preserve selection; committed marks
retain Undo/Redo, while Cancel clears the current selection. Pending privacy marks
pause source-text copying. The PDF appendix and standalone DESIGN specify the rules.

Independent output review found baseline-only boxes missing descenders. Selection
bounds now honor font ascent/descent, transformed corners/shear, crop and rotation;
other geometry consumers keep their prior bounds. Real highlight/box/redaction
output, covered-text removal, untouched-page preservation and exact history pass.

453 units/46 files, 26 distinct browser suites (three focused/shared regressions,
16 production smoke, seven extended), required code/dead/build/asset/design/
portability and sync pass. Initial parallel AI animation timing sampling missed a
brief entrance; its unchanged isolated check and complete final serial smoke pass.
52 size/theme regions, six enlarged-text states and forced colours/reduced motion
inspected; emulated coarse targets >=44px. Safari application/Undo and Firefox actual
200% reviewed. Physical touch/software keyboard, OS IME and spoken assistive gates
remain open, as does complex multi-column logical reading-order acceptance.

No dependency added; removed private button/readSlice/palette/timer/duplicate
selection payload. Editor gzip 99.50 kB (+1.11), CSS 24.02 (-0.62); 128 deploy assets,
77 PWA entries. Air remains 1.0.2 / bb90f52e0b0a. Evidence/log/proofs in PDF
`docs/air/evidence/select-text-2026-10-19*`. Next: the six remaining editor wrappers/
providers and legacy-consumer audit. Full PDF/family migration remains unfinished.
Local commits only; no deployment.

## 2026-10-19 — CloakPDF editor wrappers/history and shared icon focus

PDF **`b9738c0`** preserves Undo/Redo/Reset focus at history boundaries and across
responsive inspector mounts. Provider history actions reject calls synchronously
while processing. N-up uses PrimaryAction directly and a settings focus fallback.
Removed unused commit/jumpTo, history base/size/jumpTo/labels and WholeDocPanel.
The live entry/provider/stage dispatch boundaries remain; no dependency added.

Canonical Air aria-disabled icon actions now match the disabled treatment, keep
hover/press inert and retain a full-strength keyboard focus contour. All five
standalone bundles carry the same CSS; contract remains 1.0.2 / bb90f52e0b0a. The
PDF appendix and standalone DESIGN describe focus/history ownership.

453 units/46 files and 25 distinct browser suites pass: complete 16 production
smoke, seven extended, N-up and Select text. Navigation covers 176 cases across all
required viewport classes, breakpoint neighbors, light/dark and enlarged text.
N-up covers 70 layouts and 23 real output sheets. Safari history/apply and Firefox
actual 200% are reviewed; final IAB screenshots include the corrected disabled
focus contour. Physical touch/software keyboard, OS IME and spoken assistive
acceptance remain open. This is not full PDF/family completion.

Validation found and fixed responsive focus stealing and Safari pointer focus.
The AI modal test now records real animation creation before its click, avoiding
a missed 240ms entrance without weakening the assertion. Two extended attempts on
long-lived dev8122 failed before output checks (destroyed compression context, then
rotation fixture not opened); the complete unchanged command passes on fresh
dev8133. An earlier smoke run was intentionally stopped for the final CSS rebuild.
Only completed final runs count as the gates.

Editor 327.04/99.39 kB raw/gzip (gzip -0.11), CSS 138.43/24.05 (+0.03),
128 assets/77 PWA entries. Required PDF code/dead/build/asset/design/18 portability
and root code/types/build/design/portability/six-document bundle sync pass. The
91-surface inventory preserves earlier evidence and leaves device acceptance open.
Proofs and compact results: PDF `docs/air/evidence/editor-wrappers-2026-10-19*` and
`editor-wrappers-checks-2026-10-19.log`; full captures in `/tmp/cloakpdf-air-review/`.
Next: legacy CSS/output-font exceptions and registry/lifecycle consumers.
Local commits only; no push/deployment.

Shared bundle commits: IMG **`aa9f6f8`**, Drop **`0a3a5b5`**, Resume **`286f57b`**.
IMG passes 470 tests/46 files plus code/build/assets/design/portability. Drop passes
Astro (19 files, zero diagnostics), assets, three-route build/design/portability.
Resume passes code/types/build/design/portability and all 288 tests/eight files in
a complete serial production run (361.10s). Its initial development run had one
20-second Academic CV/a4 timeout; the unchanged case passed alone, then the full
production suite passed. No assertion/timeout was changed. These bundle updates
do not claim those products' runtime migration is complete.

## 2026-10-19 — CloakPDF foundation and Select cleanup

PDF **`7bed615`** removes the old Workbench/Ocean Blue token layer and unused UI
fonts. Root typography/surfaces, editor layers, processing scrim and modal stack
consume Air directly. Select preserves full labels with wrapping and a readable
viewport-bounded width; frequent pointer/keyboard interactions and arrow feedback
are immediate. Removed animation/placement-only state and unused label/selection/
scrollbar/pulse rules. Live page-grid optimization and native touch scrolling stay.

The deleted UI assets total 75,332 bytes. All 42 document TTF faces for eleven
embedded families exactly match CSS/registry variants and remain byte-identical;
real Roboto annotation export passes. fonts.css is recorded as output-preservation.
No dependency added; no legacy runtime palette/layer/motion/UI-font consumers remain.

453 units/46 files, 70 N-up layouts with 23 real output sheets and 141 recovery
captures pass. Complete 16 production smoke and seven extended suites pass serially
without retries (25 distinct suites with focused N-up/recovery). All required
viewport classes, light/dark, enlarged text, reduced motion and forced colours
covered; desktop/laptop/tablet/phone screenshots inspected. Safari production
selection/Escape/Apply/Undo and Firefox actual 200% selection/lower action access
pass. Native review tabs closed, zoom restored and isolated dev8133 stopped.
Physical touch/software keyboards, actual OS IME and spoken assistive acceptance
remain open; this is not full PDF/family completion.

Required PDF code/dead/build/assets/design/18 portability and root code/types/build/
design/portability/exact six-document sync pass. Final build retains the same
editor/CSS hashes used by the browser tests. Editor 326.91/99.33 kB raw/gzip,
CSS 132.38/22.81; 126 assets/75 PWA entries. Canonical PDF appendix and standalone
DESIGN are synchronized; Air 1.0.2 / bb90f52e0b0a and shared bundles are unchanged.

Evidence: PDF `docs/air/evidence/foundation-2026-10-19.json`, desktop/phone PNGs and
`foundation-checks-2026-10-19.log`; full temporary evidence under
`/tmp/cloakpdf-air-review/foundation-*`. Next: registry/lifecycle consumers and
remaining full-PDF acceptance, then IMG/Resume wheel adoption and family rollout.
Local commits only; no push/deployment.

## 2026-10-19 — CloakPDF tool registries and session lifecycle

PDF `00bdee0` removes redundant standalone flags/filter/lazy aliases and
obsolete contributor references. Derived disjoint rosters require complete maps,
preserve seven lazy standalone entries and reject inherited/unknown ids. The
standalone navigation API matches actual consumers; editor search/preselection and
constructor handoff remain intact. Live stage/provider/cleanup seams remain.

A reproduced abandoned-queue bug is fixed with existing session ownership. Queued
work never starts after departure; late transforms stop before previews and late
preview URLs retire. Active computation may finish; its result is discarded.

456 units/47 files, 176 editor selections across four device classes and both themes,
176 navigation layouts, 141 recovery captures, 70 N-up layouts/23 real output sheets
and 25 distinct browser suites pass (16 production smoke, seven extended, recovery,
N-up). Stage cleanup, StrictMode, invalid routing, page/history/focus preservation
and stale resource retirement are covered. Screenshot review covers responsive
light/dark and enlarged-text/forced-colour/reduced-motion cases; production IAB
Stamp→Metadata Save/Undo retains Page 2. Safari/Firefox from the previous piece
are not counted as new runs. Physical touch/OS IME/spoken assistive acceptance stay open.

The baseline failed as expected; early harness context/heading errors and responsive
exit timing were corrected. A concurrent capture run was stopped; final fresh serial
recovery passes all assertions. Required PDF code/dead/build/assets/design/18 portability,
root code/types/build/design/portability and exact six-document sync pass. Air stays
1.0.2 / bb90f52e0b0a. Canonical PDF requirements and portable DESIGN are updated.
All 91 inventory surfaces are reviewed/implemented; final validation remains false.
Editor 327.18/98.80 kB raw/gzip, CSS 132.38/22.81; 126 assets/75 PWA entries.

Evidence: PDF `docs/air/evidence/registry-lifecycle-2026-10-19.json`, two proof PNGs
and checks log; full evidence `/tmp/cloakpdf-air-review/registry-*`. Next: legacy
PWA/README screenshots and associated manifest metadata, then remaining PDF/family
acceptance. Local commits only; no push/deployment.

## 2026-10-19 — PDF install previews and OG design

PDF `02552f1` replaces the legacy PWA/README screenshots with four actual Annotate
editor captures using synthetic content and isolated browser contexts. Wide
1440×900 and narrow 780×1688 (390×844 CSS / DPR 2) light/dark previews, theme-aware
README, descriptive labels/alternatives, Air manifest surface and a composed
1200×630 OG card now agree. Original marks/document fonts/output are unchanged.
The OG generator uses local Air CSS and the editor capture without a temporary
server. Old assets and active Workbench preview references are removed.

458 units/47 files, code/dead/build/assets/design/18 portability checks pass.
Production browser checks pass: six standalone output workflows (including the
changed OG bitmap as Images-to-PDF input), home-routing, landing-search, 176 tool
selections and 176 navigation layouts. Published screenshots plus laptop/tablet
light/dark were visually reviewed. Built manifest, nine PNG responses/byte matches,
OG metadata and Chromium installability pass. Root check/types/build/design/
portability and exact six-document sync pass. No push/deployment or native-device
acceptance is claimed.

The expanded PDF inventory includes static/root/artwork HTML (94 surfaces) and
exposes `public/404.html` as pending: it still has retired styling and removed-font
links. Next is that bounded recovery-page piece, followed by broad Phase 3 evidence
reconciliation and IMG. PDF/family acceptance, physical touch/software keyboards,
OS IME, spoken assistive use and real-device shader checks remain open. Evidence:
PDF `docs/air/evidence/previews-2026-10-19.json`, companion log/laptop PNGs and five
published preview images. Full local captures/logs: `/tmp/cloakpdf-air-review/previews/`.

## 2026-10-19 — PDF static recovery and acceptance map

PDF `82762c4` replaces the legacy public 404 with a smaller build-owned entry
sharing pinned Air reading/navigation CSS. True HTTP 404 survives installation;
only supported root/index entry paths use the offline navigation fallback. Safe
long-path text, no-JS skip/home recovery, original mark and light/dark are retained.
No tool or exported-document code changed. Canonical product appendix and portable
DESIGN document describe this ownership.

All required PDF checks, 458 units, 131 built assets/80 PWA entries, 66 focused
layout/theme/text cases, sixteen production smoke and seven extended suites pass.
The extended Compress test requires source modules: its initial production-target
run failed, then all seven passed on the dev server. Safari light recovery/home and
Firefox light actual 200%/scroll/home were reviewed. Chromium covers both themes,
no-JS, installed/offline routes, reduced motion and forced colours. Root checks,
types, build, design, portability and exact six-document sync pass.

PDF `docs/air/acceptance.md` reconciles broad Phase 3 with dated evidence. Remaining
software gap: reproduce Update now with active editor/standalone work and protect
that work. Final supported AI tier/device coverage, physical touch/keyboards, OS
IME, spoken assistive use, physical code scans and shader device acceptance remain
open. Evidence: PDF `docs/air/evidence/recovery-page-2026-10-19.json`, checks log and
two PNGs; full captures `/tmp/cloakpdf-air-review/recovery-page/`. No push/deploy.

## 2026-10-19 — PDF active-work PWA safety

PDF `c3d3264` fixes a reproduced pending-metadata loss: Update now previously
reloaded the working editor to home. The route now defers update activation in
editor/standalone views, explains save/download/home and retains Later/return-home
availability. Only a local accepted update can reload; both SW and fallback paths
check the current route, including an editor handoff racing an update. Other-tab
activation keeps work intact. Initial cache auto-dismiss does not hide later updates.

A disposable Chrome profile and ephemeral loopback server exercise genuine waiting
workers using built assets plus SW revision comments. Pending drafts, keyboard/
pointer deferral, real metadata PDF download, two tabs, standalone file queue,
handoff race and home update pass. All 44 required responsive/theme/text cases pass;
desktop/laptop/tablet/phone light/dark, enlarged 320px and forced-colour/reduced-motion
were inspected. This is not a deployed old-asset retention test. Native/device/IME/
spoken assistive acceptance remains explicit. No new stylesheet/dependency.

459 units/47 files, all sixteen production smoke suites, code/dead/build/assets/
design/18 portability and root checks/types/build/design/portability/exact sync pass.
Smoke includes 176 tool selections/layouts, 88 collection and 68 canvas layouts,
real export output and AI interface recovery. The seven extended suites passed in
the preceding 404/build piece; no document-processing code changed here. Editor
327.18/98.80 kB raw/gzip; 131 assets/80 precache entries. Air remains 1.0.2/bb90f52e0b0a.

Evidence: PDF `docs/air/evidence/pwa-update-2026-10-19.json`, checks log and two PNGs;
full captures/downloads `/tmp/cloakpdf-air-review/pwa-update/`. Final supported AI
tier/device real-model acceptance remains next, followed by IMG, Resume and Drop
website. KERR/native apps are unchanged. No push or deployment.

## 2026-10-19 — PDF software closure and corrected rollout

PDF `b9d67a9` records both shipped tiers × both original ground-truth PDFs on
M2 Max/32 GiB/Chrome 155 with an Apple Metal 3 adapter. Initial/warm loading,
required facts, keyboard tier changes, generated summary and memory release/reload
pass; 256 picker and 192 synthetic modal layouts pass. 459 units/47 files and
code/dead/build/131 assets/design/18 portability checks pass. Current model/backend,
cache-size and download references are corrected; no runtime or style change.

The PDF acceptance map reconciles the prior full smoke/extended/output/PWA evidence.
Cached runs do not certify cold progress, every answer, every engine or physical
hardware/input. Those limits and one interrupted attempt remain explicit. Evidence:
PDF `docs/air/evidence/ai-acceptance-2026-10-19.json` and checks log.

The user's correction sets Drop website next, Resume after Drop, IMG last. A small
IMG landing/import draft is parked uncommitted; its final background fix still needs
validation. TODO, plan and handoff now agree. Root checks/types/build/design/
portability/exact bundle sync pass. No push or deployment.

## 2026-10-19 — Complete CloakDrop website/OG checkpoint

Drop `e5f2bac` migrates home, header/footer, product/craft/privacy, install/download,
policy and 404 to Air. A native in-flow menu, source-derived policy contents and
explicit anchor focus preserve no-JS/keyboard/history. Native Firefox revealed a
post-anchor Tab reset; the corrected path passes there at 200% and in Safari.

432 layout observations across all required classes/themes/text sizes, 34 journeys,
374 contrast pairs and 18 policy active destinations pass. Asset sync, Astro check
(17 files, no diagnostics), three-route production build, design integrity and all
18 portability checks pass. Four durable PNGs plus full local `/tmp/cloakdrop-air/`
visual evidence cover the website; `assets/social/og.png` is the new 1200×630 Air
card. Policy/native source/screenshot/logo bytes are unchanged. The old font pair,
palette, band/stats/Kicker/icons, overlay menu and scroll/reveal code are removed.
CSS is 8,882 bytes gzip including shared controls, inline navigation 783 bytes gzip;
no production dependency added. Canonical product appendix and both standalone Drop
DESIGN copies are synchronized. Root check/types/build/design/portability/exact sync
pass. Physical touch/spoken assistive and deployed/native-install checks remain
explicitly open. Next: Resume, then IMG last. No push or deployment.

## 2026-10-19 — Resume entry/recovery checkpoint

Resume `eda6df6` adopts Air for start/restore/privacy/confirm/error recovery while
preserving the existing editor and all template/output sources. 341 layouts,
14 journeys, 124 contrast pairs, native Safari/Firefox 200% and the full serial
production suite (288 tests, no skips) pass. Detailed source boundaries, test
synchronization findings, native focus correction and human/device limits are in
Resume `docs/air/evidence/entry-recovery-2026-10-19.json`. The family contract remains
Air 1.0.2 / `bb90f52e0b0a`; the product appendix now records runtime adoption.
Next is Resume's editor shell; IMG remains last and uncommitted.

## 2026-10-19 — Resume editor shell checkpoint

Resume `30696b5` adds Air shell/navigation and reachable preview controls while
preserving document output. 324 layouts, ten full 13-section/zoom/paper journeys,
60 contrast pairs, native Safari/Firefox 200% and all 287 production tests pass.
The first full run caught three real 320px formatting action overflows; wrapping
fixed them with original assertions intact. Detailed evidence and remaining
interior/PWA/device gates are in Resume `docs/air/evidence/editor-shell-2026-10-19.json`.
No contract revision/dependency/output-source change. Continue Resume shared editor
fields and writing controls; IMG remains last and parked. Local commits only.

## 2026-10-19 — Resume writing-field checkpoint

Resume `4ba267c` implements shared text/CSV/textarea controls, labels/help,
validation and scoped formatting; stale removed-field handlers are retired.
384 layouts, 32 contrast pairs, invalid/selected/forced-colour states, native Safari
and Firefox actual 200% pass. All 290 tests in eight files pass without skips,
including 110 editor and all 34 template/paper cases. First-run focus baseline
failures and harness corrections are recorded without weakening feature gates.
Detailed evidence: Resume `docs/air/evidence/writing-fields-2026-10-19.json` and log.
No output/schema/font/dependency change. Repeated entries and custom widgets/review/
PWA/preview assets remain open; IMG stays last. No push or deployment.

## 2026-10-19 — bounded implementation — CloakResume repeated entries (2026-10-19)

Resume `bcbf8ff` implements open repeated-entry headings/actions, empty/Add guidance
and full-width nested bullets. The complete product remains in progress.

- [x] Consolidate three bullet editors and duplicate removal state; remove obsolete sub-card skins and compact/stack flags. Saved schema/output remains unchanged.
- [x] Stable UI-only keys preserve duplicate bullets, selection and formatting through moves. Guarded boundary actions, contextual names, announcements, Escape and survivor/Add recovery retain predictable focus, including Safari pointer activation.
- [x] Contain live announcements in their list; enlarged phone panes cannot scroll their hidden parent blank. Confirm remains visible at the action.
- [x] 640 populated/confirmation layouts, 240 empty layouts, 37 contrast pairs, forced colours/reduced motion, native Safari and Firefox actual 200%. Full 297/297 production tests in eight files, zero skips; 117 editor and all 34 template/paper cases.
- [x] Check/build/design/18 portability/exact sync pass. Six proof PNGs and compact evidence are in Resume `docs/air/evidence/repeated-entries-2026-10-19.json`; full local records in `/tmp/cloakresume-air-entries/`.
- [ ] Next: contact fields/native selects and custom proficiency values, then remaining date/logo/wheel/section, hint/review/library/export/PWA/static recovery and preview assets. Physical/device gates remain open. IMG stays last.

## 2026-10-19 — bounded implementation — CloakResume contact and native selects (2026-10-19)

Resume `9d4e7f9` completes contact fields and the shared native select. The full
product remains in progress.

- [x] Air labels, fields, validation and entry headings; preserve all nine contact kinds, exact values, input/autofill semantics and imported custom proficiency.
- [x] Use canonical native selects and content-sized field pairs. Remove the legacy nested contact skin, uppercase labels and duplicate select arrow. Preserve browser/OS fallback menus.
- [x] 128 responsive/theme/text layouts, 20 keyboard/popup journeys, 28 contrast pairs, forced colours, native Safari and Firefox actual 200%. Full 298/298 production tests in eight files, zero skips; 118 editor and all 34 template/paper cases.
- [x] Check/build/78-source design/18 portability/exact sync pass. Six proof PNGs and compact evidence/log in Resume `docs/air/evidence/contact-selects-2026-10-19.json`; full records in `/tmp/cloakresume-air-selects/`. No dependency, template, output or schema changes.
- [ ] Next: month/year dates, Experience Current job and Education Present; then logo/wheel, remaining sections, hints/review/library/export/PWA/static recovery and preview assets. Physical/device gates remain open. IMG stays last.

## 2026-10-19 — bounded implementation — CloakResume partial dates (2026-10-19)

Resume `648842d` completes MonthYearField, Experience Current job and Education
Present. The full product remains in progress.

- [x] Air date fields, separate clear targets, popup and neutral selection grid; responsive date/role pairs and a 44px Current job row. Remove old date skins and exclude Air popups from legacy skin/focus rules.
- [x] Preserve imported raw strings, month/year/year-only/empty/Present, prior-end restoration and output. Include out-of-range imported years in the picker.
- [x] Restore focus after disappearing clear/year controls, support nested Escape and non-modal Tab exit, keep closing controls inert and popup content reachable on short/enlarged screens.
- [x] 256 layouts, 20 selection/clear journeys, 52 contrast pairs, emulated touch cancel, forced colours/reduced motion, native Safari and Firefox actual 200%. Full 300/300 tests in eight files, zero skips; 120 editor and all 34 template/paper cases.
- [x] Check/build/78-source design/18 portability/exact sync pass. Six proof PNGs and compact evidence/log: Resume `docs/air/evidence/date-controls-2026-10-19.json`; full local records `/tmp/cloakresume-air-dates/`. No dependency, template, output or schema changes.
- [ ] Next: logo search/profile photo, then wheel, remaining sections/hints/review/library/export/PWA/static recovery and preview assets. Physical/device gates remain open. IMG stays last.

## 2026-10-19 — releases and reference security

Cloakyard [PR #9](https://github.com/cloakyard/cloakyard/pull/9) merged at `4f91993`;
[v1.0.0](https://github.com/cloakyard/cloakyard/releases/tag/v1.0.0) is published.
Cloudflare production succeeded; deployed entry/CSS/OG bytes match the candidate.
Twelve local and twelve live responsive/theme/text cases, links/logo/menu/Escape
and no-JS pass, alongside 23 initial reference tests and check/type/build/portability.

PDF PR #201 is still open. CodeQL's high findings are confined to test temporary
files (77) and reference HTML reconstruction (2). The canonical reference now
escapes retained values and synchronizes through the normal bundle command. Two
new adversarial logic checks bring the root total to 25; six desktop/laptop/phone
light/dark browser cases retain hostile contact/paper strings as literal text and
preserve precision values. All 18 portability checks pass in each repository.
No contract version or production runtime changed in this security checkpoint.

The matching PDF evidence-directory fix passes 461 units and focused canvas, AI
modal and real PWA update checks. The first PWA rerun exposed a download-read race;
Chrome completion synchronization fixes the harness with original output checks
and timeout preserved. Remote CodeQL rescan follows the commit. Logs, proof and
release state are in `evidence/releases-2026-10-19/`; full scratch files remain in
`/tmp/{cloakyard,cloakpdf}-air-release-2026-10-19/`.

## 2026-10-19 — production payload integrity follow-up

Live PDF acceptance exposed Cloudflare's injected analytics and inline challenge
scripts. A separate real-browser homepage probe also requested the analytics
beacon, despite the source shipping none. `public/_headers` now requests
`no-transform` while preserving Workers' default immediate revalidation. The
1.0.1 patch keeps the UI, JS/CSS, artwork and existing security configuration
unchanged; it prevents edge payload mutation. Cloudflare documents this behavior
in its [analytics FAQ](https://developers.cloudflare.com/web-analytics/faq/).

Check/types, 25 reference logic tests, build, design and exact sync pass. Actual
Wrangler cache headers and 12 responsive/theme/text layouts pass, with the real
links, logos, compact menu/Escape and no-JavaScript fallback. Evidence:
`evidence/releases-2026-10-19/home-headers-*`. Live no-injection checks follow the
passing PR and deployment; they have not yet been counted as a pass.

## 2026-10-19 — release completion

Cloakyard v1.0.1 (`6bd318f`, PR #10) and CloakPDF v2.0.0 (`4277829`,
PRs #201/#202) are published after passing CI and Cloudflare production builds.
Both live deployments match validated assets and serve no-transform without the
edge-injected scripts discovered in the first PDF live acceptance attempt.
Home's 12 responsive/theme/text cases and real links/menu/no-JS pass. PDF's six
actual-output workflows, 68 horizon layouts/GPU lifecycle and four desktop/mobile
light/dark editor captures pass. White paper retains real text/vector content in
both themes. All release URLs, exact commits, logs and captures are recorded in
`evidence/releases-2026-10-19/releases.json` and adjacent files.

Physical input, assistive and hardware limits remain open. CloakDrop's local
landing horizon follows, then Resume logo/photo; IMG remains parked last.

## 2026-10-19 — CloakDrop horizon follow-up

Local commit `0cdd8fd` adds the pinned finite Air horizon to Astro's home only.
432 layouts/34 journeys, real GPU lifecycle/six fallback profiles, 35 captures,
Safari anchor/rendering, build/check/assets/19-source design/18 portability pass.
Desktop/laptop/phone light/dark reviewed. Native source, screenshots and OG unchanged.
A browser-Back test was corrected to assert restored footer/offscreen release
before scrolling to reactivate. Evidence lives in Drop's
`docs/air/evidence/landing-horizon-2026-10-19/`. No Drop push or deployment.
Resume logo/photo follows; hardware/assistive gates remain open.

## 2026-10-19 — CloakResume logo/photo

Local commit `9cc74df` completes Profile/Skills logo and photo controls.
303/303 full production tests in eight files (372.83s, zero skips), 320 layouts,
20 contrast pairs, 256 date regression layouts, forced/reduced states, emulated
touch cancellation, Safari and Firefox actual 200% pass. Check/build/design/18
portability/exact sync pass. Saved icon names, exact image bytes and output remain
intact. Stable search height fixes a fast-touch target shift; a border fixes the
forced-colour selection marker. Shared date/logo placement removes duplication.

The first full run passed 301/303; two old source-location assertions now follow
the shared placement helper without dropping viewport/listener/placement coverage.
The final full suite passes. Eleven PNGs and compact proof/checks live in Resume
`docs/air/evidence/logo-photo-2026-10-19.json`. Next: shared colour wheel.
No Resume push/deploy; physical input/assistive gates remain open and IMG stays last.

## 2026-10-19 — CloakDrop release candidate and installer scope

CloakDrop's local 1.0.0-rc.1 preparation includes compatible dependency refresh
(`27953ff`) and the separately requested Air installer (`df413b2`). The canonical
Drop appendix now permits fixed light installer artwork while preserving SwiftUI
controls. Exact generated specification/bundle checks pass; the contract is still
Air1.0.2. Full implementation, native/package proof and limitations are retained in
Drop's October19 dependency/installer/RC audits. The family TODO and RESUME record
the final local artifact/checksum and retain publication and device gates.

## App-coloured horizons — 2026-10-19

All five landings use original logo colours through Air 1.0.3 artwork tokens.
See [the audit](brand-horizons-2026-10-19.md) and
[evidence](evidence/brand-horizons-2026-10-19/checks.json). Sixty viewport/theme
cases and ten real GPU theme checks pass; desktop/laptop/phone light/dark states
were visually inspected. Static fallbacks share the computed shader colour.
Full product migration/device acceptance and deployment are distinct gates.

## 2026-10-19 — brand-coloured production deployment

Dev → main PR #11 merged as `4e860f3`; Cloudflare version
`eaecf313` is active at 100%. Fresh checks/builds and remote CI pass.
Exact live asset hashes, twelve responsive/theme cases, both real GPU themes
and idle checks pass; desktop/laptop/phone light/dark states were inspected.
[Deployment audit](brand-deployment-2026-10-19.md) contains the source/build identity
and evidence. Resume/IMG remain local; physical/assistive acceptance remains open.

## 2026-10-19 — consistent landing arrows

Air 1.0.4 uses straight forward-navigation arrows. See
[scope, validation and evidence](link-arrows-2026-10-19.md). Twenty-two responsive
light/dark cases and two enlarged-text cases pass, including compact-menu
keyboard return; desktop/laptop/phone captures were visually inspected.

The correction is live through PR #12/main `41a8f4b`, Cloudflare `b442b862`
at 100%. Thirteen matching production files and 24 live layout/text cases pass;
see the linked audit's production evidence.

## 2026-10-19 — approved angled hyperlinks and neutral navigation

Air 1.0.5 restores the approved angled hyperlink cue and neutral header/footer
treatment. See [scope and evidence](hyperlinks-2026-10-19.md). Twenty-four local
responsive/theme/text cases pass; desktop/laptop/phone captures were inspected.

Production correction: PR #13, main `8abac04`, version `7ba3d015`
at 100%. All 13 asset hashes and 24 live link/layout cases pass.

## Neutral hyperlink follow-up — 2026-10-19

Air 1.0.6 removes blue hyperlink text, including hover, and specifies neutral
inline/directional treatments. See [scope and evidence](neutral-links-2026-10-19.md).

Neutral hyperlink release verified: main `aa0a1aa`, Cloudflare `565c336f` at 100%; 13 matching production files and 136 live link-state / 52 keyboard checks pass. See the neutral-link audit and production evidence.

## 2026-10-21 — Dependency and rollout preparation

See [rollout status](ROLLOUT.md) and the [exact ledger](evidence/rollout-2026-10-21/ledger.json).
Root/Drop/Resume/IMG dependency pieces are committed with their applicable passing
checks and responsive light/dark review. Resume's 372 production tests and exact
PDF/template comparisons pass; IMG's 470 tests, real detection/codec/output and
88 baseline comparisons pass. All five deployment dry runs succeed.

PDF's candidate stays uncommitted: 461 units, smoke/extended/PWA/output checks
pass, but Compact/multipage fails on both upgraded and baseline builds. This is
a recorded blocker, not waived by Quality-tier results. No integration/deployment
was performed. Full Resume/IMG migration and physical/assistive gates stay open.

## 2026-10-21 — Four-site production verification

Cloakyard, PDF, Drop and Resume release PRs are merged and Cloudflare deployments
verified. All live assets match the merged builds and serve no-transform without
injected scripts; responsive light/dark, neutral links/hover, app-coloured shaders
and essential real output checks pass. Full counts, hashes, PR/main/dev refs, CI,
Cloudflare build links and reviewed screenshots are in
`evidence/deployment-2026-10-21/ledger.json` and ROLLOUT.md. PDF's existing Compact
long-document limitation was explicitly accepted by the user for this release;
the failing assertion remains unchanged. IMG was excluded and preserved.
Remaining physical/device and full migration gates remain open.

## 2026-10-21 — Resume privacy, dialogs and update correction

Resume #41 / `a957b2e` adopts the existing Air 1.0.6 reading/dialog/panel styles,
removes obsolete UI typography/tokens and preserves destructive-confirmation safety.
**373/373 production tests, 10 files, zero skips**; 341 entry, 384 PWA, 192 Options,
960 review and 386 gallery cases pass, plus neutral links and exact 34-paper/four-PDF
output comparisons. Desktop/laptop/tablet/phone themes and enlarged-text/recovery
states were inspected. Product evidence is committed with `9d14555`.

All 102 files in the fresh build match production with no-transform and no injected
scripts. Live entry/privacy passes 341 layouts / 14 journeys and 48 link states /
6 keyboard checks. The first byte check exposed two unused shadow declarations
from evidence strings scanned by Tailwind; every other byte difference is a hashed
reference or precache revision. `build-drift.json` proves this exact transformation.
The source-scoping cleanup remains explicit; no unknown build delta is accepted.
Full live evidence is in `evidence/resume-alignment-2026-10-21/ledger.json`.
Physical/assistive, final target and date-motion gates remain open.

Production output: all 34 paper captures match the pre-change baseline exactly.
The first remote PDF batch had three raster-only differences; text, geometry and
URI links were exact. The final four fresh exports match in raster and structure;
pre-change latency checks match too. Cause is unestablished, and the intermittent
observation remains an explicit follow-up in `export-attempts.json`.

The follow-up font-paint diagnostic reproduces the raster-only difference on
Letter despite reported font readiness. Two prior-build exports under the
production origin match. The cause remains unestablished; this is an open output
investigation, not a certified deterministic export pass. A scratch-only explicit
clone-font-load prototype also fails A4 and is unshipped; it is not a verified fix.

## Footer and PWA consistency — 2026-10-26

Air 1.2.3 removes footer height/content exceptions and uses the pinned common PWA
notice presentation. The four refreshed sites have matching 109px desktop/laptop
and 219px phone footers at the reviewed 16px-root widths. Header order/destinations,
neutral hyperlinks, reading/recovery shells and enlarged text remain covered.
PDF/Resume share update/offline/busy wording, geometry and controls; worker activation
and work safety remain product-owned. No PWA is invented for Yard/Drop's website.

Evidence: `evidence/consistency-2026-10-26/`. Family: 1,152 Chrome/Firefox layouts;
PWA comparison: 240 layouts with 30 exact screenshot pairs; PDF 44 real-worker
deferred-update layouts plus output/cross-tab/race checks; Resume 384 PWA/recovery
layouts plus production lifecycle tests. All applicable builds, static/design/dead-code
checks and feature suites pass. IMG is audit-only, with isolated portable maintenance;
its legacy footer/PWA remains pending with its parked redesign. Existing device,
Compact beta/node-forge, official-runtime and Resume export-intermittency follow-ups
remain open. See the central consistency audit for initial failures and deployment.

## 2026-11-16 — Consistent family social previews

Air 1.7.5 uses the shared 1200×630 card and this product's static landing artwork.
OG/Twitter images and descriptive alternatives match; emitted privacy/recovery
pages inherit the same image. The build now checks all emitted HTML and PNG bytes.
Removed superseded OG sources only; application/native code and real README/PWA
captures remain intact. Scoped card/metadata evidence and passing check results:
[receipt](evidence/social-previews-2026-11-16/receipt.json).
Phone/tablet/laptop/desktop preview surroundings cover light/dark; the share image
itself stays light. This does not establish new whole-editor/device acceptance.
