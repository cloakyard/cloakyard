# Cloakyard contributor instructions

This is the repository guide for Codex, Claude and other coding agents.

## Design ownership

Read the complete `DESIGN.md` before visible production changes. The generated Air
specification remains the implementation baseline for existing surfaces until each
replacement passes review. It supersedes earlier production visual rules.

The proposed replacement for web UI lives in
[`design/glassloom/`](design/glassloom/README.md). Follow its contract and
per-app plans for the standalone studies. Keep these separate from the production
build. Glassloom owns shared controls, including solid variants. Each application
owns its workflow, content and output. Changes to a study do not change a
product's adopted design revision.

The complete refresh is tracked in `UX_REFRESH_TODO.md`; do not call a landing-only
or token-only change a completed product migration. Audit custom controls, editor
interiors, canvas chrome, overlays, edge states and every required viewport class.

When the user asks to compare apps, compare every applicable view by default:
landing, editor/workspace and every tool, standalone/batch/library flows,
privacy/recovery, dialogs/popovers/PWA notices, and empty/loading/error states.
Inspect phone, tablet, laptop and desktop in light/dark. Compare equivalent control
roles while preserving each app's task-specific composition. Record a per-view
coverage ledger and name anything untested; a public-page audit covers only those
pages and cannot establish whole-app consistency.

`design/air/contract.md` owns the portable family contract. Update it and regenerate
the per-app documents with `node scripts/sync-air-design.mjs`; check with
`node scripts/sync-air-design.mjs --check`. Standalone products include the complete
contract and must not require a sibling checkout at runtime.

Implement one bounded piece, inspect rendered desktop/laptop/mobile light/dark
states, run all applicable checks and feature tests, record evidence, then commit.
Never commit a piece with failing required checks. Keep KERR's app and native
macOS UI unchanged; the family homepage pairs KERR’s exploration link with local scroll-reactive artwork.

Keep product and website READMEs aligned with `docs/README_STANDARD.md`. Validate
section order and local references with `node scripts/check-readmes.mjs`; use
`--family /path/to/checkouts` for a family documentation pass.

After updating project skills, run `node scripts/check-family-skills.mjs` from
Cloakyard with all seven repositories checked out side by side. Pass the parent
directory as an argument for a different checkout location. The check compares
shared revisions, verifies installed content through the skills CLI, and checks
the Claude Code links to each repository's canonical skills.

## Glassloom study checks

Follow the build and browser steps in [the design guide](design/glassloom/README.md).
Review each application independently on desktop, tablet and phone. Record
what is simulated, what is verified and which tasks remain with the product.
Do not ship study assets in the directory app.

## Commands

The toolchain is Vite+, with Node.js 24 or newer and pinned dependency versions.
Use `vp dev`, `vp check`, `vp build` and `vp preview`. `vp check` covers formatting
and lint; also run `./node_modules/.bin/tsc --noEmit`. Product changes require the
applicable browser/feature checks in `docs/air/IMPLEMENTATION_PLAN.md`, not just a
successful build. `vp run deploy` publishes and needs separate authorization.

Shared design commands:

- `node scripts/sync-air-design.mjs --bundle` generates full portable contracts and bundles.
- `node scripts/sync-air-design.mjs --bundle --check` verifies synchronized copies.
- `node scripts/check-air-design.mjs` checks tokens, provenance and migrated sources.
- `node scripts/check-air-portability.mjs` checks the independent bundle.
- `node scripts/air-inventory.mjs` updates the surface list while preserving evidence.
- `node scripts/test-air-editors.mjs` compares real PDF/IMG/Resume workspace controls, keyboard focus and dialogs in Chrome/WebKit at all eleven required sizes. Default/hover/focus appearances are checked against an isolated canonical Air reference; `AIR_PROFILES` can narrow a diagnostic run but does not certify the full matrix; supply `PLAYWRIGHT_MODULE`, `AIR_EDITOR_URLS` and `AIR_PDF_FIXTURE`. Pair it with the per-product all-tool, secondary-flow, edge-state and output suites. App comparisons cover every applicable view, not only public pages; maintain an explicit coverage ledger.
  Set `AIR_TOUCH=1` for a touch device or `AIR_TOUCH=0` for a mouse at any width.
  Editable text uses the larger size on touch devices and at widths up to 640px.
- `node scripts/test-air-family.mjs` compares built Yard/PDF/Drop/Resume/Roll/IMG/Tools public pages and secondary reading/recovery shells.
- `node scripts/test-air-menu-motion.mjs` checks compact headers and reading menus in Chrome and WebKit with the same `AIR_FAMILY_URLS` order. Set `PLAYWRIGHT_MODULE` for external tooling and `CHROME_PATH` for an installed Chrome. Run `AIR_ACTION_MENUS=1 node scripts/test-air-presence.mjs` to check the three compact editor action sheets.
- `node scripts/test-air-compact-actions.mjs` checks real menu motion, reduced motion, forced colours, enlarged labels, scrolling and focus return across phone and tablet widths. Supply the PDF, IMG and Resume builds in `AIR_EDITOR_URLS`, plus `PLAYWRIGHT_MODULE`, `CHROME_PATH` and `AIR_PDF_FIXTURE`.
- `node scripts/test-air-docks.mjs` checks mobile toolbar entry, inspector direction, exit, interruption, focus and reduced motion in the three editors. Supply `AIR_PDF_FIXTURE` or generate the demo PDF. Both menu and dock checks accept `AIR_BROWSER=chromium` or `webkit` for a single-engine run.
- `node scripts/test-air-host-recovery.mjs` checks missing URLs at two path depths and follows the return link with JavaScript disabled. Supply `AIR_FAMILY_URLS` for the Workers previews or deployed origins and `PLAYWRIGHT_MODULE` for the browser driver.
- `node scripts/test-air-growth.mjs` checks the homepage glass mobile, scroll handoffs, static preferences, responsive layout and directory links against the production build.
- `node scripts/test-yard-logos.mjs` checks the registered light and dark marks on the hanger, in flight and on each shelf.
- `node scripts/test-air-landing-reveals.mjs` scrolls a built landing page in light and dark and checks the combined motion, reading order and navigation fallbacks. Set `AIR_PRODUCT` to the repository name (defaults to `cloakyard`), `SITE_URL`,
  `PLAYWRIGHT_MODULE` and `AIR_BROWSER` (chromium or webkit).
- `node scripts/test-air-artwork-browsers.mjs` checks actual four-thread/no-memory
  artwork progression across all seven sites. Supply external `PLAYWRIGHT_MODULE`,
  `AIR_BROWSER=webkit` or `chromium`, and `AIR_EVIDENCE_DIR`; `CHROME_PATH` may
  select an installed Chrome. Uses the same `AIR_FAMILY_URLS` ordering below.
  Set `AIR_FAMILY_URLS` (seven comma-separated URLs, in that order), `PUPPETEER_MODULE` and
  `AIR_EVIDENCE_DIR`; use `AIR_BROWSER=firefox AIR_THEME=light` (then `dark`)
  for Firefox, otherwise Chrome covers both themes. Profiles are disposable.
- `node scripts/test-air-privacy.mjs` compares all seven public policies, explicit home/contents navigation, theme and text reflow. Set `AIR_PRIVACY_URLS` in the same product order and `PUPPETEER_MODULE` for external tooling.
- `node scripts/check-air-pwa-manifests.mjs` checks the three built install manifests, launcher icons, narrow/wide screenshot labels and dimensions, and precache exclusions. Pass a family checkout directory to use other builds.
  For exact comparison, capture each PWA with `PREVIEW_OUTPUT_DIR=$AIR_CAPTURE_ROOT/<repository-name>` and `pnpm generate-screenshots` in the same browser and font environment. Set `SCREENSHOT_URL` for Resume and PDF or `BASE_URL` for IMG. Run the manifest check with `AIR_CAPTURE_ROOT` set to compare all four files per app.
- `node scripts/test-air-notices.mjs` compares built PDF/Resume/IMG PWA notices with real
  disposable workers across all eleven required viewport sizes, themes and enlarged
  text, including exact cross-app screenshot comparisons. Set `PUPPETEER_MODULE`
  to external browser tooling and `AIR_EVIDENCE_DIR` for captures; product lifecycle
  suites separately verify activation and work preservation.
- `node --test scripts/test-air-file-workflow.mjs` and
  `node --test scripts/test-air-collections.mjs` exercise reference behavior.

## Architecture

A client-rendered React directory: no router, backend, analytics, external fonts,
or runtime data fetch. `src/data/tools.ts` owns product names, descriptions,
platform/privacy/status, local brand assets, source links and destinations. Product entries and
exploration links render from that registry. KERR’s text link and scroll-reactive
light ring introduce its separate destination. Native macOS interfaces are outside scope.

`src/App.tsx` composes header, hero, products, curiosity, principles and footer.
Hash navigation preserves `#tools`, `#experiments`, `#principles`, `#invitation` and the skip
link's `#main`; targets are focusable and malformed fragments fail safely.
`Header` uses a native in-flow details disclosure. Escape closes it and returns
focus. A complete product-link directory in `index.html` survives disabled JS.

## Styling and motion

`src/index.css` imports the generated `src/styles/air.css`. That pinned stylesheet
owns tokens and shared control skins; index.css contains homepage composition.
Never redefine `--air-*`, add a competing palette, or copy study/demo bundles into
production. Complex React adapters will share the product's existing React runtime.
Only extract a production adapter when a real product needs its behavior.
Shared `docs/air/presence.mjs` and its React adapter retain surfaces through exit;
use the canonical timing and reduced-motion rules in `DESIGN.md`.

System appearance is the default. Shared `light-dark()` tokens handle both themes;
there is no stored homepage preference to migrate. Content-sized container queries
make enlarged text reflow; 44px targets apply on coarse input. Keep semantic links,
labels, decorative icon hiding, keyboard focus and the skip link intact.

The wire mobile groups registered app logos in branches of six. Each wire attaches
to the centre of the painted top edge. The
optional Three.js module follows document scroll from the mobile to each shelf.
Docked objects stay in their app rows. The closing invitation assembles its
own glass mark locally. A shared preference check keeps reduced-motion,
forced-colour, save-data and constrained visits static. Vite enforces an 85 kB gzip entry ceiling.

## Metadata and scope

Keep `index.html` OG/Twitter/JSON-LD and theme colours, `artwork/social.json` and the portable social template, the rendered
1200×630 `public/og.png`, README, sitemap and registry aligned. Brand artwork is a
brand asset; it does not define UI control colours. No remote icon fallback is needed.

Cloudflare Workers serves the built assets and a standalone 404. The public privacy page is rendered at build time. The worker maps the legacy `?view=privacy` address to that same document.
The home stays a directory and statement of principles, not per-product marketing.
Track phases and remaining device gates in `UX_REFRESH_TODO.md`; record evidence
before committing each bounded piece. Do not equate home completion with family
completion, and do not push or deploy without authorization.

## Dead-code audit

Run `npx --yes knip@6.55.0` for the declared web graph in `knip.json`. The pinned
CLI can also be supplied externally; no runtime package is required. Manual audit
commands and portable Air library entries are deliberate public entry points.

Knip covers the JavaScript/TypeScript graph here. Audit CSS imports and selectors
separately; this repository has no registered Knip stylesheet compiler.
