# Air Glass for web

**[Air 1.15.3](contract.md) · Web controls on the review branches · [Type audit](../../docs/air/validation.md#web-typography) · [Validation](../../docs/air/validation.md#air-glass-115-on-the-web)**

## Glass where surfaces overlap

**Start with the work.** Keep the photograph at its original proportions,
the header open and the controls easy to read. Where a tool crosses the
image, let the edge bend a little of its colour into the panel. Soften
the detail before it reaches a label. In a layout with room to place the
tools beside the image, a solid surface is enough.

[![The export inspector floats beside the boat. A coral Download image button sits below the format and quality controls.](../../docs/air/evidence/air-glass/experience/desktop.webp)](../../docs/air/evidence/air-glass/experience/phone.webp)

[Phone](../../docs/air/evidence/air-glass/experience/phone.webp) ·
[Short landscape](../../docs/air/evidence/air-glass/experience/landscape.webp) ·
[Tablet](../../docs/air/evidence/air-glass/experience/tablet.webp) ·
[App colours](../../docs/air/evidence/air-glass/experience/palette.webp) ·
[Update sheet](../../docs/air/evidence/air-glass/experience/update.webp) ·
[All seven actions](../../docs/air/evidence/air-glass/experience/actions.webp)

**Use one layer of glass.** On a wide tablet the export panel crosses
the side of the photograph. In portrait it sits over the water below the
boat. The picture stays still when a setting changes. The format selector,
slider and switch sit on the same surface. Only the selected face or thumb
moves. Keep the app colour for the main action and a small blue mark for
the selected format.

**Protect the reading surface.** Leave the page, menu rows and update
dialog quiet. Use one soft shadow and a fine edge where a panel lifts away
from the page. Keep fields solid. Skip decorative reflections, a second
copy of the image behind the page and a floating bar around the header.

**What we take from iPadOS 27.** The [WWDC26 keynote](https://developer.apple.com/videos/play/wwdc2026/101/?time=436)
describes stronger diffusion behind text and control over tint. Apple's
[UIKit session](https://developer.apple.com/videos/play/wwdc2026/278/?time=744)
also describes quieter menus on iPad. Here the tint slider is a way to
compare finishes in the example. Apps can respect system preferences
without adding a settings panel to every task.

[![The same tablet export at Clear, default and Solid. The title stays still as the lake colour fades.](../../docs/air/evidence/air-glass/experience/tint.webp)](../../docs/air/evidence/air-glass/experience/tint.webp)

From left to right, **Clear**, **default** and **Solid**. Look at the warm
light above the file name. The edge picks it up while the type stays sharp.

**Try the material.** Build the offline example from the repository root.

```sh
node docs/air/evidence/air-glass/experience/build.mjs /tmp/Air-Glass.html
```

Select the app name to compare seven action colours. The moon switches
appearance. In **More actions**, move **Glass tint** from Clear to Solid
or choose **Review update** to try the sheet. Your export settings stay
in place. Download saves just the landscape. Everything runs locally.

### Keep the subject in view

**Compose around the work.** In [portrait](../../docs/air/evidence/air-glass/experience/phone.webp)
the boat sits above the export panel. Measure the space left by the actual
controls, including wrapped labels and the bottom safe area. In
[short landscape](../../docs/air/evidence/air-glass/experience/landscape.webp),
put the controls beside the scene. Move the quality rail between its label
and value to make room for a full touch target. This example needs 480px
across for its two columns. In less space keep one column and allow
vertical scrolling. Give a user-controlled crop, page position or zoom priority
over automatic framing. Keep the aspect ratio intact as the window changes size.

**Keep choices in reach.** Put occasional settings such as the
[app colour](../../docs/air/evidence/air-glass/experience/palette.webp) behind
a named control. Use the correct mark for each appearance and a check beside
the chosen item. Reserve permanent space for actions that change the work.
Use product colour for Download and blue for settings, focus and selection.

**Separate preview from commitment.** Drag the format highlight across PNG
to WebP. Its width stays fixed. The blue mark, file details and accessible
selection stay with the last choice until release. Lift outside the group
to cancel. A tap or arrow key selects directly. The [switch](glass-motion.md#picking-up-a-switch)
preserves the distance between a finger and the centre of the thumb. Keep
vertical scrolling and pinch zoom available.

**Show the result where it changes.** Keep the file name, dimensions and
encoded size together. A quality adjustment updates the size after a brief
pause. PNG uses the same space for a lossless explanation and switching back
restores quality. Download uses the measured bytes. A late result from an
earlier setting cannot replace the current one. Show completion without
moving the panel or covering a new decision.

[Interaction checks and device coverage](../../docs/air/validation.md#alpine-lake-export)

**In the seven web builds.** Keep the [product action colour](contract.md#the-air-glass-action-palette)
even across the label. A single edge and press feedback give it depth. Use one
moving face for two to five equal choices. Keep focus and selection visible
when movement is disabled. Give menus, pickers and update dialogs a solid
reading surface, even when they open above another panel.

[Home navigation](glass-landing.md#product-navigation) softens as content slides
under it. Supported Chromium builds can displace a narrow band at the edge
before blurring the backdrop. The map contains geometry alone. The CSS
fallback uses diffusion, with a solid fill when filters are unavailable.
The tint control and export inspector in Alpine Lake remain examples.
Use solid surfaces when the platform asks for more contrast or less
transparency. Reduced motion removes travel. Preserve operating-system
colours in forced-colour mode.

## Component and layout references

[All 21 families at phone scale](../../docs/air/evidence/air-glass/guide-controls.webp) · [Component guide](glass-states.md) · [What you can try](glass-coverage.md#what-the-guide-demonstrates) · [When states overlap](glass-states.md#when-states-overlap) · [Offline studies](glass-states.md#review-the-examples)

[Seven landing pages](glass-landing.md) · [Moving between apps](glass-landing.md#moving-between-apps) · [Watch the phone journey](../../docs/air/evidence/air-glass/landing/navigation.mp4) · [Find an app](#finding-an-app) · [Watch the directory](../../docs/air/evidence/air-glass/landing/scroll.mp4)

[![The floating Adjust inspector picks up the warm ridge at the top and cool water below. The active preset, tab and actions catch the same narrow highlight.](../../docs/air/evidence/air-glass/liquid-editor.webp)](../../docs/air/evidence/air-glass/liquid-night.webp)

[Dark appearance](../../docs/air/evidence/air-glass/liquid-night.webp) ·
[Tablet](../../docs/air/evidence/air-glass/liquid-tablet.webp) ·
[Phone](../../docs/air/evidence/air-glass/corner-phone.webp) ·
[Watch the glass move](../../docs/air/evidence/air-glass/liquid-pan.mp4)

This optical study makes the effect easier to inspect. Follow the colour
behind **Adjust** down to **Preview**. The entire
inspector shares [one lens](glass-rendering.md#one-lens-per-surface).
The selected tab and Cancel let that colour through. The two numeric
fields keep the minus sign as sharp as the digits. Use product colour for the main
decision and blue for the active value. **Vivid** and **Light** keep the
same short mark and full-size targets.

**Follow the edge of × down the page.** It lines up with the tabs
on the left in Adjust and the format field on the right in Export. Both titles sit over the centre
of the content. The 32px circles have 16px of space around them in
compact Adjust, 20px in a phone sheet and 24px in a floating dialog.
Short windows use 16px. Each curve follows the visible face. Reset
sits beside Preview in compact Adjust.

[Compare Adjust and Export on a phone](../../docs/air/evidence/air-glass/corner-phone.webp) · [Dismissal patterns](#one-place-to-close)

[Corner measurements](glass-proportions.md#corner-actions) ·
[What we take from iOS](glass-proportions.md#what-we-take-from-ios) ·
[Layout checks](../../docs/air/validation.md#air-glass-115-on-the-web)

Earlier interaction and material comparisons preserve their original headers.

[Design changes](#what-would-change-in-air) · [Typography](#typography) · [Control proportions](glass-proportions.md) · [Corners](glass-proportions.md#corner-radii) · [Measurements](#shared-measurements) ·
[Layers](#layer-order) · [Motion](#motion) · [Interaction](#interaction-rules) · [Keyboard focus](#keyboard-focus) · [Table columns](#resizing-table-columns) · [Layer rows](#layer-rows) · [Layer commands](#layer-commands) · [Component map](#component-map) · [Coverage](glass-coverage.md) ·
[Phone and tablet](#phone-and-tablet-layouts) · [Device checks](#device-and-accessibility-checks) · [App scenarios](glass-scenarios.md) · [Glassloom study](glass-rendering.md)

This specification covers the Cloakyard web family, including product sites, installed
web apps, custom controls and third-party adapters. The [Air contract](contract.md),
[shared styles](air.css) and product appendices remain authoritative. The reference gallery and seven web builds
opt in with `data-air-glass`. Keep this attribute on the web interface only.
Use the same visual language for [web sharing cards](social-previews.md).
Keep brand marks, KERR and user documents unchanged. Native apps follow
[Apple’s Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)
and the system’s Liquid Glass appearance. Finder owns the
[Mac installer](installer/guidance.md) and Sparkle owns native update windows.

## One place to close

**Reserve the upper right for the primary header action.** When the header
has Apply or Done, put the neutral × on the left and the product-coloured
confirmation on the right. Centre the title or reading between them.
If dismissal is the only header action, keep it on the right. Download
or Update in the body or footer leaves that corner free for Close.
Mirror the whole row in a right-to-left interface.

![Adjust pairs a left Cancel with a right Apply. Export, the index and updates keep a lone Close on the right.](../../docs/air/evidence/air-glass/close-placement.webp)

| Context                     | Leading edge                              | Trailing edge        | On dismissal                                                                           |
| --------------------------- | ----------------------------------------- | -------------------- | -------------------------------------------------------------------------------------- |
| Inspector, preview or index | Title or Back                             | Close                | Keep the selection, zoom and position.                                                 |
| Export, update or recovery  | Title or space to balance a centred title | Close                | Preserve the draft. Keep Download, Retry or Update explicit in the body or footer.     |
| Compact staged edit         | Cancel ×                                  | Apply ✓ or Done      | Restore the checkpoint. Give each icon a task-specific name.                           |
| Navigation within a sheet   | Back                                      | Close                | Back goes up one step. Close leaves the task through its usual safeguards.             |
| Menu, picker or notice      | Label or status                           | Dismiss when present | Return to the trigger. A transient list can rely on selection, outside tap and Escape. |

A disabled or busy primary keeps its slot. If Back is also needed, keep
its chevron separate from Cancel and preserve the draft on navigation.
Keep written **Cancel** then **Apply** in a footer. Reserve the
[corner targets](glass-proportions.md#corner-actions) before laying out the
first title line. Let titles wrap below that line without pushing Close down.
At 200% text or with the keyboard open, scroll the body independently. When
the layout changes, move focus to the equivalent control and keep the draft.
A field clear button, row removal and a leading return chevron have their own
jobs. Never reuse a dismissal icon for navigation.

Use the [web contract](contract.md#one-place-to-close) for current behaviour
and the [checks](../../docs/air/validation.md#air-glass-115-on-the-web) for
coverage. Earlier comparison images and motion recordings document individual
experiments. Follow the current header and product colours for implementation.

## One language across the interface

[![The phone inspector carries the lake colour through its controls in light and dark appearances.](../../docs/air/evidence/air-glass/liquid-phone.webp)](../../docs/air/evidence/air-glass/liquid-pan.mp4)

Check the controls over the lake and again against a plain background.
The selection, thumb and confirmation button should keep their positions
and remain legible when the material becomes solid.

![Export options in both themes. A shallow field, lifted JPEG selection, slider, radio buttons, checkbox, switch and two actions share one surface.](../../docs/air/evidence/air-glass/family.webp)

**Look at JPEG, Close and Download.** The selected face marks the current
format. Close sits on the curve of the panel. Download carries the product
colour. Each has a distinct role even with transparency turned off.

| Part           | Treatment                                                                                                                                                    | Apply it to                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| Pressable face | Give the primary action one solid product colour. Keep secondary actions neutral and let related icons share the space around them.                          | Buttons, icon actions, Close and Apply.                                               |
| Recess         | One quiet boundary groups the value, unit and trailing action. Keep editable text over a solid fill.                                                         | Text, search, number and date fields, select triggers, switches and segmented tracks. |
| Moving part    | Use one equal-width face or one thumb. Move it with the gesture and keep the label and track still.                                                          | Tabs, format choices, ranges, history scrubbers and switches.                         |
| Raised surface | Use one [lens](glass-rendering.md#one-lens-per-surface) where a tool overlaps useful artwork. Use a solid reading surface for lists, messages and decisions. | Floating inspector, dialog, sheet, menu, popover, tooltip and notice.                 |
| Floating tools | Group related controls over the work. Let the group pick up the background once. Keep the individual actions plain.                                          | Detached image tools and contextual navigation.                                       |
| Foundation     | Keep connected edges flush. Separate sections with spacing and fine rules.                                                                                   | Pages, attached rails, lists, fixed inspectors, long text and the canvas surround.    |

**Changing appearance keeps the draft.** Both views show JPEG at 85%, the
original size, metadata included and Preview on. The checkbox describes
what the download will contain. The switch changes what the user sees now.
Keep those meanings when the controls move into a sheet. The pictured
values illustrate a draft. Preserve each product’s privacy defaults.

**Keep the chosen appearance as the task opens.** Compare the curve
above Close and follow its right edge down to the controls. Glass and solid
share the same geometry. On a phone, the light stops where the sheet
meets the screen. A detached panel catches light all the way around.

[![Export recovery at phone scale. Glass and solid share the same field, focus contour and footer in light and dark appearances.](../../docs/air/evidence/air-glass/guide-finishes.webp)](glass-rendering.md#switching-between-glass-and-solid)

[Earlier appearance comparison](../../docs/air/evidence/air-glass/guide-appearance.webp) ·
[Try both finishes](glass-states.md#review-the-examples) ·
[Appearance checks](../../docs/air/validation.md#air-glass-appearance)

Give each tab or segment an equal share of its group. Leave 4px between targets.
Use [the window’s control scale](glass-proportions.md#the-scale) for both.
A small phone has a 30px selection in a 36px group. A tablet has a 36px
selection in a 44px group. Both accept a 44px tap across the full height.

### What would change in Air

| Existing rule                                                   | Proposed exception                                                                                                                                                      |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Matte surfaces](contract.md#matte-surfaces-and-precise-edges)  | Allow a lit edge on pressable faces, a recessed value surface and a bounded tint on detached tools and panels over images.                                              |
| [Geometry](contract.md#geometry)                                | Use the proposed curves and [control proportions](glass-proportions.md#the-scale) on every surface. Preserve target minima and keep hit areas still during interaction. |
| [Press](contract.md#action-states-and-stability)                | Change face brightness in place. Remove the inherited 0.98 scale from these actions.                                                                                    |
| [Immediate selection](contract.md#choice-anatomy-and-semantics) | Allow reversible pointer preview before release. Commit and update the marker in the same event.                                                                        |
| [Working controls](contract.md#7-motion-and-shader-discipline)  | Allow [local feedback](glass-motion.md#feedback-inside-a-control) inside a fixed control. Keep state, direct input and focus immediate.                                 |
| [Type](contract.md#type)                                        | Add `system-ui` before the generic sans fallback. Use the same action size for buttons and segments, and the same reading size for checkbox, radio and switch text.     |

All other Air rules continue to apply. A new control should reuse the closest
role, state behaviour and input semantics below. Record any genuinely new
pattern in the family matrix before introducing a product-specific treatment.

### Three decisions in the photo editor

1. **Choose a look.** Appearance and Adjust share one capsule. Drag from Vivid to
   Warm in the [preset group](#one-selection-three-states) to preview a change.
   Slide out and release to keep Vivid.
2. **Adjust the image.** Open the inspector. Exposure fills from zero while
   the thumb widens under the pointer. The numeric field stays sharp. Preview
   temporarily bypasses the changes. Cancel restores the entry state and Apply
   accepts the edit once. A magnifier, when available, enlarges only the image.
3. **Export.** Open the [format picker](#popups-menus-and-modals) inside the
   dialog. Inspect another format without changing the draft. Keep previewing
   separate from downloading the file.

The [Glassloom research][loom] informs the [shared toolbar][toolbar],
[picker preview][picker], [slider lift][slider] and [switch reversal][switch].
The measurements are proposed web values in CSS pixels. The web controls
keep native HTML or their existing accessible primitives. No Rust, GPU renderer
or shared runtime is required.

## Phone and tablet layouts

The [mobile header](contract.md#mobile-headers) keeps the app mark on the left
and a round Menu control on the right. In the editor the mark stays in place.
Export and More share the same baseline as the task controls. The glass behind
a public header appears only as content passes underneath. [Compare the
seven sites and three editors](../../docs/air/validation.md#mobile-headers).

**Size the visible controls for the window and the targets for the hand.**
Use [four control scales](glass-proportions.md#the-scale) across the family.
In a 390×844 installed window, moving the values beside the sliders gives
76px back to the photo with the current header. In standalone mode the extra height belongs to the
work. Keep tool positions clear of system gestures, respect safe insets and
omit redundant install UI. [Review installed windows](glass-proportions.md#installed-windows).

![Previous and revised Air Glass controls at the same scale on a phone. The compact inspector reveals more of the image.](../../docs/air/evidence/air-glass/mobile-sizing.webp)

### The editor at 100% text

![The same landscape phone at 100% text. When Adjust opens, Export moves beneath the toolbar and the panel shows both readings and Preview.](../../docs/air/evidence/air-glass/landscape-editor.webp)

At normal size the phone title is 18px, settings and actions are 14px, and
editable fields are 16px. On phones, put each slider under its
name and the number beside the slider. Both readings and Preview fit in
the panel. Keep the 48px Cancel and Apply targets in the header. Give
Export a second line when it cannot sit beside Adjust.
When text grows, [give the reading its own line](#at-twice-the-text-size).

### Export across layouts

![The same export draft on a 375×812 phone sheet and a 1024×768 tablet dialog. Both have an 85% quality field, metadata checked and Preview on.](../../docs/air/evidence/air-glass/touch.webp)

**Give extra space to the preview first.** On the phone, a thumbnail and
file details sit above the controls. On the tablet, a larger preview sits
next to them. In both, Format and Quality respond across 44px, and
footer actions across 48px. Keep touch targets when a hardware keyboard is attached or the viewport grows.

- **Portrait phone.** At 320px, two 20px gutters leave 280px for controls.
  Keep title and actions outside the scrolling body. Wrap the metadata and
  Preview rows when the labels need space. Stack the actions in reading
  order when they no longer fit.
- **Tablet and split view.** Centre the 576px dialog above 640px. Use the
  available window width, including when an app shares the screen. At
  640px or below, keep the same draft in a full-width sheet. Maintain
  focus, open picker, selection, scroll position and the order of actions.
  Keep the editor's separate 768px layout decision independent of this one.

![A 536×320 touch sheet in both themes with file information and choices to the left, format and precision controls to the right.](../../docs/air/evidence/air-glass/landscape.webp)

- **Short landscape.** At 536×320, the sheet leaves 16px above it. In the
  rendered example a 56px heading and 72px action area leave 176px for settings. Place the
  thumbnail, metadata and Preview together beside format and quality.
  The two columns need at least 400px of usable width in this example.
  Keep a single column with internal scrolling when space or text requires it.
- **Browser zoom.** A narrow window can be short without a keyboard.
  Keep the field label, input and focus ring together below the fixed
  heading. Take the extra space from the preview before shrinking touch
  targets. When the dock no longer fits, keep Tools in the heading and
  restore the dock on dismissal. Preserve Cancel on the left and Apply on
  the right, or a lone Close on the right. Mirror the header in RTL.
  [Compare the three editors at 400%](../../docs/air/validation.md#high-zoom-and-short-editors).
- **Keyboard and cutouts.** Apply safe insets once. Count overlapping
  keyboard and bottom inset space once as well. In a very short window
  reduce padding first. Keep the focused field and a complete 44px row
  reachable by scrolling between the fixed heading and actions. If they
  cannot fit, use the full-screen dialog path from the Air contract.

[Inspect all 14 sizes in both themes](../../docs/air/evidence/air-glass/viewports.webp)
· [Layout checks and limitations](glass-coverage.md#responsive-export-checks)

## Typography

![At 100% text, Adjust on a laptop and phone, then Export image on a tablet. The 576px dialog places a larger preview beside the fields.](../../docs/air/evidence/air-glass/inspector.webp)

Read down the left edge of **Adjust**. Exposure, Contrast and Preview form
one column of equally important settings. They share a size and weight even
when the control changes from a slider to a switch. In **Export image**,
Quality follows the same rule. Format sits above its field, so it steps
down to a smaller caption. [Try the controls](glass-motion.md#try-the-study).

**Light belongs on the rim. Type stays still.** Watch the word **Warm**
in the [preset sequence](#one-selection-three-states). Its position, weight
and spacing hold through preview, selection and focus. The mark moves.
Use that same behaviour for a tab, a menu command and a primary action.
Keep the letters at full opacity, clear of the lens, with no shadow,
outline or colour sampled from the image. Switch from Light to Color.
The glass moves beneath the labels. The new values and units appear at
[full contrast](glass-rendering.md#panels-and-button-faces) on the first frame.

Use the [portable web type scale](contract.md#type) with the native UI family,
`-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif`.
It lets the system choose the face on Android and Linux without downloading
fonts. Some systems map 400 and 500 to the same face. The title, label and
value must still be distinct through size, position and space.

| Text role | Size (rem) | Weight | Line height | Tracking (em) | Use                                                                                                                            |
| --------- | ---------: | -----: | ----------: | ------------: | ------------------------------------------------------------------------------------------------------------------------------ |
| Title     |      1.375 |    500 |        1.25 |        -0.025 | 22px on Pointer. Use 1.25rem (20px) on Touch and 1.125rem (18px) on Compact and Small or short.                                |
| Action    |      0.875 |    500 |         1.4 |             0 | 14px for buttons, tabs, segments and named commands.                                                                           |
| Label     |     0.8125 |    500 |         1.4 |             0 | 13px for field captions, dock and rail captions, group headings and menu sections.                                             |
| Body      |      0.875 |    400 |         1.5 |             0 | 14px for inline setting names, values, menu options, rows, notices and progress.                                               |
| Editable  |          1 |    400 |         1.5 |             0 | 16px minimum for fields and select triggers below 768px wide, below 500px high or with any coarse pointer. Use Body otherwise. |
| Note      |     0.8125 |    400 |         1.5 |             0 | 13px for suffixes, shortcuts, dimensions, hints and inline corrections.                                                        |
| Meta      |       0.75 |    400 |         1.5 |             0 | 12px floor for optional timestamps or provenance. Keep essential instructions at Note or larger.                               |

Sizes in pixels assume a 16px root. Use Air’s relative `text-title`, `text-body`,
`text-label`, `text-editable` and `text-meta` sizes. Line heights are
unitless. Use the font’s kerning and automatic optical sizing where available.
Keep sentence case and native spacing on controls. Tighten only the title,
where the script allows it. Keep
`ink` for decisions and values, `ink-secondary` for context and `on-action`
on the primary face. Use `#303847` or `#e0e7f1` for small secondary text on a glass panel. Check small text against the [actual backing](glass-rendering.md#the-label-sets-the-limit)
in both themes, including the pressed state.

[Review the built editor typography](../../docs/air/validation.md#web-typography).
At a narrow width, let the footer stack before a verb breaks. If a row of
formats no longer fits, give each choice an equal cell and keep its highlight
inside that cell. Test at the window height as well as the width boundary.

### Reading the controls

- **Labels and actions.** Leave 8px between the caption line box and
  the [painted field edge](glass-proportions.md#fields-in-context). Centre the
  text line within the face. Measure the full label with its padding before
  placing adjacent actions. If they no longer fit, move the action group
  to a new line, keeping the reading order. Reserve room for the marker,
  check or shortcut even before selection. Keep the same baseline when a
  spinner replaces an icon.
- **Numbers and units.** Set the row name, value and unit on one baseline.
  Align values to the inline end and give the unit its own slot. Reserve
  the widest formatted value, including the sign and decimal separator.
  Use `font-variant-numeric: lining-nums tabular-nums` for dimensions,
  percentages, zoom, progress and aligned counts. Use monospace only for
  code and machine identifiers.
- **While adjusting.** Keep the decimal point still. Exposure advances in
  tenths, so it reads `-0.1`, `0.0`, `0.1` through zero. Contrast advances
  in whole percentages. Match the spoken value and unit to the visible
  reading. Respect local number formats. While typing, leave the draft and
  caret alone until the user commits the value.
- **Reading and writing.** Keep the [Air display scale](contract.md#type)
  for current landing and reading pages. The proposed
  [landing study](glass-landing.md#layout-and-material) tests a 68px
  heading ceiling at default text size. Body prose stays at 1–1.125rem with 1.6
  line height on an opaque surface. Apply the control roles to the toolbar.
  Preserve the author’s fonts, line breaks, signatures and exported pixels.

### At twice the text size

**Accessibility check at 200%.** Compare the enlarged views below with
the [same phone at 100%](#the-editor-at-100-text). Only the text setting
changes between the landscape examples.

![A 320px export sheet at normal text size, then the top and bottom of the same sheet at 200% text. The title wraps and both actions remain visible.](../../docs/air/evidence/air-glass/typography.webp)

At 320px wide, **Export image** takes two lines beside Close. The image
dimensions wrap between measurements. Cancel and Download stack in reading
order. The last two views show the same 284px scrolling area at the start
and end of the form. The filename, quality and choices stay intact.

![Two 536×320 landscape views at 200% text. All five presets fit along the bottom. With Adjust open, the title gets its own line and the value stays with EV.](../../docs/air/evidence/air-glass/reflow.webp)

In short landscape, keep the editor within the visible viewport as text
grows. The presets stay in reach. When Adjust opens, keep the title
between Cancel and Apply. If a reading needs another line, keep the number and unit
together. Scroll only the settings between the fixed controls. On a tablet
with room beside the image, widen the inspector before stacking rows.

Size the row from the shaped text, including fallback glyphs. Follow
[Glassloom’s field study][field-type] by checking selection, caret and
composition against that same text. On the web, let native editing and
wrapping do the work. Grow the surface before tightening its gutters.
Keep words intact where possible, allow long filenames to break and move
an overflowing tool group into a labelled picker. Test [text enlargement](glass-coverage.md#typography-checks)
and browser zoom independently.

## Shared measurements

**Compare each small control with a nearby input.** Match the checkbox,
radio and resting thumb at 20px on phones and 22px on larger layouts. The switch
leaves 3px around that thumb. The progress bar is heavier than an
adjustable rail and has no handle. Keep these proportions in a toolbar,
an inspector and a sheet.

[Compare the previous and revised controls](glass-proportions.md) · [Check all 21 families](glass-proportions.md#component-audit)

Use the [Air foundations](contract.md#3-portable-foundations) on every surface.
Token names here omit the `--air-` prefix. Only names beginning with `glass-`
are proposed additions. Product styles continue to consume the family values.

| Property        | Rule                                                                                                                                                                                                                                                                                           |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Type            | Follow the [seven text roles](#typography) across themes and input methods. Let text reflow and preserve the minimum target.                                                                                                                                                                   |
| Icons and space | Use 16–18px Lucide icons at 1.6 stroke. [Corner actions](glass-rendering.md#panels-and-button-faces) use 20px symbols at 2.2. Start with 8px inside, 12px between controls, 24px between tasks and 16px button side padding. On phones use 6px beside units and 4–6px between adjustment rows. |
| Corners         | Use the [corner scale](glass-proportions.md#corner-radii) for checks, rows, fields, popups, panels and dialogs. Round only the upper corners of a sheet. Leave edges attached to the viewport square.                                                                                          |
| Targets         | 40px normal. Reserve 32px for dense fine-pointer controls. Provide at least 44×44px on coarse input at every width, including secondary actions. Keep 48px compact editor Cancel and Apply targets. Centre a 32px circular dismiss face in a 44px target.                                      |
| State colour    | Use the [product action palette](contract.md#the-air-glass-action-palette) for the main decision. Keep `action` with `on-action` for opaque mode, `accent` for focus and selection, `paper-accent` on white paper and semantic colours with icons or explicit text.                            |
| Selection       | Centre an 18×2px mark on compact layouts or 20×3px on larger ones. Rotate it on the leading edge of vertical rails. Options use a trailing check.                                                                                                                                              |
| Depth           | Use `shadow-surface`, `shadow-menu` or `shadow-dialog` once at the corresponding elevation. Keep `line` for separation. Use `glass-line` where a boundary communicates a control.                                                                                                              |

### Proposed material values

| Name           | Starting value                                                  | Use                                                                                                                                                                                                                                       |
| -------------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `glass-tint`   | 40% light, 58% dark on tone-mapped tools                        | Use full-strength `ink`. Keep the first 1px of the rim clear. Without a verified tone response, use the [solid treatment](glass-rendering.md#compose-the-face).                                                                           |
| `glass-blur`   | Tool 5px, panel 11px. CSS fallback 2px and 13px                 | Retain 40% fine detail on light tools and 20% on dark. Reduce detail to 3.5% under panel content. [Check CSS separately](glass-rendering.md#glass-without-displacement).                                                                  |
| `glass-bend`   | Up to the end radius or 45px, whichever is smaller              | On floating tools above artwork, taper the [inward sample](glass-rendering.md#shape-and-refraction) to zero by 55% of the painted radius. Use one contour for the group.                                                                  |
| `glass-rim`    | A narrow reflection in the colour of the face                   | On floating glass, catch the light along both horizontal edges and fade around the ends. On opaque faces, favour the upper edge. Leave attached sheet edges flush.                                                                        |
| `glass-inset`  | 3px compact, 4px regular                                        | Use the same inset at the ends as above and below the selected face. Leave room for focus.                                                                                                                                                |
| `glass-radius` | Half the shorter side                                           | Standalone actions, selected segments, single-row or single-column groups and switches. A wrapping group uses the floating panel curve. Multiline actions can expand vertically, with their radius capped at half the single-line height. |
| `glass-face`   | Detached panel 50% white or 66% deep slate                      | Share the [sampled panel](glass-rendering.md#one-lens-per-surface) across controls. Keep the menu interior, numeric fields and long reading surfaces opaque.                                                                              |
| `glass-line`   | `line-control` on fields, slate on glass                        | Use `#526071` or `#a0adbf` on a protected panel. Preserve the opaque focus backing over the image.                                                                                                                                        |
| `glass-press`  | −20 light or +20 dark in each sRGB channel                      | Clamp the face channels and preserve alpha. For floating Export, mix each coat with 4% black in light or white in dark. Keep ink and focus fixed.                                                                                         |
| `glass-thumb`  | 20px or 22px at rest. Add 4px on press and up to 6px in travel. | Hold 4px wider under a finger and 2px wider with a mouse. Keep the value and hit area steady. Restore the resting shape on release.                                                                                                       |

For a fine-pointer zoom pair, two 40px targets, an 8px gap and two 4px insets
give a 96×48px group. The equivalent touch pair occupies 104×44px on tablets and 102×44px on phones. A label can grow the
group. Reflow the actions before reducing the target or text size.

Paint the backdrop, tint, rim, state, content and focus in that order. Clip
only the backing layer so the focus ring can extend beyond the inset. The rim
is decorative. Keep it off field contours and selected markers. A pressed thumb
may reveal the track locally while its outline and exact value remain legible.
Never bend a label, the focus indicator, nearby controls or the underlying work.
Avoid stacked blur, glow, animated shine and permanent reflections on every key.

On the [floating tools](glass-rendering.md#refraction-in-the-browser), let
motion in the image reveal the curve of the glass. A pale stripe should
turn inwards at the edge and stay faintly visible across the face.
Keep the reflection blue over blue and warm over sunset. Fit the bend to the
visible edge after wrapping, rotation or text enlargement. Keep it out of
fields, menu rows, sheets, switches and individual presets. The selected
face can glide without dragging a second copy of the image along with it.

Keep every glyph inside the protected centre. The [current checks](../../docs/air/validation.md#air-glass-liquid-surfaces)
measure the label backing after tone mapping, tint and interaction.
Give the accent marker and focus ring their own opaque backing.
Follow the [composition recipe](glass-rendering.md#compose-the-face), then
check the actual [control sizes](glass-rendering.md#control-sizes-and-contrast).
If a label reaches the reflective edge, give it more room or use a solid face.

### A component should survive a change of context

| When the same action moves              | Keep                                                | Change                                                                                                 |
| --------------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Zoom from an inspector to a photo       | Icon, accessible name, value and keyboard operation | Share one floating capsule for the controls. Hide the individual button edges at rest.                 |
| A choice from the dock into a picker    | Selected value and enabled options                  | Exchange the blue dock marker for the trailing check. Keyboard focus stays independent.                |
| A setting from a popover into a sheet   | Switch geometry, help, value and error state        | Change the containing surface and scroll region. Leave the switch beside its label.                    |
| Export from desktop to a compact editor | Action identity, enabled state and result           | Use Air's named quiet icon in the compact header. Keep the completion action inside the output dialog. |

## Layer order

Keep the work behind selection guides and handles. Place the tool groups
above them. A notice clears the tools and waits below any modal. Opening
Export suspends the editor. Opening Format puts the list in front of
Export, with the checked choice and keyboard focus still distinct.

![The editor separated into the document, tool group, Export dialog and Format list, labelled from back to front.](../../docs/air/evidence/air-glass/layers.webp)

**A popup belongs to its trigger.** Close a page menu before opening a
dialog. Host the dialog’s picker above its scrolling body. Keep a nested
confirmation above the entire parent. This order survives a change from a
desktop dialog to a phone sheet. Follow the [seven shared levels](glass-layers.md#back-to-front)
and check [each component’s owner](glass-layers.md#component-ownership).

**One gesture belongs to one surface.** When a tap over Export dismisses
a picker, wait for a fresh tap to open Export. Holding Escape after
cancelling a confirmation leaves its parent open. See the [seven-product
audit](glass-layer-audit.md) for examples where the visible and interactive
layers disagree.

When an operation takes time, keep its progress and recovery
[with the action that started it](#recovering-an-export). A change of
label must never turn an unfinished press into a second command.

## Motion

**Follow the hand. Let the glass settle.** Drag Exposure through zero and
back. The value, image and centre of the thumb change together. Only the
glass around that point takes a moment to widen. Let go and the thumb rounds
off around the exact value. The label, rail and hit area stay still.

[![Air Glass in motion. Light desktop and dark phone controls over the same lake. Select to watch the interaction study.](../../docs/air/evidence/air-glass/motion.webp)](../../docs/air/evidence/air-glass/motion.mp4)

[Watch the 9.7-second study](../../docs/air/evidence/air-glass/motion.mp4) ·
[Compare touch with Glassloom](glass-motion.md#touch-compared-with-glassloom) ·
[See six more controls in motion](../../docs/air/evidence/air-glass/feedback.mp4) ·
[Watch a layer move and return](../../docs/air/evidence/air-glass/stack.mp4) ·
[Try the offline example](glass-motion.md#try-the-study) ·
[Motion for every component](glass-motion.md#component-review)

- **Contact.** A button changes tone in place. A slider widens under the
  pointer and relaxes during a pause. A switch follows a drag directly and
  settles into its chosen side. Each response uses the same 120ms interval.
- **Choice.** Preview follows the pointer. On commit, update the accessible
  state and start the [moving highlight](glass-motion.md#switching-tabs-and-presets). Keyboard focus, edits, validation and
  undo appear immediately. Keep numbers, text and focus rings steady.
- **Opening.** Bring in a picker from its trigger and a sheet from the bottom.
  The title, controls and actions arrive together. A second tap reverses the
  current movement. Keep the document in place and accept input immediately.
- **Feedback.** Match a switch’s tint to its travel. Settle a new tick or
  radio dot in place and fold a picker chevron over 120ms. Give a Reset
  or confirmed progress increase 180ms along its rail. Follow the
  [interruption rules](glass-motion.md#feedback-inside-a-control) on new input.
- **Reordering.** After Up or Down, [follow the selected row](glass-motion.md#following-an-item-through-an-edit)
  into place over 180ms. During a [direct drag](glass-motion.md#dragging-a-layer),
  let the neighbours make room. Update document and reading order together
  on release. Undo can reverse a move at any point.
- **Stillness.** At rest, stop. Under reduced motion or forced colours,
  use the final shape immediately, including during an interrupted gesture.
  Never make movement the only way to understand a change.

## Interaction rules

Use the [state rules](glass-states.md#when-states-overlap) together.
For example, a layer can stay selected while a different row has
keyboard focus. A pending action can retain focus while declining
repeat clicks. A rejected field keeps its draft while the slider
continues to show the last valid number.

| State                     | Shared response                                                                                                                                                                                      |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Rest and hover            | Keep the silhouette stable. Fine-pointer hover changes only the target to `surface-hover` or the matching button state. Touch has no hover dependency.                                               |
| Keyboard focus            | Show a 2px `accent` outline with a 3px gap around the visible face or switch track. Give it a solid `surface` backing over imagery. Inset the ring on menu rows. Replace field borders in place.     |
| Pointer press             | Change a button’s tone in place over 120ms or lift a thumb. Never scale a label or its outline.                                                                                                      |
| Preview                   | A reversible candidate can change the image or the thumb position. Preserve the committed marker, form value, accessible selection and history until a discrete choice commits.                      |
| Selected                  | Commit immediately. Slide one equal-width highlight. With keyboard focus, place the mark on the new choice at once. On a tap, let it travel with the highlight.                                      |
| Unavailable and read-only | Disable activation and remove press feedback. Give a reason where needed. Preserve visible focus for a focusable unavailable action. Read-only values remain legible and selectable.                 |
| Busy and complete         | Reserve the longest translated label. Block duplicate execution, keep the label readable and announce real progress or the result outside the busy subtree. Ignore stale completions.                |
| Empty, error and recovery | Keep the field, draft or selection in place. State what happened and provide the next available action. Pair invalid fields with associated error text. Keep recovery reachable at large text sizes. |

### Keyboard focus

[![At 390px in light and dark, compare the toolbar, Vivid and Apply. The refined ring follows each painted curve and leaves a constant gap.](../../docs/air/evidence/air-glass/keyboard.png)](../../docs/air/evidence/air-glass/keyboard.mp4)

Follow the space between **Vivid** and its blue ring. On this phone the
glass is 34px high and the button responds across 44px. The ring starts
3px beyond the glass on every side. Its outer height is 44px. On a smaller
phone the same ring around a 30px face is 40px high. Both still have a
44px touch target. Apply and Cancel share a [32px circle](glass-proportions.md#corner-actions)
inside their 48px targets. Close uses the same circle in a 44px target.

Keep the ring clear of the reflection and give it a solid backing over
artwork. Where it meets a toolbar divider, hide the line while the ring
is present and keep the space it occupied. Use system colours for focus
and separation in forced colours.

[Watch the arrow keys change presets](../../docs/air/evidence/air-glass/keyboard.mp4).
The ring and short mark land on the new choice together. The glass slides
under them. Tab away and the mark stays with the selected value. In a menu
where focus and selection can diverge, keep the check on the chosen item.

### One selection, three states

![Three compact preset groups. Vivid is selected, Warm is previewed with Vivid still selected, then Warm is selected and keyboard focused.](../../docs/air/evidence/air-glass/states.png)

Each crop is 320px wide. The picture is held still to isolate the feedback.

1. **Rest.** The lifted tile and 18px mark identify Vivid.
2. **Preview.** Warm takes `surface-hover` under a mouse. Drag Vivid with a
   finger and its glass follows, keeping the original width. The mark stays
   on Vivid until release. A second mark here would imply two choices.
3. **Keyboard.** With Warm committed and focused, the outline surrounds the
   tile. Tab away and only the outline disappears. Lifting a finger over
   Warm commits the same selection without adding a keyboard ring.

**One group, one width.** The 282×36px strip contains five 52×44px
targets, four 4px gaps and two 3px end insets. Each selected face is
52×30px. **None** means the original image without a preset. In the
390px example the slots grow to 60px each. Switching between None and
Warm changes the position of the glass. Its width, radius and baseline
stay fixed. [Watch the tabs and presets switch](../../docs/air/evidence/air-glass/selection.mp4).

**Keep the preview continuous.** Slide from Vivid across Warm and pause
in the narrow space before Cool. The glass stays with the finger, the
photo stays Warm and the blue mark stays under Vivid. Lift to choose
Warm. Approach the same point from Cool and the photo stays Cool.
[Watch both directions](glass-motion.md#between-two-choices).

Use the longest label to size the whole group. Keep labels concise and
use the same kind of content for each choice. For longer translations or
enlarged text, let all slots grow equally. Reflow the group or use a
labelled picker before any label clips. Preserve order and selection.
Follow this rule for tabs, exclusive segments and peer destinations,
including a custom bottom tab bar. Independent toolbar commands can keep
their own intrinsic sizes. See Apple’s guidance on
[segmented controls](https://developer.apple.com/design/human-interface-guidelines/segmented-controls)
and [tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars).

Use the same capsule for a selected tile on a dock or segmented control.
Centre the mark under the label with [2–4px clear below it](glass-proportions.md#the-scale).
Draw focus last and leave enough room outside the painted face for the ring.

### Keeping tabs with their panel

[![The same 390px phone at 125% text. Three equal tabs fit on one line above the preset. Try editor follows the caption.](../../docs/air/evidence/air-glass/guide-tabs.webp)](../../docs/air/evidence/air-glass/guide-tabs.mp4)

Keep the tabs directly above the panel they change. Put a related action
beside the group when both fit. If it would take a line of its own,
place it after the panel and its caption. Match the keyboard order to
that reading order.

At 125% text, **Committed** needs 92px in the [component guide](glass-states.md#review-the-examples).
Each slot on this phone has 112px. All three labels fit with at least
8px on each side. The preview starts 145px higher with the same type
size. At 200% the longest name needs 147px, so the group becomes a
column. Keep the selected state and move its mark to the leading edge.

Only [slide the face](glass-motion.md#switching-tabs-and-presets) when
the user changes tabs within the same group. When the whole set of
choices changes, show the new selection in place.

Keep the fractional distance between slots. When the group reflows, measure
from the first tab to the last and divide by the number of gaps. Use that
distance for each step, including in a vertical stack. A rounded width can
shift the third face by a visible pixel. Check both ends after changing
the font size or reversing the reading direction.

### Six choices on a phone

![A 390px phone at 100% text in both themes. The Light group shows Exposure, Contrast, Highlights, Shadows, Whites and Blacks, with the first and last choices selected in turn.](../../docs/air/evidence/air-glass/parameters.webp)

The current [CloakIMG adjustment strip](glass-scenarios.md#review-evidence)
can leave only the first letter of Whites visible. In this proposed layout,
all six parameters share one recessed surface. Only the selected one catches
light. The field and track keep their positions as the unit changes.

At 390px, a 358px panel leaves 326px for the group. Two 3px insets and
two 4px gaps give each choice 104×44px. Read across each row in
order. Keep one tab stop for a single-choice group and the same arrow
order after reflow. Keep every slot the same size, including the final row.
Slide within a row. When changing rows, settle directly at the destination.

Measure the longest label with the actual font. When a second row would
hide the active control, or three columns would clip a label, use a
labelled picker showing the current parameter. Keep its field, value and
focus in the same editing context. Reserve scrolling strips for content
that benefits from visual comparison, such as image thumbnails.

### Feedback on a plain surface

![Light and dark examples of a focused invalid file name, mixed metadata with Preview off and a moving slider, then measured file progress.](../../docs/air/evidence/air-glass/details.png)

Read these as three separate situations. The same choices work without an
image behind the controls.

- **Correction.** The focus contour replaces the invalid field edge. Keep
  the error icon, correction and draft visible as the user types.
- **Batch selection.** A 10×2px dash means the files have different values.
  An empty checkbox means none are selected. Off moves the switch thumb
  to the start. Only the slider thumb widens during the drag.
- **Progress.** Three of five images give a 60% fill. Keep the 8px compact or 10px regular bar
  thumb-free. A 6px track with a thumb signals an adjustable value. When
  the total is unknown, show the current phase and omit the fill.

### Correcting a number

![At 100% text, the laptop and phone both keep 2.5 in Exposure and show the allowed range. The tablet retains 105 in Quality and shows its limit.](../../docs/air/evidence/air-glass/corrections.webp)

**The number is a draft. The slider shows the last usable value.** On the
laptop and phone, Exposure stays at −0.6 EV in the image while the person
edits `2.5`. On the tablet, the JPEG slider stays at 85% while the field
shows `105`.

- Give the correction one line when it fits. Use the Note style, a small
  symbol and the allowed range or step. Allow wrapping. Link the message
  to the input and keep one focus contour.
- Check on blur, Enter and submission. Preserve empty, out-of-range and
  off-step entries. Leave composition keys to the input method. Escape
  in an invalid field restores that field without dismissing its container.
- Keep the action under the pointer through release. If Apply or Export
  finds an error, show its section and focus the first invalid input.
  Download checks the active format. PNG leaves Quality dormant.
  [Try the correction sequence](glass-coverage.md#numeric-entry-and-recovery).

### Press, drag and release

[![Previous and refined touch responses on a phone and tablet. Compare the preset, the Exposure value and the Preview switch.](../../docs/air/evidence/air-glass/contact.png)](../../docs/air/evidence/air-glass/touch.mp4)

[Watch the touch comparison](../../docs/air/evidence/air-glass/touch.mp4).
Touch Exposure just to the right of centre. It should still read 0.0 EV.
Drag, reverse and return to that point. The value returns to 0.0.
The [Glassloom comparison](glass-motion.md#touch-compared-with-glassloom)
explains how the glass follows the finger while the type stays still.

![Cancel and Apply in both appearances at rest, with Cancel pressed, then with Apply pressed. Both silhouettes stay fixed.](../../docs/air/evidence/air-glass/press.png)

Read across each row from rest to Cancel held to Apply held. The face darkens
in light mode and brightens in dark mode. The corners, label and hit area stay
fixed, following [Glassloom’s press study][press]. Quiet actions use a local
surface fill. Preserve semantic danger, invalid and disabled colours.

![Tablet at 100% text in both themes. Keyboard focus surrounds Preview on, Preview off and Apply held with Space.](../../docs/air/evidence/air-glass/focus.webp)

**Follow the space inside the ring.** The 3px gap keeps focus visible even
when the track and outline share the same blue. The ring stays with the
track as the thumb moves. On Apply, only the face and its shadow change.
Compare [the same actions on phone, tablet and laptop](glass-coverage.md#control-edges-and-focus).

- **Buttons** activate once on a valid click. Leaving cancels the pressed
  appearance. Re-entry can restore it. Press alone never starts a destructive
  action. Carry the same pressed face onto compact Cancel, Apply and
  Close. Keep native Enter and Space behaviour. Escape cancels a
  held press, including the click that its release would produce.
- **Discrete presets** may preview only when the operation is reversible.
  Track the enabled choice under the pointer, including reversals. Release on
  another enabled choice commits once. If the group has focus, move it to
  the committed choice so Space keeps that value. A gap between enabled
  neighbours in one row keeps the last neighbour visited. Release on the
  original, between rows, on a disabled item or outside restores the original.
  Native radio, tab, menu and keyboard selection keep their usual immediate behaviour.
- **Switches** use a 44×26px track, 20px resting thumb and 18px travel on compact layouts. On larger layouts use 48×28px, 22px and 20px respectively.
  Use `ink-secondary` on `surface-soft` when off and `surface` on `accent` when
  on. Tap, label click or Space toggles once. Let the label tolerate small
  finger movements. [Keep the grab point](glass-motion.md#picking-up-a-switch)
  on the moving thumb. A drag from the bare track centres it on the pointer.
  Match the tint to the thumb. On release, choose the side under its centre.
  Returning to the start side makes no change. Keep the thumb within the track.
  If saving fails, restore the confirmed value and offer retry.
- **Continuous ranges** update the preview and accessible value as the user
  moves. A finger, pen or mouse can [grab either edge](glass-motion.md#taking-over-a-slider)
  without changing the value. A newer keyboard edit takes priority over
  an unfinished drag. A tap on the bare rail seeks on release. Keep the thumb centred
  on the value. Draw signed fill from zero and
  unsigned fill from the minimum. For an asymmetric signed range, locate zero at
  `(0 − min) / (max − min)`. Preserve min, max, step, units, arrows, Home/End
  and a precise entry path. A drag produces at most one undo step. In a staged
  tool it changes the draft until Apply.
- **Interruption** clears temporary feedback on pointer cancellation, capture
  loss before release, disabling, unmount or Escape. Discard a pending choice
  and restore an interrupted range's starting draft. Consume the gesture once,
  including any generated click. Retain native page scrolling across a slider
  and provide a non-drag path. Escape resolves the innermost active operation.

Use the [shared timing and interruption rules](glass-motion.md#timing).
Keep the control usable throughout. Never queue a second entrance or delay
the next edit until the first animation ends.

## Component map

These rows follow the [Air component matrix](COMPONENTS.md) in order. The
shared rules above apply to every row, including custom implementations.
The [coverage checklist](glass-coverage.md) maps these decisions to the Air
contract, shared classes and product-specific variations.

| Component                        | Current Air reference                                                                    | Air Glass treatment                                                                                                                                                                                                                             |
| -------------------------------- | ---------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Buttons / icon actions           | [Actions](components.html#action-study), `.air-button`, `.air-icon-button`               | Give the primary action a product-coloured glass face. Keep its pigment in solid mode. Keep secondary actions neutral and danger explicit. Name icon actions and explain unfamiliar ones.                                                       |
| Text / multiline fields          | [Fields](components.html#field-study), [compound fields](components.html#compound-study) | Recessed face, continuous 1px boundary, persistent label and one replacement focus contour. Keep clear and stepper actions inside. Reserve a 20px slot beside a precision field for its unit. Preserve caret, composition, undo and validation. |
| Select                           | [Select](components.html#select-study), [collection picker](collections.tsx)             | A recessed trigger with a reserved chevron opens a raised option list. Keep selection, active option and hover distinct. Preserve form value, typeahead, disabled choices and nesting.                                                          |
| Checkbox / radio                 | [Choices](components.html#choice-study), `.air-check`                                    | Use a 20 or 22px glyph, 12px gap and 44px label target. Use an accent fill and a surface tick, dot or dash for checked, radio or mixed. Keep native inputs. Group with a legend.                                                                |
| Segmented choices                | `.air-segments`, `.air-segment`                                                          | Use equal slots, one sliding capsule and a bottom marker. Reserve drag preview for reversible presets. Preserve tab panels, radio groups and spatial grids.                                                                                     |
| Switch                           | [Switch](components.html#reference-switch), `.air-switch-row`                            | Keep an open label row and a lit thumb in a recessed track. Neutral off, accent on. Position communicates state. Preserve the saved value during a drag.                                                                                        |
| Slider / numeric entry           | [Range study](components.html#workspace), `.air-precision-value`                         | Pair the live track and thumb with a tabular value and unit. Preserve the last valid value during incomplete entry. Reset only the intended parameter or clearly labelled group.                                                                |
| Navigation / tool rail           | `.air-page-nav`, `.air-editor-dock`, `.air-editor-shortcuts`                             | Keep attached bars flush and tabs equal in width. A detached group shares one outline and independent targets. Maintain order, active marker, labelled alternatives and access to overflow actions.                                             |
| Dialog / sheet                   | [Export dialog](components.html#export-dialog), `.air-modal`, `.air-dismiss`             | One raised surface and shared scrim. Keep title, dismissal and completion reachable around a scrolling body. Preserve the same draft and transaction on compact sheets.                                                                         |
| Popover / context menu / tooltip | [Floating controls](overlays.tsx), `.air-menu`, `.air-popover`, `.air-tooltip`           | Use a solid raised surface. Preserve distinct command, settings and hint semantics. Provide a visible equivalent to a context gesture.                                                                                                          |
| Notices / toast / progress       | `.air-notice`, [file progress](files.html)                                               | Solid message, semantic icon and labelled recovery. Use measured progress when known and a named phase otherwise. Announce once. Keep essential actions visible.                                                                                |
| Lists / layers / history         | [Collections](collections.html), `.air-collection-row`                                   | Open rows, neutral selection and an independent focus outline. Keep visibility, reorder alternatives and undo reachable. Preserve identity across search, rename, removal and recovery.                                                         |
| Upload / drop zone               | [File intake](files.html), `.air-file-drop`                                              | Solid target with a clear browse action. Highlight the drop boundary, explain rejection, retain the last valid file and keep cancellation available.                                                                                            |
| Rich writing                     | [Writing and structured entry](contract.md#writing-and-structured-entry)                 | Keep text and formatting on opaque surfaces. Share the action and pressed states in the toolbar. Preserve selection, paste, undo, autosave and template output.                                                                                 |
| Signature / drawing              | [Dense editor controls](contract.md#dense-editor-controls)                               | Put Draw and Choose in one mode group. Share switches and clear actions. Keep real ink, alpha, pointer paths and placement independent of the control material.                                                                                 |
| Colour / curves / levels         | [Colour study](components.html#colour-study), `.air-colour-wheel`                        | Keep colour, histogram and curve data exact. Use common labels, input contours and thumb feedback. Supply precise alternatives to dragging, including for curve points.                                                                         |
| Canvas / document chrome         | [Editor studies](components.html#workspace), `.air-editor-actions`                       | Group compare and zoom over the work. Keep handles, guides and object selection distinct from tool selection. A loupe cannot intercept drawing or appear in output.                                                                             |
| Search / template / icon library | [Search](components.html#compound-study), [collections](collections.html)                | Share the field and clear action. Use solid result rows with explicit selection. Preserve focus, loading, no results, retry and long names.                                                                                                     |
| AI / privacy / recovery          | [Reading](reading.html), [recovery](recovery.html), [file workflow](files.mjs)           | Keep disclosure, consent, download size, cache state and recovery text opaque. Preserve local data, retry and cancellation. Confirm destructive loss explicitly.                                                                                |
| PWA / install / update           | [Update notice](update-notice.tsx), [lifecycle](pwa-updates.ts)                          | Share the notice and modal patterns. Distinguish offline, downloading and ready. Protect unsaved work and preserve defer and retry actions.                                                                                                     |
| Landing / reading / footer       | [Reading shell](reading.html), `.air-page-header`, `.air-page-footer`                    | Keep copy, navigation, links, disclosures and skip targets clear on solid backgrounds. Confine product colours and decorative light to artwork.                                                                                                 |

### Finding an app

Use this study for selection and navigation. Pair it with the
[landing blueprint](glass-landing.md#cloakyard) for the complete scroll.
Keep the flight to the shelves, KERR, the page turns and the final
assembly. Across the six products, carry a detail of the opening
illustration into a [chapter that responds to scroll](glass-landing.md#scroll-choreography).

The [connected prototype](glass-landing.md#follow-an-app) joins the
directory to six short product visits. Try starting a swipe directly on
a mark, then choosing that mark with a separate tap. Compare a sample,
reverse the scroll and return to the link you followed. The selected
segment should hold through the reversal.

On the [first screen](glass-landing.md#the-first-screen), make the product
and the next step clear before the opening animation finishes. Put a
specific task above the two actions and keep the Mac requirements close.
Use the space beside the illustration on short screens.
[Compare all six openings](../../docs/air/evidence/air-glass/landing/navigation-family.webp).

When a visitor jumps to [an example](glass-landing.md#frame-the-example),
bring its illustration, choices and result into view together. Keep
keyboard focus on the heading. Use the available width beside the art
on short screens. Let larger text reflow and remain scrollable.

Try [sliding through the movie](glass-landing.md#compare-by-touch).
The glass follows the finger while the mark remembers the last choice.
Confirm on release. Keep the still photograph, label positions and
reading position steady. Use this pattern for reversible comparisons
of sample content. Opening a product or downloading a release always
requires a separate action.

Give people who know their platform a short path. **Web apps** and
**Mac apps** lead straight to their headings. Keep both groups in the
document. A quiet link opposite each heading switches groups without
a trip back to the top. Keep `#tools` for existing links to the directory.

Place the [product name and navigation](glass-landing.md#product-navigation)
directly on the page. Keep the name centred between the return and
source actions. Glass appears behind them as the illustration passes
underneath. Keep the return action reachable on tall screens. Give
that space back to the content on short screens. Returning from an app restores its link even after
a platform jump. Reduced motion keeps selection and navigation available.

![Cloakyard on a laptop and phone. The same two actions precede the hanging marks. The link beneath them offers Open CloakPDF in the browser or View CloakRoll for Mac.](../../docs/air/evidence/air-glass/landing.webp)

**Give the artwork a useful second role.** Choose a mark by touch or use
the arrow keys. The [preview](../../docs/air/evidence/air-glass/landing.mp4)
names the app and its destination. Tab reaches that link. Selection alone
never launches an app. Keep the link in one place as the caption changes.
Use the widest and tallest wrapped labels to size it. One lens picks up
the light below the mobile. Leave the type, marks, wires and directory
outside the filter. In Solid the ring and the same text identify the choice.

**Make the destination explicit.** Use **Open** for a browser app and
**View** for a Mac product page. Take each requirement from the
[registry](../../src/data/tools.ts). CloakDrop and CloakRoll require
macOS 26+ on Apple silicon. CloakTools requires 27+. Keep release status
and privacy claims with their app, and give Source its own labelled link.
The name and artwork on the shelf share one destination and one tab stop.

![The tablet shows the Mac directory with release labels, requirements and sources. On the phone the first principle opens beside a Privacy link and a Collapse action.](../../docs/air/evidence/air-glass/landing-reading.webp)

**Follow the available width.** Put the actions before the mobile on a
phone. Stack them at enlarged text when the labels no longer fit.
In a [short window](../../docs/air/evidence/air-glass/landing-short.webp)
shorten the artwork first. At 41rem of content width the caption and
introduction fit side by side. Three listings share rows for the name,
description, requirements and source. Below that width move each mark
beside its own copy. At high magnification give the copy the full line.

**Keep a way back.** Skip goes to the main content. Menu opens in the
page. Collapse it before measuring a section jump. In Our approach,
return focus to the summary before hiding its contents. Preserve the
reader’s line when it is visible. Allow the document to scroll just
enough to show it otherwise. With scripts off, the platform links,
directory, principles and footer still work.

[Try Landing page](glass-motion.md#try-the-study) ·
[Product handoffs](glass-scenarios.md#sites-and-recovery) ·
[Layout and keyboard checks](../../docs/air/validation.md#air-glass-landing-page)

### Choosing a colour

[![The same colour inspector in light and dark. The left swatch starts at blue. The right shows a colour sampled from the ridge at 63% opacity.](../../docs/air/evidence/air-glass/colour.webp)](../../docs/air/evidence/air-glass/colour.mp4)

**Keep glass over the work and colour on a solid surface.** The
[Sample image button](glass-rendering.md#one-lens-per-surface) catches
the ridge behind it. Inside the inspector the wheel stays at full
brightness. The point and the left half of the swatch show the chosen
RGB colour. The right half shows how it covers a checkerboard at the
selected opacity. Keep the buttons and focus ring in the interface palette.

[Watch the selection](../../docs/air/evidence/air-glass/colour.mp4).
The mountain gives `#D08C71`. Lower opacity to 63%, then type `#20`.
The field keeps the draft. The wheel, swatch and opacity stay put.
On Enter or blur, show the correction beside the caption where it fits
and below the field where it needs a line. Escape restores the last
committed colour. Undo treats a completed drag as one edit.

In [landscape](../../docs/air/evidence/air-glass/colour-landscape.webp),
use spare width to place the wheel beside its controls. Keep the
[exact values](glass-proportions.md#choosing-a-colour) reachable by
keyboard when the wheel is small. In the sampler, put Cancel on the left and Apply on the right
above the whole image. Centre the magnified view on the source pixel.
The [point and loupe](glass-layers.md#sampling-an-image) never enter the
sample. Applying a pixel changes RGB and preserves opacity.

### Replacing an image

[![On a phone, Alpine lake stays in place when a PDF is rejected. The name, dimensions and Browse action line up across both appearances.](../../docs/air/evidence/air-glass/intake.webp)](../../docs/air/evidence/air-glass/intake.mp4)

**Keep the last good image in view.** [Watch a replacement](../../docs/air/evidence/air-glass/intake.mp4).
The drop highlights the outside edge. A PDF changes one line of copy.
Preview still opens the lake at its full aspect ratio. When the new
photo opens successfully, the image, name, dimensions and size change
together.

Use one solid panel for the filename, instructions and Browse action.
The photo meets its outer corners. Let **Preview** pick up the colour
of the water with [Regular glass](glass-rendering.md#one-lens-per-surface).
Keep the details opaque even over a bright photograph. On a wide screen
put the image beside the details. At [200% text in a short window](../../docs/air/evidence/air-glass/intake-zoom.webp),
give the filename more width and keep the actions outside the scrolling
details.

Offer the same checks for Browse, drop and paste. Keep rejection beside
the accepted formats, announce the reason and let the user try again.
Show [measured progress](glass-proportions.md#progress-and-adjustment)
while reading. Offer Stop until decoding completes. The
[offline study](glass-motion.md#try-the-study) accepts one JPEG, PNG or
WebP up to 12 MB. Each product sets its own types, limits and queue rules.

### Resizing table columns

[![A 390px phone in two themes. On the left a single blue guide follows the Pier divider at 105px. On the right a tap opens the width sheet.](../../docs/air/evidence/air-glass/table.webp)](../../docs/air/evidence/air-glass/table.mp4)

**Keep the numbers easy to compare.** Give the panel one glass rim.
Set the table on a solid surface with quiet horizontal rules and tabular
figures. A pair of small grips in the header shows which edges can move.
Leave the body clear of vertical lines until someone moves a divider.

[Watch the first divider](../../docs/air/evidence/air-glass/table.mp4).
The grip widens under the finger. One fine guide runs down the column
and the title gives way to a live width above the hand. The adjacent
column takes up the difference. The other times stay exactly where they
were. On release, the title returns and the guide disappears.

Tap the grip to enter a number. Use a bottom sheet on a phone and a
centred dialog in a wider window. Keep the draft if a keyboard or split
view changes the available space. Use the [same bounds](glass-motion.md#moving-a-column-divider)
for touch, pointer, keyboard and exact entry.

In [CloakPDF](glass-scenarios.md#actions-inside-a-pdf-tool), keep this
adjustment local to the review table. Changing a display width must leave
the capture region, extraction boundaries, corrections and copied data intact.

### Layer rows

[![On a 390px phone, the lifted Emblem reaches the first slot. On release the orange seal covers the edge of the lettering.](../../docs/air/evidence/air-glass/reorder.webp)](../../docs/air/evidence/air-glass/reorder.mp4)

**Recognise the layer before touching it.** Show the actual lettering,
shape or image beside its name. Keep the preview visible when the layer
is hidden. The eye tells you whether it appears on the canvas.

Use the [preset mark](#one-selection-three-states) vertically at the
leading edge of the selected row. Give that row a quiet, opaque face
with a fine inner rim. Keep the other rows open. The inspector supplies
the glass for the whole group. Leave artwork colours alone.

**Give the finger a place to lift.** Put a quiet six-dot grip just before
the eye. Tap anywhere on the label, including the grip, to select. Drag
only from the grip to reorder. The eye always controls visibility.
Each action has the [full height of the row](glass-proportions.md#layer-row-sizes).
Leave the rest of the row available for scrolling.

[Watch Lettering move away and back](../../docs/air/evidence/air-glass/reorder.mp4).
The blue mark stays with Emblem. The lifted row gets a little more
shadow and its grip lights up. Show the proposed position above the hand.
When Emblem reaches the first slot, look at the last letter on the
postcard. The seal covers it only after release.

Keep Up and Down available for the same move without dragging. Inset
keyboard focus around the active target. Keep the selected mark in place
when focus moves to an eye. Hide the grip on the last remaining row.

[Watch a tap interrupted by a reorder](../../docs/air/evidence/air-glass/rows.mp4).
Hold the eye beside Lettering and use the keyboard to move Emblem up.
Release over Emblem. Both layers should stay visible. A fresh tap on
Emblem's eye hides only Emblem. Apply the same rule to actions in
[changing lists and tables](glass-scenarios.md#moving-items).

### Layer commands

[![On the left a held press opens Lettering’s commands while Emblem stays selected. On the right More opens Emblem’s menu with keyboard focus on Hide layer.](../../docs/air/evidence/air-glass/commands.webp)](../../docs/air/evidence/air-glass/commands.mp4)

**Name the layer a command will change.** Hold Lettering while Emblem
is selected. Repeat the thumbnail and name in the menu. Leave the blue
selection mark on Emblem and the postcard untouched. More in the heading
opens these same actions for the selected layer. Keep it visible on
every device.

[Watch the finger lift over Remove layer](../../docs/air/evidence/air-glass/commands.mp4).
The menu stays open. Only a fresh tap can run a command. Hide Lettering
and press Undo. Check the word on the postcard and the independent eye
in the list. The selected layer stays the same throughout.

Use a solid centre, the popup rim and a divider above removal.
Replace unavailable moves with their reason, such as **Already at front**.
Leave the rows quiet on touch. When a keyboard takes over, show the
inset focus ring on the active command.

**Keep the target in sight all the way to Remove.** In the
[landscape comparison](glass-proportions.md#layer-menu-fit), the menu
fits beside Layers even at 200% text. In a smaller split window, keep
the preview and name still while the commands scroll. Preserve text
size and the full touch target. See the [gesture rules](glass-motion.md#holding-a-layer).

### Hints for icon buttons

[![Keyboard focus on More in light appearance and on Undo in dark appearance. The first hint names the layer. The second names what Undo will restore.](../../docs/air/evidence/air-glass/guide-hints.webp)](../../docs/air/evidence/air-glass/guide-hints.mp4)

[Watch the keyboard sequence](../../docs/air/evidence/air-glass/guide-hints.mp4) ·
[320px at 200% text](../../docs/air/evidence/air-glass/guide-hints-zoom.webp)

**Describe the next change.** Keep the button name stable. When Undo
would restore a removed layer, show **Restore Emblem**. If moving the
layer up is unavailable, explain **Already at the front**. In the guide,
the next arrow previews the name of the family it will open.

Use one opaque popup with an 18px radius, the menu rim and Note type.
Allow 8px above and below the text and 12px at the sides. Wrap at 18rem
or the available width. Keep 16px clear at the window edges and respect
safe insets. Avoid a second lens over the inspector.

Centre the hint on its control. Prefer 8px of clear space above the
panel rim for header buttons. If space runs out, place the hint below
the trigger and shift it inwards. Keep the whole focus ring visible.
If neither side fits, leave the optional hint out.

### Popups, menus and modals

[Compare Export and its open picker](../../docs/air/evidence/air-glass/liquid-export.webp).
The study shows how much of the image a floating panel can pick up.
In products, keep the dialog, picker and its rows opaque. Use one scrim
for the decision and a single shadow for the anchored list.

![An Export image dialog with JPEG checked and WebP focused. On a 320px sheet the picker has closed and focus has returned to JPEG.](../../docs/air/evidence/air-glass/export.webp)

**One gesture closes one layer.** Holding Escape closes the list and
leaves Export open. The check belongs to JPEG while the keyboard
outline is on WebP. Escape closes the list, returns focus to Format and
leaves JPEG selected. The compact view shows the same draft after dismissal.
Another Escape follows the dialog's dismissal policy. A tap outside the
list also dismisses just the list. Keep the controls underneath protected
through the exit animation, especially Download. If space changes while
the list is open, reposition it and keep the active option in view.

- **Select and action menu.** Keep an 8px gap from the trigger and 16px
  viewport clearance. Flip or shift before clipping. Use 8px inner padding,
  10px row corners, 12px inline row padding and 40/44px minimum row height.
  A select follows its trigger with a 15rem preferred minimum. A command menu
  prefers 18rem. Cap both to available space. Wrap labels, scroll long lists
  and preserve arrow keys, typeahead, Home/End and topmost dismissal.
  In a fully visible custom picker, [slide between options](glass-motion.md#sliding-through-a-picker)
  and choose on release. The check stays on the saved value while the
  highlight moves. Reserve vertical touch movement for scrolling when
  the list overflows.
- **Settings popover.** Prefer 20rem with 20px padding. Keep controls and
  validation on the opaque interior. Allow non-modal dismissal. On touch,
  opening should avoid summoning a keyboard until the user chooses a field.
- **Date and time.** Keep the field trigger and raised calendar on the same
  scale as Select. Preserve restricted dates, partial dates and time semantics.
  On a 320px touch screen, use a full-width sheet with seven 44px columns and
  at most 4px grid inset on each side. Keep normal gutters for the other content.
- **Tooltip.** Show [supplemental text](#hints-for-icon-buttons) after 400ms
  of mouse hover or immediately on keyboard focus. Keep required information
  visible and let the first tap perform the action.
- **Modal.** Use the existing top layer or accessible primitive, named title,
  [trailing Close action](glass-proportions.md#corner-actions) and `scrim`.
  Use 24px body gutters, 20px on sheets and 16px on short screens.
  Prefer 576px width, up to
  1040px for a wide review. Keep the background inert. Contain focus, start
  on a safe target and return to the opener or a persistent recovery control.
  A menu handing off to a dialog releases focus first. Keep the parent draft
  mounted beneath a nested confirmation. Escape closes one layer at a time.
- **Sheet.** At 640px and below, carry the same modal into a full-width
  sheet with 16px clearance above and safe-area padding below. Keep the heading
  and actions outside the scrolling body. Verify a short screen, a software
  keyboard, a nested picker, long validation and a rapid dismiss and reopen.

### Reviewing an update

An arriving update should leave the cursor, selection and scroll position alone.
Use the [shared notice](update-notice.tsx) with the same floating corners as a
compact dialog (24px on compact layouts, 26px elsewhere). Set the trailing
dismiss target 8px inside the panel and line up its centre with the first line
of the title. The 32px face and 44px target serve different purposes. Align
the action with the body gutter and let long text wrap. Leave editor actions
reachable. Suppress the notice while a modal is open.

When a user explicitly opens **Review update**, use the same header and opaque
reading surface as Export. Centre the title, align the trailing Close face with
the body and use one scrim. In this larger layout the corner follows the face
radius plus the gutter (36px on a sheet, 40px floating, 32px in short windows).
The [guide](glass-states.md#five-workflows) demonstrates this optional step.
The three editors offer a direct action in the notice.

Explain how to finish a pending save or export. While blocked, keep **Update
and reload** neutral, labelled and inert. Keep the same width while busy. On
failure preserve the work and offer a retry. A worker becoming ready never
authorizes a reload. Dismissal returns to the opener. After a deliberate
restart, restore the saved work or offer the appropriate recovery step.

### Browsing a long list

Open **Components** from **Privacy & recovery**. The current row should
already be in view. The right edge of Close lines up with Search. Both
stay put as the list scrolls. At 200% text the mark and icon follow the
first line of a wrapped name.

[![The sheet opens on Privacy and recovery in both themes and at double text size.](../../docs/air/evidence/air-glass/guide-index.webp)](../../docs/air/evidence/air-glass/guide-index.webp)

[Earlier motion study](../../docs/air/evidence/air-glass/guide-index.mp4) ·
[Tablet dialog](../../docs/air/evidence/air-glass/guide-index-tablet.webp) ·
[Desktop sidebar](../../docs/air/evidence/air-glass/guide-desktop.webp)

- Keep one list. Give it a permanent column when the work beside it has
  room. The guide uses a [floating dialog](#popups-menus-and-modals) up
  to 59rem or 799px, whichever is wider, and a sheet at 640px and below.
  The phone sheet leaves some of the work visible above it. On short
  screens, use the available height down to the safe area.
- Give dense text a solid backing. Let the exposed rim catch light and
  reserve the small raised face for the current row. Leave a complete
  first label below Search on opening. Put any spare space at the end
  of the list. Keep the focus outline distinct from the current mark.
- Open on Close so browsing leaves the keyboard tucked away. Start a
  search at the first match. Show an empty result directly below the
  field. When space changes, keep the focused result visible and carry
  the query and text selection across layouts.

### Returning from a full-screen study

[![Before and after at 390px and at 320px with double text size. Back now shares the title line and the export failure is readable above the actions.](../../docs/air/evidence/air-glass/guide-study.webp)](../../docs/air/evidence/air-glass/guide-study.mp4)

[Watch the return in both appearances](../../docs/air/evidence/air-glass/guide-study.mp4) ·
[Tablet with Layers open](../../docs/air/evidence/air-glass/guide-study-tablet.webp) ·
[Landscape at 200% text](../../docs/air/evidence/air-glass/guide-study-landscape.webp)

Give the attached bar a solid backing and a fine lower edge. Keep the
glass over the work. Use the neutral [corner action](glass-proportions.md#corner-actions)
for **Back to guide**. Its chevron leaves the entire study. The × inside
Export closes only that dialog.

Centre a short title between equal end slots. Use Action type and align
the first line with the centre of Back. Let a second line grow downwards.
When the panel already names the task, name the work above it. For
example, **Alpine postcard** stays visible while **Layers** is open.

After a failure, keep the explanation in view when text grows. If the
user is changing Format, prioritise the field and its options. Scroll
only the settings between the dialog heading and the fixed actions.

### Changing an export format

![The same 360px sheet at 100% text. JPEG at 85%, PNG focused while JPEG remains checked, then PNG selected with lossless quality.](../../docs/air/evidence/air-glass/format.webp)

Look across the three views at the title, Format field and action row.
Each stays put while the available settings change. In the compact
picker, let the three choices grow to 48px each when space permits.
Keep 8px inside the rim and enough room for the check and focus outline.

When PNG replaces JPEG, keep the Quality baseline and show **Lossless**
as a value in plain text. Remove the slider and number field from navigation.
Return focus to Format and include the new quality in its description.
Switch back and restore the last editable value. Compare the
[dark sheet](../../docs/air/evidence/air-glass/format-dark.webp) and
[repeat the interaction](glass-coverage.md#changing-format-with-the-picker-open).

### Recovering an export

![Three 360px phone sheets with the same preview and footer. Download becomes Preparing, then Retry. A JPEG error replaces Quality while Format remains available.](../../docs/air/evidence/air-glass/recovery-light.webp)

Follow the focus outline from **Preparing…** to **Retry**. The same
button keeps its place and the sheet keeps one backdrop. A failure belongs
beside the setting that can resolve it. Compare the
[dark appearance](../../docs/air/evidence/air-glass/recovery-dark.webp).

| Moment    | Settings                                                                           | Actions and focus                                                                                        |
| --------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Download  | Validate first. Keep a bad entry editable.                                         | Return focus to the correction or start one request.                                                     |
| Preparing | Keep the chosen values visible and lock edits for this request.                    | Keep focus on the action if it started there. Stop or Escape returns to settings. Ignore a backdrop tap. |
| Failed    | Put the problem and next step in the space used by Quality. Keep Format available. | Back restores the controls and focuses Format. Retry uses the same values. Require a fresh press.        |
| Finished  | Hand the file to the browser once.                                                 | Close the sheet and return to Export. The browser owns the save prompt.                                  |

Reserve the largest translated action label in each position. At enlarged
sizes, keep the recovery text in the scrolling body. Reveal Format with
the message when both fit. On a very short screen show the problem first
and leave both actions in reach. A change of format restores the appropriate
quality control. [Try the recovery example](glass-motion.md#try-the-study).

## Device and accessibility checks

Follow [Air's responsive contract](contract.md#6-responsive-and-accessibility-contract)
and [editor layout](contract.md#editors-and-canvases). Layout follows available
space. Target size follows input capability independently.

- **Compact.** At the 768px editor breakpoint move between side controls and
  the compact preview with a persistent tool selector. Keep at least 40% of the
  working area for the preview in normal editing. Keep the tool and completion
  actions reachable when the keyboard takes priority. Never shrink targets to
  fit a single row. Wrap shortcuts or use the shared tool picker.
- **Tablet and short landscape.** Keep touch targets at desktop widths.
  In a window at least 536px wide and under 500px high, bring the working
  panel in from the inline edge. Leave Export reachable beside the panel
  and reserve at least one 44px scrolling row. Account for cutouts once
  using the safe frame and visible viewport.
- **While resizing.** Leave at least 12px between the preset group and a
  side inspector when both are present. Wrap presets in order. If Apply
  or Cancel changes between text and an icon, transfer keyboard focus to
  the same action and keep the draft. [Keep the focused control in view](glass-coverage.md#resizing-the-editor)
  by scrolling its settings region.
- **Laptop and desktop.** Restore full rail and inspector density at 1024px.
  Keep the editor header and its primary Export action. Desktop staged tools
  use labelled Cancel and Apply. Compact PDF and IMG use one named × and tick
  pair in the panel header. Inspection uses Close. Autosaved writing keeps its
  current save behaviour.
- **Contrast.** Test final pixels in both themes on white, black, saturated
  and detailed imagery, including while scrolling. Require 4.5:1 for ordinary
  text, 3:1 for large text and essential indicators. If the backing cannot
  guarantee this, use the opaque surface. Never depend on the rim for contrast.
- **Fallbacks.** Start opaque. Enable blur only where supported and responsive.
  Reduced transparency, increased contrast and constrained rendering keep the
  opaque version. Forced colours use system colours, native glyphs, explicit
  outlines and visible selection. [Draw boundaries inside the existing boxes](glass-coverage.md#system-colours-and-focus)
  so changing appearance preserves line breaks, target sizes and scroll position.
  Reduced motion keeps immediate state changes
  and removes lift, stretch and spatial transitions. Respond to live changes
  without resetting values, focus or scroll.
- **Rendering.** Keep effects local to the background or thumb. Avoid reading
  document pixels back into UI code, uploading content, continuous idle frames
  and per-frame component renders. Skip backdrop work while hidden. The complete
  interaction must work with effects disabled, including a native picker fallback.

## Review before adoption

The [web profile](contract.md) is enabled on the review branches. Use the
[working examples](glass-states.md#five-workflows) to exercise the states.
Compare these three sequences in the reference and in each applicable product
before release.

1. Drag a preset across two choices, reverse, cancel outside, then select by
   keyboard. Verify one change, a stable marker and unchanged history on cancel.
2. Reverse a switch before release, move a signed slider through zero and enter
   an invalid number. Verify the announced state, precise value, failed save
   recovery, Cancel and a single Apply.
3. Open a menu, hand off to a modal, open a nested select, resize to a sheet and
   dismiss in reverse. Verify draft, focus, scroll, safe-area clearance and the
   actual exported document. No decoration may reach the output.

Pair the [per-family checks](glass-coverage.md#component-checks) with the
[app scenarios](glass-scenarios.md). Check the same action inside a real
tool, a batch flow, a nested dialog and an error state wherever it appears.
Record each applicable state against [the component matrix](COMPONENTS.md)
and the product surface inventory. Cover every [required inspection size](contract.md#6-responsive-and-accessibility-contract)
in light and dark, Chromium and WebKit, fine and coarse input, keyboard and
screen reader use. Check 200% zoom and 200% text separately. Include motion
reduction, opaque fallback, forced colours, long content, empty, busy and error
states. Record omissions and untested hardware explicitly.

Any approved change to the family contract follows the existing
[versioning and sync process](README.md#how-apps-derive-from-the-source).
Review reference behaviour and product adoption separately. Keep output and
feature tests alongside visual comparisons.

[press]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#opaque-button-presses
[loom]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md
[field-type]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#linux-field-typography
[toolbar]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#shared-toolbar-capsule
[picker]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#desktop-segmented-picker
[slider]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#desktop-glass-slider
[switch]: https://github.com/cloakyard/glassloom/blob/7add2b325de13af44c75ad0f9402b591985ef9b3/docs/research.md#switch-reversals-and-reduce-motion
