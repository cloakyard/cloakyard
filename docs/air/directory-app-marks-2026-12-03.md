# App logos, the principles book and KERR

On the Cloakyard homepage, one wire mobile holds the official round marks for CloakPDF, CloakResume, CloakIMG, CloakDrop, CloakRoll and CloakTools. A tug or keyboard nudge identifies the app. Each logo leaves from its cord, follows the scroll and stays on its shelf. Adding a seventh registered app starts another branch. [Desktop in light appearance](evidence/directory-app-marks-2026-12-03/directory-1440-light.webp) · [Phone in dark appearance](evidence/directory-app-marks-2026-12-03/directory-390-dark.webp)

## Shelves and captions

Each disc rests on a short beveled glass stand. A shallow groove and contact shadow mark the landing point. A settled disc rocks from its lower edge when nudged. Its circular keyboard focus ring follows the visible disc, including CloakDrop’s inset artwork. At narrow widths the stand sits beside the description.

Selecting CloakDrop, CloakRoll or CloakTools on the hanger reads “Native Swift app for macOS 27” after the app name. The group heading also carries this information when the hanger is static. The directory lists each app’s installation minimum. CloakDrop and CloakRoll support macOS 26 and later on Apple silicon. CloakTools requires macOS 27 or later on Apple silicon.

## Three principles in print

The frosted cover lets the reader see the first printed page underneath. The three illustrations use the same dark ink and warm matte stock. Scrolling or selecting a heading turns the book about a fixed spine. With reduced motion, selecting a heading shows the matching page immediately. [See all three pages in light and dark](evidence/directory-app-marks-2026-12-03/folio.webp)

| Principle         | Printed subject                                           |
| ----------------- | --------------------------------------------------------- |
| Private by nature | A sealed letter keeps its contents inside.                |
| Open by choice    | An unfolded construction pattern exposes the code inside. |
| Made with care    | A needle and thread bind two pages by hand.               |

The cover concentrates the blue frost at its bevel so the first page reads through the glass. In a 390px Chromium viewport, the closed-cover title’s sampled contrast rose from 1.70:1 to 6.82:1 in light appearance and from 1.53:1 to 5.17:1 in dark. The measurement compares the ink with the same pixels rendered without ink and takes the 90th percentile. The adjacent HTML headings carry the accessible text.

## Light and glass

KERR’s warm disk passes behind and in front of a dark centre. Scrolling changes the apparent inclination of the disk. The lensed arc above the shadow tilts with the view. Reversing scroll retraces the motion. The exploration and source links are available throughout. Browsers without view-timeline support display a still composition.

The Cloakyard header, browser tab and social card use the same round blue glass mark. At the invitation the six blue blocks settle one at a time and the translucent seventh cell completes the mark. Select the finished mark to replay it. [Assembly sequence](evidence/directory-app-marks-2026-12-03/cube.webp)

## Local verification

Chromium and WebKit each rendered ten stops on the homepage in light and dark at 390 × 844, 768 × 1024, 1280 × 720 and 1440 × 900. The 160 captures show the resting hanger, six marks in transit, the two app groups, KERR, three printed book pages, a partly assembled cube and the finished invitation. All assets loaded, and every captured viewport fitted without horizontal scrolling.

| Viewport | Observed handoff                                                                                                                                                                                                                                                                                                                    |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phone    | The marks descend to the left of the copy. Each remains on its own shelf as the reader continues.                                                                                                                                                                                                                                   |
| Tablet   | The marks descend on the right of the split hero and stay clear of both hero links. [Tablet handoff before and after](evidence/directory-app-marks-2026-12-03/tablet-handoff.webp)                                                                                                                                                  |
| Laptop   | The two app groups separate on their way to the three columns. At 1280px the largest overlap of the CloakPDF and CloakDrop discs fell from 98% to 36% of the smaller disc. Forward and reverse scroll produced the same positions. [Laptop handoff in dark appearance](evidence/directory-app-marks-2026-12-03/laptop-handoff.webp) |
| Desktop  | The six settled discs remain beside their product links. KERR, the book and the invitation each have room beside their text.                                                                                                                                                                                                        |

- Chromium and WebKit each passed 60 painted comparisons of the six official logo assets on the hanger, in flight and on the shelf in both appearances. A live appearance change while a logo was in flight selected the appropriate source. At five viewport widths, the cord landed within 0.24 CSS pixels of each visible top edge.
- Each browser passed 24 growth and layout cases and 44 landing-reveal cases. The suites exercised keyboard selection, privacy return after rotation and the still compositions. Forced-colors emulation was available in Chromium.
- Checked all six settled logos and focus targets at six widths from 320 to 1440px in both appearances. Across 72 placements per engine, the largest difference between a visible disc edge and its target was 0.25 CSS pixels. The smallest target was 79.7 CSS pixels across. Selecting a different hanger caption kept the directory at the same position with text enlarged to 200%.
- Hanger cords now draw at least one CSS pixel wide. The resting body copy measured 6.63:1 in light and 10.01:1 in dark. The smallest platform and footer text measured 5.19:1 and 8.48:1 respectively.
- Verified both book turns and all three settled poses in both browsers. Forty reduced-motion keyboard selections brought the corresponding printed page to the front. The final animated cube matched the static render pixel for pixel in both appearances.
- Switching appearance at the invitation painted the same cube as a fresh visit in the new appearance, pixel for pixel in both browsers. Switching during the descent also preserved all seven running animations.
- Sampled KERR’s disk at three scroll positions, then returned to the first. Both engines restored the original transform exactly at phone and laptop sizes. Reduced motion kept the same pose throughout.
- Checked 308 public-page link and layout states and 110 keyboard interactions.

Modern Web Guidance informed the native view timeline, its static fallback and live appearance handling. The portable Air documents were regenerated and checked against the synchronized product checkouts.

## Social preview

Two independent generations produced identical 1200 × 630 images with SHA-256 beginning `93f19ff9d38d`. All six app logos appear on the card. The homepage and recovery HTML advertise the same image in their social metadata. [Social card](../../public/og.png)

The visual review covers the Cloakyard homepage using local production builds and emulated viewports. Physical-device and screen-reader acceptance remain open. The six standalone landing pages retain their [individual rollout order](product-landing-rollout.md).
