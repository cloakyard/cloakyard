# Air Glass layers

[Web direction](glass-web.md) · [Product audit](glass-layer-audit.md) · [Component checks](glass-coverage.md) · [App scenarios](glass-scenarios.md) · [Motion](glass-motion.md#opening-and-interruption)

**Start with the document.** The image stays behind its tools.
Opening Export leaves the adjustment visible but inactive. Opening Format
gives the list first use of the keyboard and the next outside tap. A phone
sheet follows exactly the same order.

Choose the [close position](glass-web.md#one-place-to-close) from the
actions in the active header. A parent action never changes a child’s layout. Keep the parent inert under a nested
dialog. Escape dismisses only the active layer. Restore its opener before
the parent can accept another action.

When ownership changes, follow the [state rules](glass-states.md#when-states-overlap)
to determine which controls can respond and where focus returns.

![Exploded view of the study, from the lake image through Adjust, the scrim and Export dialog to the open Format picker.](../../docs/air/evidence/air-glass/layers.webp)

Try the [working example](glass-motion.md#try-the-study). Press Escape once
to return to Format, again to return to Export. The adjustment draft is
still there. Keep the [picker anchored](glass-coverage.md#control-proportions)
through a change in text size. The exploded view shows stacking order.
Use the [control comparison](glass-proportions.md) for current dimensions.

## Back to front

Start in normal document flow. Paint the page colour, decorative artwork,
then reading content, forms and the work itself. Most controls stay in that
flow. Use the [Air levels](contract.md#overlays) below for overlapping
surfaces. Each number compares siblings **within one stacking context**.
A surface owns the controls and temporary layers that belong to its task.
Use the existing tokens. A new control inherits its owner's position.

| CSS token            | Level | Role and limits                                                                                                                                                         |
| -------------------- | ----: | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--air-z-sticky`     |    30 | Local headings, pinned table cells and action rows over their own scrolling content. Reserve space for the first and last focusable items.                              |
| `--air-z-navigation` |    50 | Site header, navigation and its compact disclosure above the page. An expanded menu follows the popup rules below.                                                      |
| `--air-z-editor`     |   100 | A workspace covering the site. The editor header, rails, preview, inspector and dock compose inside it.                                                                 |
| `--air-z-toast`      |   150 | Non-modal Undo, update and offline notices above the workspace. Keep clear of completion controls. Defer an obstructing notice and pause its timeout while unreachable. |
| `--air-z-dialog`     |   200 | Modal boundary for a dialog, sheet, blocking review or full-screen task. The scrim covers the previous task. The active surface sits above it.                          |
| `--air-z-popover`    |   900 | Menus, submenus, pickers, settings and hints belonging to the active surface. Close or suspend them when their owner becomes inactive.                                  |
| `--air-z-recovery`   |  1000 | Exceptional recovery and the focused page skip link. A blocked task must yield before recovery takes focus. Keep ordinary progress and drag previews with their task.   |

**For example, a page menu at 900 could cover a custom dialog at 200.**
Dismiss it before opening the dialog. Put the dialog’s own picker in the
dialog viewport, outside its scrolling body. A picker at 900 inside that
viewport stays below a nested confirmation in the next viewport.

### Modal order

| Shared CSS surface | Level | What it covers                                                     |
| ------------------ | ----: | ------------------------------------------------------------------ |
| Parent backdrop    |   200 | Page, navigation, editor and notices                               |
| Parent viewport    |   201 | Parent backdrop. Contains the dialog and its own floating controls |
| Nested backdrop    |   202 | Inactive parent, including any remaining child surfaces            |
| Nested viewport    |   203 | Nested backdrop. Contains the one confirmation and its controls    |

Use the [shared backdrop and viewport](air.css) with `data-air-layer="nested"`
for the second pair. Each modal boundary has a backdrop that blocks input.
Only the top backdrop draws the visible scrim. Restore the parent scrim as
the confirmation leaves, keeping the page at one level of dimming. When a
native backdrop and an explicit scrim coexist, make one transparent.
An anchored picker or submenu adds no scrim.

- **Custom portals.** Mount sibling modal pairs in the same overlay host
  clear of clipping, transforms, isolation and backdrop filters on the app.
  A portal renders in its DOM host’s stacking context. If an adapter portals
  a popup to the body, register it with the active focus scope and suspend
  it with that scope. Hide suspended popups. An inert node can still paint
  over another surface.
- **Browser top layer.** A modal opened with `showModal()` sits above all
  document levels, including 1000. Mount its controls inside that dialog.
  Native popovers, modal dialogs and fullscreen elements follow top-layer
  entry order. Close stale popovers and open any child from the active
  owner. A document portal cannot climb above a native modal. For a new
  blocking error, display it inside the modal or hand off to recovery.
- **System surfaces.** Let the browser or OS own file and colour pickers,
  permission prompts, composition candidates and the software keyboard.
  Preserve the triggering gesture when opening a picker. On return, reveal
  the invoking field or its replacement. Keep focus, scroll and the draft
  together through the handoff.

## Inside a workspace

1. **Work.** Paint the page, photo, PDF or résumé in its own coordinates.
   The product’s document order determines the output. Keep decorative
   backgrounds outside the reading and pointer order. Exclude all editing
   aids, tools and feedback from print and export.
2. **Editing aids.** Draw selection washes, guides, outlines and handles
   over the work, in that order. A handle wins over the object below.
   Clip aids to their stage and reserve room to reach edge handles.
   A loupe, snap line or drag copy ignores pointer input. Expose its
   meaningful value or position through the original control.
3. **Tools.** Place compare, zoom and floating actions clear of the active
   selection. Give attached rails, the header, dock and inspector their own
   space. Where a panel slides over the stage, protect its full footprint.
   Release pointer capture and clear drag feedback before opening a modal.
4. **Inside each control.** Paint the [sampled background](glass-rendering.md#compose-the-face),
   tint, rim, state, label or icon, then focus. Give a detached group
   [one lens](glass-rendering.md#one-lens-per-surface). Its child controls
   use local fills. Keep an overlying menu opaque. Clip the material separately.
   A reflection cannot take a hit or become a tab stop. Scroll the complete
   focus outline into view within its owning surface. A thumb,
   tick, badge or pressed face never needs a global level.

**Moving a list row.** Keep the [selected row](glass-motion.md#following-an-item-through-an-edit)
above its neighbour inside the scrolling list. Keep the row’s controls
with their label. Clip the travel at the list boundary so the moving
surface cannot cover the stationary commands. An inline removal message
uses the space the item left. The editor’s document order changes separately.
Keep a [layer preview](glass-web.md#layer-rows) with its own label, even
if its canvas content is hidden. Discard a pending tap when the action
moves away from the finger. Never give it to a newly exposed row.

**Lifting by the grip.** Within the list, paint resting rows first,
then the selected row, then the [lifted row](glass-motion.md#dragging-a-layer).
Give the lifted face an opaque backing through the end of its travel.
Keep the position in the fixed heading. Clip the shadow and movement
at the scroll boundary. Never duplicate a focus target or move artwork
on the canvas during this preview.

**Resizing a table.** Isolate the table scroller. Paint the
[column guide](glass-web.md#resizing-table-columns) inside the cells,
below the sticky header. Keep the grip above both adjacent headings.
Reserve the header height when scrolling to a focused cell. The live
width occupies the panel title’s space so the table stays still. The
exact entry sheet owns modal focus above the whole panel.

**Opening row commands.** Present the [layer menu](glass-web.md#layer-commands)
above the scrolling inspector in the browser’s top layer. Keep the
postcard visible without a dimmer. Hold a transparent pointer target
behind the menu until dismissal finishes. A tap over an underlying
command dismisses the menu once. Require another tap to run that command.

Within the menu, keep the [layer name and preview](glass-proportions.md#layer-menu-fit)
above the scrolling list of actions. Give the list its own scroll area
and contain travel at both ends. Moving through commands leaves the
underlying inspector in place. If the source row scrolls out of reach,
dismiss the menu and focus More without scrolling the row back.

### Sampling an image

Open [Sample image](glass-web.md#choosing-a-colour) over the inspector.
Put the whole picture below the command bar so every edge is available.
Read the unfiltered source at its original resolution. Translate the
pointer through the displayed image bounds and clamp to the last
pixel on each axis. Keep this coordinate through rotation.

The target and magnifier ignore pointer input. The study magnifies
11 × 11 source pixels without smoothing. When the neighbourhood crosses
an image edge, leave the missing cells blank. Keep the selected pixel
in the centre square. Move the magnifier below the point when it would
cross the top edge. Preserve the clear gap around the point.

Escape during contact restores the previous point. Escape again closes
the sampler and returns focus to Sample image. An uncommitted sample
never changes the editable hex value or history.

## When layers change

- **Hints.** Attach one visible [hint](glass-web.md#hints-for-icon-buttons)
  to its trigger with `aria-describedby` and give the text `role="tooltip"`.
  Keep existing descriptions intact. The hint never takes focus. Escape
  removes the hint and its association, leaving focus on the trigger.
  Opening a menu cancels any pending hint and clears a visible one before
  focus enters the menu. Returning focus from that menu leaves the hint closed.
- **Opening.** Close unrelated hints, menus and drag previews first. Make
  the modal visible before autofocus. Give its safe starting control focus,
  contain Tab, Shift+Tab and scroll, and make underlying tasks inert. A non-modal
  popup uses its own keyboard pattern without trapping the page.
- **Escape.** Give composition, an active gesture or a field correction
  first use of the key. Ignore handled events, composition events
  (`isComposing` or legacy key code 229) and repeats at every enclosing
  layer. One press dismisses at most the deepest eligible surface, even
  if focus moves to the parent before keyup.
- **Outside taps.** When a tap dismisses a picker, consume the whole
  gesture through release and click, even if the picker has already
  unmounted. Tapping over Export closes the list. A second tap opens
  Export. An explicit command **in** the list may open its destination
  directly. A protected modal may refuse dismissal and still blocks input.
- **Inside a picker.** Keep [the moving highlight](glass-motion.md#sliding-through-a-picker)
  below the labels and check. When a choice closes the list on release,
  prevent the browser's follow-up click from activating a newly exposed
  button or taking focus from the trigger.
- **Leaving.** Make outgoing controls inert immediately. Keep the barrier
  until exit finishes or settles. Ignore repeated closes. Restore focus to
  the trigger or a persistent equivalent. For a replacement, release the
  old focus trap and transfer directly to the new surface. Use the same
  sequence with [motion reduced](glass-motion.md#opening-and-interruption).
- **Confirming.** Keep the parent mounted and inactive. Cancel restores
  the invoking control, scroll position and draft. Explicit discard closes
  both surfaces and returns to the original trigger. Replace a step inside
  the active task if a third blocking decision would be needed.
- **Blocking work.** During a blocking load or failure, replace the affected
  view or open an accessible modal. Give the status or recovery action
  focus. Disable access to covered controls by pointer, keyboard and
  shortcut until the view returns. An alert alone only announces the error.
- **Reporting.** Keep field errors and non-blocking progress inside the
  active surface. Check the footprint of a notice when it arrives. Move it
  clear of actions or defer it. Recheck when the keyboard or a dock moves.

### While a task is running

Use the smallest surface that owns the work. A failed image load can
block the whole editor. A failed export still has a usable dialog. Keep
the [recovery action](glass-web.md#recovering-an-export) there.

In [File intake](glass-web.md#replacing-an-image), the whole panel owns
the drop. Crossing its thumbnail, divider or buttons keeps the same
highlight. A drop outside the panel leaves the guide in place. While
Preview is open, ignore background drops and pastes. Escape closes
Preview first. During a read, Escape stops that attempt and leaves
the accepted file alone. A separate Escape can return to the guide.

- **Input.** Suspend only controls that would invalidate the result.
  Leave the busy action focusable, block repeat activations and announce
  the phase outside the busy subtree. If the command changes between
  press and release, discard that activation.
- **Cancellation.** Stop returns to the current settings. An explicit Close
  leaves the task. Both invalidate the request immediately. Reopening the
  same dialog creates a new owner even when all values are identical.
- **Completion.** Accept a result only from the current request. An older
  result cannot download a file, show an error, move focus, unlock a newer
  request or dismiss its dialog.

## Across layouts

| Available space             | Composition to review                                                                                                                                                                                                       |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Phone and narrow split view | Below 768px use a compact working panel. Keep the tool selector and completion actions outside its scroller. At 640px and below use a bottom sheet for a modal. A working panel that leaves the preview live gets no scrim. |
| Short landscape             | At least 536px wide and under 500px high, slide the working panel in from the side. Keep Export reachable and reserve a full 44px scrolling row. Sheet placement still follows width.                                       |
| Tablet and split view       | At 768px restore side controls as space permits. Test an open picker through 641→640px and back. Retain its active option, selected value and draft. Keep the writing preview’s own scroll position.                        |
| Laptop and desktop          | At 1024px restore full rails. At 1280px expand page composition. Keep anchored menus clear of the inspector and dialog footer when the window gets shorter. Check touch on wide screens too.                                |

Measure the [visible viewport](contract.md#6-responsive-and-accessibility-contract)
with keyboard and safe areas. Account for each inset once. Flip or shift
a popup before scrolling its contents. Allow 8px from its anchor and 16px
from viewport edges. Reposition on scroll, rotation, zoom and resize. If
the anchor leaves view, dismiss safely or transfer to a sheet that preserves
the choice. Keep a focused field and its correction clear of pinned actions.
For a non-modal chooser beside a live preview, reserve space for zoom and
completion controls when choosing the side to open. Restore the entire
hit area as soon as the chooser closes.

## Component ownership

Use these defaults with the [component map](glass-web.md#component-map).
A control follows its container when it moves from a page to a dialog.

| Component                        | Usual owner           | Overlap to check                                                                                            |
| -------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------- |
| Buttons / icon actions           | Current surface       | A busy indicator stays inside the face. An action below a closing surface cannot receive its dismissal tap. |
| Text / multiline fields          | Form or inspector     | Keep help and errors in flow. Reveal the caret above the keyboard.                                          |
| Select                           | Field                 | Anchor the list in the field’s active surface. A tap over an exposed footer dismisses only the list.        |
| Checkbox / radio                 | Form or list row      | Keep the check or dot inside its mark. Preserve a separate link target.                                     |
| Segmented choices                | Group                 | Paint the selection under its label. The focused option can differ from the selected one.                   |
| Switch                           | Setting               | Keep the moving thumb inside the track and the focus ring outside it.                                       |
| Slider / numeric entry           | Setting               | Keep the thumb above the fill. Release capture on interruption.                                             |
| Navigation / tool rail           | Site or editor        | Keep the active mark in the rail. Transfer focus when the rail becomes a dock.                              |
| Dialog / sheet                   | Modal viewport        | Keep the header and footer outside the scroller. Only the active modal accepts input.                       |
| Popover / context menu / tooltip | Active trigger        | Show a submenu above its menu. A hint takes no focus and yields to an action.                               |
| Notices / toast / progress       | Task or notice region | A global notice waits below a modal. Show a task failure next to its recovery action.                       |
| Lists / layers / history         | Collection            | Keep selection under text, row actions above it and drag copies clear of drop targets.                      |
| Upload / drop zone               | Receiving surface     | Show feedback inside the active drop target. Suppress page drops during a modal.                            |
| Rich writing                     | Editor                | Keep formatting near the selection. Preserve the range when a chooser opens.                                |
| Signature / drawing              | Drawing stage         | Keep the stroke under the cursor. Cancel a live gesture before showing a prompt.                            |
| Colour / curves / levels         | Plot or picker        | Handles win over the plot. A sampling loupe ignores pointer input.                                          |
| Canvas / document chrome         | Workspace             | Guides follow document zoom. Tool targets retain their screen size.                                         |
| Search / template / icon library | Search surface        | Keep results beneath the search command. Mount a detail review above the library it suspends.               |
| AI / privacy / recovery          | Task or recovery view | Bring consent above the requesting task. Keep download progress local.                                      |
| PWA / install / update           | Notice region         | Keep Defer reachable. Hand off to a confirmation before any destructive reload.                             |
| Landing / reading / footer       | Page                  | Keep artwork behind the app preview. Keep Menu in flow and let focused Skip clear navigation.               |

## Product checks

Start with the [observed gaps and reproduction steps](glass-layer-audit.md#where-the-order-breaks)
for the [pinned web sources](glass-coverage.md#product-variants).
Also exercise these cases before adoption.

- **CloakIMG.** Open a select inside the [Base UI frame][img]. Check that
  its portal follows the dialog through a sheet transition. Cancel without
  affecting the image preview.
- **CloakPDF.** Its [focus stack][pdf] suspends body popups and orders
  complete modal roots. The [touch drag copy][drag] currently uses the
  recovery level. Interrupt page reorder with a blocking state and verify
  the copy disappears. Keep the preview local in the refresh.
- **CloakResume.** The [colour chooser][colour] can be a non-modal popup
  or a modal reached from the compact toolbar. Its [compact scrim][style]
  uses the popover level minus one. Treat the blocking version as a modal
  pair and the anchored version as a popup in the refresh.
- **Cloakyard, Drop, Roll and Tools.** Tab from Skip to content through
  navigation and the compact disclosure. Confirm that artwork and replay
  controls never cover links. Opening a menu must leave the page usable
  again on dismissal.

[Run the study checks](glass-motion.md#verification) and see the
[recorded scope](../../docs/air/validation.md#air-glass-layer-review).
Product interaction and physical device checks remain separate.

[img]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/components/ModalFrame.tsx
[pdf]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/utils/useFocusTrap.ts
[drag]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/styles/air-entry.css#L1086-L1088
[colour]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/ColorPickerPopover.tsx
[style]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/styles/air-editor.css#L762-L767
