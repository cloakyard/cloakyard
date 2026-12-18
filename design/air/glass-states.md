# Air Glass component states

[Web direction](glass-web.md) · [Measurements](glass-proportions.md) · [Layers](glass-layers.md) · [Motion](glass-motion.md) · [Checks](glass-coverage.md)

**Keep the user's decision visible when the interface changes.** A check
answers “what is selected?” A focus ring answers “where will the next
key go?” A moving face can preview a third value. Removing the colour
or stopping the animation must still leave those answers clear.

[![The offline Air Glass guide on a laptop. The button family sits beside its state selector, export example, dimensions and type roles.](../../docs/air/evidence/air-glass/guide-desktop.webp)](#review-the-examples)

[Phone layouts](../../docs/air/evidence/air-glass/guide-phone.webp) ·
[Tablet picker](../../docs/air/evidence/air-glass/guide-tablet.webp) ·
[All families at phone scale](../../docs/air/evidence/air-glass/guide-controls.webp) ·
[All component states](#component-guide) · [Build the guide](#review-the-examples)

## When states overlap

Resolve these questions in order. An action can be selected, busy and
focused at the same time. Never dim a whole group to express one state.

| Decision                | Behaviour                                                                                                                                                                                                            | Visible evidence                                                                                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Who owns input?         | Only the top active surface handles the event. Finish composition or a held gesture before dismissing an ancestor.                                                                                                   | One active focus contour. A closing surface blocks the release that dismissed it.                                                      |
| Can this action run?    | Use native disabled controls when skipping a stop is safe. Use `aria-disabled` for a discoverable command, guard pointer and keyboard handlers and associate the reason. A read-only field keeps selection and copy. | Keep the name and current value legible. Remove hover and press feedback from unavailable actions.                                     |
| What has committed?     | Separate the saved value, editable draft and temporary preview. A discrete drag commits once on a valid release. Cancel restores the last checkpoint.                                                                | A check, marker or position denotes the confirmed choice. A preview may change the face or document temporarily.                       |
| Is work pending?        | Guard duplicate requests. Keep the initiating command reachable. Put a status outside the busy subtree and scope cancellation to this attempt.                                                                       | Reserve the longest action label. Provide a real phase or measured count. Leaving the surface invalidates its pending result.          |
| What needs correction?  | Preserve a rejected draft, describe the correction, set `aria-invalid` and associate the message. Reveal the first invalid input when a commit fails.                                                                | While focused use one focus edge with a separate message and icon. Restore the error edge on blur. Clear the message after correction. |
| How does focus move?    | Send focus to the new owner or back to the surviving trigger. If removed, choose the next item, previous item or list action in that order.                                                                          | A 2px ring with a 3px gap follows the visible face. Fields replace their boundary and menu rows inset the ring.                        |
| What if effects change? | Respect reduced motion, transparency preferences, increased contrast and forced colours independently. Never remount a live field to change appearance.                                                              | Motion can stop immediately while retaining focus, markers, errors and values. Solid surfaces keep their geometry.                     |

**Completion and loss.** On glass, give one main decision the blue
face. On an opaque surface use the Air action pair. Keep secondary
actions neutral. For destructive confirmations use an explicit verb and
scope on solid material. Start focus on the safe choice. Reserve the
[corner tick](glass-proportions.md#corner-actions) for an unambiguous
commit. Closing a read-only view, cancelling a draft and leaving an
autosaved editor have different effects.

**Sheet headers.** Align a lone [Close](glass-web.md#one-place-to-close) with the trailing
content edge. Centre the title over the whole body, even during
recovery. In compact Adjust, keep Reset with Preview and leave
the header to Cancel, the title and Apply. When the layout changes,
preserve the draft, the selected section and keyboard focus.

## Component guide

Compare the three illustrated states in each row. Some rows show
alternatives, such as a read-only field or a permission refusal. A
right-hand example does not imply an automatic transition.

| Component                        | Key        | Guide name           | First                                                                                                                   | Second                                                                                                                                 | Third                                                                                                                                |
| -------------------------------- | ---------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Buttons / icon actions           | buttons    | Buttons & icons      | **Ready** Give Download the primary face. The neutral Close circle aligns with the right edge of the file preview.      | **Working** Keep the pending action focusable, block repeat activation and offer Stop. Announce progress outside the busy region.      | **Retry** A failed download keeps the source and format. Explain the failure and replace the action with Retry.                      |
| Text / multiline fields          | fields     | Text fields          | **Editing** Keep a persistent label above the draft. A suffix stays in the same recess.                                 | **Invalid** Show one focus contour while editing. Keep the invalid draft, a correction and its association with the field.             | **Read-only** A fixed name remains selectable and readable. Explain the restriction and remove the edit affordances.                 |
| Select                           | select     | Select               | **Closed** The trigger shows the committed format. Reserve space for the chevron and keep the field label visible.      | **Exploring** Arrow down to WebP. The outline follows the active row while the check and trigger still say JPEG. Escape keeps JPEG.    | **Committed** Enter accepts WebP once. Close the list, update the trigger and return focus to it.                                    |
| Checkbox / radio                 | choices    | Checkboxes & radios  | **Mixed** A dash means only some editable items are selected. Expose the native indeterminate state.                    | **All** Selecting the parent checks all editable items. Keep locked rows unchanged and outside the count.                              | **None** Clear the same editable set. The locked item keeps its reason, name and original value.                                     |
| Segmented choices                | segments   | Segmented choices    | **Selected** Vivid is committed. All three slots have the same width even though the labels differ.                     | **Preview** Dragging over Warm moves the lit face. The marker stays on Vivid until release. Leaving the group cancels the preview.     | **Committed** After release the marker joins Warm. Commit one edit. A keyboard change moves the marker immediately.                  |
| Switch                           | switch     | Switch               | **Off** The thumb rests at the start. Keep the setting name constant across both positions.                             | **Saving** The thumb reaches the requested side. Prevent a second request and identify the pending change.                             | **Reverted** On failure restore the confirmed side and accessible value together. Explain the failure beside Retry.                  |
| Slider / numeric entry           | slider     | Sliders & numbers    | **Linked** Show a signed value and unit. The thumb and the filled distance from zero describe that same value.          | **Invalid** An out-of-range draft stays editable. Keep the thumb and preview at the last valid value and block Apply.                  | **Restored** Escape restores the last valid number, clears its error and keeps focus in the field. The surrounding panel stays open. |
| Navigation / tool rail           | navigation | Navigation & tools   | **Current** Use a short mark for the active tool. Keep the whole group on one surface.                                  | **Overflow** More opens a separate list. Keyboard focus can move through it without changing the active tool.                          | **Returned** After choosing Resize, keep it visible in the rail. Return focus to the matching tool and preserve the document.        |
| Dialog / sheet                   | dialogs    | Dialogs & sheets     | **Draft** A staged edit owns Cancel and Apply. The title and actions remain available while the body scrolls.           | **Confirm** If closing would lose work, suspend the parent. Put a named destructive action and the safe way back above a single scrim. | **Resumed** Keep editing restores the intact draft and focus to the parent control that opened the confirmation.                     |
| Popover / context menu / tooltip | popovers   | Menus & hints        | **Trigger** A labelled command opens the menu by touch, pointer or keyboard. A hover hint cannot be its only entry.     | **Open** The menu owns focus. Keep unavailable commands distinct with a reason and preserve the source selection.                      | **Dismissed** Escape returns focus to the trigger. A dismissal tap must never activate a control underneath.                         |
| Notices / toast / progress       | progress   | Notices & progress   | **Starting** Name the current phase. Leave out a percentage until the total is known. Keep Stop reachable.              | **Measured** Three completed files out of five give 60%. Announce real milestones and keep the bar free of a thumb.                    | **Stopped** Invalidate the operation before acknowledging Stop. Keep the three completed files and offer the remaining two.          |
| Lists / layers / history         | lists      | Lists & layers       | **Selected** Separate the selected row from its visibility control. A row name and thumbnail share one target.          | **Removed** After removal, focus a surviving neighbour. Keep Undo reachable and name the removed layer.                                | **Restored** Undo restores the same layer, position, visibility and selection. Restore focus by identity, even after reordering.     |
| Upload / drop zone               | upload     | File intake          | **Ready** The accepted source stays visible while the user looks for a replacement. Offer a browse action.              | **Over** While a file is over the target, highlight the boundary. Wait for validation before changing the source.                      | **Rejected** Name the rejected type and supported alternatives. Retain the valid file and make browsing available again.             |
| Rich writing                     | writing    | Rich writing         | **Selected** Keep the document opaque and preserve the text range. Formatting belongs to the selection.                 | **Link** Moving focus into the link field suspends the caret. Retain the original range and leave composition intact.                  | **Cancelled** Cancel restores the selection and toolbar state. No link, history entry or autosave is created.                        |
| Signature / drawing              | drawing    | Drawing & signatures | **Ink** Keep the pen path separate from the glass controls. Use real stroke width and preserve transparent areas.       | **Cleared** Clear removes only the drawing. Keep the blank surface stable and expose Undo.                                             | **Undone** Restore the original points, pressure and placement. Never include the panel or its shadow in output.                     |
| Colour / curves / levels         | colour     | Colour & levels      | **Sample** Read colour from the source pixels. Display the exact swatch and an editable value on a solid surface.       | **Partial** Keep an incomplete hex value editable. The last valid swatch and the document remain unchanged.                            | **Applied** A valid value updates the swatch and channels together. Commit once and retain the original alpha.                       |
| Canvas / document chrome         | canvas     | Canvas & document    | **Fit** Size the work to the viewport. Keep the floating tools and hit areas at interface scale.                        | **Zoom** Enlarge the document around the chosen anchor. The toolbar, selection handles and focus rings retain their size.              | **Compare** A temporary comparison leaves the zoom and edit history intact. Releasing or cancelling restores the edited image.       |
| Search / template / icon library | search     | Search & libraries   | **Results** Show the current template independently of the active result. Keep the clear action inside the field.       | **No match** Keep the query and focus, announce the empty result and offer Clear. The applied template is unchanged.                   | **Cleared** Clearing restores results and focus in the search field. Discard any late response for the previous query.               |
| AI / privacy / recovery          | privacy    | Privacy & recovery   | **Consent** Describe the optional download, size and data use on a solid surface. Offer a way to continue without it.   | **Deferred** Declining leaves the local document editable. Start no download and make the decision reversible.                         | **Failed** If a later download fails, keep work local and offer both Retry and a route back to editing.                              |
| PWA / install / update           | update     | Install & updates    | **Ready** Offer Update and reload in a persistent notice. Close defers the update. Suppress Install in standalone mode. | **Unsaved** If there are unsaved edits, keep the document open. Explain how to save and let the user defer the update.                 | **Safe** After a confirmed save, enable a deliberate update. A late ready event alone must never reload the page.                    |
| Landing / reading / footer       | reading    | Reading & links      | **Closed** Keep the disclosure on a solid reading surface. Identify its expanded state and the section it controls.     | **Expanded** Reveal content in flow. Preserve reading width, focus and an identifiable link independent of colour.                     | **Returned** When collapsing from inside, return focus to the disclosure before hiding the content. Preserve the reading position.   |

## Review the examples

[![Previous and revised phone controls. Exposure shares its line with the slider, the locked layer keeps its check and Stop has a separate button.](../../docs/air/evidence/air-glass/guide-comparison.webp)](../../docs/air/evidence/air-glass/guide-controls.webp)

The [offline guide](../../docs/air/evidence/air-glass/guide/) combines
these states with the shared component, motion, layer, type and sizing
tables. Build it from the repository root with Node.js 24.

```sh
node docs/air/evidence/air-glass/guide/build.mjs Air-Glass-Guide.html
node docs/air/evidence/air-glass/guide/verify.mjs Air-Glass-Guide.html --sweep
```

Only verification needs Playwright and Chromium. Set `PLAYWRIGHT_MODULE`
and `CHROME_PATH` when using an external install. The completed HTML file
works offline. See the [test record](../../docs/air/validation.md#air-glass-component-guide).

See [what each family demonstrates](glass-coverage.md#what-the-guide-demonstrates)
before testing. The notes below the example identify the interaction to
try and the checks that still need a product. Every family has a working example.

1. Open the file. On narrow screens, open [**Components**](glass-web.md#browsing-a-long-list)
   to see the current family. Tap Search to find a family, shape or state.
   Down focuses the first match. Enter in Search opens it. Escape in a
   populated field clears the query. Press again to dismiss the sheet.
   Use the previous and next arrows to move through the full set.
2. Choose a state using the [tabs or arrow keys](glass-motion.md#switching-tabs-and-presets).
   Use Up and Down when they stack. The marker identifies the active
   state even with motion reduced. Each state has its own fragment,
   such as `#select/2`. Press Back or Forward with focus in the group
   and check that focus and selection return to the same tab.
   The illustrations stay still so you can inspect a transient state.
3. Compare the same frame with **Solid surfaces** and **Dark appearance**.
   Check the focus contour, position of the selected mark and readable
   label on each backing. Expand the size, type, timing, material,
   layer and state tables below the example.
4. For live interaction, look for **Try** [beside the tabs or below the
   caption](glass-web.md#keeping-tabs-with-their-panel). All 14 examples
   are available under **Interactive studies** at the bottom. Each uses
   the guide’s [chosen appearance](glass-rendering.md#switching-between-glass-and-solid)
   and has its own controls and starting state.
   A theme change inside a study stays local. The examples use bundled
   artwork. The chevron named [**Back to guide**](glass-web.md#returning-from-a-full-screen-study)
   returns focus to the opener and preserves the illustrated case.
5. From **Select** at `#select/2`, open **Try editor**, **Export** and
   **Format**. Press Escape once per layer. Look for focus on Format,
   then Export, then Try editor beside the original selection. Holding
   Escape should dismiss only the list.

To compare the finishes, open **Export recovery** twice with dark
appearance selected. Turn on **Solid surfaces** for the second visit.
Check the top of the sheet, Close, Format and Retry against the
[phone comparison](../../docs/air/evidence/air-glass/guide-finishes.webp).

### Reviews that cross components

| Start                     | Change                                                                                                                       | Expected result                                                                                                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Reading & links · Closed  | In [Landing page](glass-web.md#finding-an-app) select CloakRoll, then jump to Mac apps. Expand a principle and use Collapse. | The link and listing agree on macOS 26+. Focus returns to the same summary. Escape from the closed summary returns to the guide. |
| Select · Exploring        | In the editor open Export, then Format. Arrow to the next row and press Escape twice.                                        | First restore focus to Format with the old value. Then close Export and return to its opener.                                    |
| Checkboxes · Mixed        | Open Image review. Toggle one check, then All checks, then clear one.                                                        | The dash and count return together. The progress bar reports the exact number of completed checks.                               |
| Sliders · Invalid         | In Adjust type 2.5 EV and try Apply. Correct the value or press Escape.                                                      | The invalid field stays reachable, the last valid preview survives and the first Escape leaves Adjust open.                      |
| Menus · Trigger           | In Layers, Tab to More, press Escape, then Enter.                                                                            | Escape hides the hint and keeps focus on More. Enter opens the command menu without the hint.                                    |
| Lists · Removed           | In Layers, remove Emblem, resize, then activate Undo with the keyboard.                                                      | Emblem returns to the same position with its selection mark. Focus stays on the persistent Undo button.                          |
| File intake · Rejected    | Drop a PDF on the photo, open Preview and press Escape.                                                                      | The current photo and details survive. Focus returns to Preview with the rejection and Browse still available.                   |
| File intake · Ready       | Drop a second image before the first finishes opening.                                                                       | Only the most recent choice may change the preview, metadata or announcement. Stop leaves the last accepted image in place.      |
| Colour & levels · Sample  | Change opacity. Sample a pixel, rotate the screen and apply. Then Undo.                                                      | The point stays on the same source pixel. Apply and Undo both preserve opacity.                                                  |
| Colour & levels · Partial | Enter `#20` and press Enter, then Escape.                                                                                    | The error describes the required digits. The existing swatch survives and Escape restores its hex value.                         |
| Buttons · Retry           | In Export recovery retry the sample operation, then stop it.                                                                 | The result from the previous attempt cannot replace the current message or commit the draft.                                     |

The illustrated list uses a temporary inline Undo action. When it
disappears, restore focus to the recovered row. In the Layers study the
[toolbar persists](glass-motion.md#following-an-item-through-an-edit), so the command keeps focus.

Repeat applicable cases in the [product scenarios](glass-scenarios.md)
before adoption. Record the app, view, engine, input, text scale and
what happened to the draft, focus and output.

## Five workflows

![Link editing, signature, template search, local editing and update prompts in light and dark mode](../../docs/air/evidence/air-glass/guide-workflows.webp)

Use **Try** on the corresponding family or open the study from **Interactive studies**.

- **Link editor**. Select part of the note. Enter a link, apply it and undo. Cancel should restore the selection. An unsafe address should leave the text intact.
- **Signature pad**. Draw two strokes, undo one and save the transparent SVG. Only the remaining ink should be in the file.
- **Template library**. Move to another result and search for a missing template. Clear the search. The applied template should change only on Apply.
- **Local editing**. Decline the optional download, then try it and retry after failure. The caption should survive each step.
- **App update**. Edit the journal, choose **Review update** and check that reload is unavailable. Dismiss, save and reopen the dialog. Choose **Update and reload** and check the restored text. This study simulates a restart locally.

The last two examples simulate the download and restart in memory. They make no network requests, install no software and discard the sample session when the study closes.
