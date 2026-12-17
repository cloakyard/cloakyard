# Air Glass in motion

[Web direction](glass-web.md#motion) · [Watch the study](../../docs/air/evidence/air-glass/motion.mp4) · [Review the controls](#component-review)

Move the slider, stop halfway, then turn back. The thumb should feel attached
to the pointer even as the glass changes shape. Open Export and press Escape
before the sheet arrives. It should turn back from where you saw it last.
These two moments are the tests for the rest of the family.

For landing pages, [watch the directory fill and empty](../../docs/air/evidence/air-glass/landing/scroll.mp4).
Download the [six interactive chapter drawings](../../docs/air/evidence/air-glass/landing/chapters.html) for offline review.
Use the [seven page sequences](glass-landing.md#scroll-choreography)
to distinguish reversible drawings from completed examples. Text
settles by the middle of the viewport even on a fast scroll.

[Watch a sideways pull and a scroll reversal](../../docs/air/evidence/air-glass/landing/reflections.mp4).
The [reflection](../../docs/air/evidence/air-glass/landing/reflection.mjs)
uses the existing tilt, turn and position on the wire. Counter the tilt
to keep the light steady in the room. Let the highlight move quickly
at the start of a turn and slow as the disc turns edge on. Fade the
position offset to zero as it lands. Reuse the current pose on reversal.
Give the reflection no independent clock. With reduced motion, show a
still edge on both the hanging and shelved marks.

[Follow a mark into a product](glass-landing.md#follow-an-app).
For touch, leave vertical pan and pinch zoom to the browser. Wait for
a tap or a clear sideways pull before changing the selection. Keep the
rim on the painted disc as it moves. In a [product comparison](glass-landing.md#compare-by-touch),
let the glass follow the finger and preview each drawing without a delay.
The blue mark waits for release. Settle the face and mark over 180ms.
After a confirmed change let the control own the drawing for the rest
of the visit. On a tap the page swap can take up to 320ms. Reduced
motion shows the new state directly.
[Watch the filmstrip, page order and cut guides change](../../docs/air/evidence/air-glass/landing/compare.mp4).

Keep the [opening actions](glass-landing.md#the-first-screen) available
throughout the illustration. Press either one. The reflection stays near
the rim as the fill changes tone and the shadow tightens from 2px down
with 6px blur to 1px down with 2px blur. Allow 120ms on press. Restore
the surface immediately on release. Keep the text, icon and hit area
still. Show both states immediately with reduced motion.

When [jumping to an example](glass-landing.md#frame-the-example),
focus the heading without scrolling, then make one native scroll to
the group. Let the same scroll drive the illustration. Preserve the
reader’s ability to interrupt it. With reduced motion, go straight to
the same destination. [Watch two short landscape visits](../../docs/air/evidence/air-glass/landing/framing.mp4).

Watch [CloakPDF and CloakRoll](../../docs/air/evidence/air-glass/landing/navigation.mp4)
as the illustrations pass under the navigation. Tie the opacity of the
backing to the first 48px of native scroll. Start at zero, reach half
at 24px and finish at one. Reverse along the same curve with no delay.
Only the backing changes. Keep the app mark, labels, focus and targets
steady. Use the settled backing when motion or scroll timelines are
unavailable. In [short windows](glass-landing.md#product-navigation)
let the whole row scroll away.

[![The same image adjustment on a desktop and phone, with the value and thumb aligned.](../../docs/air/evidence/air-glass/motion.webp)](../../docs/air/evidence/air-glass/motion.mp4)

[Watch the phone inspector over a moving image](../../docs/air/evidence/air-glass/liquid-pan.mp4).
The [current glass](glass-rendering.md#one-lens-per-surface) responds to the
image as it moves. Keep tab widths, labels, focus and target geometry
fixed. Reuse the displacement map while the picture changes. A resting
control has no idle animation.

## Timing

Use the existing [Air timings](air.css) and [presence controller](presence.mjs).
The [contract](contract.md#7-motion-and-shader-discipline) supplies the curves.
Read the computed values when starting an effect. Keep the same duration on
a phone, tablet or desktop. Change the origin and distance with the layout.

| Air token      | Duration | What moves                                                                  |
| -------------- | -------: | --------------------------------------------------------------------------- |
| motion-press   |    120ms | Button tone, thumb shape, switch tint, chevron, check and dot.              |
| motion-hover   |    160ms | A directional link arrow can move 2px with a fine hover pointer.            |
| motion-popover |    180ms | Selection, Reset, measured fill, popover, notice, disclosure and tool dock. |
| motion-dialog  |    240ms | Dialog, sheet or working panel entering. A real completion can settle once. |
| motion-exit    |    160ms | Departing surface, its scrim and any outgoing dock.                         |

Use `ease-out` for contact, small surfaces, desktop dialogs and scrims.
Use `ease-sheet` for an edge sheet or working panel. Reserve `ease-in-out`
for the reversible artwork already defined by Air. Keep brand animations
and document effects on their own timelines.

**Immediate means this input event.** Commit state, announce a change, show
focus and update the editable value without waiting for a timer or animation.
Read the latest pointer position on release. At 60Hz the next display
opportunity is about 16.7ms away, at 120Hz about 8.3ms. Keep the input path
short enough for that frame. Measure on the intended hardware.

### Contact and release

1. **Down.** A neutral face starts its [tone change](glass-web.md#proposed-material-values)
   on contact. Release or leave clears it immediately. No compression, moving
   label or second activation on touch. Show the same response while Space
   is held. Keep native keyboard activation timing and the focus gap intact.
2. **Move.** The resting thumb is 20px on compact layouts and 22px elsewhere.
   Add 4px of width on contact and up to 6px during travel. Keep its height. Clip the local highlight to the lens. Move the
   centre directly with the value, including on reversal. Leave the
   hit target and mapping alone. A switch travels 18px on compact layouts and 20px elsewhere.
3. **Pause.** After one press interval without horizontal movement, settle
   at 4px wider than rest under a finger or 2px wider with a mouse.
   A new sample takes over from the visible width. Keep a switch’s confirmed
   state until release. A continuous range updates its draft throughout.
4. **Up.** Clear the highlight immediately and settle to the resting diameter.
   A switch tap or Space updates its state immediately. Its thumb can settle
   over the press interval. A new drag takes control straight away. Escape,
   cancellation or lost capture restores the starting draft exactly once.

[Glassloom’s slider comparison][lift] separates width from position. Its
[switch reversals][turn] compare early and late turns and its [sheet study][sheet]
tracks focus separately from the surface. Use those tests on the web.
The distances and timings above are the Air Glass proposal.

### Touch compared with Glassloom

[Watch the 11.5-second comparison](../../docs/air/evidence/air-glass/touch.mp4).
The circles show the same contact points in review 28 and review 29. Watch
the blue mark under Vivid, the number beside Exposure and the last tap on
the Preview label. These are sampled browser frames with edited timing.

[![Previous and refined Air Glass. The selection follows a finger, the touched slider stays at zero and a slightly drifting tap enables Preview.](../../docs/air/evidence/air-glass/contact.png)](../../docs/air/evidence/air-glass/touch.mp4)

Glassloom's [touch study][touch] records Apple's standard SwiftUI controls
on an iPhone 17 Pro simulator with iOS 26.2 at 3×. We reviewed the
[five-frame comparison][strip], [width measurements][scores] and
[Rust slider][strain] at development revision `51a415b`.
The simulator widths below are optical cross-sections in points. Air uses
CSS pixels for the painted geometry. Compare how each control changes
through the gesture. Keep the [web sizes](glass-proportions.md#the-scale)
and targets for the current layout.

| Control | Glassloom simulator observation                                                                                                 | Air Glass decision                                                                                                                        |
| ------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Button  | The 118pt face reaches 134pt on touch. It stays at 118pt with Reduce Motion.                                                    | Keep the face still so adjacent actions never collide. Change its tone and shadow. Activate on one valid click.                           |
| Picker  | The 75.3pt selection becomes a clear lens about 103pt wide in travel.                                                           | Let the glass clear and travel under the finger. Keep its width equal to one slot. The blue mark identifies the committed choice.         |
| Slider  | Width goes from 35 to 55.7pt on contact, 58.7pt moving, then 55.7pt held.                                                       | A compact 20px thumb lifts to 24px, reaches 26px in travel and holds at 24px. Keep the rail visible through the lens.                     |
| Switch  | The [switch study][turn] measures a 37pt resting core and a 58pt lifted rim. [Rust][switch-release] distinguishes tap and drag. | A tap anywhere on the row toggles once. Only a drag starting on the track previews a side. Choose by thumb centre on release.             |

Use the **actual pointer type** on hybrid devices. A mouse on a touch
laptop keeps the pointer behaviour. Follow the first clear direction as in
[Glassloom's web controls](https://github.com/cloakyard/glassloom/blob/bab90adc3af20c67c78d833ddb0b3c060d1380e1/ports/web/contact.mjs#L18-L71).
When either axis reaches 6px, compare the distances from first contact.
A longer horizontal movement starts an edit. Vertical movement or a tie
returns control to the browser for the rest of that contact. This keeps
scrolling available even if the finger curves across a second control.
Leave pinch zoom available. After a flick the next tap must reach its own target.

**Cancel on the second finger.** Follow Glassloom's [web contact handling](https://github.com/cloakyard/glassloom/blob/f9596cb02d3e575937eadc64a1d0f8048bb17f63/ports/web/contact.mjs).
If another finger lands during a drag, restore the value, preview and
resting glass immediately. Leave both contacts available to the browser.
Lifting either finger must not commit the cancelled edit. A fresh touch or
keyboard action starts from the restored value.

**Keep the grab point.** Touching the edge of a thumb preserves the
starting value. Map horizontal distance from that contact onto the rail,
then apply the native step and bounds. A tap elsewhere on the rail seeks
on release. Scrolling across it leaves the draft intact. Keep keyboard
focus and assistive input on the native range.

**Stretch the rim only.** The Rust thumb remembers signed travel with a
95ms decay. In the web example, decay the previous horizontal travel by
`exp(−elapsedMs / 95)` and add the latest signed displacement. Clamp to
±45px. Its absolute fraction of 45 controls the last 2px of width. Reversal
unwinds the stretch. Ignore vertical jitter. Stop sampling when still.
The value, label, thumb centre and fill never inherit this easing.

Reduced motion keeps the resting diameter and removes the travelling
selection. Keep direct editing and immediate state changes. Reduced
transparency and increased contrast use opaque faces. Forced colours
also preserve the system indicator. Check physical touch separately from
the [browser replays](glass-coverage.md#touch-gesture-checks).

### Taking over a slider

Open **Adjust** and press near either edge of the Exposure thumb. The
glass lifts. The photo and reading stay still. Try the same grip on
Contrast, Saturation, Hue or export Quality. All five sliders use the
[same lens](glass-rendering.md#glass-over-a-rail) and input rules.

[![The dot marks a press near the right edge. Previously Exposure rose to 0.2 EV. In the refined study the thumb stays centred on zero in both themes.](../../docs/air/evidence/air-glass/slider.png)](../../docs/air/evidence/air-glass/slider.mp4)

In the [slowed comparison](../../docs/air/evidence/air-glass/slider.mp4),
the dot above the rail marks the horizontal contact position. Watch
the value during three changes of input.

- **Pick up either edge.** Mouse, pen and touch keep the original offset.
  Pull a quarter of the rail to add 1 EV. Apply the step once to the
  distance from first contact. Rounding each small movement loses precision.
- **Change with a key.** Hold at 1.0 EV and press Right once. The native
  range takes over at 1.1 EV. Release capture and settle the glass.
  Further motion, release or cancellation from the old contact leaves
  1.1 EV and the corresponding image intact.
- **Catch Reset.** Reset commits zero immediately. Catching the thumb
  during its 180ms return holds the visible thumb and fill together.
  Start a new drag from that point and round to the nearest step.
  A press without travel resumes the return. Cancelling restores zero.

Glassloom [separates a directional drag from a tap or scroll](https://github.com/cloakyard/glassloom/blob/a876f7007815ea9579661e6d616e47f48163f652/crates/glassloom/src/touch.rs#L18-L54)
and [ends the drag when the host supplies a new value](https://github.com/cloakyard/glassloom/blob/a876f7007815ea9579661e6d616e47f48163f652/crates/glassloom/src/slider_control.rs#L250-L264).
On the web, leave vertical scroll and pinch zoom to the browser. A
native input event takes priority on its own control. Losing focus
during an unfinished drag restores the last value that control owned.

### Picking up a switch

Try **Adjust → Preview**. With Preview on, touch the left edge of the
thumb and pull gently to the left. Watch the dot in the
[slowed comparison](../../docs/air/evidence/air-glass/pickup.mp4).
It marks the same contact in both studies. The top row shows light mode.

[![A 7px pull previously put the centre of the thumb under the dot. The refined thumb keeps the dot near its left edge and the track dims as it moves.](../../docs/air/evidence/air-glass/pickup.png)](../../docs/air/evidence/air-glass/pickup.mp4)

1. **Pick up.** Measure the distance from the pointer to the visible
   centre on contact, even partway through a tap. Keep this offset for
   the whole drag. Starting on bare track gives an offset of zero.
2. **Follow.** Once a horizontal drag starts, move by the distance
   travelled since contact. Clamp the centre to its two stops. Reverse
   without easing. The [track tint and rim](glass-rendering.md#switch-in-motion)
   follow the thumb. Keep the photo and `aria-checked` unchanged.
3. **Release.** Include the last pointer sample, as in
   [Glassloom's release handling][release-dev]. Apply the same offset.
   Choose On at or beyond halfway towards On. Settle over 120ms.
   Cancellation returns to the last confirmed side. A tap on the row
   or Space still toggles once.

On a 44px track, the centres are at 13px and 31px. Start at 23px and
drag to 16px. The old thumb jumped 15px and switched Preview off.
The refined thumb travels 7px to 24px. Release here and Preview stays on.

### Switching tabs and presets

[Watch the 5.2-second selection study](../../docs/air/evidence/air-glass/selection.mp4).
On the left, Light and Color switch panels. On the right, None, Vivid,
Warm, Cool and Mono change one preset value. Compare their widths at rest,
while moving and immediately after reversing.

1. **Size once.** Give every option in the group an equal slot, including
   icons, disabled choices and a partly filled final row. The single glass
   highlight fills one slot at the [current inset](glass-proportions.md#corner-radii).
   Keep labels and hit rectangles stationary. Preserve the selection on resize.
2. **Commit on input.** Update the panel, selected value, accessible state
   and keyboard focus in the same event. A tab controls its labelled panel.
   An exclusive preset group retains radio semantics. During preview leave
   the accessible choice, blue mark and active tab panel in place.
   Dragging the selected face with a finger on a single row moves the
   glass directly between the two end slots. Starting elsewhere gives
   ordinary candidate feedback. On release settle from the visible
   position. On cancellation return to the original slot.
3. **Slide the glass.** Move the face over 180ms using Air’s ease-out
   curve. On a tap, the mark travels with it. With [keyboard focus](glass-web.md#keyboard-focus),
   put the mark under the selected label immediately so it never crosses
   the ring. Keep width, height and corner radius fixed. Crossing a slot
   never activates it. On reversal, start from the visible position.
   Selecting the current value again leaves it still.
4. **Respect layout.** A single column is a vertical track. Glide along
   its equal rows and use Up and Down for keyboard navigation. In a
   horizontal group mirror the direction of travel and arrow keys in
   right-to-left text. Across rows of a multi-column grid, land on the new slot and settle its
   opacity over 120ms. On resize, forced colours or reduced motion, set
   the final position immediately. Keep the highlight out of hit testing
   and the accessibility tree.

[![Tap and keyboard at 0, 40 and 180ms. The blue mark moves with the tapped face while the keyboard mark lands immediately inside the focus ring.](../../docs/air/evidence/air-glass/guide-marker.webp)](../../docs/air/evidence/air-glass/guide-tabs.mp4)

[Watch both inputs together](../../docs/air/evidence/air-glass/guide-tabs.mp4).
At 40ms the glass crosses **Preview**. The panel already shows
**Committed**. On the right, the focus ring and mark identify that tab.
If the tab list owns focus, Back and Forward restore focus alongside
the selected state. Leave focus elsewhere when the user has moved on.

### Between two choices

[![Release in the same gap from opposite sides. The earlier strip returns to Vivid twice. The refined strip keeps Warm in light mode and Cool in dark mode.](../../docs/air/evidence/air-glass/scrub.webp)](../../docs/air/evidence/air-glass/scrub.mp4)

[Watch the 9.25-second comparison](../../docs/air/evidence/air-glass/scrub.mp4).
Follow the water behind the glass. In the previous version the colour
changed as the finger passed through each 4px gap.

- **Inside a row**, give the space between two enabled options to the
  neighbour the pointer just left. A fresh tap in the gap goes to the
  nearer neighbour. Use the physical midpoint so this works in either
  reading direction. Preserve the visible gap and equal slot widths.
- **On release**, the glass starts at the finger's last position and the
  blue mark starts under the previous choice. Both arrive together using
  the same 180ms curve. If the glass is already in place, only the mark
  needs to travel. On cancellation the mark stays put. Keep the selected
  value, focus and panel change synchronous with the input.
- **At the edges**, leave a way to cancel. The rule excludes the outer
  padding, a disabled neighbour, space between rows and an empty slot.
  Keep native menus and independent commands on their own hit targets.

The [upper reflection](glass-rendering.md#light-on-a-moving-selection)
changes sides on reversal. The shape, text and blue mark keep their sizes
throughout. With reduced motion the new choice appears immediately.

### Sliding through a picker

Open **Export → Format**. Press JPEG, slide to PNG, return to WebP
and release on PNG. The check stays on JPEG throughout the drag.
The trigger changes once, Quality becomes Lossless and focus returns to
Format. The [comparison](../../docs/air/evidence/air-glass/picker.mp4)
shows the same finger path in both appearances.

[![While the finger rests over WebP, one soft highlight sits behind WebP and the check stays on JPEG.](../../docs/air/evidence/air-glass/picker.png)](../../docs/air/evidence/air-glass/picker.mp4)

Glassloom [tracks a press across menu rows](https://github.com/cloakyard/glassloom/blob/14bd785dd76702dd86276ab7be8a767d584f5d20/crates/glassloom/src/menu/panel.rs#L447-L471)
and [chooses on release](https://github.com/cloakyard/glassloom/blob/14bd785dd76702dd86276ab7be8a767d584f5d20/docs/integration.md#L2207).
For a web listbox, keep focus on the list while it is open.

1. **Follow the row.** Change `aria-activedescendant` immediately.
   Move [one highlight](glass-rendering.md#one-highlight-inside-a-picker)
   behind the labels over 120ms. Let it turn from its visible position.
   Keep `aria-selected`, the check and the settings unchanged.
2. **Keep scrolling available.** If the whole list fits, touch and pen
   can slide between options. If it overflows, let a vertical swipe
   scroll and a tap choose. A mouse can track across visible rows.
   Leave pinch zoom available.
3. **Resolve the release.** Use the enabled row under the final pointer
   position. Leaving clears the moving highlight. Re-entry restores it.
   Releasing outside, a second finger or a resize cancels the preview.
   An arrow key continues from the active row and takes over the choice.
   A late pointer release has no effect.
4. **Protect the dialog.** Escape dismisses just the list, even during
   a press. A completed touch belongs to the list through the synthetic
   click. Require a fresh press on Download. Keep click-only activation
   available to assistive technology.

Keep platform behaviour for native pickers. This example covers an
open list of reversible choices. Action buttons still require their
own [valid press and release](glass-web.md#press-drag-and-release).

### Feedback inside a control

[Watch the six-second comparison](../../docs/air/evidence/air-glass/feedback.mp4).
On the left, turn Preview off, reset two adjustments, then open Format.
On the right, watch the parent checkbox and count as each check lands.
The radio choice is independent of the count.

**Keep the change local.** Use the press interval (120ms) for a mark or
tint and the popover interval (180ms) for a longer trip along a rail.
Both use Air’s ease-out curve. Start on the input event. Keep the target,
label, outline and neighbouring controls still. Never queue a second effect.

| Control            | What to watch                                                                                                                                                                                  | What interrupts it                                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Preview switch     | On a tap or Space, change the image and accessible state immediately. Ease the thumb, rim and track tint together over 120ms. Keep the rim visible on the first frame.                         | Reverse from the visible position. During a drag, move the tint with the thumb and commit the value on release.                       |
| Reset              | Each changed, visible slider returns to its own default in 180ms. On a signed range the fill and thumb meet at zero. Commit numbers, units, accessible values and image together at the start. | A new drag, focus or key press takes over immediately. Skip travel on resize, initial load and draft restoration.                      |
| Format picker      | Fold the chevron vertically in its fixed box over 120ms as the popup opens or closes. Transfer focus at once.                                                                                  | Escape reverses the fold. Leave the chosen value and check in place while browsing. Keep native pickers native.                        |
| Checkbox and radio | Show the selected fill and its mark together. A tick or dot can grow from 72% to full size in place over 120ms. Show the mixed dash at full size.                                              | Remove the old mark immediately, including when reversing with the keyboard. Keep one radio selected and leave its outer circle still. |
| Measured progress  | Ease the leading edge up to each confirmed count over 180ms. Update text and the accessible value first. Keep a short fill proportional to the work.                                           | Retarget from the current edge on an increase. Snap to a smaller total on undo, cancellation or retry. Stop on failure.                |

**When to stay still.** A text correction, search result, sampled colour,
pen stroke or scrub position needs an exact response. Preserve that same
precision for selection and keyboard focus. A button already changes tone
on contact. Avoid adding a bounce or a moving label. For an export with
no measurable fraction, keep the [phase and Stop action](glass-web.md#recovering-an-export)
visible. A running timer cannot tell how much work has finished.

### Following an item through an edit

[Watch the original 6.5-second Layers study](../../docs/air/evidence/air-glass/stack.mp4).
Follow the orange emblem as it passes in front of the lettering and behind
the paper. The postcard changes on the command. In the inspector the same
selected row travels to its new position. The person tapping Down twice
can keep their thumb in one place.

**Keep a tap with its original action.** [Compare the updated rows](glass-web.md#layer-rows)
and [watch a reorder during a tap](../../docs/air/evidence/air-glass/rows.mp4).
Glassloom records the [initial row and bounds](https://github.com/cloakyard/glassloom/blob/8b115fbf0703c8d7d61d334f7b81f5c3df8fa746/crates/glassloom/src/collection/tap.rs)
while the platform decides whether the gesture is a tap or a scroll.
On the web let the label, radio and visibility button handle their native
clicks. Check the action and its bounds again at release. Discard a
follow-up click after reordering, scrolling or a change of target. Keep
keyboard and assistive activation independent of that touch.

On a fresh tap, show the new selection immediately. Let the short vertical
mark grow from 72% to full length in place over 120ms. Remove the old mark
at once. Use the final length for keyboard input, reduced motion and
forced colours. Moving the layer carries the mark with it.

1. **Move a neighbour.** Commit the new order, keep the selected item’s
   identity and announce its new position immediately. Measure the visible
   rows before and after the change. Translate only the displaced rows to
   their destinations over 180ms with ease-out. Paint the selected row
   above its neighbour. Keep Up, Down, Remove, Undo and Redo fixed.
2. **Reverse.** A second command starts from the visible positions. Undo
   can reverse the move while it is happening. Never visit an intermediate
   selection or enter it into history. While dragging, keep the dragged
   item attached to the pointer. Ease its neighbours into the available
   space. On release, settle only the remaining distance.
3. **Hide and show.** Change the artwork and accessible state at once.
   Draw or retract the slash through the eye in 120ms. Keep the eye’s
   position fixed. Hiding a layer preserves its place and selection.
4. **Remove and restore.** Retire the removed row and its targets immediately.
   Put focus on persistent Undo. Let the neighbours close the gap before
   the removal message becomes visible in the freed space. Announce the
   result on commit. Undo restores the original position, visibility and
   selection. Keep focus on the toolbar command for repeated edits.
   Redo follows the same path. A new edit clears Redo.

**Keep the destination in view.** If moving the item requires scrolling,
reveal it directly. Settle on resize, keyboard focus entering a moving
row, reduced motion or forced colours. Use an immediate update for search,
long jumps or a move across a wrapped grid. Avoid sweeping across unrelated
items. The [app examples](glass-scenarios.md#moving-items) retain their
own rules for Apply, history and deletion.

### Dragging a layer

The [Glassloom web example](https://github.com/cloakyard/glassloom/blob/17acbac08bf06cc27a69453a3cbe8842f9a29359/ports/web/table-input.mjs)
keeps capture through scrolling and marks a gap in the list. In the
[Air Glass inspector](glass-web.md#layer-rows), the actual row fills
that gap. Keep its name, artwork and visibility together. Selection
can stay on a different row throughout the move.

1. **Lift.** Reserve vertical movement on the [grip](glass-proportions.md#layer-row-sizes)
   alone. Preserve the offset between the finger and the grip. Wait for
   10 CSS pixels of travel on touch or 4 with a mouse or pen. A horizontal
   start cancels. A stationary tap selects once, even when the browser
   supplies a delayed click.
2. **Make room.** Move the row directly. When its leading edge crosses a
   neighbour’s midpoint, slide that neighbour aside over 180ms. Reverse
   from the visible position. Give the proposed place in the heading,
   clear of the hand. Reduced motion and system colours use immediate
   placement.
3. **Reach the edge.** In a scrolling list, holding within 24px of an
   edge scrolls progressively faster, up to 500 CSS pixels per second.
   Recheck the slot even when the finger is still. Stop at either limit,
   outside the list or when the hand moves back to the centre.
4. **Release.** Commit a changed position once. Announce the layer name,
   position and total. Leave the selected layer and each eye unchanged.
   Release outside, Escape, a second contact, loss of capture or resize
   restores the original order and scroll offset. Returning to the original
   slot leaves Undo and Redo untouched.

### Holding a layer

Glassloom’s [row handling](https://github.com/cloakyard/glassloom/blob/533616b1627e26c1ad52c8ac55abd7e30eba4cf6/crates/glassloom/src/collection/tap.rs)
checks the row again when the platform recognises a hold. Its
[web implementation](https://github.com/cloakyard/glassloom/blob/533616b1627e26c1ad52c8ac55abd7e30eba4cf6/ports/web/table-input.mjs)
waits 500ms and allows 10px of drift. Use that allowance for a touch
on the name or thumbnail. Leave scrolling and pinch zoom available.

- **Wait.** Bind the press to its original row and bounds. Cancel if
  it travels more than 10 CSS pixels, the row moves, the window changes,
  scrolling starts or a second contact arrives. A pause on the grip
  still allows a drag. The eye keeps its own tap.
- **Open.** Check the target again. A native context event and the timer
  can arrive in either order. Open [one menu](glass-web.md#layer-commands)
  over 180ms. Preserve selection. Lifting the original finger anywhere,
  including over a destructive action, must never run a command.
- **Choose.** Allow a fresh tap or click. Right-click the label or press
  Shift+F10 on the row to open the same menu. From More, use Enter,
  Space or an arrow. Preserve typeahead, arrows, Home and End. Tell
  unavailable commands apart with explanatory text.
- **Search.** Match both the [short label](glass-proportions.md#layer-menu-fit)
  and the full accessible name. Typing “To back” or “Send to back”
  moves focus to the same action. A space within the search continues
  the phrase. Space alone runs the focused command.
- **Close.** Escape and outside taps dismiss without editing. Restore
  focus to the source. Tab dismisses and continues navigation. Keep
  the area underneath protected through the 160ms exit. If the layer
  is removed, focus Undo. Reduced motion and forced colours settle
  immediately.

Glassloom’s [web row menu](https://github.com/cloakyard/glassloom/blob/83fa57977fc97868a07fbcea7384c2116bd3c670/ports/web/row-input.mjs)
checks whether the row actually moved when a scroll event arrives
after opening. Air Glass lets a visible source follow a resize. If the
row centre leaves the list, close the menu. Check the layer identity
again before activation. A replaced row or a list that moved under
the finger must never receive the original press.

### Moving a column divider

[Glassloom’s table gestures](https://github.com/cloakyard/glassloom/blob/00276c8540506cfcd2fa3e2c21447dce17c05ae9/crates/glassloom/src/table/gesture.rs)
start from the original pair of widths. Its [touch guidance](https://github.com/cloakyard/glassloom/blob/00276c8540506cfcd2fa3e2c21447dce17c05ae9/docs/integration.md)
allows up to 12pt on each side of a divider, bounded by half the adjacent
column. Air Glass uses a [larger target](glass-proportions.md#table-grips)
in the header, leaving the body free for scrolling and cell actions.

1. **Press.** Capture one primary pointer. Grow the grip across its centre
   over the press interval. Keep the edge and hit area fixed. A tap opens
   exact entry on click so the release cannot also dismiss the sheet.
2. **Move.** In the [web example](glass-web.md#resizing-table-columns),
   wait for 4 CSS pixels of travel. Give vertical movement to scrolling
   and leave pinch zoom available. For horizontal movement, add the distance
   from the original press to the starting width. Clamp both columns at
   their minimum. Reversing direction must track the same path. Update the
   guide, header, cells and readout together without easing.
3. **Release.** Commit once if the pair changed. Escape, a second touch,
   lost capture, scrolling, window changes or replacement data discard
   the preview. Suppress any trailing click. Reduced motion and forced
   colours give immediate feedback throughout.

Focus the separator and press Left or Right for one pixel, Shift with
an arrow for ten, or Home and End for the limits. Enter or Space opens
the same editor as a tap. Show the permitted range beside the field.
Refresh that range on resize. Leave an invalid draft editable and
return focus to the grip after Apply or Cancel.

### Sampling a colour

[Follow the point](../../docs/air/evidence/air-glass/colour.mp4).
Use the full-screen fade for the sampler. Update the crosshair, loupe
and hex reading in the same input event. Never ease the coordinate,
wheel position, gradient or swatch towards a previous sample. Only the
rim of the moving control responds to contact. Return the original
value on cancellation. Keep opacity independent of the sample.

### Opening and interruption

Follow the [layer order](glass-layers.md#when-layers-change) for the full
transition. A moving or transparent surface can still block a tap. A hidden
surface cannot receive initial focus.

- A popup starts at the trigger edge, up to 4px away at 0.98 scale. A
  centred dialog uses the same small offset. Fade the surface as one unit.
  At 640px and below the modal becomes a full-width sheet. Translate it
  from its own height without scaling or fading the contents. Fade the
  scrim separately. Keep the heading and footer outside the scrolling body.
- [Watch File intake](../../docs/air/evidence/air-glass/intake.mp4).
  Highlight the boundary on entry and clear it on exit or drop.
  Keep the old photo still through reading and decoding. On acceptance,
  let only the new picture settle from 80% to full opacity over 180ms.
  Skip that change with reduced motion or forced colours. Use the
  full-screen fade for Preview and return focus to its button on close.
- [Watch a hint give way to a menu](../../docs/air/evidence/air-glass/guide-hints.mp4).
  Start the 180ms entrance on keyboard focus or after 400ms of mouse
  hover. Cancel the delay on departure. Keep a narrow path across the
  gap so the pointer can move onto the text at any speed. Use 160ms
  for dismissal. Clear the hint immediately when another action takes
  over. With reduced motion or forced colours skip the animation and
  keep the hover delay.
- [Watch Components open and close](../../docs/air/evidence/air-glass/guide-index.mp4).
  Allow 240ms in and 160ms out. On early dismissal, reverse from the
  visible position. Stop accepting input inside the panel and keep the
  background inert through the final frame. Move focus to the chosen
  heading on selection or back to Components on dismissal. Settle
  immediately with reduced motion or forced colours.
- [Watch a full-screen study return to the guide](../../docs/air/evidence/air-glass/guide-study.mp4).
  Fade the bar and work together over 180ms in and 160ms out. Reverse
  from the current opacity on an early return. Keep the guide inert
  until the study disappears, then restore focus to its opener. With
  reduced motion or forced colours, make that handoff immediately.
- While a picker is open, an outside gesture belongs to that picker through
  the final click. Keep that guard even when reduced motion removes the
  list on pointer down. Check the [Export examples](glass-layer-audit.md#where-the-order-breaks). On a
  [format change](glass-web.md#changing-an-export-format), keep the trigger
  still as focus returns. Replace the setting in its existing space.
- A working panel travels 12px from its attached edge. A compact dock
  leaves 4px down while the panel comes in. In a window at least 536px
  wide and below 500px high, bring the panel in from the inline edge. Keep the safe-area
  inset stable. Inside an open panel, change sections immediately. Follow
  the [selection timing](#switching-tabs-and-presets) on commit. Keep
  the image mounted and the new field, label and unit at full opacity.
- Sample the current transform and opacity before reversing. For a dock
  or working panel, multiply the return duration by the fraction left to
  travel. Ignore a repeated close. Make outgoing controls inert and release
  their layer on completion or cancellation. Keep native focus containment
  and restore the opener when its layer closes. Escape takes one layer at a time.
- On a layout change, settle into the new orientation with the same draft.
  On a live switch to reduced motion or forced colours, cancel movement and
  settle to the current target immediately. Keep selection, position, progress
  and focus visible. Removing that preference never replays an entrance.

## Component review

Repeat these transitions in the [app scenarios](glass-scenarios.md). When a
tool changes while a panel is leaving, let only the active panel commit.
When a compact picker replaces a long strip, retain the selected name
without animating through other values. In a batch queue move the dragged
step independently of progress, errors and the running file count.

Use each row with its [interaction and type checks](glass-coverage.md#component-checks).
The table defines the intended behaviour. The examples below exercise a subset.

| Component                        | Motion to review                                                                      | What stays stable                                  |
| -------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------------------- |
| Buttons / icon actions           | Press, leave, return and release. Darken a light face or brighten a dark one.         | Label, focus, size and action count.               |
| Text / multiline fields          | Show input, composition, focus and correction immediately.                            | Caret, selection, suffix and scroll.               |
| Select                           | Slide a highlight through a short list. Fold the chevron on open and close.           | Checked value while focus moves.                   |
| Checkbox / radio                 | Settle the new tick or dot in place. Clear immediately. Keep the dash still.          | Boundary, label and row height.                    |
| Segmented choices                | Slide one fixed-width face. With keyboard focus, land the mark immediately.           | Labels, slot widths and hit areas.                 |
| Switch                           | Match the tint to the thumb on tap. Follow a drag. Restore a failed change.           | Track bounds, label and confirmed state on drag.   |
| Slider / numeric entry           | Follow input directly. On Reset, return the fill and thumb together.                  | Zero tick, numeric baseline and undo boundary.     |
| Navigation / tool rail           | Reveal the dock as a unit. Slide the equal-width highlight between peer tabs.         | Existing rail, document and selected tool.         |
| Dialog / sheet                   | Reverse during entry, resize and close a nested layer.                                | Draft, focus ownership, scroll and safe insets.    |
| Popover / context menu / tooltip | Reveal from the anchor. Hover hints wait 400ms. Keyboard hints appear immediately.    | Trigger and command order.                         |
| Notices / toast / progress       | Reveal once. Ease confirmed increases. Correct a smaller count immediately.           | Real progress, recovery action and announcements.  |
| Lists / layers / history         | Follow the hand. Make room during drag and settle on release. Reverse on Undo.       | Item identity, command positions and focus.        |
| Upload / drop zone               | Show the drop target immediately. A confirmed completion may settle once.             | File identity, cancellation and truthful progress. |
| Rich writing                     | Reveal the formatting popup at the selection.                                         | Text runs, caret, composition and line breaks.     |
| Signature / drawing              | Follow the pen sample immediately. Use contact feedback on tools only.                | Stroke geometry, pressure and output.              |
| Colour / curves / levels         | Follow the pointer through reversals. Update values together.                         | Sample coordinates and colour accuracy.            |
| Canvas / document chrome         | Reveal just the controls. Keep pan and zoom attached to input.                        | Document aspect ratio, anchor and pixels.          |
| Search / template / icon library | Show the picker once. Replace results directly as input changes.                      | Focus, query and active result.                    |
| AI / privacy / recovery          | Reveal a disclosure or notice. Update real phase changes immediately.                 | Consent, retry and local work.                     |
| PWA / install / update           | Reveal the available action once. Keep system prompts native.                         | Deferred choice and unsaved work.                  |
| Landing / reading / footer       | Swing the selected mark from its upper rim. Rotate only the disclosure chevron. | Text, link targets and scroll restoration.         |

## Try the study

The [offline component guide](glass-states.md#review-the-examples)
includes the editor, export recovery, image review, layers, table, glass,
file intake, colour picker and landing page studies. Open a study to try a gesture in
the [selected finish](glass-rendering.md#switching-between-glass-and-solid).
**Back to guide** closes the study, returns focus to its opener and
restores the same reference state.

From the repository root, build a local HTML file with Node 24. The file
includes the sample illustration, Air styles and presence code. Open it in
a browser. No server, app checkout or network connection is needed to use it.

```sh
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-motion.html
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-recovery.html --recovery
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-review.html --review
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-layers.html --layers
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-optics.html --optics
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-table.html --table
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-intake.html --intake
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-colour.html --colour
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-landing.html --landing
```

For the full page, [build the separate scroll study](glass-landing.md#try-the-scroll-study).
Stop in mid-flight, reverse and jump straight to a platform. Continue
through the folio to the closing mark. Keep the following selection
check in the component guide as well.

In [Landing page](glass-web.md#finding-an-app), move between the marks
using the arrow keys. A selection updates the destination immediately.
The mark swings through −6° and 2° before settling at 360ms. Its target
and the link remain still. Try a second selection before it settles.
Reduced motion removes the swing and the light ring’s response to scroll.
Links to other sites open in a new tab and need a connection. Inside
the guide, section jumps stay within the example. Open the standalone
file to check native fragment history.

In [Colour picker](glass-web.md#choosing-a-colour), choose **Sample image**.
Tap a point or use the arrow keys to move one source pixel. Hold Shift
for ten. Press Enter to apply. Change Opacity and try an incomplete
hex value. Escape restores the previous colour. Open **Hue & saturation**
to choose either value without dragging the wheel.

In [File intake](../../docs/air/evidence/air-glass/motion/intake.html),
drop a PDF on the lake and open Preview. Close it, choose a local image,
then cancel a second selection. The chosen picture should still be there.
Remove it and choose **Use sample** to restore the lake. Files stay in
the open example. Closing it discards the selection.

In the [optics comparison](../../docs/air/evidence/air-glass/motion/optics.html),
move the slider slowly through **Silk**. Look at the change from **Air Glass**
to the sample labelled **With refraction**. Without displacement, compare
**Solid** with **Air Glass**. Check the thin cream band at the
upper edge. Switch to **Lake** for fine detail, then **Split** and **Compact**
to see the bend around a tight corner. Press the appearance button. The
light and dark samples should turn at the same point. If both controls
fall back to the same finish, see the [matched Glassloom captures](glass-rendering.md#matching-glassloom-regular).

The second file opens at a simulated [JPEG failure](glass-web.md#recovering-an-export).
Back restores Format and Quality. Choose another format or press Retry
to download the bundled image using the browser’s encoder. Nothing
downloads on opening the file.

The third file is a separate [image review](../../docs/air/evidence/air-glass/motion/review.html)
example. Check Framing, then activate All checks. Clear one item to
return to a mixed parent. Use arrow keys to change the decision. This
example counts only the boxes you check and never starts an export.

The [Layers example](../../docs/air/evidence/air-glass/motion/layers.html)
uses a local postcard. Press Down, then Undo while Emblem moves. Toggle
its eye, remove it and undo the removal. It should return hidden in the
same slot. This study uses buttons and native radios. Its three layers,
history and artwork exist only in the example. Drag Lettering down by
its grip with Emblem selected. Release and Undo. Try the same move at
200% text in a short window and press Escape while the list scrolls.
Hold a layer name, release over Remove, then tap Hide layer. Press
Undo. Open More, type “hide” and press Escape to compare keyboard focus.

The [table example](../../docs/air/evidence/air-glass/motion/table.html)
uses a fictional ferry timetable. Drag a divider, then tap it to set
a precise width. Use the arrow keys to reach an empty cell and enter a
time. Reset column widths and copy the table. The correction should
remain, and the other empty cell should copy as an empty field.

- **Desktop.** Drag Exposure past zero, reverse, then press Escape while
  holding. Watch the [decimal point and unit](glass-web.md#reading-the-controls)
  stay in place. Type `1` and press Tab. The field should read `1.0`.
  Try Preview and Apply. Drag from Vivid to Warm and back. Release
  outside to keep the old preset.
- **Phone and tablet.** Compare the [default landscape view](glass-web.md#the-editor-at-100-text)
  with enlarged text. Open Export, then Format. Change the width while
  the picker is open. Move to WebP and dismiss without
  choosing. The illustration stays local. Download saves a sample copy
  when the browser supports the selected encoder and Canvas filters.
- **Keyboard.** Tab to a group and use the arrows. Toggle Preview with
  Space. Open the picker, move focus and hold Escape. Focus returns to
  Format. Release and press again to return to Export. Reopen the dialog
  and check that Close receives focus again.
- **Corrections.** Type `2.5` in Exposure and tap Apply without leaving
  the field first. The hint should appear after release. Watch the
  slider and image hold their last usable value. Use Escape to recover.

The [source](../../docs/air/evidence/air-glass/motion/index.html) is a
standalone design example. It uses [CSS with optional SVG refraction](glass-rendering.md#refraction-in-the-browser)
and a simplified export form. Use the pinned Glassloom plates for optical
comparison. The [film](../../docs/air/evidence/air-glass/motion.mp4) samples
scripted browser interactions at 60 frames per second. It shows timing and
composition. Measure delivered frame times separately.

### Verification

With Playwright and Chromium available, run the browser check on the packed file.
The same `CHROME_PATH` and `PLAYWRIGHT_MODULE` overrides as the plate renderer apply.

```sh
node docs/air/evidence/air-glass/motion/verify.mjs /tmp/air-glass-motion.html
node docs/air/evidence/air-glass/motion/feedback.mjs /tmp/air-glass-motion.html /tmp/air-glass-review.html
node docs/air/evidence/air-glass/motion/verify-layers.mjs /tmp/air-glass-layers.html
node docs/air/evidence/air-glass/motion/verify-table.mjs /tmp/air-glass-table.html
node docs/air/evidence/air-glass/motion/touch.mjs /tmp/air-glass-motion.html
node docs/air/evidence/air-glass/motion/verify-optics.mjs /tmp/air-glass-optics.html /tmp/air-glass-motion.html
node docs/air/evidence/air-glass/motion/verify-focus.mjs /tmp/air-glass-motion.html
```

The [guide verification](glass-states.md#review-the-examples) runs the
[file checks](../../docs/air/evidence/air-glass/guide/verify-intake.mjs)
inside the study frame. This includes the height of the guide bar and
the Escape handoff from Preview to File intake to the guide.
It also runs the [colour checks](../../docs/air/evidence/air-glass/guide/verify-colour.mjs)
against a separate decode of the picture.

The [focus check](../../docs/air/evidence/air-glass/motion/verify-focus.mjs)
samples the outline on all four sides at 2×. It pauses a keyboard change
33ms into the slide and checks that the mark already sits inside the ring.

The [second check](../../docs/air/evidence/air-glass/motion/feedback.mjs)
pauses the switch, chevron, signed rails, marks and progress fill between
frames. It tests interruption, keyboard focus, reduced motion, forced colours
and [review layout](glass-coverage.md#control-motion-checks) at two text sizes.

The [Layers check](../../docs/air/evidence/air-glass/motion/verify-layers.mjs)
compares document and list order during a move, reverses a moving row and
eye stroke, removes and restores hidden artwork, and checks [history and
target placement](glass-coverage.md#reordering-and-recovery). It holds a
finger over the eye and the preview during keyboard moves, tests the top
and bottom of the eye and scrolls the list at 200% text. It also drags
an unselected row, holds at both scroll limits, cancels with another
finger and checks Undo after a drop.
For each layout the check opens the menu from More and the row. A
separate touch replay covers [holding a layer](#holding-a-layer),
releasing over a command, dismissal and a change of text size while open.

The first check compares the inspector, sheet, dialog and picker to the
[type roles](glass-web.md#typography) and [control scale](glass-proportions.md#the-scale).
The [corner checks](../../docs/air/evidence/air-glass/motion/corners.mjs)
measure the painted radii and compare each tab and preset with its highlight.
For [corner actions](glass-proportions.md#corner-actions), check the
centres of the symbol, face and target against the panel curve. Check
that the first title line stays level with the symbols as the text
grows. Keep Reset focused when it moves beside Preview. During a
press let only the face colour and shadow change. Move the pointer away
and check that the resting light returns without triggering the action.
The motion check pauses an active transition, reverses it and verifies the
starting position of the return trip. It also measures the three thumb widths during contact, switch end positions,
visible rail and input bounds, and the picker as text doubles in place.
At 1× and 2× it samples resting
and pressed Cancel and Apply against the [Glassloom plate](glass-rendering.md#panels-and-button-faces)
in each theme. It checks recovery on pointer leave, focus on both switch
positions and thumb opacity during a reduced-transparency drag.
The [numeric checks](glass-coverage.md#numeric-entry-and-recovery) cover
field bounds, precision, accessible values, invalid drafts, composition keys
and the first tap after editing. The [appearance checks](glass-coverage.md#system-colours-and-focus)
compare control positions before and after a live change to forced colours.
It checks section opacity on the switch to Color and repeats the
[reflow checks](glass-coverage.md#typography-checks) at each inspection size.
It also checks [default layouts](glass-coverage.md#default-layouts-in-the-interactive-study),
including focus and the active option as a tablet dialog becomes a sheet.
The [picker checks](glass-coverage.md#changing-format-with-the-picker-open)
use mouse and touch coordinates to catch accidental activation under the list.
The [layer checks](glass-layers.md#modal-order) compare the shared CSS
backdrops and viewports with a picker inside the parent. They also check
native focus containment, held Escape and keypresses during modal exit.
The [recovery checks](glass-coverage.md#stopping-and-retrying-an-export)
pause the local encoder and deliver results out of order. This makes
short-lived phases inspectable without slowing down the example.
Resize with a draft and focused Apply or Cancel to check both directions.
For the [extended viewport checks](glass-coverage.md#resizing-the-editor), run
the same command with `--sweep` after the HTML path. It checks which element
receives a hit at the centre of each tested target, plus initial and return
focus on every opening.

For a separate installed-window check on Linux with a Chromium build
supporting the DevTools PWA domain, run the following on the packed study.

```sh
node docs/air/evidence/air-glass/motion/standalone.mjs /tmp/air-glass-motion.html
```

The [test](../../docs/air/evidence/air-glass/motion/standalone.mjs) serves the
study and a temporary manifest on loopback. It creates a separate profile,
installs the example, launches a standalone window and checks both themes,
safe insets, control edges and focus. It uninstalls the example and removes
the profile on exit. This test adds no installation code to the study.

Profile a sustained drag, rapid open and close, and the first interaction
after idle on a phone and a tablet. Check for missed frames, expensive
backdrop updates and repeated layout. Prefer local transform and opacity,
cache rail geometry for the gesture and avoid component renders per frame.
Stop work when idle or hidden. If the material is expensive, switch to
the opaque face while keeping the same input response. Repeat in WebKit,
with a screen reader, enlarged text, reduced motion and forced colours.

[touch]: https://github.com/cloakyard/glassloom/blob/51a415bac1aae997d4c859c40ce15944e11f718b/docs/research.md#press-drag-and-release
[strip]: https://github.com/cloakyard/glassloom/blob/51a415bac1aae997d4c859c40ce15944e11f718b/evidence/interaction/ios/comparison.png
[scores]: https://github.com/cloakyard/glassloom/blob/51a415bac1aae997d4c859c40ce15944e11f718b/evidence/interaction/ios/results.json
[strain]: https://github.com/cloakyard/glassloom/blob/51a415bac1aae997d4c859c40ce15944e11f718b/crates/glassloom/src/slider.rs#L87-L130
[switch-release]: https://github.com/cloakyard/glassloom/blob/51a415bac1aae997d4c859c40ce15944e11f718b/crates/glassloom/src/switch.rs#L175-L204
[release-dev]: https://github.com/cloakyard/glassloom/blob/bab90adc3af20c67c78d833ddb0b3c060d1380e1/crates/glassloom/src/switch.rs#L182-L205
[lift]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#slider-lift-recoil-and-release
[turn]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#switch-reversals-and-reduce-motion
[sheet]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#sheet-motion-and-focus
