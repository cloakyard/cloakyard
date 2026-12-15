# Air Glass control proportions

[Web direction](glass-web.md#shared-measurements) · [Motion](glass-motion.md#contact-and-release) · [Component checks](glass-coverage.md) · [Review record](../../docs/air/validation.md#air-glass-control-proportions)

**Start with the field.** In the right column the slider thumb, checkbox
and switch thumb are each half the height of the 44px input. The progress
bar has enough weight to read from across the panel. Only the slider has
a handle. Compare the same values, labels and row centres in each theme.

![Previous and revised controls at the same scale in light and dark. The 85 percent input stays fixed as the JPEG marker, slider, mixed checkbox, switch and three-of-five progress bar become clearer.](../../docs/air/evidence/air-glass/proportions.png)

## The scale

All dimensions are CSS pixels at default text size. “Previous” is the
earlier **web study**. [Air 1.11.4](contract.md) remains the shipping
contract. The new dimensions describe the visible shape. Keep its hit
area separate.

| Part                         | Previous (px) | Air Glass (px) | Placement                                                                                         |
| ---------------------------- | ------------- | -------------- | ------------------------------------------------------------------------------------------------- |
| Field                        | 40 / 44       | 40 / 44        | Normal / touch minimum. Give a select the same height and baseline as its neighbouring field.     |
| Precision input              | 32 / 44       | 32 / 44        | Reserve 32 for dense fine-pointer work. Keep the number and unit together.                        |
| Select chevron box           | 18            | 20             | Centre the 10×5 chevron in this box, 12 from the field edge. Preserve it when the value wraps.    |
| Selection marker             | 16×2          | 20×3           | Centre under the label, 4 from the bottom. Rotate to 3×20 on the leading edge of a vertical rail. |
| Checkbox or radio            | 18            | 22             | Use a 10px dot or 10×2 mixed dash. Leave 12 before the label.                                     |
| Switch track                 | 40×24         | 48×28          | Inset the resting thumb by 3 on both axes. The centre moves 20.                                   |
| Resting thumb                | 18            | 22             | Same circle on a slider and a switch. Keep its centre on the value.                               |
| Press / travel / hold widths | 22 / 24 / 20  | 26 / 28 / 24   | Keep the height at 22. Reserve 14 at each end of a range for the widest shape.                    |
| Slider rail                  | 4             | 6              | Centre the thumb and active fill on the rail. Extend the signed zero tick 2 above and below it.   |
| Measured progress            | 6             | 10             | A continuous bar with a 1px inside edge. Align both ends with the content column.                 |

**Preserve the row.** Keep ordinary actions at least 40px tall and coarse
targets at least 44×44px at every width. Checkbox, radio and switch labels
have a 44px minimum row even on a laptop. Reserve at least 48px of width for the switch itself. Keep 48px completion targets in compact editors.
The same painted parts fit normal and touch layouts. At 200% text let
fields, labels and rows grow. Keep the image and the user's work at their
own scale. Browser zoom scales the whole interface.

**Measure the space for the words.** The 320px sheet leaves 272px inside
the gutters. **Keep metadata** gets 144px, the gap takes 12px and **Preview**
gets 116px. In a tablet dialog the control column is only 252px wide,
so each setting gets a full row. Re-evaluate with actual labels, fonts
and writing direction. On wrapped labels align the choice to the first
line. A short landscape screen can put settings beside the other fields.

## Progress and adjustment

![In both themes, a focused text input, a moving slider and measured progress share the same spacing.](../../docs/air/evidence/air-glass/details.png)

- **Known total.** Three complete files out of five fill 60% of the inside
  length. Start at the logical leading edge. Clip a short fill at its
  true position even when it is shorter than the end radius. Check zero,
  the first unit, halfway, one unit left and complete. Keep the count and
  the accessible value in the same unit. Announce completion once.
- **Unknown total.** Name the phase or amount received. Omit the fill,
  percentage and `aria-valuenow`. Reserve room for a measured bar only
  when a total is expected. A brief local action can keep its busy label.
- **Adjustable value.** Inset the rail inside its full-width input. Map
  both end values to thumb centres. Keep the focus ring clear and the
  exact value editable. On reversal, only the position and fill change.
  In forced colours outline the full rail with system colours.

Use `accent` against `line` for measured progress, with `glass-line` on
the unfilled edge. The fill contrasts with the remainder at **4.70:1 in
light and 5.78:1 in dark** in the opaque reference. Retain text, shape
and position with transparency off.

## Component audit

Read each row alongside the [state checks](glass-coverage.md#component-checks)
and [surface owners](glass-layers.md). The numeric scale above applies to
repeated parts wherever the control appears.

| Component                        | Compare with            | What to verify                                                                                                                                 |
| -------------------------------- | ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons / icon actions           | Adjacent field          | Match ordinary heights. Centre 16–18px icons optically. Keep a 32px circular Close face inside its 44px target.                                |
| Text / multiline fields          | Single-line input       | Share the first baseline, inset and boundary. Grow the text area by lines. Leave room for clear, password, date and error actions.             |
| Select                           | Text field and list     | Match the trigger to the field. Reserve the chevron slot and a trailing check in the list. Keep the active row in view when text grows.        |
| Checkbox / radio                 | Switch thumb            | Use the same 22px extent for unchecked, checked and mixed. Keep the full label clickable.                                                      |
| Segmented choices                | Button row              | A 4px inset around 40 or 44px faces makes a 48 or 52px group. Keep the mark clear of descenders and focus. Reflow long choices in order.       |
| Switch                           | Checkbox row            | Keep the label baseline and 12px minimum gap. Hold the track fixed through off, drag, on and reversal.                                         |
| Slider / numeric entry           | Precision input         | Centre the rail in a 40 or 44px target. Keep the thumb, signed origin and unit clear at both limits.                                           |
| Navigation / tool rail           | Segmented choices       | Share the selection mark and icon scale across tabs, tools and bottom navigation. Keep overflow controls reachable.                            |
| Dialog / sheet                   | Form inside it          | Preserve field widths where possible. Stack competing settings before shrinking them. Leave one whole row between fixed actions and heading.   |
| Popover / context menu / tooltip | Trigger                 | Use full option rows with aligned icons, checks and shortcuts. A tooltip sizes to its text and supplies no competing target.                   |
| Notices / toast / progress       | Field and slider        | Use the 10px measured bar, a stable count and normal actions. Keep Retry or Stop separate from the readout.                                    |
| Lists / layers / history         | Check and icon rows     | Keep thumbnails independent of check, visibility and reorder targets. A history scrubber uses the slider scale.                                |
| Upload / drop zone               | Browse button and queue | Keep Browse at normal size and the per-file bar at 10px. Let filenames wrap before narrowing Cancel.                                           |
| Rich writing                     | Editor toolbar          | Group style pickers with normal triggers and pressed actions. Keep document fonts and text selection handles independent.                      |
| Signature / drawing              | Stroke settings         | Apply the slider scale to thickness. Show a stroke sample at the true width. Keep Undo and Clear reachable beside the drawing.                 |
| Colour / curves / levels         | Numeric slider          | Use the common thumb for linear values. Preserve colour samples and precise curve points. Provide enlarged hit areas and numeric alternatives. |
| Canvas / document chrome         | Tool rail               | Keep zoom and compare controls at UI scale while the page zooms. Maintain target spacing around edge handles.                                  |
| Search / template / icon library | Search input            | Align filter triggers and clear actions with the field. Use the same selected mark on filters and 22px checks on multi-select tiles.           |
| AI / privacy / recovery          | Settings and progress   | Reuse full consent rows and the measured bar for known byte totals. Keep phase, size and retry readable at enlarged text.                      |
| PWA / install / update           | Notice actions          | Keep Install, Later, Update and Close reachable above safe insets. Use measured progress only when the platform reports it.                    |
| Landing / reading / footer       | Standard actions        | Match search, navigation and disclosures to their UI peers. Keep inline reading links in the text rhythm. Preserve artwork proportions.        |

## Where to compare the proposal

**Range controls.** The [Air gallery](components.html#workspace) and
[CloakPDF precision range][precision] specify a 3px rail with a 14px
WebKit thumb. CloakIMG pairs its [3px rail][track] with a [14px thumb
that grows to 22px for coarse input][thumb]. That explains how a large
touch target can still look slight beside a field. The proposal gives
both input methods a 22px resting thumb and a 6px rail. On a colour
wheel keep the 22px cursor centred on the sampled point, including at
the rim. Leave the selected colour visible inside it.

**Progress and selection.** The [PDF file progress component][pdf] and [résumé review][ats] use
`air-file-progress`, a 6px bar in [Air](air.css). The [image model
download][img] uses its own `h-2` track. Compare those first when applying
this direction. The [résumé PDF settings][settings] put several switches
beside explanatory text. Verify those rows with the longer translated
labels and with a hardware keyboard on a tablet.

The [seven-product inventory](glass-scenarios.md#review-evidence) establishes
which views exist. The figures and browser measurements here belong to
the isolated proposal. Live product adoption still requires approval.

[precision]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/styles/air-entry.css#L4122-L4147
[track]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/style.css#L576-L582
[thumb]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/atoms.tsx#L350-L374
[pdf]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/components/ProgressBar.tsx
[ats]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/AtsReviewContent.tsx#L173
[img]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/ai/ui/DetectionStatus.tsx#L98
[settings]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/PdfOutputSettings.tsx#L30
