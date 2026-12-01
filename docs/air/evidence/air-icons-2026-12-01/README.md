# Air family icons

The [family sheet](family.png) shows actual square exports and 36 px circular marks captured from the built directory. Installed web apps and iOS bookmarks supply an opaque square for the system mask. The [Mac sheet](macos.png) uses all 18 Icon Composer renditions from the three projects with Xcode 27.2 and design generation 27. Clear and tinted renditions use the system material. The tinted examples share the same sample tint.

## Visual coverage

| Product     | Surfaces inspected in local builds                                                                 |
| ----------- | -------------------------------------------------------------------------------------------------- |
| Cloakyard   | Directory, all six product marks, privacy and static recovery, browser tab and home-screen export  |
| CloakPDF    | Landing, editor, standalone tool, privacy, recovery, favicon, standard and maskable PWA icons      |
| CloakResume | Landing, editor, privacy, recovery, favicon, standard and maskable PWA icons                       |
| CloakIMG    | Landing, editor, batch, privacy, recovery, favicon, standard and maskable PWA icons                |
| CloakDrop   | Landing, privacy, recovery, native app and About window, sidebar and icon renditions               |
| CloakRoll   | Landing, privacy, recovery, native app and About window, sidebar and icon renditions               |
| CloakTools  | Landing, install, privacy, support, source, licence, recovery, Finder Tools workspace and app icon |

The web checks exercised phone, tablet, laptop and desktop layouts in light and dark appearances. Chromium and WebKit also switched themes on an open page. The [directory review](directory.png) shows four of the viewport widths. The family public-shell suite covered 756 home layouts and 336 secondary layouts with zero deviations or browser errors. The coverage is for the logo-bearing surfaces and exports.

The independent [social preview sheet](social.png) uses the seven final 1200 × 630 PNGs from the production builds. Their 36 px marks matched the approved circular light artwork at every RGB channel. Open Graph and Twitter image metadata passed the standalone checks across 22 generated HTML documents. [Measured results](results.json)

## Finder installers

The [mounted installer windows](finder.png) show CloakDrop, CloakRoll and CloakTools with their actual app bundles, Applications links and Install Guide text files. The [help document at three sizes](guide.png) was extracted from the custom icon. Its folded corner, graphite question mark and two lines of text remain distinguishable at Finder’s 96 pt size and in the 32 px preview.

Each read-only disk image preserved the guide text, its custom-icon flag and the exact icon resource attached to the staged document. The mounted app bundle, volume icon and Applications link were also checked. TextEdit opened the mounted CloakTools guide and displayed its complete contents. These local Apple silicon Release builds use ad hoc signing.

## Web header alignment and page width

CloakIMG and CloakResume were placing the mark 24 px inside the public content gutter. Their theme-specific image sources were participating separately in the header layout. Keeping each picture together restores the original leading edge. CloakPDF’s seven standalone tools now use the branded Home action, clearing a duplicate button that displaced the mark by 48 px. [Phone comparison](web-header-alignment.png)

Chromium and WebKit compared the corrected pages with builds from immediately before each product’s icon refresh. The 25 public routes covered all seven sites, both appearances and all eleven Air viewport sizes. Across 1,100 paired layouts, 37,840 measurements of region positions and widths matched within 0.1 CSS px. This included the header, footer, main content and section widths. The usable public frame measures 358 px at a 390 px viewport, 720 px at 768 px, and 1,200 px from the 1,280 px laptop through the 1,920 px desktop. PDF, IMG and Resume also retained their previous workspace, panel and document or canvas widths.

`scripts/test-air-family.mjs` now measures the painted image element’s position against the content gutter, the actual gap to the wordmark, the compact target width and the centred page width. The suite passed 756 landing layouts and 336 secondary layouts at normal and enlarged text sizes. The pre-existing device acceptance work is tracked in the refresh TODO.

## Reproduction

Use the icon and social commands in each product’s asset guide. For the directory, follow [Product brand assets](../../../brand-assets.md). To review a native rendition, open the product’s editable project in Icon Composer, or use its command-line export with `--platform macOS --design-generation 27` and the desired rendition. The three native projects contain four (Drop), seven (Roll), and five (Tools) editable foreground layers. Use the built site and the host’s own launcher or Finder mask when judging size and edge treatment.

This record covers local production web builds, Mac builds and rendered assets. Public deployment, Developer ID signing, notarization and physical iOS/Android home-screen installation are separate release checks.
