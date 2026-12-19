# CloakResume · Write on a quiet surface

[All studies](../README.md) · [Current desktop](screens/current.jpg) · [Current phone](screens/current-phone.jpg) · [Plan for all 13 sections](tasks.md)

![Proposed CloakResume with a solid form, icon navigation and independent print preview](screens/desktop.jpg)

**First review** — Type a name, change the template and paper size, and reduce the window to a tablet. Switch to Preview and back. Open Experience with search. Return to Profile and check that the name is still there. Add a job description and verify that it stays off the page.

| Portrait tablet                                         | Phone · Profile                               | Phone · Experience                                                   | Phone · Preview                                    |
| ------------------------------------------------------- | --------------------------------------------- | -------------------------------------------------------------------- | -------------------------------------------------- |
| ![Live page above the writing tray](screens/tablet.jpg) | ![Solid profile controls](screens/mobile.jpg) | ![Experience detail within a scrolling form](screens/experience.jpg) | ![Full page preview and zoom](screens/preview.jpg) |

[Sidebar on hover](screens/hover.jpg) · [Short landscape](screens/landscape.jpg) · [Dark appearance on a laptop](screens/alternate.jpg)

## Decisions from the existing editor

[Layout](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/Layout.tsx) has three different responsibilities. [SectionRail](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/SectionRail.tsx) selects where to write. [SectionPanel](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/SectionPanel.tsx) edits the draft. [PaginatedCanvas](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/PaginatedCanvas.tsx) lays out printable pages. Preserve each boundary. Use the same icon rail as IMG with current-section semantics, reliable keyboard labels and touch search. Give the writing form a regular fill and keep all typography on the page under template control.

The [current layout](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/utils/useMediaQuery.ts) switches to mobile below 1024. Add a dedicated tablet composition. Make room for navigation, text entry and preview before deciding how many columns fit.

| Space           | Writing                                                                                                                      | Preview and navigation                                                                                                            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Wide            | Fixed narrow icon rail, solid writing column and scrollable fields. Keep the save state near the draft.                      | Always show the page on the right. Use the top center for template, color and paper. Keep review, drafts and Export to the right. |
| Portrait tablet | Solid tray below the page. Pair short fields where both labels fit. Keep long text full width.                               | Keep leading icons and top Edit / Preview tabs. Move design settings to More. Preview gives the page the full working height.     |
| Phone           | One section at a time. Show its name in the heading. Reserve the keyboard area before scrolling the focused field into view. | Compact page above the form. Put Edit / Preview and separate section search within thumb reach. Offer full page with zoom.        |
| Short landscape | Put a scrollable form beside the page. Collapse supporting status before shrinking input targets.                            | Keep the dock below the preview. Release the form area for Preview. Restore the previous field and scroll offset on return.       |

## Flow to ship

1. **Enter or recover.** Preserve blank, sample, import and [local drafts](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/DraftLibrary.tsx) paths. Keep a recoverable copy before import or replacement. Distinguish saving, saved, storage full, conflict and temporary-only editing. A failed write offers backup and retry. Never show a saved indication before the write succeeds.
2. **Write.** Keep native editing, text undo, selection, IME composition, labels and invalid intermediate values. Give repeatable items title, ordinal, collapse, move up/down and remove actions. After removing a role focus the next useful control. Store draft, section, item, field, selection range and scroll anchor outside layout-specific components. Avoid remounting a focused field.
3. **Inspect.** Switching tabs never commits a field or creates a second draft. Keep the preview page and scroll position on return. Let long text flow into subsequent pages. Announce meaningful save and layout warnings without reading the entire preview after each keystroke. Keep job descriptions in the matching workspace. Make creation of an application copy an explicit action.
4. **Review.** Navigate from an issue to the exact field and back. Keep [page fit](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/PageFitDialog.tsx), template choice, document order, matching and application review reachable by touch. Preserve a user's selected template and color when paper changes. Never shrink the writing controls to simulate print.
5. **Export.** Use a solid [export dialog](https://github.com/cloakyard/cloakresume/blob/94b77089510c80b85313a46fa8c1a40c2ac8bcac/src/components/PdfExportDialog.tsx) with paper, page count, options and actionable warnings. Keep fonts, links, selectable text, page breaks and print CSS independent of the UI package. Keep all résumé content outside the optical backdrop.

**Study boundary.** The form has sample fields across all 13 sections, two layout examples, color selection, A4 and Letter, and a one-page preview with a length warning. Values last only in the current page. The review checks for empty fields. Production draft persistence, import, matching, template pagination and file output remain with CloakResume.

**Release check.** Replay all [13 section scenarios](tasks.md) plus a long multilingual draft, pasted text, a software keyboard, storage failure, re-open, duplicate and application copy. Preserve the existing 68 export combinations across 17 templates, two paper sizes and two settings. Compare page counts, text, links, order, font loading and final pixels with the current product.
