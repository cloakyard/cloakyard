# Cloakyard

**Your work. A little lighter.**

[Website](https://cloakyard.com/) · [Source](https://github.com/cloakyard/cloakyard) · [Support](https://ko-fi.com/sumitsahoo21)

<p align="center">
    <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/license-MIT-yellow.svg" alt="MIT License" /></a>
    <img src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white" alt="React 19" />
    <a href="https://viteplus.dev/"><img src="https://img.shields.io/badge/toolchain-Vite%2B-6C47FF" alt="Vite+ toolchain" /></a>
    <img src="https://img.shields.io/badge/deploy-Cloudflare%20Workers-F38020?logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
  </p>

<p align="center">
  <img src="public/og.png" alt="Cloakyard social artwork — Your work. A little lighter." width="800">
</p>

## Overview

The directory groups CloakPDF, CloakResume and CloakIMG under **Web apps**, and CloakDrop, CloakRoll and CloakTools under **macOS apps**, with a separate link to KERR. Web tools process work locally; the native apps have their own documented network and storage boundaries.

## Features

### Productivity

- **[CloakPDF](https://pdf.cloakyard.com)** — edit, annotate, redact, reorganise, and export PDFs locally in the browser.
- **[CloakResume](https://resume.cloakyard.com)** — build, tailor, review, and export an ATS-friendly résumé without uploading your career history.
- **[CloakIMG](https://img.cloakyard.com)** — a private photo editor with retouching, metadata removal, and optional on-device AI.
- **[CloakDrop](https://drop.cloakyard.com)** — a native macOS download manager with adaptive range transfers and zero telemetry.
- **[CloakRoll](https://roll.cloakyard.com)** — back up original iPhone photos and videos over USB to your Mac; Apple silicon and macOS 26+.

- **[CloakTools](https://tools.cloakyard.com)** — create files, prepare images and PDFs, and route links on Mac; macOS 27+, Apple silicon, development preview.

### Explorations

- **[KERR](https://kerr.cloakyard.com)** — a relativistic black-hole visualiser with a generative cinematic score, running entirely in the browser.

Product copy, destinations, status, and icons live in one registry: [`src/data/tools.ts`](src/data/tools.ts). Add a project there and compose a matching section only when the new project needs more than a standard tool entry.

### Family artwork

A wire mobile carries the six official app logos. Tug a logo or nudge it with the keyboard to see the app name. Each logo travels with the scroll to its own shelf. New entries use their registered logo and start another branch when six places are filled.

KERR’s light ring changes inclination as you pass its exploration link. Farther down, a book with a frosted cover opens to three paper illustrations. Scroll or select a principle to turn the page. At the closing invitation, six blue cubes and a translucent seventh cell assemble into the Cloakyard mark. Select the finished mark to replay it.

The directory uses local product logos and system typography.
The Three.js motion module loads separately. Reduced motion, forced colours,
data saving and constrained devices use the static artwork.

## Privacy

The directory has no accounts, analytics or runtime data API. Browsers request static website assets; each linked app owns its own processing, storage and privacy policy. Read the [website policy](https://cloakyard.com/privacy/).

- **Open source** — the code is part of the product and should be readable, auditable, and welcoming to improve.
- **Privacy by architecture** — local processing and minimal network surfaces come before privacy copy.
- **Design with intent** — privacy tools should also be legible, responsive, and pleasant to use.

## Getting started

Open [cloakyard.com](https://cloakyard.com/) and choose an app. Browser tools open directly; native products link to their websites and published downloads.

## Development

Requires **Node.js 24 or newer** and the Vite+ CLI.

```bash
npm install --global vite-plus
git clone https://github.com/cloakyard/cloakyard.git
cd cloakyard
vp install
vp dev
```

| Command         | Purpose                                |
| --------------- | -------------------------------------- |
| `vp dev`        | Start the local development server     |
| `vp check`      | Format and lint                        |
| `vp build`      | Create the production build in `dist/` |
| `vp preview`    | Preview the production build           |
| `vp run deploy` | Check, build, and deploy with Wrangler |

Also run `vp exec tsc --noEmit`, `node scripts/check-air-design.mjs` and `npx --yes knip@6.55.0`.

### Technology

| Area      | Technology                                                              |
| --------- | ----------------------------------------------------------------------- |
| UI        | [React 19](https://react.dev/) + TypeScript 7                           |
| Toolchain | [Vite+](https://viteplus.dev/) — dev, checks, build, package management |
| Icons     | [Lucide](https://lucide.dev/)                                           |
| Styling   | Canonical Air tokens and component CSS, native system typography        |
| Hosting   | Cloudflare Workers static assets                                        |

The production site is a small client-rendered React app. There is no router, backend, database, state library, or runtime data fetch because the homepage does not need them.

## Design and assets

[Air Glass for web](design/air/glass-web.md) is enabled on all seven web review builds. See the [current layouts and coverage](docs/air/validation.md#air-glass-114-on-the-web).
Compare [all seven landing pages](design/air/glass-landing.md),
[watch the product header on scroll](docs/air/evidence/air-glass/landing/navigation.mp4) or
[try all six product examples](design/air/glass-landing.md#try-the-scroll-study).
Use the [component guide](design/air/glass-states.md) to compare 63 illustrated
states or open 14 working studies offline. Try [finding an app on the landing page](design/air/glass-web.md#finding-an-app),
[sampling a colour](design/air/glass-web.md#choosing-a-colour) from the lake
or [replacing the sample](design/air/glass-web.md#replacing-an-image) with a local photo.
Compare the [phone and tablet layouts in WebKit](docs/air/validation.md#air-glass-in-webkit)
in light and dark appearances.
The [component checklist](design/air/glass-coverage.md) covers shared and custom
controls. The [app scenarios](design/air/glass-scenarios.md) cover the seven
web products and record the views checked. The [type study](design/air/glass-web.md#typography) shows how a
phone sheet adapts to larger text. [Try the motion study](design/air/glass-motion.md#try-the-study)
to compare dragging, interruption and reduced motion. The [material study](design/air/glass-rendering.md) explains the edges,
pressed states and contrast limits. [Air 1.14.0](docs/air/validation.md#air-glass-web-controls) is enabled on the web review branches.
[Try the adjustable glass panel](design/air/glass-web.md#glass-where-surfaces-overlap) and compare [primary actions](design/air/contract.md#the-air-glass-action-palette).
[Web updates and sharing](docs/air/validation.md#web-updates-and-sharing) cover
the editor notices and Open Graph cards. Native Mac apps follow Apple’s Liquid Glass guidelines.

This repository owns the [portable Air contract](design/air/contract.md), [reference and tokens](design/air/README.md), and [component matrix](design/air/COMPONENTS.md). Product copies are generated with `node scripts/sync-air-design.mjs --bundle`; verify them with `--bundle --check`.

Read [DESIGN.md](DESIGN.md) before UI changes. The [refresh ledger](UX_REFRESH_TODO.md) and [handoff](docs/air/RESUME.md) distinguish verified software coverage from open physical-device acceptance. [README guidance](docs/README_STANDARD.md) defines the family documentation structure. The [social preview workflow](docs/air/social-previews.md) uses `artwork/social.json` and `vp run generate:og` with the shared Air template.

## Project structure

```text
cloakyard/
├── public/
│   ├── cloakyard-mark.svg     # Circular Air mark with six cubes and an open seventh cell
│   ├── cloakyard-app-icon.svg # Square launcher and home-screen source
│   ├── favicon.svg            # Circular browser-tab mark
│   ├── og.png                 # 1200×630 social preview
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/            # Header, hero, open product entries, exploration links, principles, footer
│   ├── data/tools.ts          # Tool registry and destinations
│   ├── App.tsx                # One-page composition
│   ├── styles/air.css         # Generated, pinned family foundation
│   ├── index.css              # Homepage composition and responsive layout
│   └── main.tsx               # React entry
├── index.html                 # Metadata, no-JS directory, and structured data
├── vite.config.ts             # Vite+ / React configuration
└── wrangler.jsonc             # Cloudflare Workers static-assets configuration
```

## Deployment and releases

The site builds to static assets and deploys as a Cloudflare Worker.

```bash
vp run deploy
```

For Cloudflare Workers Builds connected to Git:

1. Select the `cloakyard/cloakyard` repository.
2. Set the build command to `vp build`.
3. Set the deploy command to `vp exec wrangler deploy`.
4. Attach `cloakyard.com` as the Worker custom domain.

Pull requests can use Cloudflare preview deployments; only approved main-branch changes publish the production Worker.

Promote tested work through a `dev` → `main` PR, then update `dev` from `main`. Verify the exact main build and live assets after deployment.

## Contributing

Read [AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md) and [DESIGN.md](DESIGN.md) before changes. Keep changes bounded, preserve features and output, remove obsolete references, and record actual verification. Compare all applicable views in phone, tablet, laptop and desktop layouts, both themes.

The [family README standard](https://github.com/cloakyard/cloakyard/blob/main/docs/README_STANDARD.md) defines this document's section order. Support the project through [Buy me a coffee](https://ko-fi.com/sumitsahoo21).

## License

Released under the [MIT License](LICENSE). Third-party components retain their own licenses.

Built by [Sumit Sahoo](https://github.com/sumitsahoo), part of [Cloakyard](https://cloakyard.com/).
