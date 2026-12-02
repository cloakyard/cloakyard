# Compact editor audit

2 December 2026 · Air 1.8.7

The canonical contract, CloakPDF, CloakIMG and CloakResume share the same contract hash, `73a636b3bcb83ce96290a30fa8f430e58d3cd20a99b8466cc06f07feed4f89f3`. Each named checkout matched all 41 expected generated files. Generating and checking the complete portable bundle in an isolated directory also verified all ten document destinations.

## Shared controls

The production editor comparison opened Metadata in CloakPDF, Watermark in CloakIMG and the profile section in CloakResume. Chromium and WebKit each checked 66 combinations across the three editors, eleven viewport sizes from 320 to 1920 CSS pixels, and both themes. The checks covered reference control styles, field focus, the compact Export action, dialogs and applicable output controls. The runs reported zero control-style mismatches and zero page errors. [Editor comparison](../../scripts/test-air-editors.mjs)

## Product workflows

- **PDF** — At 390×844, filtering a long list of destinations to one match previously moved the focused field by 560 CSS pixels. Loading more results scrolled it out of view. The compact picker now holds the field in place as its list changes. On the same fixture, Chromium and WebKit kept the field at the same position through many, one and zero results, and after loading more. The check covered 48 size, text and theme combinations in each engine.
- **IMG** — On a tablet or hybrid laptop, touching 20 CSS pixels inside a crop handle previously moved the crop across the image. That gesture now resizes the crop and keeps the opposite edge fixed. A mouse at the same position still moves the crop. The product's crop-drag probe used the rendered handle and the resulting crop dimensions to verify the distinction on the production build.
- **Resume** — The production Vitest suite passed all 378 tests, including browser editing, draft recovery, rich text, template layouts and pagination. Its autosaved writing flow keeps the section editor and live paper preview.

Viewport and touch checks used browser emulation. Physical software keyboards and spoken screen-reader output were outside this review.
