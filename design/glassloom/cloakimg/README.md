# CloakIMG · Let the photograph set the color

[All studies](../README.md) · [Current desktop](screens/current.jpg) · [Current phone](screens/current-phone.jpg) · [Plan for all 26 tools](tasks.md)

![Proposed CloakIMG with a river photo behind adjustment controls, tool sidebar and zoom bar](screens/desktop.jpg)

**First review** — Change Exposure from 0.2 to 1.2, Apply, Undo and Redo. Choose Crop & rotate, select 4∶5, resize the window, then Cancel. Switch to Batch and return to Photo. Compare the crop edges with the immersive opening frame.

| Portrait tablet                                       | Phone · Adjust                                 | Phone · Crop                                      | Phone · Batch                                  |
| ----------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------- | ---------------------------------------------- |
| ![Tablet Fit and adjustment tray](screens/tablet.jpg) | ![One selected adjustment](screens/mobile.jpg) | ![Crop with accessible corners](screens/crop.jpg) | ![Batch queue above recipe](screens/batch.jpg) |

[Sidebar on hover](screens/hover.jpg) · [Short landscape](screens/landscape.jpg) · [Light appearance on a laptop](screens/alternate.jpg)

## Decisions from the existing editor

[UnifiedEditor](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/UnifiedEditor.tsx) coordinates canvas, tools, history, export and the compact editor. [The rail](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/ToolRail.tsx) already has delayed labels. Keep its tool IDs, shortcuts and scroll position. Replace the tooltip and selection behavior with the shared rail. Give Tap to fix and Filters distinct glyphs. Keep a named search result for each command.

The existing [breakpoints](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/breakpoints.ts) end mobile at 768 and tablet at 1180. Trial the [available-space rules](../system.md) alongside those thresholds. At 1024 wide, use the side inspector only when the photo, current handles and action row all fit. A wider device in a narrow window may still need the tray.

| Space           | What stays visible                                                                            | What changes                                                                                                                                                        |
| --------------- | --------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Wide            | App and file, Photo / Batch, history, Compare, Export. One left rail and one right inspector. | Fill uses the image behind glass. Fit reserves the controls. Keep file dimensions near the photo and zoom centered. Collapse the inspector for comparison.          |
| Portrait tablet | Left icons, top tabs, whole image, Apply and Cancel.                                          | Let the image own the upper region. Move sliders into two columns below. Give curves or a mask editor the full tray width.                                          |
| Phone           | Photo, file, history, Export and bottom destinations with separate search.                    | One named adjustment and a paired number at a time. Scroll the parameter strip. Keep Cancel and Apply at the tray edge. Give Crop the extra space occupied by zoom. |
| Short landscape | Whole photo and dock on the left, scrollable inspector on the right.                          | Prioritize the image over file metadata. Keep the current parameter and selection after rotation.                                                                   |

## Flow to ship

1. **Enter.** Offer local Open, drop, paste and the existing sample path on a quiet background. One file opens Photo. A multi-file selection offers Batch with the count. Keep the old image until the replacement decodes successfully. Report a failed file by name and let the user continue with the rest.
2. **Adjust.** A continuous gesture previews on the existing canvas. Use the product's [tool-switch policy](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/useApplyOnToolSwitch.ts). Group one operation into one history entry. Escape first leaves a numeric edit or popover. A cancelled drag restores its starting value. Reject invalid numbers before changing tools. Preserve local text undo.
3. **Work on edges.** Reserve handles at Fit for crop, perspective, layers and healing. Convert coordinates through the product transform. Avoid shifting the image under a held pointer when a panel opens. Switch away from the photographic backdrop before a sensitive tool or private replacement gains control.
4. **Run a batch.** Keep the [queue and recipe](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/BatchView.tsx) independent of single-image undo. On mobile, stack the queue above steps with a persistent review action. Expose ordering, selected count, per-file failures, retry and cancellation. Preserve successful results through a retry. Warn before replacing a queue with unsaved work.
5. **Finish.** Extend [ExportModal](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/ExportModal.tsx) with the shared sheet. Show format, dimensions, transparency, quality and metadata choices before encoding. A failed download preserves the edit. Defer update prompts during work.

**Study boundary.** Adjust, crop ratios, filter previews, comparison, zoom and history are interactive. The sample uses approximate canvas filters, a crop frame and a fixed batch recipe. There is no image import, model execution, exact color pipeline, file processing or export. Other tools are discoverable in the catalog. Use [the task inventory](tasks.md) for the production migration.

**Release check.** Replay each tool on a portrait, landscape and transparent fixture. Test precise keyboard input, pen capture loss, model cancellation and recovery after a GPU reset. Decode the exported image and compare dimensions, pixels, orientation and metadata with the existing engine. Unpack a mixed batch and verify names, order, errors and file counts.
