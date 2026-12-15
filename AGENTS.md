# Cloakyard contributor instructions

Read `CLAUDE.md` for repository commands and architecture. Read `DESIGN.md` before
changing any visible UI. The approved family direction is **Air**; `DESIGN.md`
supersedes earlier visual rules in other documents.

For Air Glass web design reviews, use [the proposal](design/air/glass-web.md)
and [Glassloom rendering reference](design/air/glass-rendering.md). The
published direction is separate from approval to refresh the controls.
Keep the current Air baseline for implementation until that approval.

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
