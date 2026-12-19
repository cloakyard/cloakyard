# CloakPDF · Keep the page and its marks together

[All studies](../README.md) · [Current desktop](screens/current.jpg) · [Current phone](screens/current-phone.jpg) · [Plan for all 22 editor tools](tasks.md)

![Proposed CloakPDF with a fitted page, annotation palette and page navigation](screens/desktop.jpg)

**First review** — Draw with Pen. Switch to Redact and add a sample mark. Go to page two, open Grid, and return to page one. The pending count should follow the document. Open Export to see the distinction between a pending mark and a completed file. Undo the mark.

| Portrait tablet                                         | Phone · Annotate                                 | Phone · Pending                                     | Phone · Grid                                             |
| ------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------- | -------------------------------------------------------- |
| ![Page with a wide annotation tray](screens/tablet.jpg) | ![Compact annotation styles](screens/mobile.jpg) | ![Reviewable redaction preview](screens/redact.jpg) | ![Grid with selected page and warning](screens/grid.jpg) |

[Sidebar on hover](screens/hover.jpg) · [Short landscape](screens/landscape.jpg) · [Light appearance on a laptop](screens/alternate.jpg)

## Decisions from the existing editor

[EditorShell](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/EditorShell.tsx) combines a document viewer with a tool registry. [OverviewGrid](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/OverviewGrid.tsx) already gives users a page-level view. Make Page and Grid persistent destinations. Opening Grid should reveal the current page immediately. Changing tools should leave the page mounted. Preserve short names from the existing rail as accessible names, focus hints and full catalog entries.

The [current thresholds](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/breakpoints.ts) switch at 768 and 1024, with a short-window exception below 500 high and 1024 wide. Compare them against the [new height and width rules](../system.md) using both tall and wide pages. Zoom-to-fit uses the visible paper area remaining after controls.

| Space           | Reading and navigation                                                                       | Tools and actions                                                                                                        |
| --------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Wide            | File at leading edge, Page / Grid above paper, page number and zoom below.                   | One rail for tools. Right inspector for annotation mode, ink and size. Keep review and Export distinct.                  |
| Portrait tablet | Keep top tabs and leading icons. Fit the whole page above a tray.                            | Use separate columns for mark type and appearance. Reserve a full row for count and review.                              |
| Phone           | Move the page counter and arrows to the top. Keep Page / Grid and tool search at the bottom. | Give pen and highlighter named choices in a scrolling strip. Keep review above navigation. Leave focus mode for reading. |
| Short landscape | Page beside the inspector. Let Grid take the full width.                                     | Anchor the tool row to the current page region. Scroll long options within the inspector.                                |

## Flow to ship

1. **Open.** Start with one local PDF or choose a standalone task. Keep progress cancellable. A locked PDF gets a solid password prompt. A damaged or unsupported file gets a safe return to Open. Clear transient password data when dismissed.
2. **Navigate.** Store page ID, zoom, scroll anchor and per-page marks independently of the dock. Grid supports select, reorder, duplicate, rotate and delete. Use explicit keyboard movement as an alternative to drag. On removal choose the next surviving page and announce the change. Rebuild page labels after reordering.
3. **Annotate.** Leave [PdfStage](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/editor/PdfStage.tsx) responsible for PDF coordinates, text selection, form widgets, signature placement and pen input. Cancel an interrupted stroke before a layout switch. Retain placement and the current color through navigation. Fit and zoom must respect rotated pages.
4. **Protect.** Use only an abstract backdrop even before a mark exists. Keep a count with text across Page, Grid and review. Distinguish a mark, a decision to apply it, and verified removal. Keep affected pages available for inspection. Revoke previews and thumbnails on replacement. Fail closed if a protected export cannot complete.
5. **Save.** Return from settings to the initiating tool with its selection. Preserve a failed job for retry. Test the actual file by reopening it, checking text extraction, annotations, attachments, metadata, page boxes and rendered pixels. A black rectangle alone cannot establish removal.

## Keep seven standalone workflows independent

Use the [product registry](https://github.com/cloakyard/cloakpdf/blob/cc0fbca6b1346ef9d134461e4029c37670f44165/src/config/tool-registry.ts) for routing. Do not put these jobs in the two-tab editor dock. Keep their existing entry points and back paths.

| Task              | Glassloom layout                                     | Product release check                                           |
| ----------------- | ---------------------------------------------------- | --------------------------------------------------------------- |
| Merge             | Ordered file list with selection and progress        | Reorder by keyboard, mix page sizes and verify page order       |
| Images to PDF     | Thumbnail list, fit settings and paper preview       | Check orientation, margins and order                            |
| Extract images    | Selectable results and archive review                | Cancel, retry and verify selected files                         |
| PDF password      | Private solid form, visibility action and status     | Reject mismatch and reopen the result with the correct password |
| Compare PDFs      | Two synchronized panes or one labeled side at a time | Keep both page anchors when rotating the device                 |
| Digital signature | Separate identity, signing and verification steps    | Distinguish a placed drawing from certificate validation        |
| Ask your PDF      | Source-linked answers, loading, cancel and retry     | Handle unavailable models and return to the cited page          |

**Study boundary.** Two synthetic pages, a selection of SVG marks, Grid, zoom, history and pending review are interactive. The remaining tools are catalog entries. No real PDF is parsed, signed, sanitized or exported. The [task inventory](tasks.md) defines the required product checks.
