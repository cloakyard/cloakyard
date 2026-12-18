# Air Glass control proportions

[Web direction](glass-web.md#shared-measurements) · [Motion](glass-motion.md#contact-and-release) · [Component checks](glass-coverage.md) · [Review record](../../docs/air/validation.md#air-glass-adaptive-sizing)

Use the [component guide](glass-states.md) to compare each family with
the sizes below. **Keep the photo in view.** Compare the same 390×844 installed window
at the same scale. On the right, each value sits beside its slider. The
earlier compact panel used 298px. The [current layout](#corner-actions)
uses 300px, leaving 76px more of the image visible than the original
376px panel. The tools above it have a 40px visible edge and respond
across 44px.

![Earlier and revised Adjust panels in a 390×844 standalone Chromium window. The new panel reveals more of the lake and mountains.](../../docs/air/evidence/air-glass/mobile-sizing.webp)

## The scale

Use the available window in CSS pixels, including split views. Recalculate
when the window or available input devices change. Choose the first matching
row. Use one column of measurements for the entire task, including its
menus, dialog and recovery states. [Air 1.15.2](contract.md) lists the shared
web controls and their compact sizes.

| Profile        | When to use it                            | Example                                      |
| -------------- | ----------------------------------------- | -------------------------------------------- |
| Small or short | Width ≤360px or height <500px             | Small phone, landscape phone, shallow window |
| Compact        | Remaining windows narrower than 768px     | Portrait phone or tablet in split view       |
| Touch          | Remaining windows with any coarse pointer | Tablet with a keyboard or touch laptop       |
| Pointer        | Remaining windows                         | Laptop or desktop using a mouse or trackpad  |

![The four profiles at the same scale in light and dark. Compare the selected JPEG face with the value, rail, choices, progress and footer below it.](../../docs/air/evidence/air-glass/scales.png)

These are **visible** dimensions at default text size. Heights are in CSS
pixels. Measure the title in rem, using 1.125, 1.25 and 1.375 at a 16px
root. Allow surfaces and rows to grow with enlarged or translated text.

Match the two [opening actions](glass-landing.md#the-first-screen) and
the closing action. In profile order the faces measure 38, 40, 44 and
40px high. Centre each on a [44px target](../../docs/air/evidence/air-glass/landing/opening.csv).
Keep the arrow aligned with its label when the product name shortens.

The [landing examples](glass-landing.md#compare-by-touch) use all four
profiles. Compare [measured face and hit heights](../../docs/air/evidence/air-glass/landing/choices.csv)
at the same text size. Keep the 4px gap between equal options even
when a short landscape window needs the smallest face.

| Visible part             | Small or short | Compact |   Touch | Pointer |
| ------------------------ | -------------: | ------: | ------: | ------: |
| Tool group               |             36 |      40 |      44 |      48 |
| Selected face            |             30 |      34 |      36 |      40 |
| Preset slot width        |             52 |      60 |      64 |      76 |
| Field or select          |             36 |      38 |      40 |      40 |
| Precision input          |             32 |      34 |      36 |      32 |
| Footer action            |             38 |      40 |      44 |      40 |
| Corner action            |             32 |      32 |      32 |      32 |
| Title                    |             18 |      18 |      20 |      22 |
| Select chevron box       |             18 |      18 |      20 |      20 |
| Selection marker         |           18×2 |    18×2 |    20×3 |    20×3 |
| Checkbox or radio        |             20 |      20 |      22 |      22 |
| Switch track             |          44×26 |   44×26 |   48×28 |   48×28 |
| Resting thumb            |             20 |      20 |      22 |      22 |
| Thumb press / max travel |        24 / 26 | 24 / 26 | 26 / 28 | 26 / 28 |
| Held with finger / mouse |        24 / 22 | 24 / 22 | 26 / 24 | 26 / 24 |
| Slider rail              |              5 |       5 |       6 |       6 |
| Measured progress        |              8 |       8 |      10 |      10 |

**Held width follows the input.** On the same tablet, a finger keeps a
26px-wide face during a pause and a mouse settles to 24px. The resting
diameter stays 22px. See [touch compared with Glassloom](glass-motion.md#touch-compared-with-glassloom).

**Touch and pointer targets.** Give the first three profiles a 44×44px
minimum. Use 48px for compact editor Cancel and Apply and for the touch
footer. On Pointer use 40px, with 32px reserved for dense precision work.
Keep a 44px row for labelled switches, checkboxes and radios everywhere.
Let the native element own the full rectangle and paint its face inside.
Hit areas never overlap. Test the outermost pixel, the visible edge, the
icon and the label.

**[Keyboard focus](glass-web.md#keyboard-focus).** Measure outwards from
the visible face. Leave 3px clear, then draw a 2px ring. For a selected
segment the outside heights are 40, 44, 46 and 50px across the four
profiles. Give the quiet Cancel icon the same circle as Header Apply.
Use the same inset on both axes for an icon in a square button.
Keep the native target and the label in place when the ring appears.

**Alignment.** Leave 3px around the switch thumb, with 18px or 20px of
centre travel. [Measure from the visible centre](glass-motion.md#picking-up-a-switch)
throughout a drag. The wider pressed rim leaves both stops in place.
Reserve 13px or 14px at each end of a slider. Measure the rail outside
the [lifted thumb](glass-rendering.md#glass-over-a-rail). The signed
zero tick extends 2px each side of the rail. Leave 12px between a choice
and its label. Centre the selection mark 2, 3, 4 or 4px above the lower
edge of its face respectively. Turn the mark vertically for a side rail.
Check descenders where the face is 30px high. Use a 4px horizontal gap
between adjacent segments. Use the same inset on every side of the
selected face at either end, 3px on compact layouts or 4px on larger
ones. See [equal widths and motion](glass-motion.md#switching-tabs-and-presets).

**Space for words.** The 320px sheet has 280px between its gutters.
A 152px setting, a 12px gap and 116px Preview row can fit side by side.
A 252px tablet column gives each setting a row. Use actual text widths
and writing direction. Align a choice to the first line of wrapped copy.
At 200% text give the reading and slider their own lines as needed.

### Fields in context

Use the role of the value to select the field. A table column width
is a full entry in its own dialog. Exposure is a precision value beside
a rail. The type of data alone cannot choose the size.

| At default text size                    | Small or short | Compact | Touch | Pointer |
| --------------------------------------- | -------------: | ------: | ----: | ------: |
| Full field, visible height              |           36px |    38px |  40px |    40px |
| Full field, target height               |           44px |    44px |  44px |    40px |
| Transparent space above and below, each |            4px |     3px |   2px |     0px |
| Gap from caption line box to target     |            4px |     5px |   6px |     8px |

The last two rows always add to **8px**. At 390px, put 5px below the
caption and let the first 3px of the hit area supply the rest. Keep the
14px visible corner round and replace the inner stroke on focus. The
same rule applies to Rename, Format, search, table cells and column
widths. Allow extra lines for instructions and read-only copy.

On a compact inspector with at least 16rem of usable width, put the
value beside the slider. Centre their targets on the same line.
Below that threshold give the rail the full line and keep the value
with its unit. A draft of 2.5 EV is out of range. With −0.6 EV as the
last good value on a −2 to 2 rail, the thumb stays at 35% and the
short fill ends at the central zero tick. Compare the [illustrated
states](glass-states.md#review-the-examples) with the working editor.

## Corner radii

**Measure the edge you see.** The 68×44px number input below has a
32px-high face. On the left, two transparent 6px borders flattened the
ends into 14×8px curves. On the right, the field has the same 14px radius
on both axes. Its touch area and baseline are unchanged.

![The same phone field and tabs in light and dark, enlarged. The refined number field has round corners and the selected tab has a matching inset on all sides.](../../docs/air/evidence/air-glass/corners.png)

Use these base radii across all [four sizes](#the-scale), appearances
and states. Limit the radius to half the shorter painted dimension. A
focused, pressed or invalid field keeps the same outer silhouette.

| Shape  | Radius (px) | Where it belongs                                         |
| ------ | ----------: | -------------------------------------------------------- |
| Check  |           5 | Checkbox and small keycap. Keep a radio circular.        |
| Row    |          10 | List highlight, chip, option and thumbnail frame.        |
| Field  |          14 | Text, search, select, numeric, date and multiline wells. |
| Popup  |          18 | Menu, tooltip, popover or compact notice.                |
| Panel  |          24 | Plain inspector, card, drop zone and wrapped group.      |
| Dialog |          26 | Modal or sheet without circular header actions.          |

- **Flush edges.** Keep attached rails and full-bleed surfaces square.
  A bottom sheet reads `R, R, 0, 0` clockwise from the top left.
  For a [header with circular actions](#corner-actions), derive the
  exposed radius from the body gutter and the face instead.
  A full-screen dialog is square on every side.
- **Full rounds.** Cap a standalone button, selected tab, single-line
  strip, slider rail, switch or progress track at half its short side.
  A square icon face becomes a circle. Cap a wrapped button at its
  single-line radius. Keep the round ends when a thumb widens.
- **Nested curves.** Subtract the actual inset from the outer radius,
  down to zero, when edges follow each other. A popup with 8px padding
  contains a 10px row. A 36px segment group has an 18px radius. Its
  selected face sits 3px inside it and has a 15px radius. A 14px field
  with a 2px inner focus stroke has a 12px inner edge. Independent
  controls in a dialog keep their own shapes.
- **Clip once.** Derive masks and image backings from the same outline.
  Keep focus clear of clipping. Preserve original document corners,
  swatches, artwork and export dimensions.

### Corner actions

**Line the glass up with the content.** Drop a vertical line from the
outer edge of × to the matching body gutter. In a pair, × meets the
leading gutter and ✓ meets the trailing one. A lone × meets the trailing gutter. Centre
the title over the body, including when Close is the only icon. The
first line shares the horizontal centre of both symbols.

| Surface                       | Gutter | Radius |  Target | Actions                       |
| ----------------------------- | -----: | -----: | ------: | ----------------------------- |
| Compact Adjust                |   16px |   32px | 48×48px | Cancel at start, Apply at end |
| Export below 500px high       |   16px |   32px | 44×44px | Close at end                  |
| Export sheet up to 640px wide |   20px |   36px | 44×44px | Close at end                  |
| Floating Export               |   24px |   40px | 44×44px | Close at end                  |

Use the first matching row. These are CSS pixels for web. At 390px
wide, Adjust has a 358px panel with a 326px tab group. Relative to the
panel, the circles span 16–48px and 310–342px. The title sits at 179px.
For Export the sheet spans all 390px. Close spans 338–370px,
20px from the right edge. The title sits at 195px.

For a plain heading with no corner icons, align the title with the
first field and match the top padding to the body gutter. Keep the
base dialog radius and reserve no icon slots. A table cell editor on
a phone has 20px above and beside its heading. A short window uses
16px and a floating dialog uses 24px.

![Adjust pairs Cancel and Apply. Export and the index have a single trailing Close.](../../docs/air/evidence/air-glass/close-placement.webp)

- **Shape.** Start with the body gutter. Add half the 32px face to get
  the outer radius and the button centre from the top and nearest side.
  The gap stays even around the arc. Measure from the painted edges.
  Subtract half the target to position its invisible bounds. Give each
  glyph a 20px box and the [same rim and stroke](glass-rendering.md#panels-and-button-faces).
- **Title.** Reserve the same width at each end, even with one action.
  Inside each gutter, allow the face, the extra 6px or 8px of hit area
  and 4px clearance. Let longer titles wrap downwards. Keep the symbols
  fixed. Put Reset beside Preview in compact Adjust. Let the pair wrap
  in reading order. With labelled footer actions, keep the plain
  inspector heading and Reset together.
- **Safe area.** Mirror start and end for right-to-left text. On an
  attached sheet use the larger of the gutter and each side’s safe
  inset plus 6px. Shift that body edge and its action together. Centre
  the title between the adjusted edges. Keep the top gap and curve fixed.
  Floating surfaces already sit inside the safe area. Apply it once.
- **Focus.** Leave 3px clear around the painted circle, then a 2px
  focus ring. That leaves at least 11px of glass to the surface edge.
  Keep the whole target reachable during scroll and enlargement. On
  press change the tone and shadow without displacing the symbol.
  Name each action for assistive technology.

In the [full-screen study bar](glass-web.md#returning-from-a-full-screen-study),
use the same 32px face and 20px symbol inside a 44px target. Line up
the painted edge with the work below. Use a 16px gutter on screens
narrower than 768px and 24px elsewhere. At heights under 500px use 12px.
Keep the whole target inside the safe area. Mirror the chevron and its
slot together. A single line takes 56px on phones and touch screens,
52px on wider pointer layouts or short screens, before safe insets.

#### What we take from iOS

Apple’s [Sheets](https://developer.apple.com/design/human-interface-guidelines/sheets)
guidance places Cancel at the leading edge of a single-view sheet and
Done at the trailing edge when present. In [Get to know the new design
system](https://developer.apple.com/videos/play/wwdc2025/356/), Apple
shows how shapes nest around a common centre and describes a separate
tinted checkmark for Done. For the web, keep the common
centre and use the product tint for ✓. Pair it with a neutral × on the
leading edge. A single Close stays at the trailing edge.
Native apps retain their platform layout. Keep **Download** named below the Export
settings. A tick would leave the file operation unclear. Use explicit
verbs for destructive decisions.

In Apple’s [Landmarks example](https://developer.apple.com/videos/play/wwdc2025/323/),
the collection sheet floats inset at partial height and becomes opaque
as it expands to the screen edges. Adapt that distinction to the web.
Let the small Adjust panel float over the artwork. Keep an attached
Export sheet continuous through the bottom safe area. Square the
attached corners and use a solid surface for full-screen reading.
The centred title, spacing and radii here are Air Glass decisions.

### Table grips

Centre a 12×24px full-round grip on each adjustable header edge.
On a fine pointer widen it to 16px on hover. On press widen it to
18px, keeping the central 2×12px stroke fixed. Use a 2px guide during
[horizontal movement](glass-motion.md#moving-a-column-divider).

Reserve the full header height and 44px of width for each grip on
touch, narrow or short windows. The wide pointer layout uses 40px.
Keep neighbouring targets separate. If the headings, values and
targets cannot fit, scroll the table within its 14px frame. Let
enlarged text grow the header and rows together. Keep the rest of
the panel within the window.

### Layer row sizes

Use the [same four profiles](#the-scale) for the [Layers inspector](glass-web.md#layer-rows).
Keep the height stable when switching between a finger and a mouse.

| Layer detail       | Small or short | Compact | Touch | Pointer |
| ------------------ | -------------: | ------: | ----: | ------: |
| Minimum row height |             44 |      48 |    48 |      44 |
| Layer preview      |          40×28 |   44×30 | 44×30 |   40×28 |
| Reorder target     |          44×44 |   44×48 | 44×48 |   44×44 |
| Visibility target  |          44×44 |   44×48 | 44×48 |   44×44 |

Leave 12px between the preview and name. Let long names wrap and grow
all targets together. Use the 10px row curve for the selection and
preview. Keep the 18px eye at the trailing edge. Centre two columns of
three dots in the 44px immediately before it. A 30px disc appears under
the dots on contact. Keep the eye in place when the grip disappears.

In a panel narrower than 10rem inside its padding, use a 32×24px
preview and a 6px gap to preserve room for the name. Below 12rem, let
the position temporarily replace the title. At 320×320 with 200% text,
the postcard and two complete rows remain visible.

![At 200% text in a 320px split, Lettering reaches the third slot. Escape restores the first two rows. The history and move controls stay fixed.](../../docs/air/evidence/air-glass/reorder-zoom.webp)

### Layer menu fit

[![Two 536×320 windows at 200% text. Above, scrolling to Remove hides the target name. Below, Emblem and all four commands fit beside the inspector.](../../docs/air/evidence/air-glass/command-fit.webp)](../../docs/air/evidence/air-glass/command-fit.mp4)

[Watch the same keys in both menus](../../docs/air/evidence/air-glass/command-fit.mp4).
The earlier menu above loses the name when focus reaches Remove.
The revised menu below keeps Emblem visible in both places. The text
size is identical.

Use the [command menu](glass-web.md#layer-commands) at 18rem where
it fits. Keep the 18px outer radius, 8px padding and 10px row corners.
The 32×24px preview identifies the layer without taking an action slot.
Keep actions at least 44px tall on touch and 40px on a wide fine pointer.

Allow 8px beside the inspector and at least 16px inside the viewport.
Respect larger safe insets. In the study, the three names and their
previews fit in a column at least 184px wide at 200% text. Check the
actual names and translations before using that width in a product.
Centre a taller menu vertically on the inspector within the safe area.

Below 10rem of menu width, use **To front**, **To back**, **Hide** or
**Show**, and **Remove**. Keep the full accessible names. When the space
beside or above the inspector is less than 10rem tall, reduce vertical
padding from 8px to 6px. At 320×568 this lets the whole menu sit above
the inspector with the same enlarged type.

![A 320×320 split window at 200% text. Home shows the two order commands and End shows Hide and Remove. Emblem stays in the same place.](../../docs/air/evidence/air-glass/command-scroll.webp)

When neither position fits, use the roomier side of the row or More
button. Separate the fixed heading from the scrolling actions with a
hairline. If less than 4rem of height remains, use 4px vertical padding
and retain the minimum hit area. Remeasure on text enlargement and
window changes. Keep the active command and its entire inset focus
ring visible. Draw the system colour outline inside the menu so it
leaves the same width for names.

## Installed windows

[Apple’s interface tips](https://developer.apple.com/design/tips/) give a
44pt hit area. [Android’s touch target guidance](https://support.google.com/accessibility/android/answer/7101858?hl=en)
shows how a smaller icon can have a 48dp target. The web proposal borrows
that separation. Its CSS measurements are specific to Air Glass.

Glassloom’s [button in a touch target](https://github.com/cloakyard/glassloom/blob/d3445a5557946ecc8e1b2acab9dc9bcc4d1055dc/crates/glassloom/src/button.rs#L552-L568)
centres a face inside a larger area for direct taps. On the web, use
one native button for touch, pointer and keyboard. Inset the visible
face, press feedback and focus ring together. This keeps one accessible
name and one activation path.

- Keep the same scale in a browser and in standalone mode at the same
  window size. Use the space recovered from browser chrome for the work.
  Keep 14px labels and 16px editable text at default touch sizes.
- Let the background reach the edges. Keep controls clear of all four
  safe insets. At each edge use the larger of the gutter and the inset.
  Avoid duplicate status bars, home indicators and install prompts.
- Anchor Adjust above the bottom inset. At 320×568 the panel uses 292px.
  Below 500px high, move it beside the image when at least 536px wide.
  At 536×320 it uses 286px of height. In tighter spaces scroll the settings
  with completion actions in reach. Preserve the draft, focus and selected
  item during rotation, split view changes and keyboard appearance.
- Validate the [installed window](../../docs/air/evidence/air-glass/motion/standalone.mjs)
  in light and dark, then check physical phones for text settings, keyboard
  overlap, system gestures and comfortable one-handed use.

## Progress and adjustment

![In both themes, a focused text input, a moving slider and measured progress share the same spacing.](../../docs/air/evidence/air-glass/details.png)

- **Known total.** Three complete files out of five fill 60% of the inside
  length. Start at the logical leading edge. Clip a short fill at its
  true position even when it is shorter than the end radius. Check zero,
  the first unit, halfway, one unit left and complete. Keep the count and
  the accessible value in the same unit. Announce completion once.
- **Reading an image.** In [File intake](glass-web.md#replacing-an-image),
  reserve the 8px or 10px track in the divider space. Use bytes read
  and total bytes. When decoding starts, restore the divider and show
  **Checking image…**. Give Stop the same target height as Browse.
  Let long names wrap and keep both actions in reach.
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

### Choosing a colour

Start with a 208px [Air wheel](contract.md#colour-selection) when space
permits. Leave at least the radius of the point outside the disc. Match
the point to the 20px or 22px slider thumb. Its centre stays on the
chosen hue and saturation, even at the rim. Use a light and dark
outline so the point is visible over white, black and saturated colours.
Separate the 24px split swatch from the editable hex value by 10px.

In a short window, put the readings beside the sliders when at least
17.5rem is available in the panel. At 27.5rem the wheel can sit in
its own column. Leave 16px between the two columns. With larger text,
stack the controls and allow vertical scrolling. Keep the heading and
history buttons in reach. Use the [same 32px faces on 44px targets](#corner-actions)
for Cancel and Apply in the sampler. Compare the
[short layouts](../../docs/air/evidence/air-glass/colour-landscape.webp).

## Component audit

Read each row alongside the [state checks](glass-coverage.md#component-checks)
and [surface owners](glass-layers.md). The numeric scale above applies to
repeated parts wherever the control appears.

| Component                        | Compare with            | Shape                            | What to verify                                                                                                                                          |
| -------------------------------- | ----------------------- | -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons / icon actions           | Adjacent field          | Full round                       | Match ordinary heights. Centre 16–18px icons optically. Keep a 32px circular Close face inside its 44px target.                                         |
| Text / multiline fields          | Single-line input       | Field                            | Share the first baseline, inset and boundary. Grow the text area by lines. Leave room for clear, password, date and error actions.                      |
| Select                           | Text field and list     | Field → Popup → Row              | Match the trigger to the field. Reserve the chevron slot and a trailing check in the list. Keep the active row in view when text grows.                 |
| Checkbox / radio                 | Switch thumb            | Check or circle                  | Use the current thumb diameter for unchecked, checked and mixed. Keep the full label clickable.                                                         |
| Segmented choices                | Button row              | Full round, Panel when wrapped   | Inset the painted face by 3px on phones or 4px in wider layouts. Keep the mark clear of descenders and focus. Reflow long choices in order.             |
| Switch                           | Checkbox row            | Full round                       | Keep the label baseline and 12px minimum gap. Hold the track fixed through off, drag, on and reversal.                                                  |
| Slider / numeric entry           | Precision input         | Full round and Field             | Centre the rail in a 40 or 44px target. Keep the thumb, signed origin and unit clear at both limits.                                                    |
| Navigation / tool rail           | Segmented choices       | Flush or Full round              | Share the selection mark and icon scale across tabs, tools and bottom navigation. Keep overflow controls reachable.                                     |
| Dialog / sheet                   | Form inside it          | Dialog with flush attached edges | Align the circle edges with the fields and centre the title over both columns. Leave one whole row between fixed actions and heading.                   |
| Popover / context menu / tooltip | Trigger                 | Popup and Row                    | Use full option rows with aligned icons, checks and shortcuts. A tooltip sizes to its text and supplies no competing target.                            |
| Notices / toast / progress       | Field and slider        | Popup and Full round             | Use the 8 or 10px measured bar, a stable count and normal actions. Keep Retry or Stop separate from the readout.                                        |
| Lists / layers / history         | Check and icon rows     | Row                              | Let previews share the name’s target. Keep visibility and reorder controls independent. A history scrubber uses the slider scale.                       |
| Upload / drop zone               | Browse button and queue | Panel                            | Keep Browse at normal size and the per-file bar at 8 or 10px. Let filenames wrap before narrowing Cancel.                                               |
| Rich writing                     | Editor toolbar          | Field and Full round             | Group style pickers with normal triggers and pressed actions. Keep document fonts and text selection handles independent.                               |
| Signature / drawing              | Stroke settings         | Panel and Full round             | Apply the slider scale to thickness. Show a stroke sample at the true width. Keep Undo and Clear reachable beside the drawing.                          |
| Colour / curves / levels         | Numeric slider          | Field or circle                  | Use the common thumb for linear values. Preserve colour samples and precise curve points. Provide enlarged hit areas and numeric alternatives.          |
| Canvas / document chrome         | Tool rail               | Flush or Panel                   | Keep zoom and compare controls at UI scale while the page zooms. Maintain target spacing around edge handles.                                           |
| Search / template / icon library | Search input            | Field and Row                    | Align filter triggers and clear actions with the field. Use the same selected mark on filters and 20 or 22px checks on multi-select tiles.              |
| AI / privacy / recovery          | Settings and progress   | Panel and Full round             | Reuse full consent rows and the measured bar for known byte totals. Keep phase, size and retry readable at enlarged text.                               |
| PWA / install / update           | Notice actions          | Popup                            | Hide Install in standalone. Fit Update and reload and a single dismiss control above the bottom inset.                                                  |
| Landing / reading / footer       | Standard actions        | Flush and Full round             | Match platform links to footer actions. Keep the two faces equal and each hanging mark’s target at least 44×44px. Keep inline links in the text rhythm. |

## Where to compare the proposal

The [earlier proportion study](../../docs/air/evidence/air-glass/proportions.png)
held a 44px input fixed to compare small parts. Use the table above for
the current phone, tablet and desktop measurements.

**Range controls.** The [Air gallery](components.html#workspace) and
[CloakPDF precision range][precision] specify a 3px rail with a 14px
WebKit thumb. CloakIMG pairs its [3px rail][track] with a [14px thumb
that grows to 22px for coarse input][thumb]. That explains how a large
touch target can still look slight beside a field. The proposal pairs a
20px thumb with a 5px rail on compact screens and a 22px thumb with a
6px rail on wider screens. On a colour wheel centre the cursor on the sampled point, including at
the rim. Leave the selected colour visible inside it.

**Progress and selection.** The [PDF file progress component][pdf] and [résumé review][ats] use
`air-file-progress`, a 6px bar in [Air](air.css). The [image model
download][img] uses its own `h-2` track. Compare those first when applying
this direction. The [résumé PDF settings][settings] put several switches
beside explanatory text. Verify those rows with the longer translated
labels and with a hardware keyboard on a tablet.

The [seven-product inventory](glass-scenarios.md#review-evidence) establishes
which views exist. The figures and browser measurements here belong to
the isolated proposal. Track the [product checks](../../docs/air/validation.md#air-glass-web-controls) separately.

[precision]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/styles/air-entry.css#L4122-L4147
[track]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/style.css#L576-L582
[thumb]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/atoms.tsx#L350-L374
[pdf]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/components/ProgressBar.tsx
[ats]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/AtsReviewContent.tsx#L173
[img]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/ai/ui/DetectionStatus.tsx#L98
[settings]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/PdfOutputSettings.tsx#L30
