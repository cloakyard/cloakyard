# Glassloom for Cloakyard web apps

**Design proposal and interactive studies.** Glassloom will replace Air for the web UI. The family shares components and interaction rules. Each app has its own entry, workspace, data model and release path. There is no shared app switcher.

| Open a study                         | First decision to review                                                                                                 | Next workflow                                 |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------- |
| [CloakIMG](cloakimg/README.md)       | Give the photograph the whole screen in Fill. Reserve all four edges at Fit and during Crop.                             | Batch queue and recipe                        |
| [CloakPDF](cloakpdf/README.md)       | Keep the page, page navigation and pending marks visible while the tools change.                                         | Grid, redaction review and standalone handoff |
| [CloakResume](cloakresume/README.md) | Keep writing fields solid. Show the live page alongside the form or above it, with a dedicated preview on small screens. | Drafts, application copies and print checks   |

Each link has separate desktop, tablet and phone designs, plus a map of the work for every tool or section. The sample apps open inside their editor so the first review can focus on the most constrained screens. The entry screens and additional workflows are specified in the plans.

- [Shared component and responsive design rules](system.md)
- [Adoption sequence and Glassloom release requests](roadmap.md)
- [Evidence, coverage and limits](evidence/README.md)

These studies are independent of the production directory and its generated Air contract. Native macOS work is deferred. KERR remains separate.

## Try the studies

Use Node 24 with the repository dependencies installed. Generate the standalone web folder from [Glassloom at ae2a1a2e](https://github.com/cloakyard/glassloom/tree/ae2a1a2e7caf66889da85a3fa9ca6ad895a6a5b5). This revision includes Web canvas recovery and keyed backdrop reuse across changes in frost. From the root of Cloakyard, with that checkout next to this one, run the following commands. The Web build needs a fresh output directory.

```sh
mkdir -p design/glassloom/review
node ../glassloom/ports/web/build.mjs "$PWD/design/glassloom/review/web"
node design/glassloom/build.mjs design/glassloom/review/web/glassloom-37e6947ca04ca946
python3 -m http.server 4321 --bind 127.0.0.1 --directory design/glassloom/review
```

Open [CloakIMG](http://127.0.0.1:4321/CloakIMG.html), [CloakPDF](http://127.0.0.1:4321/CloakPDF.html) or [CloakResume](http://127.0.0.1:4321/CloakResume.html). The generator also accepts an absolute path to a prebuilt Glassloom web folder and a second argument for the output directory. The three generated HTML files are self-contained. Runtime use needs no sibling checkout or network. The actual graphics backend depends on browser support. Open the app mark to switch appearance or try solid controls.

Try a resize during an edit. Use Tab to enter the sidebar, arrows to move focus and Enter to select. Use the search icon or Control/Command K for the full list. On a phone tap the circle beside the tabs for All tools or All sections. The prototype covers selected interactions. Its sample files reset on reload. It never generates a production export.

## Verify

Run the isolated layout and interaction test against the generated files. Supply the absolute path to the Playwright module and Chromium executable if needed.

```sh
node design/glassloom/verify.mjs design/glassloom/review design/glassloom/review/results.json
```

Keep the three entry points independent. Add the test case for an interaction to the affected app first. Move its reusable behavior into Glassloom with another consumer and evidence from both. Product migrations require their own regression tests. The new artifacts never enter the homepage bundle.
