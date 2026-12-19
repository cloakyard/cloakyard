# Glassloom web component contract

Status • Proposed for review in Cloakyard. The [three independent studies](README.md) are the reference for this proposal. The product owns the work. Glassloom supplies the controls around it, including the opaque controls.

## Three independent app shells

Each URL opens one app. Keep the app mark, document identity, local file actions and recovery destinations specific to that product. Keep the rightmost primary action predictable. Switching products belongs to the Cloakyard directory. No product needs a sibling checkout, an account, a common draft store or a second editor to run.

A user can recognize the family by the shape of a grouped control, the cadence of its labels, the selected state, focus ring and how the back action works. The hierarchy of a photo, a stack of pages and a long writing form determines where those controls live.

| Part              | First web values                                                  | Required behavior                                                                                                                                                             |
| ----------------- | ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Material group    | 56 px high, 6 px inset, capsule ends                              | One rim and shadow per group. Use an independent backdrop for paper. Preserve control positions when opacity changes.                                                         |
| Sidebar           | 60 px wide, 20 px icons, 44 px targets                            | Reveal a full name on hover after 300 ms or immediately on focus. Escape dismisses it. Scroll within the list and keep search fixed. Never expand the whole sidebar on hover. |
| Tabs              | Two persistent destinations, 44 px minimum targets                | One visible selection, one tab stop. Icon above one short word on a phone. Icon beside the word on wide screens. Keep names stable across rotation.                           |
| Inspector         | 286–360 px for tools, 340–474 px for writing                      | Title and completion actions stay reachable outside the scrolling body. Use a regular fill for long fields. Treat focus and selection independently.                          |
| Fields            | 16 px on touch, paired label, number and unit                     | Show the actual domain value. Keep invalid drafts editable, block an invalid commit and restore a cancelled gesture. Respect IME composition and local undo.                  |
| Type and feedback | Geist with system fallback, 14–16 px body, 20–22 px section title | Use readable weights, tabular digits and real control labels. Announce progress, pending and error states. Use an icon or words in addition to color.                         |
| Dialog            | Centered on wide screens, inset sheet on phones                   | Native modal boundary, accessible name, one focus owner, scrolling body, clear close, return focus to the opener or its nearest remaining equivalent.                         |

The values in [tokens.css](shared/tokens.css) start the review. They can change with input, text size and measured contrast. Keep adjustments to shared shapes, states and behavior in the common component layer. Let each product control panel order, content and editing rules.

## Liquid Glass tabs on the web

The [Apple tab bar guidance](https://developer.apple.com/design/human-interface-guidelines/tab-bars) shows the floating bottom bar and a separate search affordance on iPhone, with a top bar and optional leading sidebar on iPad. The [iOS and iPadOS 27 release notes](https://developer.apple.com/documentation/ios-ipados-release-notes/ios-ipados-27-release-notes) require a visible selected destination in TabView and distinguish tab navigation from value selection. These references inform the interaction. The measurements and motion below are web design choices. No Apple assets or executable UI are included.

- Keep the bar in the thumb area on compact screens. Use a separate round search button for all tools or sections. Show the active tab on a softly raised, sliding highlight. Preserve its outline and state with transparency off. Motion takes 240 ms and snaps on reduced motion. Keep the controls separate from the glass pixels.
- In regular tablet space, lift the two destinations to the top center. Keep the narrow leading sidebar for deeper commands. In a narrow split window use the compact pattern based on space. A hardware keyboard or mouse does not force a desktop layout.
- Use [Glassloom mountTabDock](shared/tabs.mjs) for real tab panels. Glassloom handles arrows, Home, End, roving focus and selected state. Leave a mounted document outside the switched panels when both modes need it. On desktop Resume shows editing and preview concurrently. Its compact tab dock is removed when both are visible.
- **Photo / Batch** holds two different workflows. **Page / Grid** changes PDF navigation while preserving the active page. **Edit / Preview** changes writing space without committing or reverting anything. A4 / Letter remains a value picker. Undo, Apply, Cancel and Export remain buttons. The detached magnifier opens a searchable list and returns focus on dismissal.
- Keep navigation available during edits. Avoid automatic minimization while the user is drawing, entering values or reviewing protected output. On smaller devices, simplify the secondary actions before shrinking targets. Voice control must be able to name the same destinations that are visible.
- The sliding selection is a DOM highlight over a Glassloom-rendered group. A future library experiment can test a refracting selection with pointer tracking, interrupted drag, reduced motion, no stale frame and zero idle draws. Keep the same semantics and hit boxes regardless of backend.

## Layout negotiation

Use the available width and visible height of the editor, in CSS pixels. The studies are full-window. For a future embedded host, measure the shell and use container queries for internal composition. Measure the real viewport after safe areas and keyboard changes. Fit the work into the space left over after navigation and non-scrolling actions.

| Available space                      | Proposed layout                                                                                                                                                                                                                                       |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| At least 1000 wide and over 560 tall | Side-by-side. Reserve the leading sidebar and inspector before fitting the stage. Below 1180 reduce label density. Test landscape tablets by touch.                                                                                                   |
| 700–999 wide and over 560 tall       | Top tabs, left icons, content above a wider working tray. Use two field columns only with enough room for two full labels.                                                                                                                            |
| Below 700 wide                       | Phone composition. Reserve a bottom row for tabs and search. One panel owns vertical scroll. Horizontal movement is local to an explicit strip or zoomed canvas.                                                                                      |
| Up to 560 tall and at least 520 wide | Short landscape. Put the scrollable working panel beside the preview. The dock stays under the preview. Preserve 44 px controls.                                                                                                                      |
| Keyboard or magnification            | At normal zoom use VisualViewport when available, with dynamic viewport units as fallback. Reclaim space from the preview before hiding a focused field. The writing view can temporarily devote the space to typing. Leave browser pinch zoom alone. |

Keep the same active command ID, selection, unsaved values, page, zoom, pending job and focus anchor through each reflow. Set the outer safe area once. Use a single scroll owner per region, with room to reveal focused inputs. Test touch and keyboard on both sides of each breakpoint. Physical keyboards, virtual keyboards, zoom and rotated cutouts need separate checks.

## Material and privacy rules

Use a single Glassloom surface with ordered shape layers for a visible workspace. Keep text, icons, focus rings and hit targets in the DOM. Render only on a changed backdrop, geometry or material. A versioned release must keep JS, styles and shader together. Limit the preview upload to viewport resolution. Never pass the full-resolution export buffer through the UI renderer.

| Situation                                                    | Source allowed for glass              | Response                                                                                                                                                                                 |
| ------------------------------------------------------------ | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Photo at Fill                                                | Approved preview of the current image | Let surrounding image color show through groups. Use Fit whenever all edges matter.                                                                                                      |
| PDF, résumé, credentials, protected work                     | Procedural background or no source    | Keep the page, preview overlays, text and inputs independent. Never sample this content for a glass effect.                                                                              |
| Entering protection or changing file                         | Revoke the old source first           | Cancel queued work, detach the old surface, clear retained pixels and rebind only after the host authorizes the new source. An opaque preference alone still permits backdrop callbacks. |
| GPU loss, reduced transparency, high contrast, forced colors | No optical dependency                 | Render solid controls immediately. Keep focus, geometry, labels and work usable. Verify recovery and never reprompt during an edit.                                                      |

Target 4.5 to 1 for normal text and 3 to 1 for meaningful component boundaries and focus. Test bright, dark and noisy artwork separately. Use a stronger local fill or solid presentation when contrast cannot be guaranteed. Do not infer contrast compliance from the sample landscape.
