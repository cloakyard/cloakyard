# Cloakyard paper mobile

The homepage uses one paper object per registry entry. Each branch has room for six objects. Opening a later branch keeps the earlier objects at their original scale. The directory keeps the real product marks, destinations, privacy descriptions and source links.

## Rendered coverage

| Surface                   | Checks                                                                                                                                                                                                                                                                                                                             |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mobile                    | Balanced resting pose in light and dark. Mouse drag, touch drag, release, keyboard nudge, focus retention at branch boundaries and natural scrolling away from a grip. Seven- and thirteen-app fixtures exercise additional branches on a 320px phone.                                                                             |
| Directory                 | A single owner for each paper during scrolling and after following the tools anchor. Docked artwork stays within its slot at standard and doubled text sizes. Both platform groups retain the correct product and GitHub links.                                                                                                    |
| Principles and invitation | Three selectable portfolio poses with keyboard and scroll input. Travelling paper gives text and the portfolio room. Six folded cells and the open cell form the closing mark. Reverse scroll returns objects to the mobile.                                                                                                       |
| Static paths              | Reduced motion, forced colours in Chromium, data saving, constrained memory, missing pointer support, and a live change to reduced motion. A blocked transit module leaves the native artwork and links visible. The privacy and recovery pages load independently. The six-product directory also works with JavaScript disabled. |

The production browser suite covers 320×568, 375×812, 390×844, 430×932, 844×390, 768×1024, 1024×768, 1280×720, 1366×768, 1440×900 and 1920×1080 in both themes in Chromium and WebKit. The landing reveal suite also checks breakpoint edges, hash and history navigation, keyboard focus and print. Touch input was emulated. Physical devices and screen readers remain separate acceptance checks.

[Desktop hero](evidence/paper-mobile-2026-12-03/desktop.jpg) · [Tablet directory](evidence/paper-mobile-2026-12-03/directory.jpg) · [Phone portfolio](evidence/paper-mobile-2026-12-03/portfolio.jpg) · [Closing mark](evidence/paper-mobile-2026-12-03/closing.jpg)

## Reproduction

Build with `vp run build` and serve `dist/` with `vp preview`. Set `SITE_URL` to the preview address and `PLAYWRIGHT_MODULE` to an installed Playwright module. Run the following browser checks once with `AIR_BROWSER=chromium` and once with `AIR_BROWSER=webkit`. Setting `AIR_EVIDENCE_DIR` captures the results and screenshots.

```sh
node scripts/test-air-growth.mjs
node scripts/test-air-landing-reveals.mjs
```

`node --test scripts/test-yard-growth.mjs` covers registry sizes through 125 and the default object for a new app. The production entry remains under the existing 85 kB gzip ceiling. The spring solver and Three.js transforms are separate local chunks.

The portable specification and generated bundle were checked using `scripts/sync-air-design.mjs --bundle --check` in an isolated, side-by-side family staging directory. This branch contains the canonical sources and Cloakyard’s own generated copy.
