# Air Glass across the web apps

[Web direction](glass-web.md) · [Component checks](glass-coverage.md) · [Motion](glass-motion.md) · [Review evidence](#review-evidence)

**Follow the work through a change of state.** An empty crop tool, an
unfinished crop and a crop being exported can use the same controls. The
action, the next focus target and the information that must stay visible
differ. Use this ledger with the [21 component families](glass-web.md#component-map)
and [illustrated states](glass-states.md#component-guide).

[Image tools](#cloakimg) · [PDF tools and utilities](#cloakpdf) · [Writing and templates](#cloakresume) · [Sites](#sites-and-recovery) · [Shared interruptions](#shared-interruptions)

Each row names a view and a case to exercise before adopting the design.
The [evidence](#review-evidence) distinguishes opening a view from completing
its workflow. The current Air implementation still governs how work is saved.

## How to read a control

| Situation                     | Visible treatment                                                                                                              | What must survive                                                                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Looking, sampling or reading  | Trailing Close or leading Back. Give a separate command its own verb, such as Copy.                                            | Page, zoom, reading position and current object. Closing a sample makes no edit.                                                         |
| Pending change                | Keep the existing completion actions together. In compact editors put Cancel × before the title and Apply ✓ after it.          | Preserve the checkpoint through nested choices. Disable an unready action with an explanation. A failed apply leaves the edit available. |
| Immediate change or autosave  | Name the result of each command. Use Close for the panel. Show save state separately.                                          | Closing the panel leaves the work intact. Undo belongs to the change it reverses.                                                        |
| Reversible preview            | Use a persistent selection mark and a separate transient highlight. Keep the original comparison visible while held.           | Release, pointer cancellation, focus loss and a second contact must have defined results. Restore the previous preview on interruption.  |
| Consequential operation       | Put the scope, affected count, consequence and final verb on a solid surface.                                                  | Retain the source on failure. Distinguish a pending mark, an applied change and a checked output.                                        |
| System or third-party control | Style the surrounding label, trigger, explanation and return focus. Leave platform pickers and native prompts to the platform. | Cancelled selection, permission denial and return to the invoking field.                                                                 |

### When controls compete for space

- **A row that scrolls.** Test the first, middle and last item with keyboard,
  touch and a fine pointer. Bring a newly selected chip and its complete
  focus outline into view. At rest leave a whole label at the edge or
  provide an explicit way to see more. Keep the scroll cue separate from
  the selection mark. Never fade a label to suggest more content.
- **A row that changes height.** Load the longest name, error or translation
  while pressing its neighbour. Keep the pressed action under the pointer
  until release. Keep text and copy actions selectable when a row expands.
- **A panel beside the work.** On a tablet the tool picker can be compact
  while the controls still occupy a side panel. Choose each from the space
  it has. Leave one reachable completion action per operation. Use the
  [target sizes](glass-web.md#shared-measurements) for the input device.
- **A layer above another layer.** Check the [product examples](glass-layers.md#product-checks)
  against the [shared order](glass-layers.md#back-to-front). Keep one keyboard owner. If a command
  opens a replacement surface, finish the handoff before restoring focus.
  On dismissal return to the invoking control, or its persistent equivalent
  when a layout change removed it.

## CloakIMG

[Product requirements](products/cloakimg.md) · [Tool registry][image-tools]

Start from Browse, paste, drop or a recent item. Try a bad replacement and
a cancelled recovery with an image already open. Keep file identity, dimensions,
the recovery choice and the previous work clear. Open File information from
the filename and from More. Keep the metadata and privacy audit readable
without changing the composite. Distinguish an immediate Strip GPS command
from the choices that affect the next export.

| Image tool      | Control to examine                                    | Scenario and expected result                                                                                                                                                                                      |
| --------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Move            | Selection handles, layer list                         | Start empty. Select, hide and reorder overlapping layers. Keep the active layer distinct from hover and return focus after deletion.                                                                              |
| Tap to fix      | Object target and suggested actions                   | Try no match, an ambiguous target and a failed action. Keep the target identifiable through retry and clear stale suggestions after changing images.                                                              |
| Crop & rotate   | Ratio, handles and rotation                           | Change ratio near an edge, rotate and cancel. Keep opposite corners, dimensions and the restored image aligned.                                                                                                   |
| Perspective     | Four points and guides                                | Cross or collapse two corners. Explain why Apply is blocked and keep the last usable geometry.                                                                                                                    |
| Adjust          | Group picker, parameter strip, exact values and curve | Select the last parameter on a phone. Move through zero, change group and return. A curve point can be selected and adjusted without relying on colour or precise dragging.                                       |
| Time of day     | Graduated slider                                      | Cross a time boundary in both directions. Keep the sky scale untouched and announce time in the displayed unit.                                                                                                   |
| Relight         | Model choice and light position                       | Decline the download, then return. Keep the selected model size, estimated cost and retry clear. Once enabled, dragging the sun must leave the aim point visible.                                                 |
| Filters         | Thumbnail, intensity and grain                        | Preview near the end of a long strip. Cancel while the preview is rendering. A late result cannot replace the current image.                                                                                      |
| Levels          | Five sliders and exact values                         | Approach the black and white limits. Keep input, midtone and output labels distinct and offer direct entry without dragging.                                                                                      |
| Selective color | Channel chips and signed sliders                      | Change channel and scope independently. Preserve each channel’s values and label the selected colour without relying on its hue.                                                                                  |
| Spot heal       | Brush radius and pointer                              | Place a small repair near a corner. Distinguish brush preview from applied pixels and undo only the intended repair.                                                                                              |
| Portrait blur   | Subject mask and strength                             | Decline consent, then try an ambiguous subject. Keep the protected subject and unavailable controls clear while detection runs.                                                                                   |
| Remove BG       | Mask, edge preview and transparency                   | Cancel a mask request. Check fine edges on light, dark and transparent backgrounds. Never tint the alpha grid.                                                                                                    |
| Redact          | Brush, person and face detection                      | Compare no faces, several faces and overlapping manual regions at high zoom. Cancel and verify the previous state. Explain what the exported pixels contain. Keep privacy warnings separate from decorative blur. |
| Text            | Font, alignment and inline editing                    | Compose and wrap text while changing format. Preserve caret, selection and the actual type on the image.                                                                                                          |
| Shapes          | Shape, fill and stroke                                | Combine transparent fill with a hairline stroke. Keep the drawn object distinct from selection handles.                                                                                                           |
| Draw            | Brush and colour                                      | Leave the canvas during a stroke and interrupt with another pointer. End the gesture cleanly and keep Undo scoped to the stroke.                                                                                  |
| Emoji           | Categories, grid and paste                            | Test a multi-codepoint emoji, keyboard choice and a missing glyph. Keep the selected glyph legible without a tint.                                                                                                |
| Watermark       | Text, image, position and opacity                     | Switch between text and logo. Check a long mark at low opacity near an edge. Keep the chosen anchor visible.                                                                                                      |
| Pen             | Anchor points and path                                | Resume an open path, adjust a tangent and cancel. Distinguish the current point from the finished stroke.                                                                                                         |
| Place image     | File picker, transforms and layers                    | Cancel a replacement and try a transparent overlay. Keep the prior layer, stacking order and bounds.                                                                                                              |
| Color picker    | Sample point, readout and copy                        | Sample near the inspector. Match the underlying pixel and keep the value selectable if clipboard access fails.                                                                                                    |
| Resize          | Linked dimensions and units                           | Toggle aspect lock with one incomplete field. Keep the other dimension stable and show the resulting output size before commit.                                                                                   |
| ID photo sheet  | Crop guide, physical size and print sheet             | Switch paper and size, then close. Check the separate print or PDF output without changing image history.                                                                                                         |
| Frame           | Style and inset                                       | Compare the film strip, letterbox and metadata styles on a narrow source. The frame belongs to the output. Keep the UI rim off it.                                                                                |
| Border          | Thickness, aspect and colour                          | Switch to a larger canvas. Keep existing layers anchored and avoid an extra line at the canvas edge.                                                                                                              |

**Across tools.** Compare the Whole, Subject and Background scopes with
permission pending, processing, unavailable and ready. Keep gated controls
out of the focus order. Check Undo, Redo, history thumbnails, held comparison,
layer filters and zoom after a tool change. Preserve the product’s distinction
between a preview that commits on leaving and an explicit operation. Reopening
an old panel must never apply a second change.

**Batch.** Start empty, add duplicate names and a rejected file, then change
the order of Resize, Adjust, Filter, Strip metadata and Convert. Offer move
commands alongside drag. Keep expansion, step removal and file removal
distinct. After partial failure, identify each output, retryable file and
available individual or archive download.

**Export.** Check JPG, PNG, WebP, AVIF and HEIC. Compare transparency,
background fill, linked dimensions, file size and encoder availability.
Test GPS, camera and timestamp removal separately from ICC preservation.
Try Copy with clipboard access denied and an interrupted local encode. Invalidate a
stale estimate after a format change. Leave the draft intact on failure and
check the decoded result separately from the preview.

## CloakPDF

[Product requirements](products/cloakpdf.md) · [Editor tools][pdf-tools] · [Search actions][pdf-actions] · [Standalone utilities][pdf-utilities]

Open from Browse and the toolkit search. Test an encrypted document, corrupted
input, an interrupted draft and a valid replacement. Move from the overview to
one page and back. Retain the selected pages, current page, zoom and working
document. Keep the thumbnail selection distinct from the page in view.

**Completion follows the edit.** An inspection tool can show Close when
no operation is pending. When a pending operation exists, expose Apply
and its readiness. Offer Cancel only when the tool can restore a checkpoint.
Keep Back to tools distinct from both. A visible mark should never suggest
that the document has already been rewritten or saved.

| PDF tool               | Control to examine                     | Scenario and expected result                                                                                                                                                     |
| ---------------------- | -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Annotate               | Ink, highlight, text, shapes and links | Edit overlapping marks, then switch modes. Preserve the active mark, text composition, handles and the tool’s cancellation checkpoint.                                           |
| Signature              | Draw, choose and place                 | Clear and redraw, import transparent ink and adjust its bounds. Distinguish visible ink from certificate signing.                                                                |
| Fill form              | Text, choice and check fields          | Try a required empty field and a long option. Associate each error with the matching widget on its page.                                                                         |
| Select text            | Text regions and copy                  | Try selectable text, a scanned page and an interrupted recognition pass. Preserve reading order and provide a recovery path when copying fails.                                  |
| Auto-fill              | Detection, saved profile and answers   | Review incomplete matches and jump to a field on another page. Make the actual count and application step explicit.                                                              |
| Organize               | Page selection and drag overlay        | Reorder a mixed selection by touch and by commands. Check rotation, deletion, undo and the last remaining page.                                                                  |
| Redact                 | Detected matches and manual boxes      | Inspect a detected item, resize a region and leave a mark pending. Make the permanent step and final verification explicit. A dark rectangle alone proves nothing about removal. |
| Find & Act             | Search tokens and grouped matches      | Remove a repeated term and change the selected matches. Keep each page count, proposed action and no-result state accurate.                                                      |
| Scrub                  | Removal choices and summary            | Review partial selection and an item that cannot be removed. Keep exclusions, warnings and final outcome visible.                                                                |
| Metadata               | Fields, dates and time                 | Open Technical properties, change month and year, inspect a disabled future day and cancel. Distinguish Created from Modified and preserve local time.                           |
| Crop                   | Page range and handles                 | Compare rotated and differently sized pages. Identify the scope and avoid implying that cropping securely removes content.                                                       |
| Trim headers & footers | Detection and region preview           | Test pages without a repeat and an exceptional first page. Keep the proposed area and reviewed page set visible.                                                                 |
| Erase                  | Area and repair preview                | Interrupt processing or change page. Reject a stale result. Distinguish visual repair from secure redaction.                                                                     |
| OCR                    | Language, progress and word review     | Fail a language download, retry and correct a low-confidence word. Keep text associated with its location and page.                                                              |
| N-up                   | Arrangement and sheet preview          | Use an incomplete final sheet and reverse orientation. Make sheet order and blank cells unambiguous.                                                                             |
| Stamp                  | Content and placement                  | Repeat a rotated translucent stamp across mixed page sizes. Keep bounds and opacity true to output.                                                                              |
| Page numbers           | Start value, range and position        | Skip a cover and cross a digit boundary. Verify the first and last printed numbers and placement.                                                                                |
| Header & footer        | Text fields and tokens                 | Mix literal text and inserted tokens. Preview long expanded text and surface clipping in the affected region.                                                                    |
| Bates                  | Prefix, padding and sequence           | Cross a padding boundary with a long prefix. Check the exact first and last identifiers without truncation.                                                                      |
| QR / barcode           | Encoding, validation and placement     | Enter unsupported text, change symbology and rescale. Keep the code and its clear area free of UI effects. Check the exported code independently.                                |
| Bookmarks              | Destination and order                  | Rename a long entry and change its target. Keep row focus, destination page and document order distinct.                                                                         |
| Attach                 | File list and removal                  | Add duplicate names and remove one file. Confirm the affected attachment and preserve unrelated entries.                                                                         |

### Actions inside a PDF tool

Search exposes three more entry points. Test them through the compact picker
and desktop palette. Searching again from the same tool must retain the original
Cancel checkpoint.

For **Capture a table**, try the proposed [display width controls](glass-web.md#resizing-table-columns)
after a correction. Compare copied text before and after the resize.
Keep **Adjust columns** separate. That command changes the extraction
boundaries across pages. Resetting display widths must preserve those
boundaries and every correction.

| PDF search action | Control to examine                     | Scenario and expected result                                                                                                                                        |
| ----------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Capture a table   | Region, editable grid and continuation | Edit a cell, move across row boundaries and continue on another page. Keep focus and headers aligned during horizontal scroll. Preserve empty cells in copied data. |
| Copy a figure     | Region, preview and clipboard          | Resize at high zoom and deny clipboard access. Keep a usable region and the available file fallback.                                                                |
| Link to a detail  | Reference, destination and preview     | Place a source, change pages and cancel the destination. Keep the two steps distinct and check the link in the finished PDF.                                        |

### Outside the PDF editor

| PDF utility       | Control to examine                                 | Scenario and expected result                                                                                                                                         |
| ----------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Merge PDFs        | Multi-file queue and scan order                    | Reorder by name or hand, reverse a stack and check odd page counts. Show the actual output order before merging.                                                     |
| Images to PDF     | Image queue, orientation and fit                   | Mix portrait, landscape and unsupported files. Keep accepted items and the chosen page layout on retry.                                                              |
| Extract images    | Result thumbnails and downloads                    | Compare no images, one and many. Keep original dimensions, individual downloads and archive progress readable.                                                       |
| PDF password      | Add or remove, reveal and permissions              | Handle a wrong password and conflicting permissions. Keep secrets out of notices and preserve the intended operation after retry.                                    |
| Compare PDFs      | Paired inputs, navigation and difference view      | Replace one side, compare unequal page counts and switch comparison mode. Keep source labels and page indices visible.                                               |
| Digital signature | Certificate, password and result                   | Cancel certificate selection and handle a failed signing operation. Distinguish signing from verified trust.                                                         |
| Ask your PDF      | Model choice, indexing, conversation and citations | Decline a model, interrupt generation and try an unsupported answer. Keep earlier messages selectable and respect a reader who scrolled away from the latest answer. |

**Export.** Switch between `PDF`, `Images`, `Contact sheet`, `Split pages (.zip)`,
`Text (.txt)` and `Markdown (.md)`. Keep focus on the chosen format while the
available settings change. Compare the PDF switches for compression, grayscale,
flattening, repair and metadata removal. Show any unapplied edits before output.
Reopen final preview after changing a page. Keep the preview tied
to the current document revision. Test a failed render, cancellation and
retry. Check actual page count, text, redactions, links and attachments in
the output where applicable.

## CloakResume

[Product requirements](products/cloakresume.md) · [Sections][resume-sections] · [Template catalogue][resume-templates]

Start blank and resume an existing draft. Open Local drafts, make an
application copy, compare proposed fact corrections and cancel removal.
Test a missing, invalid or newer backup before replacing a populated draft.
Distinguish local autosave, explicit backup and downloaded output. On a phone,
Close returns to the section picker with the work saved.

| Résumé section    | Control to examine                                 | Scenario and expected result                                                                                                                                    |
| ----------------- | -------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profile           | Photo, name, headline and rich summary             | Reject an oversized image. Compose a multiline headline and paste formatted text. Keep the insertion point visible when a shortcut or formatting scope changes. |
| Contact           | Contact kind and linked value                      | Change type with an incomplete URL. Associate guidance with the correct entry, including after reorder.                                                         |
| Experience        | Repeatable role, date range and bullets            | Copy a role, toggle Current job and edit a bullet. Keep dates, active formatting and deletion attached to the intended entry.                                   |
| Skills            | Group name, optional icon and comma-separated list | Filter to zero icons, clear and select one. Wrap a long list without covering the removal action.                                                               |
| Projects          | Link, role, stack and bullets                      | Correct a broken link and duplicate an entry. Preserve the original’s link and selection.                                                                       |
| Education         | Degree, school, dates and optional detail          | Clear an end date and enter a long school name. Check pagination and the printed date range.                                                                    |
| Certifications    | Issuer, year and verification link                 | Paste a long URL. Keep the full target editable and the verification link intact in supported outputs.                                                          |
| Awards            | Year and optional detail                           | Compare a short award and a multiline one. Keep entry controls attached when the preview repaginates.                                                           |
| Languages         | Name and proficiency                               | Reorder two similarly named entries. Preserve the pairing and the identity of the focused row.                                                                  |
| Interests & tools | Separate headings and comma-separated fields       | Rename one heading and clear the other group. Keep their values and empty states independent.                                                                   |
| Quick stats       | Value, label and extras                            | Enter a long value with a unit. Keep the pair together and distinguish it from the secondary list.                                                              |
| Custom            | Repeatable sections and headers                    | Add a bullet, rename and remove a section. Restore focus to the adjacent entry or Add when the last one leaves.                                                 |
| Job description   | Target text and keyword comparison                 | Paste, replace and clear the target. Refresh counts and the no-target prompt without adding private job text to the résumé.                                     |

**Writing controls.** Compare the month and year popover with a year-only
value and Present. Keep existing free-form dates intact. Use the toolbar
over a mixed selection, move focus into a link field and back, and verify
that formatting stays scoped to the intended selection. Try Primary colour,
paper size and zoom from the toolbar and the compact Actions menu.

**Template gallery.** Search by name, clear a no-match search
and return to the selected card. Keep one accessible button per card. The
badge, selected mark and focus ring have separate meanings. The miniature
paper stays inert. Check the same long draft on A4 and Letter, with alternate
accent colours, at fit and enlarged zoom. Inspect page breaks and printed
links for each design in the [catalogue][resume-templates].

The reviewed choices are `Classic Sidebar`, `Classic Impact`, `Ledger`,
`Executive Serif`, `Monograph`, `ATS Professional`, `ATS Plain`,
`Modern Minimal`, `Aurora`, `Prism`, `Horizon`, `Minimalist`,
`Compact Timeline`, `Typographic`, `Bauhaus`, `Gradient Header` and
`Academic CV`.

**Review.** Check `Overview`, `Job match`, `Insights` and `Parse`. Move between
tabs with the keyboard. Keep the active tab in view while counts change.
Distinguish an unavailable writing score from zero. Test a supported and
unsupported language, failed engine load, a retry, an empty report and
a corrected issue. A score ring is static information with a text equivalent.

**Export.** Check Page fit, PDF settings, zoomed page preview, the output
report, compact copy and anonymous export. Return from a child dialog to the
original settings. Change the draft after a check and invalidate the earlier
result. Never imply that the original has been anonymised. Check selectable
text, links, page count and the downloaded file separately.

## Sites and recovery

Compare the [seven current openings and proposed layouts](glass-landing.md).
Follow the artwork into each chapter, reverse and jump directly to the
last action. Preserve any field value, sample selection and release
details while the artwork settles.

Use the same controls for common tasks across all seven public sites.
Review Home, Privacy and the missing-page route on each. Test a working
anchor, a deep link, return navigation and a page with scripts unavailable.
Verify that the return link works even from a nested path on the real host.
Keep notices and navigation readable with artwork paused or missing.

Start at the [Cloakyard directory](glass-web.md#finding-an-app).
Choose a browser app and follow its link to the app’s existing starting
task. For PDF, Resume and IMG preserve the choice to start with a file,
a résumé or a sample where offered. A directory visit grants no file
access. A Mac link leads to the product site. Match its system
requirements and release label before offering a download. Never start
one from the directory. Keep KERR’s exploration link separate.

| Site                                   | View or control                            | Scenario and expected result                                                                                                                                                                           |
| -------------------------------------- | ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Cloakyard](products/cloakyard.md)     | Directory, principles and exploration      | Follow skip navigation and select another principle during a scroll. Its pressed state, description and illustration must agree. Keep product, source and KERR destinations distinct.                  |
| [CloakIMG](products/cloakimg.md)       | Start, recent work and file intake         | Start with no saved work, recover an image and return after a rejected replacement. Keep Browse and Paste available when drag is unavailable.                                                          |
| [CloakPDF](products/cloakpdf.md)       | Drop area, toolkit, search and suggestions | Test no results, clear, an editor tool and a standalone utility. Keep the result count, destination and selected file consistent.                                                                      |
| [CloakResume](products/cloakresume.md) | Start, saved work, templates and backup    | Distinguish a fresh start from Resume editing and Open backup. Preserve the local draft if reading the selected file fails.                                                                            |
| [CloakDrop](products/cloakdrop.md)     | Receipt, provenance and download           | Open Compare sample checksums. Let both complete digests wrap and remain selectable. A sample receipt must never look like verification of a visitor’s download. Preserve release and signing caveats. |
| [CloakRoll](products/cloakroll.md)     | Filmstrip, Live Photo example and release  | Advance Next frame through all three positions by keyboard. Announce the frame number and scene once. Keep the still visible without scripts and distinguish manual advance from artwork replay.       |
| [CloakTools](products/cloaktools.md)   | Work tray, examples and sample rule        | Expand Inspect the sample rule. Keep the host and destination selectable and clearly illustrative. The folded samples and three action drawings remain artwork.                                        |
| CloakTools                             | Install, Support, Source and License       | Open the contents disclosure and follow a long section link. Retain the anchor and focus through reflow. Preserve the exact installation command, source links, support destination and licence text.  |

## Moving items

The [Layers example](glass-motion.md#following-an-item-through-an-edit)
shows how to follow an item through a move, removal and Undo. Check the
same interaction with the original app’s controls and data before adoption.

Try holding an action while its list changes. Sort a table, filter a
result or reorder a layer from the keyboard. Even if the browser reuses
the same visible slot, a release must never act on a different item.
Check [selection, the grip and the eye](glass-web.md#layer-rows) separately.

- **CloakIMG.** In Move, hide a layer and reorder two overlapping objects.
  [Drag an unselected layer](glass-motion.md#dragging-a-layer) through a
  scroll boundary. Cancel and check the original order, selection and
  scroll position. Repeat with Raise and Lower in the complete list.
  Open [commands on an unselected layer](glass-web.md#layer-commands)
  and check the name and preview. Compare More on the selected layer.
  At [200% text](glass-proportions.md#layer-menu-fit), move focus to
  Remove in a split window. Verify that the name remains visible and
  scrolling the command list leaves the artwork and inspector still.
  Preserve object identity through the change. An eye stroke belongs to
  the list. It must never fade pixels into the exported image.
- **CloakPDF.** In Organize, move adjacent pages with a command. Keep a
  dragged group attached to the pointer. Settle immediately across rows.
  Preserve staged order, page selection, rotation and last-page protection.
  Apply remains the commit point for the document.
- **CloakResume.** Move two similar entries using the named controls.
  Follow the same entry and keep its fields, errors and draft together.
  Avoid moving an active caret. Keep existing removal safeguards intact.

## Shared interruptions

Use this table across every applicable row. Run the [interaction](glass-web.md#interaction-rules),
[device](glass-web.md#device-and-accessibility-checks) and
[motion](glass-motion.md#component-review) checks on the control in its real container.

**Keep the meaning of the original control.** An editable search with
suggestions keeps focus in its input. A command executes once and a
listbox keeps its committed check separate from the active option. A
disclosure expands in place. A tab selects a panel. A formatting button
can be pressed independently of its neighbours. Move the focus outline
with the actual focus owner in each case.

**Separate reading from interaction.** Pair each group with a persistent
name. Preserve table headers, read-only outputs, code, keyboard hints and
units at larger text sizes. Keep status announcements brief. Reserve an
interrupting alert for a failure that needs attention, and append new
conversation entries without reading the entire log again.

| Trigger                | Verify before, during and after                                                                                                                                                                                                                   |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Input changes          | Compare mouse, touch, stylus where supported, keyboard, assistive input and composition. Exercise the same result without drag, precise targeting, hover or colour alone.                                                                         |
| Loading or failure     | Try empty, first use, slow, interrupted, stale, failed, partial, retry and complete. Keep the old usable result identifiable. Use measured progress only when a total exists.                                                                     |
| Leaving a surface      | Check Back, Escape, outside press, Close, Cancel, Apply, reset, undo and reload where offered. One gesture performs one action. Keep the draft, checkpoint and focus owner correct.                                                               |
| Privacy or permissions | Decline paste, file access and optional model downloads. Check storage unavailable or full, offline start and a later reconnect. Keep names, local data, the download cost and retry policy accurate.                                             |
| Editor update          | For IMG, PDF and Resume, defer an update during an edit or export. Check offline readiness, failed update and explicit restart. Keep save and recovery available before reload. Leave system installation prompts native.                         |
| Layout changes         | Rotate a phone, use split view, open a keyboard and change pointer type. Check safe insets, 200% text, longer translations, fallback fonts and writing direction. Keep focused controls reachable without page-level horizontal scroll.           |
| Display changes        | Compare light, dark, system changes, increased contrast, forced colours, reduced transparency and reduced motion. Try white, black and textured content. Focus, error, selection, progress and disabled state must survive loss of glass effects. |
| Output changes         | Alter the source while a preview is pending. Ignore obsolete results. Check the real file and restore the source after a failed export. Exclude UI tints, handles, masks used only for editing, and sample marks from the output.                 |

## Review evidence

Review 18 revisited every view below for [layer order and focus](glass-layer-audit.md).
Use the [per-view counts](../../docs/air/evidence/air-glass/layer-checks.csv)
alongside the separate tests for changes of state.

Review 16 used the seven [pinned revisions](glass-coverage.md#product-variants).
The [view list](../../docs/air/evidence/air-glass/views.json) records each entry
once, including the secondary actions that reuse another tool. Each row below
includes Home, Privacy and 404. Each view was opened or brought into view in
Chromium at **390×844 and 768×1024 with touch** and **1280×720 and 1440×900
with a fine pointer**, each in light and dark at 100% text with reduced motion.

| Product     | Views | Additional views and states checked                                                                          |
| ----------- | ----- | ------------------------------------------------------------------------------------------------------------ |
| Cloakyard   | 4     | Change of principle.                                                                                         |
| CloakDrop   | 4     | Open sample checksum comparison.                                                                             |
| CloakRoll   | 4     | Manual frame advance.                                                                                        |
| CloakTools  | 8     | Sample rule, Install, Support, Source and License.                                                           |
| CloakIMG    | 35    | Editor, 26 tools, two consent prompts, File information, batch and export.                                   |
| CloakPDF    | 44    | Editor, 22 tools, three search actions, seven utilities, export, six format states and rendered PDF preview. |
| CloakResume | 42    | Editor, 13 sections, local drafts, template library, 17 cards, review, four review tabs and export.          |

The 1,128 view and profile combinations had no page-level horizontal
overflow. This check permits intentional scrolling inside a control. At
390px the image editor’s Light parameters needed 457px in a 350px row.
The initial view cut through Whites. Focusing Blacks moved the row 107px
and clipped the beginning instead. See the [proposed compact group](glass-web.md#six-choices-on-a-phone).
The [editor comparison](../../docs/air/validation.md#air-glass-for-web--material-review)
also checked 312 default, hover and focus states against the current Air reference.

The builds used local assets, a synthetic four-page PDF, the supplied orange
photo and a sample résumé. The browser visits checked layout and selected
states in the current Air apps. They did not certify every interaction in
the scenarios above. Follow-up checks covered [desktop WebKit](../../docs/air/validation.md#air-glass-in-webkit)
and [installed Chromium updates](../../docs/air/validation.md#web-updates-and-sharing).
Device keyboards, screen readers, pen input, mobile installation, live model
downloads, permission and network failures still need product-specific checks.

Run `node scripts/check-air-glass.mjs` to compare the ledger with the recorded
views. For source review, put the seven pinned trees in one directory and run
`node scripts/check-air-glass.mjs --family /path/to/checkouts`. This compares
the names and IDs in eight registries, the inventory paths and the additional
web files. It does not run a browser. The inventory has 401 web entries.
Eight HTML entry pages and two CloakTools illustrations outside those lists
are tracked separately. A file may contain many controls or none.

[image-tools]: https://github.com/cloakyard/cloakimg/blob/090bd9795bec8a105dace86c1f040c7478296512/src/editor/tools.ts
[pdf-tools]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/tools.ts
[pdf-actions]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/tool-search.tsx
[pdf-utilities]: https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/config/tool-registry.ts
[resume-sections]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/SectionRail.tsx
[resume-templates]: https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/templates/index.ts
