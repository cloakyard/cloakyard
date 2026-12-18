# Air Glass component coverage

[Web direction](glass-web.md) · [Control proportions](glass-proportions.md) · [Motion by component](glass-motion.md#component-review) · [Material study](glass-rendering.md) · [Air matrix](COMPONENTS.md)

The original inventory uses Air 1.11.4. Use the [1.15 web checks](../../docs/air/validation.md#air-glass-115-on-the-web)
for current placement and the [1.14 view ledger](../../docs/air/evidence/air-glass/web-1.14.csv)
for the earlier product sweep. The [shared treatments](glass-web.md#one-language-across-the-interface)
apply to a control wherever it appears. Start by checking the control on a
plain background with transparency off. If the button loses its curved face,
a field looks raised or every item in a rail has its own outline, revise it
before adding the image.

Check the [landing sequence](glass-landing.md) as well as the controls in
isolation. A caption that works at rest can obstruct a moving mark.
Repeat selection, platform jumps and Back with enlarged text, then
check the [same pages with motion reduced](../../docs/air/validation.md#air-glass-landing-blueprint).

Use the [component guide](glass-states.md#component-guide) to compare
three illustrated states per family. Repeat the check with the solid
surface, then with keyboard focus in the corresponding study or app.
An illustration documents the target. Only a working control can
demonstrate input handling, cancellation and return focus.

## What the guide demonstrates

Every family has three illustrations. **Try** opens a working example
of a related interaction. For example, the Table study lets you edit
text in a cell while the illustration shows a filename. All 21 families have a working example.
Use the last column to check the real product.
The separate Glass study compares material and refraction across families.

| Guide name           | Study            | What to try                                                                                                                                   |
| -------------------- | ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons & icons      | Export recovery  | Retry a failed export and stop it before completion.                                                                                          |
| Text fields          | Table            | Edit a pier name, cancel, then edit again and apply. Check multiline editing in the product.                                                  |
| Select               | Editor           | Open Export and explore Format. Escape keeps the previous choice.                                                                             |
| Checkboxes & radios  | Image review     | Toggle All checks and change the radio choice independently.                                                                                  |
| Segmented choices    | Editor           | Drag between presets, then switch between Light and Color in Adjust.                                                                          |
| Switch               | Editor           | Drag Preview across the midpoint and back. Check save failures in the product.                                                                |
| Sliders & numbers    | Editor           | Enter an invalid Exposure value and restore the last valid setting.                                                                           |
| Navigation & tools   | Editor           | Move between the preset dock and Adjust. Check overflow navigation in the product.                                                            |
| Dialogs & sheets     | Editor           | Resize Export with Format open. Check destructive confirmation in the product.                                                                |
| Menus & hints        | Layers           | Focus More, dismiss its hint, then open and dismiss the menu.                                                                                 |
| Notices & progress   | Export recovery  | Retry or stop the sample export. For counted progress, use Image review.                                                                      |
| Lists & layers       | Layers           | Reorder, hide and remove a layer. Undo the removal and check its position.                                                                    |
| File intake          | File intake      | Drop a PDF, then a photo. Check the name, size and preview. Test queues and batch cancellation in the product.                                |
| Rich writing         | Link editor      | Cancel a link edit and check the text selection and undo history.                                                                             |
| Drawing & signatures | Signature pad    | Undo Clear and compare the exported strokes and transparency.                                                                                 |
| Colour & levels      | Colour picker    | Sample the image, change opacity, then type a partial hex value. Check the last valid swatch and Undo. Test curves and levels in the product. |
| Canvas & document    | Editor           | Compare the image with Preview off and on. Check zoom anchors and handles in the product.                                                     |
| Search & libraries   | Template library | Clear an empty search while an earlier request is still pending.                                                                              |
| Privacy & recovery   | Local editing    | Decline the simulated download and check that local editing stays available.                                                                  |
| Install & updates    | App update       | Defer the simulated update with unsaved work, then save and reopen the document.                                                              |
| Reading & links      | Landing page     | Jump to Mac apps. Expand a principle and collapse it from inside. Check focus and reading position.                                           |

### Check the same control in different places

1. Compare the [phone examples](../../docs/air/evidence/air-glass/guide-controls.webp)
   with the editor, table and image review. Follow the caption to the
   visible start of each well. Verify [both heights](glass-proportions.md#fields-in-context)
   before judging a control by its outer bounds.
2. In the guide compare Linked, Invalid and Restored. Check that the
   thumb and zero stay fixed during the invalid draft. In Checkboxes,
   the locked row stays checked and in line with its siblings. In
   Progress, three of five fills 60% without a thumb. Stop and Resume
   occupy a separate named action.
3. Keep a state selected, enlarge the text until the selector stacks,
   then switch to both ends. [Compare 125% and 200% text](glass-web.md#keeping-tabs-with-their-panel).
   The face should fill one slot. Change families mid-review and check
   that the highlight lands immediately in the new set of choices.
   Check Up and Down in a column, both directions across a row and
   immediate settling with motion reduced. Repeat with forced colours.
4. Choose the opposite appearance to the system. Open each working
   example, then repeat with **Solid surfaces**. Compare [the same
   fields and actions](glass-rendering.md#switching-between-glass-and-solid).
   Return to the guide and check the selected tab and focus. On a
   phone look for an unwanted line down either side of the sheet.
5. Open [Components](glass-web.md#browsing-a-long-list) from Privacy &
   recovery. Rotate to a short landscape window. Check the first visible
   label and the current row. Select part of a query and widen the window
   until the sidebar appears. Check [focus and selection](../../docs/air/validation.md#air-glass-component-navigation)
   again on the way back.
6. Open **Export recovery** and double the text size after the failure.
   Check the last line of the message above Back and Retry. Tab to
   Format and scroll back to the message. Compare [both positions in
   landscape](../../docs/air/evidence/air-glass/guide-study-landscape.webp).
   The heading and both actions should stay still.

[See the measurements and scope of the checks](../../docs/air/validation.md#air-glass-control-alignment).

## Glass over artwork

Start with the [panel comparison](glass-rendering.md#one-lens-per-surface).
Move a bright edge under the inspector. Follow the same colour through
the title area, selected segment and Cancel. The values stay opaque.
Open Export and then its format list. Check that the menu hides the
image and the controls below it. Repeat on grey and on an attached sheet.

Run the [label check](../../docs/air/evidence/air-glass/motion/verify-material.mjs)
on the packed editor. Capture the entire composite before sampling a
label. Include the pressed action, saturated colours, a striped scene
and the CSS path. Record [the smallest value](../../docs/air/validation.md#air-glass-liquid-surfaces).

Compare the [same controls against Glassloom Regular](glass-rendering.md#matching-glassloom-regular).
Look for a white line crossing the blue side of the rim, a second ridge
over the lake or a label lost against the sun. Check the light and dark
[rim and centre measurements](../../docs/air/validation.md#measured-surfaces)
separately. Switch themes and compare with a fresh load in that appearance.

Repeat on the [CSS finish](glass-rendering.md#glass-without-displacement).
Check that both ends soften the image and the centre keeps the label clear.
Compare the actual window against the screenshot. Some capture methods
omit backdrop effects. Suppress map loading and check pressed Export,
moving presets and the return to solid colours at the same bounds.

Observe the whole strip as the selection moves. On a tap the selected face
and its marker travel together. With keyboard focus, the marker lands
immediately. Keep the background aligned and the group's tint constant.
On a detached panel, trace the light around each shoulder. On a phone sheet,
check that it stops before the side and bottom edges. Open the format menu
and look for a second image or colour behind its options.

Move a sharp colour boundary across a floating control. Check the rim
against a sample with the same blur and no displacement. The rim should
pick up the opposite colour while the central label stays in place.
Repeat after rotating the device, wrapping the group and restoring its
original width. The [optics check](../../docs/air/evidence/air-glass/motion/verify-optics.mjs)
also exercises the bounded blur fallback and restores refraction after a
change to system contrast or transparency.

Repeat with [nine tools on the same surface](../../docs/air/validation.md#air-glass-web-refraction).
Compare the compact blue and cream sample to the single control at the
same offset. Movement in the two upper rows must leave the three lower
controls unchanged. On a touchscreen, place a second finger while dragging
Exposure and check the value and preview before lifting either finger.

The [browser checks](../../docs/air/evidence/air-glass/motion/verify.mjs)
replace the scene with black and white at 375 × 812, 820 × 1180, 1280 × 800
and 1600 × 960. Hide the text and measure a 32 × 16px band beneath the last
unselected preset and a 20 × 16px band beneath Export while held.
In both appearances the backing must respond to the
scene and maintain 4.5:1 for the original ink. With reduced transparency,
increased contrast or forced colours, check that the toolbar and dialog
lose both their backdrop filters and the feathered inner layer.

## Component checks

Each row pairs a family in the [component map](glass-web.md#component-map)
with its [Air contract](contract.md#4-component-contracts--custom-controls-included)
and a way to expose an inconsistent variant. Repeated contract names cover
controls that share a primitive. Run the [common state checks](glass-web.md#interaction-rules)
and [device checks](glass-web.md#device-and-accessibility-checks) for each applicable
case. The [text roles](glass-web.md#typography) identify the copy to inspect
in that example. A button inside a dialog still uses Action. Repeat each
[motion check](glass-motion.md#component-review) with a fast reversal and
with motion reduced. Use the [layer map](glass-layers.md#component-ownership)
to check what can overlap each family and which surface receives input.
The [layer audit](glass-layer-audit.md#component-evidence) pairs observations
with open checks. The checks below describe what to verify in each product.

| Family                           | Air contract                                             | Text roles                    | What to compare                                                                                                                                                                                                               |
| -------------------------------- | -------------------------------------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons / icon actions           | Buttons, Icon buttons                                    | Action, Note                  | Compare Apply, a circular dismiss action and a quiet Reset. Hold, leave and return. Only the held face changes. Busy copy, destructive confirmation and retry keep their labels and bounds.                                   |
| Text / multiline fields          | Text/number/date fields                                  | Label, Body, Editable, Note   | Type through composition, reveal a password, clear search and enter an incomplete date. One recessed contour contains the value, clear, steppers and unit. Focus replaces the edge. Error copy stays outside.                 |
| Select                           | Select/listbox                                           | Label, Body, Editable, Note   | Move from a native picker to a custom listbox. Keep the recessed trigger and field label. In a custom popup, scroll a long option into view and separate the trailing check, focus and hover. Respect system picker geometry. |
| Checkbox / radio                 | Check/radio/switch                                       | Label, Body, Note             | Compare a mixed parent, one disabled child and a radio group. A dash, tick and dot remain distinct with colour removed. The whole label activates the native input.                                                           |
| Segmented choices                | Segments/tabs                                            | Action                        | Swap a preset group for tabs or a formatting toggle. Keep the lit selection and mark. Preserve radio, tab-panel and independent pressed semantics. Only a reversible preset previews on drag.                                 |
| Switch                           | Check/radio/switch                                       | Body, Note                    | Compare on, off and a drag back across the midpoint. Only the thumb stretches. Label, track and accessible value stay steady until commit. A failed save restores the confirmed side.                                         |
| Slider / numeric entry           | Slider/scrubber, Text/number/date fields                 | Label, Body, Editable, Note   | Drag through zero, type a partial number, reset and undo. The lit thumb stays centred on the value. A signed range fills from zero. Keep the exact field, units and tick marks clear.                                         |
| Navigation / tool rail           | Tool/section rail, Inspector/entry group                 | Action, Note                  | Move a tool from the vertical rail to the bottom dock, overflow and an advanced disclosure. Rotate the mark with the rail. Keep attached panels flush and restore focus to the current tool.                                  |
| Dialog / sheet                   | Dialog/sheet                                             | Title, Body, Action           | Change a dialog into a sheet with an open picker, then cancel a nested discard. Keep one visible scrim across both modal backdrops. Only the active surface takes focus. Preserve a route back to the draft.                  |
| Popover / context menu / tooltip | Popover/menu/tooltip                                     | Label, Action, Body, Note     | Open More with keyboard and touch, enter a submenu and reverse. Reuse the popup rim and inset focus. A help tip never owns the action. Escape unwinds one layer.                                                              |
| Notices / toast / progress       | Toast/notice/error, Progress/AI model state              | Body, Action, Note            | Compare an inline error, an Undo toast, an unknown phase and a measured bar. Use a rim only on a floating notice. A progress bar has no draggable thumb. Keep recovery reachable.                                             |
| Lists / layers / history         | Lists/layers/history                                     | Body, Action, Note, Meta      | Filter a long list, reorder without dragging, toggle visibility and undo a removal. Keep selected, current and focused rows distinct. Thumbnails, badges and history dots stay unlit.                                         |
| Upload / drop zone               | Drop zone/import                                         | Action, Body, Note            | Browse, drop, paste and reject a replacement in a queue. Light the drop boundary, keep the file name readable and show measured bytes. The last valid file survives cancel.                                                   |
| Rich writing                     | Rich text/signature/drawing, Inspector/entry group       | Label, Action, Body, Editable | Select text across runs, open the link editor, add an entry and undo. Keep the active format visible while focus moves. The paper, caret and pagination never take on the control tint.                                       |
| Signature / drawing              | Rich text/signature/drawing                              | Action, Body, Note            | Alternate Draw, Choose, clear and undo. Show the mode on the control and keep ink, transparency, pen pressure, crop and final placement exact.                                                                                |
| Colour / curves / levels         | Colour picker/curves                                     | Label, Body, Editable, Note   | Compare swatch, wheel, eyedropper, alpha, curve points and levels. Light the movable handle only. Keep sample pixels and channel plots exact. Provide numeric or keyboard alternatives.                                       |
| Canvas / document chrome         | Tool/section rail, Inspector/entry group                 | Title, Action, Body, Note     | Zoom, compare and pan around a crop, page grid or redaction. Only detached tools sample an allowed backdrop. Keep guides, handles, masks, text and the exported result unobscured.                                            |
| Search / template / icon library | Text/number/date fields, Select/listbox                  | Label, Editable, Body, Note   | Open a command palette, filter to no results, clear and choose. Keep one search recess, quiet result rows and a separate focus outline. A command executes once. A chosen template retains its mark.                          |
| AI / privacy / recovery          | Progress/AI model state, Privacy/help/404/error boundary | Title, Body, Action, Note     | Inspect consent, model size, interrupted download, a missing page and a recoverable draft. Keep warnings, data use and retry on opaque surfaces. Announce real state and preserve local work.                                 |
| PWA / install / update           | PWA/install/update                                       | Body, Action, Note            | Compare offline, available, deferred, applying and failed updates. Use the notice face and ordinary action hierarchy. No automatic reload over unsaved work. Leave OS install UI to the platform.                             |
| Landing / reading / footer       | Brand/header/footer, Privacy/help/404/error boundary     | Action, Body, Note, Meta      | Follow skip, disclosure, anchor, replay and return links with enlarged text. Keep links recognisable, copy selectable and navigation usable with effects off. Artwork never supplies control contrast.                        |

## Responsive export checks

Compare the [phone and tablet examples](glass-web.md#phone-and-tablet-layouts)
with [all 14 inspection sizes in both appearances](../../docs/air/evidence/air-glass/viewports.webp).
The contact sheet uses touch dimensions on phones and tablets and a fine
pointer on laptops and desktops. Each pair has the same draft. The renderer
checks the labels and drawing coordinates before scaling the images to fit.

The [layout model](../../docs/air/evidence/air-glass/layout.mjs) also feeds
the [automatic checks](../../scripts/check-air-glass.mjs). They cover each
contract size plus 639, 640 and 641px at 720px high. Test both input sizes
at every width. The four cases below give **136 geometry checks** in total.

| Case              | What to inspect                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default           | The sheet meets both edges through 640px. The dialog stays within 576px. Targets remain separate.                                                    |
| Safe insets       | Reserve 47px above and 34px below in portrait. In landscape reserve 44px left, 22px right and 21px below. Keep the footer and dismiss action clear.  |
| Software keyboard | Reserve 45% of the height. At 536×320 the resulting 176px accommodate 16px clearance, a 52px header, a 48px scrolling window and a 60px action area. |
| Enlarged controls | Reserve 64px fields and actions, 80px option rows and extra label space. Stack the two actions below 416px of available footer width.                |

These are independent stress cases for this example. The checks compare
rectangles, target sizes and scrollable extents. The separate browser pass
below measures type.

### Default layouts in the interactive study

Compare [the study](glass-motion.md#try-the-study) at 100% text in both
themes. Check the preset bar, adjustment panel, export surface and open
format picker. In all 14 sizes the two adjustment rows and Preview fit
before scrolling. The export controls fit as well.

| Layout                | What to check                                                                                                                                                         |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Portrait phone        | The sheet spans the window. The 84×56 thumbnail sits above Format. Compact Cancel and Apply each have a 48×48 target.                                                 |
| Landscape phone       | At 536×320 and 568×320 the values sit beside their sliders. Export keeps the file visible beside the fields. At 667×375 and 844×390 the dialog centres in the window. |
| Tablet and split view | The 576px dialog has a 252×168 preview. From 641px to 640px it becomes a sheet. Keep the active option visible and the previous format selected until commit.         |
| Laptop and desktop    | Keep the same preview and dialog width. Allow fine-pointer density in the inspector, and leave the remaining space to the image.                                      |

### Control proportions

[Compare the controls at equal scale](glass-proportions.md#the-scale).
Run the [browser check](glass-motion.md#verification) at the 14 inspection
sizes in both themes. Compare the painted shapes and their input bounds
at 100% and 200% text. Leave the format picker open during the change.
The list follows the field with an 8px gap and keeps the active option
in view. Holding Enter should make one selection and leave the list closed.
For measured progress, compare the bar against the slider and input on
the [plain surface](glass-web.md#feedback-on-a-plain-surface).

### Installed app sizes

Run the [standalone check](glass-motion.md#verification) separately. The
temporary app repeats the 14 reference sizes, then adds cutouts, tablet
insets, split views and changes between touch and pointer. Check the
[control scale](glass-proportions.md#the-scale) on either side of 360px
width and 500px height. A 641×320 window with 59px cutouts on both sides
must fit the dialog and footer above the 21px bottom inset. At 390×844
with 59px above and 34px below, tap one pixel inside the top edge of
Export and Format. Each tap must open its own surface.

### Corner and selection checks

Run [the browser check](glass-motion.md#verification) for the
[corner scale](glass-proportions.md#corner-radii). Compare every corner
of the visible face, including the inner edge of a transparent border.
Check the 640px sheet boundary in both directions. At 200% text a group
that wraps switches to panel corners. Its last row keeps the same slot
width. Check both ends of a sliding selection and interrupt it mid-press.
The active panel, keyboard focus and selected value must change at once.

### Control motion checks

Use the [two examples](glass-motion.md#feedback-inside-a-control) in light
and dark. Repeat with reduced motion, then forced colours. In both modes
the new state should be readable immediately with no unfinished movement.

- Toggle Preview twice in quick succession. Check the rim on the first
  frame and compare the track tint with the position of the thumb
  through the reversal. Open Format and press Escape
  halfway through its turn. Check the focus outline and the previous value.
- Set Exposure below zero and Contrast above it. Reset both. Grab one
  slider before it reaches zero, then repeat with keyboard focus. That
  slider should respond to the new input on the same frame.
- In Image review, try one check, All checks, then clear one. The parent
  shows a dash, tick, then dash. The count reads 1, 3, then 2. The fill
  returns to two thirds immediately. A radio choice leaves the count alone.
- Check the 44px labels at 100% and 200% text. In short landscape windows
  from 480px wide, show the checks and decision alongside each other.
  Allow vertical scrolling for enlarged text. Keep every mark in its row.

### Touch gesture checks

Run the [finger replay](../../docs/air/evidence/air-glass/motion/touch.mjs)
on the [packed editor](glass-motion.md#verification). Compare the
[recording](../../docs/air/evidence/air-glass/touch.mp4) at 320 × 568,
390 × 844, 768 × 1024 and 1024 × 768 in both appearances.

- Drag Vivid 45px, return to 20px, then move to 45px. Keep its width
  constant and its mark on Vivid. Cancel and check the original image.
  Repeat with a mouse on the same screen. Only touch lifts the selection.
- Approach the [gap between Warm and Cool](glass-motion.md#between-two-choices)
  from each side. The photo keeps the last preview. On release check
  the starting positions of the glass and the mark separately. They
  must finish on the same slot. Repeat with the Light and Color tabs.
  Keep a gap beside a disabled item inactive.
- Drag halfway on a white background in dark mode and on black in light
  mode. Measure contrast under both labels where the curved edge passes.
  Require at least 4.5:1. Check the reflection after reversing direction.
- Change to reduced motion during the drag. Release over another choice.
  Keep the original choice. A new drag can commit without travelling glass.
  Flick a preset and tap Adjust immediately. Check that the first tap opens it.
- Grab Exposure 9px off centre. Move a quarter of the rail either side
  of the grab point, then cancel. Expect 0, +1, −1 and 0 EV. Check the
  number, thumb centre and accessible value. At 200% text on the small
  phone, start a vertical scroll on the bare rail. Keep the draft intact.
- [Catch a moving slider](glass-motion.md#taking-over-a-slider) during
  Reset from both directions. Measure the centre before and after
  pickup, then move a quarter of the rail. Allow half a step for
  rounding. Cancel and confirm the image returns to zero. Repeat
  with a mouse or pen at the thumb edge. While holding 1.0 EV, press
  Right. Neither a late release nor cancellation can undo 1.1 EV.
- Move 5px while tapping the Preview label. Expect one toggle. Drag the
  switch across the midpoint and back, release on each side and cancel.
  Keep the last confirmed value on interruption.
- [Pick up the thumb](glass-motion.md#picking-up-a-switch) 8px towards
  the middle. Pull 7px, then 14px, then back to 7px. Check the centre
  and tint at each stop. Release and repeat from the other end. Catch
  the thumb during a tap, move it 7px and cancel. Expect the last
  committed photo and value throughout that drag.
- Slide off Export before releasing. Check that the dialog stays closed.

### Table review

- Start a [divider drag](glass-motion.md#moving-a-column-divider) off
  centre. Reverse, return to the original width and release. Expect no
  change. Repeat with Escape, a second finger and a vertical swipe.
  Keep scrolling available and the editor closed.
- Tap a divider and enter a width. Narrow the window until the draft is
  outside the range. Widen it again. Check the range, draft and focus
  throughout. Apply once, then repeat from the keyboard and cancel.
- At 200% text, navigate to the final cell and back. Keep the focused cell
  clear of the sticky header. Correct one value, reset widths and compare
  clipboard and manual copies, including the trailing empty cell.

### Reordering and recovery

Try the [Layers example](glass-motion.md#following-an-item-through-an-edit)
with a pointer, touch and keyboard. Check both directions.

- [Drag Lettering](glass-motion.md#dragging-a-layer) by the grip. Keep
  Emblem selected. Return to the start, then drop outside the list.
  Neither attempt should add to history. A fresh grip tap selects once.
- Hold at the bottom of the list without moving the finger. The final
  slot must come into reach. Press Escape and check the original scroll
  offset. Repeat at the top and with a second finger. Complete one move
  and Undo it. Verify the artwork changes once per command.
- Hold the eye beside Lettering. With Emblem selected, activate Up on the
  keyboard. [Release over the new first row](glass-web.md#layer-rows).
  Both layers stay visible. Repeat on a preview and reverse the order.
  A fresh tap on the preview selects its layer. A tap one pixel inside
  either end of the eye target toggles only visibility.
- Move Emblem to the front. The selected mark travels with the label,
  the eye remains independently operable and the document updates once.
  Undo during the move. The row must turn from its current position.
- Hide Emblem, remove it and undo. Confirm its previous order and hidden
  state. The announcement names the restored layer and position. Keep
  recovery available after the last layer disappears.
- Change the selected radio after Undo. Redo should remain available until
  the next document edit. Verify focus and positioning at both boundaries.
- At 320×320 and 535×320 with enlarged text, keep the artwork visible
  above the scrolling list. At 536×320 place it alongside the inspector.
  Keep history and move actions outside the scroll region. Give each row
  label and eye a separate target at least 44px high. At 320×320 check
  [two full rows at 200% text](glass-proportions.md#layer-row-sizes).
  Scroll from the eye, then use the arrow keys. Keep the whole focused
  row in view without changing visibility.

### Layer commands

- Hold the name of an unselected layer and lift over Remove. Check the
  [target preview](glass-web.md#layer-commands), selection, visibility
  and history. Try a fresh tap on a disabled move and then Hide layer.
- Pause on the grip before dragging. Hold the eye, swipe the label and
  add a second finger in separate trials. None should open a menu.
- Compare right-click, Shift+F10 and More. Check typeahead, Home and
  End, Tab, Escape during opening and an outside tap over another action.
  Remove an unselected layer and check focus on Undo.
- At 536×320 enlarge text to 200% with the menu open. Check
  [all four commands](glass-proportions.md#layer-menu-fit) beside the
  inspector. Type “To back” and “Send to back” separately. Both move
  focus without changing order.
- Narrow the window to 320×320. Step through every command and check
  the whole ring. The preview, name and inspector must stay still.
  Verify that scrolling during a press cannot run Remove.
- Open a menu just as its row scrolls into view. Keep it open through
  the delayed scroll event. Scroll the row away or replace its identity
  before activation. Check focus on More and an unchanged history.

### Control edges and focus

Compare [the phone controls](glass-web.md#keyboard-focus) with Tab and
the arrow keys. Repeat at 200% text and in both system colour palettes.

- Check all four sides of the ring. At 320px the 30px preset needs 3px
  of clear space before the 2px stroke. Test a tap in the remaining
  target above the ring. The preset should still respond.
- Step through the toolbar. Keep each icon and the adjacent label still.
  Restore the divider when focus leaves the pair.
- Change Light to Color, then reverse. The short mark should stay whole
  inside the new ring even as the glass moves. Repeat with Home and End
  on the preset strip. Keep the last row aligned when the labels wrap.
- In forced colours, check that the group, selected face and keyboard
  ring remain distinguishable. Look for a second border around the hit
  area, particularly above and below a compact face.

Continue with [the tablet at 100% text](glass-web.md#press-drag-and-release).
Use an 820×1180 viewport at 2× density to reproduce the crops. Tab to Preview,
toggle it off and on, then tab through Cancel and hold Space on Apply.
Repeat in both themes.

- The focus outline stays 3px beyond the track in both positions. Check
  the gap at the curved ends and the outside edge of the scroll area.
- On a laptop, press Apply and move outside without releasing. The contact
  shadow should recover immediately. Check that the baseline stays put.
- Compare [Cancel, Apply and Close](glass-proportions.md#corner-actions).
  Check the edges of the 32px faces against the tab strip and file
  preview. Expect 16px of clear space in compact Adjust, 20px on a
  phone sheet, 24px on a floating dialog and 16px on short screens.
  The title stays centred over the body with one or two actions. Check
  the first line against the symbols at double text size. Repeat with
  right-to-left text, unequal safe insets and each icon pressed.
  Tap above the painted circle, inside the 48px or 44px target.

### Numeric entry and recovery

Use [the correction examples](glass-web.md#correcting-a-number) at 100% text.
The crops come from a 1280×720 laptop, a 360×760 phone and a 1024×768
tablet at 2× density. Repeat at 200% text.

1. Set Contrast to 24% and Exposure to −0.6 EV. Type `2.5` and press Apply
   directly. The panel stays open. Focus returns to the entry and the image,
   slider and spoken slider value keep −0.6 EV. Keep Contrast at 24%.
2. Switch to Color and try Apply again. Light reopens at the correction.
   Escape restores −0.6. Try `1.23`, then clear the field. Check that
   the hint changes from the step to the range. Correct and apply.
3. Type `105` in JPEG Quality and tap Download. Check for a focused field
   and a range hint. Choose PNG and return to JPEG. The invalid entry
   should still be editable. Press Escape to restore the percentage.
   Type `50.5` and tap Format directly. The list should open on that tap.

### System colours and focus

![At 536×320 and 100% text, light and dark system colours keep Preview visible. Its focus ring surrounds the switch in the on and off positions.](../../docs/air/evidence/air-glass/contrast.webp)

At 536×320 the panel is 288px wide and its side padding uses 32px.
The remaining 256px fits a reading beside its slider exactly. An extra
1px border on each side forces a new row. Draw the system outline inside
the panel. Replace transparent field borders with equal padding to prevent thick system-colour bands. Keep a distinct off track inside the switch focus ring.

With Adjust open, enable forced colours and press Space on Preview.
Compare the panel, settings, rails and switch bounds before and after.
Repeat on a portrait phone, tablet and laptop. Change the system appearance
while the study is open. Dark appearance should follow that setting until
the person chooses an appearance in the toolbar.

### Changing format with the picker open

Try [the export sequence](glass-web.md#changing-an-export-format) in a
portrait sheet, a short landscape window, a tablet and a laptop dialog.

1. Set WebP quality to 73%. Open Format and move to PNG. The check stays
   on WebP. Tap outside on the scrim, Close or an exposed Download button.
   Only the list closes. Focus returns to Format and the draft survives.
2. Open the list again and choose PNG. Compare the title, preview, trigger,
   Quality baseline and both actions with the first view. Tab from Format
   should reach Cancel. The dormant slider has no place in the tab order.
3. Reopen the list. Its position should match the first opening at the
   same viewport. Choose WebP again and verify 73%. Repeat with enlarged
   text and allow the settings to scroll.
4. [Drag across the options](glass-motion.md#sliding-through-a-picker).
   Reverse twice. Match the moving highlight to each row and keep the
   check on the original format. Test cancellation, a second contact,
   keyboard takeover and release outside the list.
5. At 200% text in a short landscape sheet, swipe through the clipped
   list. Only its scroll position should change. In portrait, tap PNG
   over the Download button underneath. Verify one selection, focus on
   Format and no activation in the dialog. Repeat with reduced motion.

### Stopping and retrying an export

Compare the [three states](glass-web.md#recovering-an-export) in both
themes. Use the [controlled encoder checks](../../docs/air/evidence/air-glass/motion/recovery.mjs)
to hold a request long enough to interrupt it.

1. Set JPEG to 72%. Start Download. Tab and Shift+Tab stay with the
   available actions. Press again with touch, mouse, Enter and Space.
   Exactly one request should exist.
2. Hold Escape. The dialog stays open at 72%. Start again, then deliver
   the earlier success. Close, reopen and start a third time. Deliver
   the late failure. Neither result may affect the current request.
3. Fail the current request. Check the title, field and footer. Release
   a held press over Retry. It must take a new press to try again.
   Choose PNG, then WebP. Check Lossless first and then the saved 72%.

### Resizing the editor

In the [interactive study](glass-motion.md#verification), edit Exposure and
focus Apply. Narrow the window from 768px to 767px. The tick should receive
focus and the value should remain uncommitted. Widen again and repeat with
Cancel. Test the same handoff when the height crosses 500px. Inspect the
ring as soon as the new layout appears and again after it settles.
Keep the keyboard still between samples. Check both the focused element
and the ring around its new face.

| Space available   | What to check                                                                                                                                                                                                          |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Short landscape   | From 536px wide, keep the side panel and Export visible together. Check both sides of 1024px. At 536×320 with 44px on the left, 22px on the right and 21px below, the 286px panel must show Preview and both readings. |
| Bottom panel      | Reserve at least 40% of the editor for the image. Check 292px at 320×568 and 300px at 390×844. Keep the value beside the slider when the label fits above both. In shorter windows scroll within the settings.         |
| Tablet and laptop | Below 588px high, allow for the 464px touch panel, header and safe insets. Tighten the gaps and pair each field with its track. At 200% text, wrap the presets before they reach the inspector.                        |
| Enlarged fields   | Resize with Contrast, Preview or Quality focused. Reveal the group when it fits and the individual field otherwise. In the 320×320 sheet, short action labels can share a line while longer ones can stack.            |

The optional [viewport sweep](../../docs/air/evidence/air-glass/motion/viewports.mjs)
checks 217 sizes from 320×320 through 3440×1440, including the 14 Air
sizes. It runs with touch in dark mode and a fine pointer in light mode,
each at 100% and 200% text. Check panel clearance, the Export action,
internal scrolling, invalid draft and focus recovery, menu insets, Format
position after selecting PNG and horizontal overflow. Check [hit targets](glass-layers.md#when-layers-change)
at Export before, during and after a modal, on Download, Format, the checked
option and the last option. Reopening should focus Close. Dismissing the
dialog should focus Export. Test real keyboards, cutouts and browser zoom
separately.

## Typography checks

The [renderer](glass-rendering.md#reproduce-the-plates) measures the
[text roles](../../docs/air/evidence/air-glass/typography.mjs) in Chromium
using the same export layout. Each of 17 sizes runs with both input modes,
16px and 32px roots, and the current and proposed font stacks. All **136
text cases** fit. These measurements use browser text in the space left
after padding, icons, the switch track and the dismiss target.

| Inspect                                            | What changed                                                                                                                                                                                                                                                                          |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Compact tools                                      | The **Warm** label measured 36.81px with the current stack and 39.47px with the proposed stack on Linux. The five equal 52px targets each have a 42px reading area.                                                                                                                   |
| [320px sheet](glass-web.md#at-twice-the-text-size) | At double text size the title has two lines beside Close. The name and two lines of dimensions need 120px before spacing. The preview block grew from 108px to 128px. The percentage slot grew from 28px to 36px.                                                                     |
| Tablet                                             | At 1024px with touch, keep 16px field text. In the 252px column give Keep metadata and Preview separate rows. Sharing a row needs 272px in the English study with the wider switch.                                                                                                   |
| Translation and filenames                          | In **32 additional samples**, a German action, Arabic checkbox text, a Japanese correction and a French filename fit within three lines after reflow. These use the full available row at 320px and 1024px with both stacks and text sizes. The Arabic sample resolves right to left. |

The [standalone study](glass-motion.md#verification) checks the computed
family, size, weight, line height and spacing of visible controls against
the same roles at all 14 inspection sizes. Repeat at 320px with double
text size. Compare [the two inspectors and the export dialog](../../docs/air/evidence/air-glass/inspector.webp).
The numeric field keeps its bounds when the sign changes. At 320×568
with normal text the entire Preview row fits before scrolling.

The [browser check](../../docs/air/evidence/air-glass/motion/verify.mjs)
also runs **168 reflow cases**. Each of the 14 sizes gets 12 passes through
the dock, both adjustment sections, the export form and the format picker.
It checks horizontal overflow, visible surface bounds, space for a scrolling
row and clearance between the presets and inspector.

| Variation         | Text sizes                   | What to inspect                                                                                                                                     |
| ----------------- | ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| System UI         | 100%, 125%, 150%, 175%, 200% | In [short landscape](glass-web.md#at-twice-the-text-size), the preset bar stays in view. Enlarge the inspector on a tablet when the image has room. |
| User spacing      | 100%, 200%                   | With 1.5 line height, 0.12em letter spacing and 0.16em word spacing, check the heading, actions and units.                                          |
| Font substitution | 100%, 200%                   | Use Liberation Sans at normal size and DejaVu Sans at double size on Linux. Verify the actual fallback on other platforms.                          |
| German labels     | 100%, 150%, 200%             | At 320px, **Zurücksetzen** needed 88px inside a 60px button. Reset and Apply now wrap together. Check **Bild exportieren** beside Close too.        |

These cases vary the root size and selected labels in the isolated study.
They do not exercise browser zoom or a complete translated product.

Before release, check product controls in Chromium and WebKit.
Test 200% text and 200% zoom separately.
The [Chromium zoom review](../../docs/air/validation.md#high-zoom-and-short-editors)
covers 25 public routes and three editor handoffs at 200% and 400%.
Repeat the short cases on Safari and with a software keyboard.
Check accents and joining scripts, right-to-left control order, selection,
composition, caret position and suffix alignment. Repeat with user text
spacing, font substitution, combined insets, keyboard, focus return and
screen readers on physical phones and tablets.

## Product variants

Use the [view-by-view ledger](glass-scenarios.md) to find each tool, section,
utility and public site. Start with [how the action completes](glass-scenarios.md#how-to-read-a-control).
For example, closing an ID photo guide, applying an image adjustment and
leaving an autosaved résumé section have different consequences even when
they share a compact header.

The linked snapshots contain **404 inventory entries**. Three are native
installer backgrounds, one each in Drop, Roll and Tools. The other **401**
include web components, styles, artwork and supporting files. Counts describe
the source inventory. They do not count distinct widgets or passing tests.

| Product inventory          | Entries | Additional cases to carry through review                                                                                                              |
| -------------------------- | ------: | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Cloakyard][cloakyard]     |      23 | Directory links, principle selector, compact header, artwork replay and skip navigation.                                                              |
| [CloakIMG][cloakimg]       |     106 | Batch queues, masks and scope, model consent, history scrubber, curve handles, layer filters and privacy audit.                                       |
| [CloakPDF][cloakpdf]       |     111 | Standalone utilities, password and signature, command palette, page reorder, editable table cells, OCR review, redaction and final preview.           |
| [CloakResume][cloakresume] |     103 | Repeatable entries, month and year, formatting scope, ATS score and corrections, draft library, page fit and export report. Close preserves autosave. |
| [CloakDrop][cloakdrop]     |      22 | Download, checksum, provenance, installation and privacy.                                                                                             |
| [CloakRoll][cloakroll]     |      16 | Release links, filmstrip replay, navigation and recovery.                                                                                             |
| [CloakTools][cloaktools]   |      23 | Contents disclosure, installation commands, Support, Source, License and recovery.                                                                    |

### Custom controls to compare

- [Time of day](https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/tools/TimeOfDayPanel.tsx) exposes a slider over a colour scale. Keep its graduated sky intact, use the same travelling thumb and speak the time. A standard percentage would lose information.
- [ATS review](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/AtsReviewContent.tsx) uses tabs. Keep the active segment raised and let keyword counts expand without moving the mark onto a neighbouring tab.
- The [command palette](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/CommandPalette.tsx) keeps focus in the search field. The active result needs its own highlight. The [conversation log](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/standalone/AskPdf.tsx) stays readable and scrollable as answers arrive. Reserve the pressable treatment for commands.

Use the [product appendices](products/) for feature constraints. Preserve native
dialogs, browser chrome, documents, template typography, file previews, charts,
signatures and artwork. Only the web controls around them inherit Air Glass.

## Shared stylesheet

The list covers all 150 Air classes in [air.css](air.css), the range in
[the gallery](components.html#workspace) and the decorative veil in
[landing styles](landing-reveal.css).
Names omit the `air-` prefix. Modifiers inherit the host treatment. Layout,
animation and study helpers have no independent face. A class can appear in
many products while its review location stays the same.

<details>
<summary>Review shared classes by role</summary>

| Role                                 | Class suffixes                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Action faces and quiet variants      | action-labels button button--danger button--primary button--quiet icon-button press dismiss artwork-replay                                                                                                                                                                                                                           |
| Recessed fields and validation       | field field-actions field-clear field-group field-unit label help help--error precision-value select-icon select-trigger                                                                                                                                                                                                             |
| Choices and moving parts             | check check-label choice-group segment segments segments--track switch switch-row                                                                                                                                                                                                                                                    |
| Native range and travelling thumb    | range range-fill range-thumb range-track                                                                                                                                                                                                                                                                                             |
| Decorative transition, no hit target | reveal-veil                                                                                                                                                                                                                                                                                                                          |
| Colour and precise placement         | colour-brightness colour-wheel colour-wheel__point                                                                                                                                                                                                                                                                                   |
| Inspector, rail and attached actions | editor-actions editor-actions--compact editor-dock editor-header--compact editor-panel-heading editor-shortcuts editor-switch lens                                                                                                                                                                                                   |
| Menu, picker and hints               | editor-menu editor-menu-heading editor-menu__context editor-menu__item editor-menu__label editor-menu__zoom floating-actions floating-positioner floating-title menu menu-check menu-item menu-item--danger menu-label menu-separator popover select-popup tooltip                                                                   |
| Dialog and sheet                     | dialog modal modal-backdrop modal-form modal-viewport motion-backdrop motion-dialog presence-backdrop presence-viewport                                                                                                                                                                                                              |
| Feedback and update                  | notice notice--error notice--success notice--warning update update-actions update-copy update-panel                                                                                                                                                                                                                                  |
| Collections and history              | collection-actions collection-choice collection-count collection-empty collection-filters collection-heading collection-history collection-layout collection-list collection-name collection-row collection-row-actions collection-scenarios collection-selection collection-status history-dot history-list history-step layer-mark |
| File intake, queue and progress      | file-drop file-invitation file-notes file-output file-progress file-progress-region file-scenarios file-selection file-status file-workspace                                                                                                                                                                                         |
| Reading and recovery                 | contents policy policy-back policy-intro prose reading-facts reading-index reading-layout reading-note recovery-case recovery-examples recovery-form recovery-preview recovery-simulation recovery-status                                                                                                                            |
| Page, navigation and artwork         | artwork composer composer-frames hero hero-actions hero-lead page page-actions page-brand page-eyebrow page-footer page-header page-identity page-intro page-lede page-mark page-meta page-nav page-skip page-studybar page-theme page-width                                                                                         |
| Geometry and study helpers           | panel radius-chip radius-control radius-panel safe-frame scroll study-empty study-file study-file-copy study-filename study-overlays study-toolbar                                                                                                                                                                                   |

</details>

Run `node scripts/check-air-glass.mjs` from the repository root. It compares
the proposal with the component matrix, contract rows, shared CSS and
recorded views. Add `--family /path/to/checkouts` to compare the
[product sources](glass-scenarios.md#review-evidence) too. The family
check flags web entries missing review, implementation or preservation
evidence. It reports [pending validation by product](../../docs/air/validation.md#web-review-and-remaining-checks)
separately. A new control
inside an existing file may keep both its class and its tool ID. Review
changed behaviours, input methods, screen sizes and output separately.

[cloakyard]: https://github.com/cloakyard/cloakyard/blob/5e11b15243e332696faa7cc5f0e900ab2bea05da/docs/air/surfaces.json
[cloakimg]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/docs/air/surfaces.json
[cloakpdf]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/docs/air/surfaces.json
[cloakresume]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/docs/air/surfaces.json
[cloakdrop]: https://github.com/cloakyard/cloakdrop/blob/dbd2c4cd99c15149d3c9c6d84415de55738367c0/docs/air/surfaces.json
[cloakroll]: https://github.com/cloakyard/cloakroll/blob/c2c2448d86ac02f8852d2c0bdf56b47691896cad/docs/air/surfaces.json
[cloaktools]: https://github.com/cloakyard/cloaktools/blob/7dd9d7bc6d650bf1bee9878b784aa8aa7709ce1c/docs/air/surfaces.json
