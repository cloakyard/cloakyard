# Cloakyard’s layered glass directory

This earlier review covers the illustrated mobile. The [current homepage review](directory-app-marks-2026-12-03.md) covers the official app logos and paper folio.

The opening mobile, the app shelves, the principles folio and the closing invitation form one scroll through the family homepage. Selecting a hanging piece shows its app name and official mark. The artwork describes the work itself. Two illustrated survey pages share a blue binding, a résumé sits over emerald career milestones, and a crop window frames a sailboat photograph mounted on coral stock.

On a wide screen each object lands above its app name. Later arrivals pass along an empty strip beside the captions. On a phone the shelves sit beside the text. Once an object lands, it stays with that app through the rest of the page. The principles open the engraved leaves of a blue-backed folio. The closing invitation assembles the family mark from its own glass cells.

| Appearance | Desktop, 1440 × 900                                                                                      | Phone, 390 × 844                                                                            |
| ---------- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Light      | [Opening, directory, folio and invitation](evidence/layered-directory-2026-12-03/review-1440-light.webp) | [Same four moments on a phone](evidence/layered-directory-2026-12-03/review-390-light.webp) |
| Dark       | [Opening, directory, folio and invitation](evidence/layered-directory-2026-12-03/review-1440-dark.webp)  | [Same four moments on a phone](evidence/layered-directory-2026-12-03/review-390-dark.webp)  |

## Hanger refinement

The last rod now ends at the cord carrying CloakTools. Its blue sizing frame holds one landscape photo and a single inward arrow. CloakDrop shows a file entering a teal pocket. Both illustrations keep the same silhouette on the hanger and on the shelf. [See the macOS branch in both appearances](evidence/layered-directory-2026-12-03/mac-hanger.webp).

The six-app mobile has five rods. Each end carries one object or a smaller rod. A seventh app starts another branch and hangs directly from its pin. The geometry checks exercise every branch size from zero to six, at rest and during a swing.

## Validation

- The scroll and growth checks cover 12 viewport sizes in light and dark, including doubled text, release and landing in both directions, book turns, cube assembly, preferences that disable motion, and the no-JavaScript product links.
- On a 390px phone, the old flight lined the three Mac objects up beside the web app descriptions. Their paths now follow the spacing between the actual shelves, including the distance below the fold. At the directory anchor all three web illustrations have landed with their own app. At 320, 390 and 768px, both browsers retraced the same sampled positions on reverse scroll. The largest measured change at a handoff was 0.48px. [Same scroll position, before and after](evidence/layered-directory-2026-12-03/phone-shelves.webp).
- At the reported 1369 × 879 desktop size, both browsers kept all three web objects on their own shelves when scrolling past the macOS heading, continuing to the invitation and returning to macOS.
- The reveal suite covers 22 viewport sizes in each theme in Chromium and WebKit. It exercises slow reading, jumps, keyboard focus, fragment navigation, return navigation, print and reduced motion.
- The artwork check takes 60 painted samples per browser across the hanger, flight and settled shelf. It checks the largest connected region of each product colour as well as the frosted face. On the phone hanger it also checks the sail against the water. Replacing the current images with the previous set failed the colour checks.
- The link suite checked 308 layout states and 110 keyboard interactions across the homepage, privacy notice and recovery page. The build verified the 1200 × 630 social card and its metadata on both HTML entry points.

The review uses local production builds, emulated touch, and desktop Chromium and WebKit. Physical-device and screen-reader review remain open. The six standalone product landings follow the [individual rollout order](product-landing-rollout.md) after approval of the family homepage.
