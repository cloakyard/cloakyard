# Family interface and dependency audit

2 December 2026 · Air 1.8.5 · Seven web repositories and three native macOS apps

## Web and macOS interfaces

The deployed baseline and rebuilt sites passed the same 756 home and 336 secondary layout checks. The seven public headers retain their 36 px mark, 12 px wordmark gap and centered content frame. Privacy passed 476 layout checks and 26 navigation journeys. The editor comparison exercised all eleven Air sizes in light and dark in Chromium and WebKit. Controlled service workers reproduced 396 notice layouts across the three editors.

| Surface                                  | Verification and corrections                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cloakyard, Drop, Roll and Tools websites | Checked navigation, content links, privacy, missing pages and genuine return paths. Tools also includes Install, Support, Source and License. Each Mac product's bookmark exporter now carries the field to the square's edges. The central 384 × 384 pixels of each 512 px export match the old foreground rendering exactly.                                                                                                                                                    |
| CloakPDF                                 | Checked the editor, standalone tools, file outputs, recovery and PWA flows. The recovery link now gives its arrow the same 18 px size as its family counterpart. Two WebGPU model tiers completed real inference. [Product verification](https://github.com/cloakyard/cloakpdf/blob/main/docs/air/validation.md)                                                                                                                                                                  |
| CloakIMG                                 | Checked all 26 tool inspectors, chooser, batch export, local AI consent and model results. The active project source has a visible selection state. Face and subject labels describe the actual analysis. Warm-up asks for consent one model at a time. [Editor evidence](https://github.com/cloakyard/cloakimg/blob/main/docs/air/editor-audit-2026-12-02.md)                                                                                                                    |
| CloakResume                              | Checked all 13 editor sections, four ATS tabs, library and gallery, picker behavior and the 17-template A4/Letter output matrix. [Editor evidence](https://github.com/cloakyard/cloakresume/blob/main/docs/air/editor-audit-2026-12-02.md)                                                                                                                                                                                                                                        |
| Native Drop, Roll and Tools              | Compared native workspaces, list and collection states, tools, settings, About and Privacy in light and dark. Drop now shows one primary empty-library action. Roll opens its Privacy tab with the dated policy. All three Debug and Release builds passed. [Drop verification](https://github.com/cloakyard/cloakdrop/blob/main/docs/audits/2026-12-02-native.md) · [Roll verification](https://github.com/cloakyard/cloakroll/blob/main/docs/verification/NATIVE-2026-12-02.md) |

## Web animations

Chromium and WebKit each checked 154 moving landing layouts, 28 static fallbacks and seven artwork lifecycle journeys. The landing reveal suite exercised 616 combinations of browser, site, viewport and appearance. Shared disclosure and editor presence checks covered entry, interruption, keyboard operation and reduced motion. PDF and IMG now keep busy indicators still when reduced motion is enabled. The actual reference renderer drew in both appearances, settled with zero further frames and loaded no shader in reduced motion.

## macOS animations

The three About logos all animate after five clicks, expose a working Stop action, and hold the same pixels across sampled frames with Reduce Motion. Drop now bounds decorative drawing and pauses it while inactive. Its offline runner also stops redrawing idle scenery with Reduce Motion while allowing user-started gameplay.

## Dead code

Knip checked all seven declared web graphs. Product selector checks and source review identified an unused directory utility. The obsolete IMG-horizon browser runner was removed after confirming its target had been retired. The reference renderer now has a browser test that exercises its current entry point. Native checks compared 725 tracked Swift files with compiler inputs, checked 48 catalog references and classified compiler-index findings against framework callbacks, bindings and test call sites.

## Optimizations

The three Astro sites update navigation attributes when the selected section changes. On the same sequence of 31 scroll events, each homepage went from 248 attribute writes to 24 with identical selections. The policy pages went from 248 writes to zero. Resume eliminated all 40 picker-anchor measurements on internal scrolling and coalesced 40 viewport resize events to one measurement. PDF defers its privacy module and reduced the compressed landing entry by about 2.1 kB.

## Dependencies

Refreshed the web lockfiles and package-manager and CI pins. The three Astro sites use Astro 7.4.14, Sitemap 3.7.7 and Wrangler 4.170.0. Their checker declares TypeScript 5 or 6 support and they use 6.0.3. Wrangler and Miniflare share their upstream-pinned workerd build. The preview emulator uses patched ws 8.23.1. All seven package audits returned zero known advisories. The central Shaders 5.0.0 bundle passed its source guard, license generation, 400 kB gzip ceiling and real WebGPU lifecycle test. GitHub code scanning found an inefficient matcher in the embedded Color.js parser. A version-pinned source patch simplifies the matcher, and the regenerated bundle carries the Color.js license. It is a lazy reference asset.

Drop and Roll use GRDB 7.12.1. The current official yt-dlp bundle includes older copies of Python, OpenSSL, SQLite and certifi. CloakDrop retains the maintainer-approved upstream distribution and verifies its archive. Compiler frameworks and OS libraries follow the SDK or operating system.

## Verification limits

Mobile and tablet browser profiles used emulation. Physical iPhone backup, screen-reader and hardware IME journeys, App Store distribution, and macOS 26 hardware remain outside these runs. The native builds use local signing. The product ledgers distinguish generated fixtures, exercised model tiers and browser-owned UI. KERR remains an exploration link.
