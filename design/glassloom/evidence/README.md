# Evidence and limits

[Design index](../README.md) · [Migration roadmap](../roadmap.md) · [Source revisions](revisions.json)

## Independent design studies

The three studies were built with Glassloom dev `ae2a1a2e`, generated module `glassloom-37e6947ca04ca946` and shader `glass-1fe0b87783e752aa.wgsl`. The study screenshots use Chromium on Linux with software WebGPU. The viewport reflects CSS pixels. Each study includes a 1440 × 900 desktop, 1280 × 720 alternate appearance, 820 × 1180 tablet, 390 × 844 phone, 844 × 390 landscape a 1280 × 800 sidebar hover example and two secondary phone states. The two images named current in each folder are from the existing product.

[The layout ledger](layouts.csv) records 372 observations. Each of Chromium 156 and Playwright WebKit 26.5 ran 31 viewport sizes × 2 appearances × 3 products. Both completed all journeys with zero reported layout faults or page errors. Chromium ran the automated matrix with GPU and WebGL disabled. WebKit used the Linux headless port. Both used emulated touch and reduced motion. The test intercepts the initial page request and blocks all external requests.

- [The verifier](../verify.mjs) checks visible group bounds, overlaps, horizontal clipping, key target sizes, inspector space, tool access and paper fit on initial views. It includes both sides of the 700 and 1000 width transitions, the short landscape threshold and a reduced viewport for typing.
- At five sizes per app it checks tab selection with keys and taps where a dock exists. It opens the full catalog, checks the count, dismisses with Escape, checks focus return and opens and dismisses the export sheet.
- **IMG** — Edit a value, Apply, Undo, Redo, select a crop, resize, Cancel and visit Batch.
- **PDF** — Mark a page, navigate, resize, return through Grid, verify the pending count and Undo.
- **Resume** — Edit the name on desktop, switch to phone Preview, return to Edit, change sections and verify the name survives.

A separate Chromium mouse pass checked that Adjust, Signature and Experience labels matched their accessible names. Escape dismissed the label. Arrow Down showed the next name. Control K opened search and a nonmatching query returned zero commands.

Follow the [build steps](../README.md). Use Playwright 1.62.1 or supply an absolute path to the module with `PLAYWRIGHT_MODULE`. Set `CHROME_PATH` or `WEBKIT_PATH` to override the installed engine. From the Cloakyard root run each command separately.

```sh
node design/glassloom/verify.mjs design/glassloom/review design/glassloom/review/chromium.json
ENGINE=webkit node design/glassloom/verify.mjs design/glassloom/review design/glassloom/review/webkit.json
```

## Existing products

The [current view ledger](current-views.csv) records 803 observations of local builds. The [JSX inventory](source.csv) covers 315 non-test TSX files across IMG, PDF, Resume and Yard. Tag occurrences help locate dependencies. A browser visit establishes reachability and layout at the recorded size. It does not establish task completion.

| Observation                | Scope                                                                                                                                                           |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 488 tool or section visits | 26 + 22 + 13 at 390, 820, 1280 and 1440 wide in two appearances.                                                                                                |
| 256 public routes          | Home, privacy and recovery in the family. Includes Tools install, support, source and license pages plus the Glassloom guide, components, roadmap and showcase. |
| 33 showcase observations   | Additional loads of the web component examples.                                                                                                                 |
| 26 selected workflow views | IMG intake, failure, Batch and export. PDF invalid input and empty Ask. Resume editing, library, template, preview, review, fit, saved and export paths.        |

[The sidebar integration probe](rail.json) temporarily routed the new rail to the current commands in local builds. It matched all IDs, then sampled hover, focus, activation, search, dismissal and cleanup. Production should bind directly to the host command store and subscribe to selected IDs.

The earlier product checks included six PNG downloads and a targeted six-ZIP batch rerun, six non-AI standalone PDF workflows and [34 original/compact pairs of résumé exports](resume-exports.json). These tests used the existing product engines. The long IMG sweep timed out after 103 compact cases. Separate visits supplied wider coverage. The initial batch timing check needed a targeted rerun. Desktop PDF smoke needed a six-page text fixture and home routing needed a readiness wait. Do not count the interrupted runs as full passes.

## Toolbar reproduction

The [baseline](baseline.json) forwarded an ARIA-disabled command once and a command disabled after opening once. In the [candidate](candidate.json) both counts were zero. Enabled activation fired once in both builds. The [proposed patch](../upstream/Glassloom-overflow.patch) rechecks availability in the menu and on activation. The product studies use the unpatched build. The patch is for Glassloom review.

To reproduce, use the pinned Glassloom repository as a sibling. The following creates a disposable copy from Git without changing that checkout. Use Bash, Node 24, Playwright and Chromium. Run from the Cloakyard root.

```sh
set -euo pipefail
kit="$PWD/design/glassloom"
dir=$(mktemp -d)
git -C ../glassloom archive ae2a1a2e7caf66889da85a3fa9ca6ad895a6a5b5 | tar -x -C "$dir"
(
  cd "$dir"
  node ports/web/build.mjs baseline
  git apply --check "$kit/upstream/Glassloom-overflow.patch"
  git apply "$kit/upstream/Glassloom-overflow.patch"
  node ports/web/build.mjs candidate
)
node "$kit/upstream/browser-contract.mjs" "$dir/baseline" "$dir/before.json"
node "$kit/upstream/browser-contract.mjs" "$dir/candidate" "$dir/after.json"
node "$kit/upstream/verify-results.mjs" "$dir/before.json" "$dir/after.json"
```

The command test uses synthetic activation. Live announcements, keyboard activation and focus after an item becomes unavailable still need review. On both packages 26 matches produced eight suggestions. The full catalog in the studies lists every match. The touch slider reverted on cancellation and committed once on release. Backdrop callbacks ran at mount and on a changed key even with the effect hidden. Destroying the surface stopped further callbacks. Treat revocation separately from opacity.

## Before any release

- Check current Safari on physical iPhone and iPad, split view and window resizing, real keyboards, zoom, safe areas and Pencil. Also run Firefox, Chromium on Android and desktop browsers with mouse and keyboard.
- Check VoiceOver and desktop screen readers, reduced transparency, forced colors, large text and localized labels. Measure contrast against difficult real backgrounds. Compare tab selection and transition interruption with the Apple reference on device.
- Exercise slow or failed graphics setup, real device loss, frame times, memory, idle submissions and cold offline restart. Use real product fixtures for model inference, corrupted documents, redaction verification, persistence and file fidelity.
- Keep sample material local. The [Fieldwork photographs](https://github.com/cloakyard/glassloom/tree/ae2a1a2e7caf66889da85a3fa9ca6ad895a6a5b5/crates/glassloom/examples/fieldwork) and [Glassloom notice](../shared/Glassloom-LICENSE.txt) come from the Glassloom repository. The app marks come from Cloakyard. The generated studies include the [Geist license](../shared/Geist-LICENSE.txt), Lucide and project notices.
