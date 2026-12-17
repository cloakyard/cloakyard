# Air Glass layer audit · Review 18

[Layer order](glass-layers.md) · [App scenarios](glass-scenarios.md#review-evidence) · [Per-view measurements](../../docs/air/evidence/air-glass/layer-checks.csv) · [Run the checks](../../docs/air/validation.md#air-glass-product-layer-audit)

**Keep the seven shared levels. Fix who receives input when a surface changes.**
The most serious gap is in CloakIMG. Tab moves behind a screen that blocks
the pointer. CloakResume also lets one held key close two layers. Raising
either panel would leave the keyboard problem intact.

These findings describe the original [pinned apps](glass-coverage.md#product-variants).
[Air 1.12.0](../../docs/air/validation.md#air-glass-web-controls) addresses the
IMG focus leak, Resume nested dismissal and PDF click-through. Repeat the
original paths with touch and assistive technology before release.

![CloakIMG with keyboard focus behind an image error, followed by CloakResume Local drafts and the darker page behind its Remove application copy confirmation.](../../docs/air/evidence/air-glass/layer-audit.webp)

At 390×844, look for the outline on **Adjust** under the error. Compare
the same page behind **Local drafts** and **Remove application copy**.
Only the parent dialog should grow darker when the confirmation opens.

## Where the order breaks

Each of the first four findings reproduced at all four sizes in both
themes. The layout collisions in the last two rows depend on available space.

| Priority | Reproduce in the current app                                                                                                 | Observed                                                                                                                                                                                                                          | Required for Air Glass                                                                                                                                                                     |
| -------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| First    | **CloakIMG** · Pause image decoding and press Tab. Then open a truncated PNG and Tab past Back to start.                     | Both paths reach CloakIMG home behind the [covering panel][image]. The error is an alert. The editor remains in the tab order.                                                                                                    | Give loading an accessible status. Replace the editor or suspend it for the entire block. Focus Back to start on failure and return to file intake on exit. Check forward and reverse Tab. |
| First    | **CloakResume** · In Local drafts, request removal of a sample copy. Hold Escape. Repeat in Experience → date → Select year. | The first keydown cancels safely and restores Remove. The repeat closes [Local drafts][modal]. In the [year chooser][year] it closes the calendar too. A synthetic composing Escape in Application name also closed Local drafts. | Let composition finish. Ignore repeats through the change of focus. Require a fresh press for the parent. Preserve the draft and calendar position.                                        |
| First    | **CloakPDF** · N-up → Layout. **CloakResume** · Open the logo or date picker. Tap the exposed Export action once.            | All 24 gestures closed the picker **and** opened Export. No download ran. In CloakIMG the same test on Adjustment group closed just the list in all four touch cases.                                                             | The picker owns dismissal through click. Wait for the next gesture to open Export. Allow a direct handoff from an explicit menu command.                                                   |
| Next     | **CloakResume** · Compare Local drafts before and during removal confirmation. Cancel without removing the copy.             | The parent is inert and Cancel has focus. Both viewports use 201 and depend on DOM order. Two 40% scrims darken the common page by 64% in total.                                                                                  | Use the [two modal pairs](glass-layers.md#modal-order). Keep both input barriers and paint only the upper scrim. Restore the parent scrim on return.                                       |
| Next     | **CloakResume** · Open Primary colour at 1280×720. Compare with 1440×900.                                                    | The anchored chooser covered four zoom control centres in each laptop theme. Escape restored access. The wider layout stayed clear.                                                                                               | Place the chooser on the clear side or constrain its height. Keep preview controls usable while the preview is live.                                                                       |
| Next     | **CloakResume** · Show Core app cached on the populated start page.                                                          | The transient notice covered Previous role at 390×844 and Open backup at 1440×900 in both themes.                                                                                                                                 | Check the actual action bounds on arrival. Reserve space, move the notice or defer it until the controls are clear.                                                                        |

## All seven web products

Each view includes eight profiles. The counts below are repeated hit tests
across those profiles. **Background** counts probes behind a detected modal.
Home, Privacy and 404 are included for every product.

| Product     |   Views |     Active | Background | Additional surfaces inspected                                                           |
| ----------- | ------: | ---------: | ---------: | --------------------------------------------------------------------------------------- |
| Cloakyard   |       4 |        276 |          0 | Change of principle and surrounding artwork.                                            |
| CloakDrop   |       4 |        274 |          0 | Expanded sample checksum comparison.                                                    |
| CloakRoll   |       4 |        248 |          0 | Next frame and nearby actions.                                                          |
| CloakTools  |       8 |        610 |          0 | Sample rule, Install, Support, Source and License.                                      |
| CloakIMG    |      35 |      5,796 |        592 | Editor, 26 tools, two consent prompts, File information, batch and export.              |
| CloakPDF    |      44 |      6,547 |      1,360 | Editor, 22 tools, three search actions, seven utilities, six formats, export and proof. |
| CloakResume |      42 |      3,106 |      4,200 | Editor, 13 sections, drafts, library, 17 templates, scan, four review tabs and export.  |
| **Total**   | **141** | **16,857** |  **6,152** | **1,128 settled views across the eight profiles.**                                      |

All sampled active centres received their expected hit. In the 296
combinations with a detected modal, focus was inside and no background
control received its own hit. A blocking alert can escape a modal-only
check. The separate tests above follow the next Tab, key repeat and click.

The editor also stayed behind Export when an update arrived or Export
reopened over a pending notice in **48 of 48** checks across the three
editors. In CloakPDF, Ctrl+K did not open a second command palette over
Export. Annotate remained available after dismissal.

## Component evidence

Use the [owner table](glass-layers.md#component-ownership) for the expected
order. A row can record an open panel or a source observation. The last
column identifies work still needed before adoption.

| Component                        | Evidence from the apps                                                                                                                                                  | Still to exercise                                             |
| -------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Buttons / icon actions           | Export also fired on three picker dismissals per profile.                                                                                                               | Repeat during a moving exit and with a disabled action.       |
| Text / multiline fields          | A composing Escape closed Local drafts from Application name.                                                                                                           | Real input methods, dictation and a software keyboard.        |
| Select                           | Layout and Adjustment group handled the outside tap differently.                                                                                                        | Move an open list between sheet and dialog.                   |
| Checkbox / radio                 | Changed all six PDF export formats inside the dialog.                                                                                                                   | Focus a separate link beside a wrapping label.                |
| Segmented choices                | Opened all four résumé review tabs.                                                                                                                                     | Arrow through the last item with enlarged text.               |
| Switch                           | Checked setting targets inside export surfaces.                                                                                                                         | Reverse a thumb mid-motion under a pinned header.             |
| Slider / numeric entry           | Sampled Adjust and Levels controls.                                                                                                                                     | Cancel pointer capture during a modal handoff.                |
| Navigation / tool rail           | Opened compact navigation and traversed both tool registries.                                                                                                           | Move a focused rail item to the dock during rotation.         |
| Dialog / sheet                   | Export held focus. Nested draft confirmation doubled the scrim.                                                                                                         | Test interrupted exits and reversed portal order in the apps. |
| Popover / context menu / tooltip | Opened logo, calendar, year and colour pickers.                                                                                                                         | Cross a submenu boundary and interrupt a delayed hint.        |
| Notices / toast / progress       | Cache notice covered two start-page actions at different widths.                                                                                                        | Queue Undo during a long task and resume its timer.           |
| Lists / layers / history         | Inspected Move, Organize and draft rows. PDF uses recovery level for a [touch drag copy](glass-layers.md#product-checks).                                               | Interrupt reorder with a blocking prompt and check cleanup.   |
| Upload / drop zone               | Tested bad image and PDF intake, empty batch and queued image.                                                                                                          | Drop a second file over a suspended target.                   |
| Rich writing                     | Opened populated Experience and the remaining résumé sections.                                                                                                          | Restore an active selection after formatting and scrolling.   |
| Signature / drawing              | Opened PDF Signature and image drawing tools.                                                                                                                           | Interrupt live pen strokes and verify lost capture.           |
| Colour / curves / levels         | The laptop colour popup overlapped zoom. Levels opened over the image.                                                                                                  | Sample an edge with a loupe and move a curve point.           |
| Canvas / document chrome         | Checked editor, proof and zoom controls.                                                                                                                                | Verify handle priority during pinch and compare.              |
| Search / template / icon library | Selected PDF search results and inspected 17 template cards.                                                                                                            | Return from detail to a filtered icon grid.                   |
| AI / privacy / recovery          | Declined two image model prompts. Opened Ask PDF. Reproduced hidden focus on image load and failure.                                                                    | Interrupt active processing, retry and restore work.          |
| PWA / install / update           | Simulated cache and update notices around Export.                                                                                                                       | Install and upgrade on a device with unsaved work.            |
| Landing / reading / footer       | Inspected public navigation and recovery pages. [Tested Menu, Skip, app links and disclosure return](../../docs/air/validation.md#air-glass-landing-page) in the study. | Follow Skip through long pages with a screen reader.          |

[image]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/UnifiedEditor.tsx#L214-L245
[modal]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/utils/useModalDialog.ts#L124-L135
[year]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/MonthYearField.tsx#L247-L258
