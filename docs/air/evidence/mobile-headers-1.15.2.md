# Cloakyard mobile header · Air Glass 1.15.2

18 December 2026 · Web review branch

The public header keeps the product mark at the leading edge. Its name
remains visible down to 17rem of container width. Menu opens below the
brand row and turns into a cross in place. A 36px circle sits inside a
44px interaction target. The header background clears at the top of the page.

The directory keeps its existing destinations and scroll artwork.

Checked the production build in touch-emulated Chromium at 320, 390
and 430px in light and dark appearances. The 64px row aligns the mark
and trailing face on a 32px centre line. Opening and closing the native
menu preserves the target rectangle.

See the Cloakyard web branch for `scripts/test-air-mobile-headers.mjs` and
`docs/air/evidence/air-glass/mobile-headers.csv`. These checks cover the
header. Physical-device, screen-reader and full workflow acceptance remain
separate.
