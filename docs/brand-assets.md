# Product brand assets

The directory displays each product’s circular mark at 36 × 36 CSS pixels. The
adjacent heading supplies its accessible name. The circle and square share the
same foreground geometry, product colours and frosted detail on an Air surface.

In [Air Glass](../design/air/glass-web.md), keep the registered mark intact.
The small reflection in an app icon belongs to the artwork. The reflection on
a floating tool follows the scene behind it. Keep both independent of the
shared blue selection and focus indicators.

| Mark        | Product checkout and circular master            |
| ----------- | ----------------------------------------------- |
| Cloakyard   | `cloakyard/public/cloakyard-mark.svg`           |
| CloakPDF    | `cloakpdf/public/cloakpdf-mark.svg`             |
| CloakResume | `cloakresume/public/cloakresume-mark.svg`       |
| CloakIMG    | `cloakimg/public/cloakimg-mark.svg`             |
| CloakDrop   | `cloakdrop/assets/logo/cloakdrop-mark.svg`      |
| CloakRoll   | `cloakroll/apps/site/public/cloakroll-mark.svg` |
| CloakTools  | `cloaktools/assets/logo/cloaktools-mark.svg`    |

Keep the adaptive product SVGs and the corresponding fixed dark drawings in
`public/brands/`. The header, directory and recovery page use a picture source
for dark mode so the marks repaint when the system appearance changes. Each app
ships its own copies. Cloakyard’s circular mark also identifies its tab and
social card. The square master in `public/cloakyard-app-icon.svg` supplies the
opaque 180 px home-screen bookmark.

After editing Cloakyard’s masters, run `node scripts/render-yard-logo.mjs` to
export the favicon and home-screen PNG. Add `--check` to compare the checked-in
exports. The script uses the same Chrome and `PUPPETEER_MODULE` settings as
the [social preview renderer](air/social-previews.md). Build once, run
`vp run generate:og`, and rebuild to check the new card and crawler metadata.
