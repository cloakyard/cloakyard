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

## Frosted glass and scroll handoff

The revised homepage uses six transparent WebP cutouts, including the glass tag for future apps, and a vector landscape slide for CloakIMG. The same cutout, physical proportions and shadow carry from the mobile to the app row. The piece retains its angle when a drag turns into a scroll. The wires fade as the glass leaves, and the gesture hint clears before the first piece passes it.

In the original desktop crossing, the background behind “Open in your browser” cut a horizontal band through the blue page, and the app description clipped the parcel. The text now has a transparent background. Each desktop card reserves space beside its copy for passing glass. Tablet rows give the glass a separate right column. Phone rows keep it on the left. Farther pieces leave first, and the compact layout spreads them vertically before the first app reaches its resting position.

| Surface            | Verification                                                                                                                                                                                         |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Reported frame     | Reproduced at 1369×879 with the Web apps divider 348px from the viewport top. Inspected the glass silhouette, lettering and app marks during the reveal and in reverse.                              |
| Phone and tablet   | Compared rendered glass and text in light and dark at 390×844 and 768×1024. Checked forward and reverse scroll, quick emulated phone swipes, and directory navigation after the compact menu closes. |
| Laptop and desktop | Inspected the release, crossing, and landing in both themes. The browser regression samples composited pixels beside the hero, section heading and app description.                                  |
| Native controls    | The tools link preserves focus and fragment history. Keyboard nudges, reduced motion, data saving, missing pointer support and static links remain available in their respective modes.              |

Comparisons of 202 rendered frames at 390, 768, 1369 and 1440 CSS pixels found no moving glass crossing visible lettering. The phone pieces briefly pass one another as they leave the hanger, then separate before the directory heading.

[Reported desktop frame](evidence/glass-mobile-2026-12-03/desktop.webp) · [Phone in dark mode](evidence/glass-mobile-2026-12-03/phone.webp) · [Tablet](evidence/glass-mobile-2026-12-03/tablet.webp) · [Folio and closing mark](evidence/glass-mobile-2026-12-03/folio-and-mark.jpg)

The [subsequent landing audit](landing-glass-audit-2026-12-03.md) records the final shelf behaviour, app colours and locally assembled invitation mark.
