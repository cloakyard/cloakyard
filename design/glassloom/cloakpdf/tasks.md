# CloakPDF task inventory

Every row describes the proposed division of responsibility and a regression scenario for the product. The interactive studies cover selected interactions.

| Command                | Glassloom controls                            | Product responsibility                          | Acceptance task                                          |
| ---------------------- | --------------------------------------------- | ----------------------------------------------- | -------------------------------------------------------- |
| Annotate               | Tool picker, width, color, edit actions       | Text editing, annotation geometry and selection | Draw to the page edge and reopen the exported annotation |
| Signature              | Method picker, clear, place                   | Signature pad, placement and embedding          | Place at a corner and verify exported bounds             |
| Fill form              | Field rows, required states, next action      | PDF widget coordinates, text and validation     | Tab through fields with a software keyboard              |
| Select text            | Page navigation, copy action                  | Selection layer, native copy and text handles   | Select across lines and check copied content             |
| Auto-fill              | Mapping list, confirmation, progress          | Private field values and mapping                | Confirm only mapped values were filled                   |
| Organize               | Collection, selection count, reorder commands | Thumbnails, page identity and assembly          | Reorder then return to the selected page                 |
| Redact                 | Find field, checks, pending count, warning    | Mark overlays and burn-in path                  | Inspect pending marks before opening Export              |
| Find & Act             | Search, result list, action picker            | Document indexing and replacement               | Confirm result identity after a page change              |
| Scrub                  | Checks, summary and confirmation              | Sanitization and output verification            | Verify selected data was removed from the file           |
| Metadata               | Field rows, validation, reset                 | Document keys and value encoding                | Round-trip non-ASCII metadata                            |
| Crop                   | Page range, units, inset fields               | Page boxes and crop handles                     | Confirm geometry for rotated pages                       |
| Trim headers & footers | Page range, toggles, preview                  | Header and footer bounds                        | Check first and last affected page                       |
| Erase                  | Mode picker, width, pending warning           | Erase marks and destructive processing          | Ensure a stale preview cannot reveal a prior mark        |
| OCR                    | Language menu, progress, cancellation         | Model loading, text and page alignment          | Recover from an unavailable language pack                |
| N-up                   | Layout picker, order, margins                 | Imposition and page rendering                   | Verify sheet order and orientation                       |
| Stamp                  | Presets, position, opacity                    | Stamp geometry and page range                   | Inspect placement on mixed page sizes                    |
| Page numbers           | Placement picker, start value, range          | Page labels and baseline                        | Check numbering at range boundaries                      |
| Header & footer        | Text fields, alignment, range                 | Font metrics and pagination                     | Test long text and destination margins                   |
| Bates                  | Prefix, digits, padding, validation           | Sequence generation and placement               | Check page transitions and leading zeroes                |
| QR / barcode           | Type picker, value field, sizing              | Payload generation and quiet zone               | Read the code back from the exported page                |
| Bookmarks              | Outline tree, rename, move actions            | Destination references and page anchors         | Reorder and follow a nested bookmark                     |
| Attach                 | File action, rows, remove confirmation        | File bytes, names and embedding                 | Reopen attachments after export                          |
