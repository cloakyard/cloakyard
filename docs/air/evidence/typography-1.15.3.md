# Cloakyard web typography · Air Glass 1.15.3

18 December 2026 · Web review branch

Shared controls use system text. At the default root size the title is
18px in compact windows, 20px on larger touch screens and 22px with a
fine pointer alone. Actions use 14px. Labels and help use 13px. Reserve
12px for supplementary metadata. Editable fields use 16px in compact
windows and on touch devices, and 14px on larger pointer-only displays.

Reviewed directory navigation and the privacy page in both appearances.
The long-form reading surface keeps its own measure and heading scale.

Checked the production website in Chromium across both appearances,
including 320 × 568, 390 × 844, 768 × 1024, 1280 × 720 and 1440 × 900.
The family run covers normal and doubled root text. The browser zoom
run uses a 1280 × 960 window at 200% and 400% (640 × 480 and 320 × 240
CSS pixels) and checks keyboard navigation and horizontal overflow.

See `docs/air/validation.md#web-typography` in Cloakyard for the shared
role measurements, test commands and coverage limits. These results
leave feature acceptance, physical devices and assistive technology
for separate review.
