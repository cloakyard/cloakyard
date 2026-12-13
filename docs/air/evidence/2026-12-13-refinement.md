# Cloakyard · Air 1.11.0 · 13 December 2026

## What changed

Air 1.11.0 adds `air-safe-frame` for screens using `viewport-fit=cover`. Apply it once to the outer shell. A privacy page that renders the shared public shell already has the frame. In a landscape editor, the shortcuts keep 6px of inner padding instead of adding the side cutout twice.

The [contract](../../../design/air/contract.md) now records the four short landscape sizes, dock wrapping thresholds and keyboard behaviour. The image and résumé appendices describe the 536px split. The reference page uses the shared menu, lead and action row, and shows all six products. The sync command rejects a version mismatch between the contract and the CSS banner.

## Local browser coverage

| View                                           | Chromium results                                                                                                                                                                                                                  |
| ---------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Seven landing pages                            | 840 layouts across light and dark, 16px and 32px root text. The layout sweep reported no deviations or browser errors.                                                                                                            |
| Privacy, missing pages and PDF render recovery | 360 layouts. A separate cutout pass exposed duplicate padding on the PDF and Resume privacy shells. Both were corrected and retested.                                                                                             |
| Header and reading menus                       | 34 layouts passed open, close and reversal checks. The seven landing menus and reference menu passed press feedback checks with normal motion, reduced motion and forced colours.                                                 |
| PDF, IMG and Resume workspaces                 | 36 comparisons of controls, focus and dialogs across 320, 568, 768, 1024, 1280 and 1440px in both themes.                                                                                                                         |
| Dock and panel motion                          | 12 phone cases across the three editors, including reduced motion, retained stage, interruption and compact controls.                                                                                                             |
| Simulated display cutouts                      | 12 cases across the three editors. Each also checked the landing, privacy and missing pages. Portrait used 47px above and 34px below. Landscape used 44px on one side, 16px on the other and 21px below, mirrored between themes. |

Run `AIR_BROWSER=chromium AIR_INSETS=1 node scripts/test-air-docks.mjs` from Cloakyard against the same built origins and local fixtures as the motion suite. Omit `AIR_INSETS` to exercise normal and reduced motion.

## Dependencies and product checks

Compared 112 direct dependency entries covering 56 unique packages across the seven installed sites with the npm latest tags. Updated 35 entries. The 109 latest-tag matches include the four TypeScript 7.0.2 installations. The three Astro sites use the newest compatible TypeScript 6. All seven production builds, package security audits, dependency graph checks and standalone Air checks passed. The Vite+ checks retain 25 pre-existing warnings across the three editors.

The Astro sites use 7.5.1 with sitemap 3.7.8 and Wrangler 4.173.1. The checker at 0.9.12 accepts TypeScript 5 or 6, so these sites stay on 6.0.3. SVGO 4.1.0 still requests css-what 7. The scoped override pins 8.1.0 for SVGO and its css-select dependency. Remove it once both paths resolve a patched version. Optimising a fixture with nested selectors and an attribute selector preserved both fill colours.

The four Vite+ projects use pnpm 12.29.0, Vite+ 1.10.0 and core 8.4.2000. Frozen installs and peer checks passed. The three editors retain a build-only patch on node-resolve 16.1.0 to keep deepmerge out of the lockfile. Both CommonJS and ESM exports passed resolver creation and frozen default-value checks.

The macOS projects already pin the current releases of Sparkle 2.10.1, GRDB.swift 7.12.1 and libwebp-Xcode 1.6.0 where used. The installer versions also matched PyPI for dmgbuild 2.0.0, ds_store 1.3.4 and mac_alias 2.2.4. These checks compared release metadata only.

- **Cloakyard** The shared file and collection tests passed all 15 cases. Rebuilt and verified the local light, overlay and collection demos with Vite+ 1.10.0.
- **CloakPDF** All 491 unit tests passed. The navigation suite passed 176 layouts and 176 tool selections, including history and focus checks. It exercised apply and undo, mobile search, keyboard shortcuts, touch zoom and long filenames.
- **CloakIMG** All 512 unit tests and four compact Actions journeys passed. The MediaPipe loader and the pinned vision package both use 1.4.0. The service test checks the WASM URL against the package manifest.
- **CloakResume** All 170 selected unit tests and 17 production mobile, compact, reflow and responsive browser tests passed. The remaining browser and template cases were outside this pass.
- **CloakRoll** Astro diagnostics, the build, site verification and the Worker dry run passed.
- **CloakDrop** Asset sync, Astro diagnostics, the build and social metadata checks passed. Removed the unused pixelPoints helper. The receipt still uses the precomputed ISO mask.
- **CloakTools** Astro diagnostics, the build, site verification and the Worker dry run passed. The disclosure checks also cover Support, Source and Install.

## Limits

The browser runs used Chromium on Linux. Physical cutouts, virtual keyboards, screen readers and WebKit remain unverified. See the [previous UI review](2026-12-13-ui.md) for the broader workflow coverage. This pass did not repeat every tool, export, model download or failure path. No live deployments or native builds were performed.
