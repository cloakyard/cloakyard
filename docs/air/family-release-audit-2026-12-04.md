# Air website release verification

4 December 2026. Cloakyard, CloakPDF, CloakResume, CloakIMG, CloakDrop, CloakRoll and CloakTools were reviewed against Air 1.8.13. The audit included the three browser editors. Every served site matched an independently built copy of the release candidate, including HTML, scripts, styles, artwork, social cards and service workers where present.

## Visual comparison

The seven heroes and 17 chapter illustrations were captured at 390, 768, 1280 and 1440 CSS pixels in both appearances. The blue document sleeve, green career file, circular loupe, receiving tray, photo strip and Finder tray retain distinct silhouettes and use the same restrained glass edges and paper contrast. The directory uses the registered logos throughout the hanger, scroll handoff and shelf. The artwork comparison found no new discrepancy. At 200% text on a 320-pixel viewport, CloakTools split the example hostname across two lines. The sample rule now lets its value move below the label as a unit. The hostname stayed on one line across 60 combinations in Chromium, Firefox and WebKit. [Enlarged disclosure](evidence/release-audit-2026-12-04/tools-host-after.png)

[Seven hero compositions in light mode](evidence/release-audit-2026-12-04/heroes-light.webp) · [Seventeen chapter illustrations in dark mode](evidence/release-audit-2026-12-04/chapters-dark.webp)

## Release checks

| Surface                       | Result on the release candidates                                                                                                                                                                                                                                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Seven public sites            | Chrome and Firefox each passed 756 homepage layouts, 360 secondary layouts and 454 interactions across both appearances. Across 25 routes and eight size/appearance combinations, 200 public scans returned zero accessibility violations. All 4,146 sampled keyboard stops had a visible focus indicator and stayed exposed.                                |
| Artwork and system appearance | Both browser engines exercised movement, settling, replay, offscreen suspension and static fallbacks. Sixty rendered directory logo comparisons passed. In 40 live appearance changes on the sites and editors, the original appearance returned, layout stayed within the viewport and the active view stayed mounted.                                      |
| CloakPDF                      | All 22 tool inspectors, workspace and export were scanned at four sizes in both appearances. Six standalone tools produced real outputs. Ask PDF exercised seven controlled states. Keyboard traversal kept focused fields visible in the Stamp and Header & footer panels. All 491 unit tests passed.                                                       |
| CloakIMG                      | All 26 inspectors, workspace and export were scanned. Batch produced 44 ZIPs across 176 state observations. Twenty journeys verified that switching away from untouched Auto Remove BG and exporting preserve the user's intent. Overlay keyboard checks covered canceling a number edit, dismissal and focus restoration. All 512 unit tests passed.        |
| CloakResume                   | All 13 content sections, workspace and template library were scanned. The real template-loading frame retained 15.74:1 text contrast on paper in both appearances. The library passed 386 layout observations and eight contrast checks. The entry and recovery suite passed 335 layouts and 14 journeys. All 481 tests passed against the production build. |
| Shared behavior               | 264 dialog layouts, 528 service-worker notice layouts and 16 drag-and-drop journeys passed. Chromium and WebKit each checked the seven Workers locally for readable privacy pages, direct permalinks and working recovery from two depths of missing URL with JavaScript disabled.                                                                           |

Firefox retained old text rectangles inside closed native disclosures after viewport changes. The comparison now measures the expanded checksum and link examples and checks that the hostname fits on one line. Each disclosure was also checked closed, open and reclosed at eight widths.

Two phone-sized CloakIMG scans flagged its offscreen Selective color numeric labels. Bringing the controls into view confirmed that Hue, Saturation and Luminance expose their visible names. The control check also covered enlarged watermark labels. Confirmed findings, automated flags, and physical-device acceptance have distinct entries in the [per-view measurements](evidence/release-audit-2026-12-04/checks.json) and [previous element audit](family-element-audit-2026-12-04.md).

## Release scope

The CloakTools website candidate contains only the website commits. Its complete built site matches the audited checkout byte for byte. Its native sources match GitHub's pre-promotion main tree. The separate local native work, including Smart Rename and Homebrew changes, stays available in its original history.

The live baseline served all seven homepages. Before promotion, the direct privacy URL returned 404 on Cloakyard, CloakPDF and CloakResume. All three candidate Workers served those pages with HTTP 200. The live baseline is stored separately in the measurements so it can be compared with the hosts after publication.

This evidence covers software-rendered views, emulated touch, keyboard interactions and controlled AI responses. Physical-device feel, spoken VoiceOver, native macOS interiors and live AI inference require separate acceptance.
