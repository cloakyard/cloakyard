# CloakIMG task inventory

Every row describes the proposed division of responsibility and a regression scenario for the product. The interactive studies cover selected interactions.

| Command         | Glassloom controls                           | Product responsibility                   | Acceptance task                                            |
| --------------- | -------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------- |
| Move            | Inspector, layer list, ordering              | Selection handles and keyboard nudging   | Select and move a layer at both zoom extremes              |
| Tap to fix      | Choice group, activity, confirmation         | Target picking and model decisions       | Cancel inference without moving the target                 |
| Crop & rotate   | Aspect picker, rotate buttons, number pair   | Crop rectangle and dimensions            | Drag each corner and cancel back to entry                  |
| Perspective     | Reset, number fields, edit actions           | Four corners and transform               | Reach every handle at Fit and after rotation               |
| Adjust          | Scope picker, paired range and number, reset | Tone curve, histogram and subject mask   | Match numeric and keyboard edits, then Apply and Undo      |
| Time of day     | Range, presets, reset                        | Time scale and rendering                 | Scrub, cancel and compare original                         |
| Relight         | Intensity range, progress, reset             | Light position and depth map             | Place the light under the former inspector position        |
| Filters         | Preset collection, strength, scope           | Thumbnail generation and filter engine   | Preview several presets and undo one commit                |
| Levels          | Scope picker, numeric entry                  | Histogram and endpoint handles           | Move both endpoints by keyboard                            |
| Selective color | Channel picker, ranges, scope                | Accurate swatches and channel math       | Switch channels without losing values                      |
| Spot heal       | Brush size, reset, undo                      | Brush cursor and healing strokes         | Paint to a corner while zoomed                             |
| Portrait blur   | Strength, switch, activity                   | Subject segmentation and mask edges      | Cancel loading and recover the original                    |
| Remove BG       | Progress, preview mode, reset                | Alpha, checkerboard and cutout boundary  | Compare mask edges on light and dark                       |
| Redact          | Mode picker, warning, confirmation           | Mark geometry and destructive processing | Stop sampling before entry and test undo with stale frames |
| Text            | Font menu, alignment, size, color            | Text caret, IME and text metrics         | Compose text and keep first Escape local                   |
| Shapes          | Shape picker, fill, stroke, opacity          | Bounds, snap and resize handles          | Resize against each image edge                             |
| Draw            | Brush choice, width, color                   | Pen input, pressure and strokes          | Continue a stroke near the dock                            |
| Emoji           | Search and item grid                         | Glyph selection and layer position       | Insert and move a glyph via keyboard                       |
| Watermark       | Placement picker, opacity, file action       | Watermark placement and final tiling     | Verify alignment in exported pixels                        |
| Pen             | Path commands, stroke, color                 | Anchors and handles                      | Edit an anchor and close a path                            |
| Place image     | Local file action, layer actions             | Decoding, orientation and bounding box   | Place a second image and preserve its transform            |
| Color picker    | Swatch, copy and value field                 | Exact pixel sampling and loupe           | Compare picked RGBA with source coordinates                |
| Resize          | Units, aspect lock, number fields            | Resampling and pixel dimensions          | Reject invalid dimensions and preserve the draft           |
| ID photo sheet  | Preset menu, dimension fields, layout        | Face positioning and print sheet         | Verify sheet dimensions in the exported file               |
| Frame           | Preset collection, inset controls            | Frame preview and boundary               | Check all four edges after applying                        |
| Border          | Width, placement, color                      | Inner and outer pixel extent             | Compare outer dimensions before and after export           |
