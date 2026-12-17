# How Air Glass catches light

[Air Glass for web](glass-web.md) · Material reference for review · 17 December 2026

Look at the cream stripe where it meets the top of the capsule. It turns
inwards, then straightens under the label. The rim picks up the blue on one
side and the coral on the other. These are the details to preserve when the
background moves.

![Light and dark Clear, Regular and Frosted surfaces over the same curved bands of colour](../../docs/air/evidence/air-glass/material.png)

The six samples use the unmodified [Glassloom shader][shader] at
[`100ba76`][source]. They show a single **180 × 52** continuous capsule at 2×
with no text, additional tint or CSS effects. Each column uses the same
geometry and the same input pixels. The top row uses light appearance.

| Material | Strength | Frost input | What to inspect                                                                  |
| -------- | -------- | ----------- | -------------------------------------------------------------------------------- |
| Clear    | 0        | 0.45        | Fine detail and the narrow reflection at the shoulder.                           |
| Regular  | 0.5      | 8           | The reference for a detached toolbar. Colour comes through while detail softens. |
| Frosted  | 1        | 30          | The change in colour and detail at the strong end of the scale.                  |

Strength is the Glassloom material parameter. Frost is sampled in logical
units before display scaling. Neither value specifies a CSS opacity or blur
radius. These three samples calibrate one family material. The user sees a
consistent treatment across tools.

## Round app marks

[![CloakPDF and CloakRoll on their shelves. The symbol and shelf stay fixed as the new edge catches the light.](../../docs/air/evidence/air-glass/landing/reflections-compare.webp)](../../docs/air/evidence/air-glass/landing/reflections.mp4)

At a small size, the clearest sign of depth is the narrow dark turn
between the white edge and the centre. Let the two bright arcs taper
into that darker region. Split a little warm and cool light at their ends.
Keep the sharpest colour at the rim. The centre carries the artwork.

The [web study](../../docs/air/evidence/air-glass/landing/discs.css)
places two CSS layers over the registered light or dark image. The first
shades the shoulder and catches a little light from below. The second
masks an off-centre conic gradient to the edge. Its strongest band spans
92.5–96.5% of the radius, about 2.8px on a 139px disc. A much fainter
reflection fades inward. The inner 74% of the radius stays clear.
This simulates the reflection on a polished edge. The image underneath
keeps its own colours and detail. It needs no live backdrop sampling.

Keep the shadow 4px down with 6px blur and −2px spread as the mark
changes size. On a 36px header mark, reduce the reflection to 68% opacity
and use a 1px offset with 3px blur. Preserve the [page edge](glass-landing.md#product-navigation)
behind it. Omit both decorative layers in print, forced colours, higher
contrast or reduced transparency. Keep the original image available
when gradient masks are unavailable.

## One lens per surface

The [component guide](glass-states.md#review-the-examples) uses this
same panel lens. Compare the glass and solid settings on the same
example. The material can change while the target, symbol and text
stay in place.

[![Adjust on the same laptop. The earlier white panel is on the left. On the right the ridge colours the glass behind the tabs and the lake colours the area around Preview.](../../docs/air/evidence/air-glass/liquid-compare.webp)](../../docs/air/evidence/air-glass/liquid-pan.mp4)

**Start with the image.** The [phone recording](../../docs/air/evidence/air-glass/liquid-pan.mp4)
moves the same landscape through the two finishes. Look at the top
corners of Adjust. Fine detail turns through the rim, then diffuses
before reaching the type. Colour flows through the entire group.
On [flat grey](../../docs/air/evidence/air-glass/liquid-neutral.webp)
the same lighting separates the selected tab from its track.

Glassloom `dev` at [`c143c94`](https://github.com/cloakyard/glassloom/tree/c143c9452864bc1eae7c83737bdec02930db3800)
separates [fine and diffuse samples](https://github.com/cloakyard/glassloom/blob/c143c9452864bc1eae7c83737bdec02930db3800/shaders/glass.wgsl#L412-L454)
from the [reflection](https://github.com/cloakyard/glassloom/blob/c143c9452864bc1eae7c83737bdec02930db3800/shaders/glass.wgsl#L683-L719).
The browser study uses its [shape rule](https://github.com/cloakyard/glassloom/blob/c143c9452864bc1eae7c83737bdec02930db3800/ports/web/surface.mjs#L5-L31)
and adds stronger diffusion under a stack of controls. One map describes the
outer contour. A tab, button or switch inside that contour never filters
the image again. The travelling thumb samples only its own rail.

| Surface | Light | Dark | Where the colour comes from |
| --- | --- | --- | --- |
| Floating tools | 40% white | 58% `#1a1d23` | Tone-mapped Regular with the original 5px soft sample. |
| Detached panel | 50% white | 66% `#131720` | Bend the image once, then soften it at 11px. Keep 3.5% fine detail in the centre. |
| Raised choice or Cancel | `#ffffff9e` | `#51678370` | Local fill over the group, with a fine upper reflection and contact shadow. |
| Apply or Download | `#1556cce8` | `#95c4fff2` | Blue over the protected panel. Use `on-action` for the label. |
| Numeric field or select | `#f3f6fb` | `#18212e` | Opaque well with a shallow inner shade. Keep the editable value still. |

The percentages describe the final colour layer over a tone-mapped
image. They cannot be used as opacity on a container or directly over
an unfiltered picture. A supported CSS fallback uses a single 13px blur
on a panel and the [same tone settings](#glass-without-displacement).
Use a solid surface for sensitive content, unreadable backgrounds or
unverified rendering.

**Keep the detail at the edge.** The [web map](../../docs/air/evidence/air-glass/motion/refraction.mjs)
stores direction in red and green. On a panel, 44% of blue carries a
linear falloff across the outer 7px. The other 56% carries the directional
reflection. Add 0.035 to blue and clamp to get the share of the sharp
refracted sample. The reflection uses `max(0, 1.6 × blue − 0.6)`.
Feather the panel tint at a 3px inset by 1.6px. Resolve the panel at
one map pixel per CSS pixel and keep the 160,000 pixel limit. Oversized
panels and sheets with attached edges take the CSS path.

**Let content pass beneath the page edge.** The [product header](glass-landing.md#product-navigation)
has no free rim. Use a single CSS backing from edge to edge, including
the safe area. Leave the displacement map and its reflections on the
detached controls. Blur the passing content by 18px, use 1.18 saturation
and tint with 78% page colour. Extend the backing 8px below the 64px
row and fade its final 24px to clear. Keep the type and icons outside
the filter. [Watch the colour return to clear](../../docs/air/evidence/air-glass/landing/navigation.mp4).
Use a solid backing with reduced transparency, high contrast or forced colours.

The web study keeps a pale thumb at rest in both appearances. Its edge
and contact shadow sit over the rail. Blue travels from zero to the
thumb. On a switch the whole track changes with the state. Preserve
the 18px or 20px selection mark and a solid backing beneath keyboard focus.

## Switching between glass and solid

Carry the selected appearance into the next surface before drawing its
controls. In the [guide](glass-states.md#review-the-examples), select
dark appearance on a light system, then open Image review. The sky should
keep its colour. Only the panel and controls change.

[![The earlier study opened light. The revised image review and export sheet open in the selected dark appearance with either a glass or a solid backing.](../../docs/air/evidence/air-glass/guide-appearance.webp)](../../docs/air/evidence/air-glass/guide-finishes.webp)

- **Solid panel.** Mix `surface` and `surface-soft` equally. Use
  `surface` for the raised secondary button and `action` with
  `on-action` for the decision. The tonal step separates the button
  from the panel even when the picture is completely hidden.
- **Edge.** Keep a 1px upper reflection, a quiet inset line and a
  half-pixel outer shadow on a detached panel. A sheet attached to the
  screen keeps just the upper reflection. Preserve the focus outline,
  gutter and target when changing the finish.
- **System preferences.** Reduced transparency and increased contrast
  take precedence. Use the full `surface` colour and a clear boundary
  immediately. Respect the system palette in forced colours. Reduced
  motion alone keeps the chosen finish.
- **Sampling.** Release unused maps on a solid surface. Compare the
  embedded study’s pixel ratio with its host at launch. If they differ,
  use the solid finish for that instance. In the [Chromium check](../../docs/air/validation.md#air-glass-appearance)
  a plain backdrop blur also stopped partway across the panel. When
  the ratios agree, use the usual shape, engine and map limits.

## A clearer edge

Follow the cream stripe through **Exposure**, then look at the ends of the
preset strip. More colour reaches the edge, with a small catch of light
above and a softer reflection below. The blue selection mark stays on a
solid face. The highlight follows the outside curve of the strip once.

![Previous and refined glass in light and dark. A coloured band crosses the Exposure capsule. The phone presets below share one edge over the lake.](../../docs/air/evidence/air-glass/finish.png)

The left column shows [review 27][previous]. The upper pairs enlarge the
shader samples equally. The lower pairs show the interactive CSS study at
390 × 660 and 2×. Compare the silhouette and local colour between the two
techniques. In that comparison, only the shader bends the stripe. The
[new web study](#refraction-in-the-browser) adds a bend to the live controls.

For this review we pinned Glassloom's `dev` revision [`100ba76`][source].
Its [web parameters][web] separate the width of the rim from the strength
of the highlight, the halo and the saturation. Air uses **1.06, 1.04, 0.72
and 1.08** respectively for Regular tools, panel edges and button faces.
The slightly broader rim lets us reduce the surrounding glow while retaining
the bright first pixel. Leave brightness at zero. Use unit multipliers for
the raw references above, the moving split and the Clear thumb.

## The label sets the limit

Glassloom models the surface. Air owns the legibility of what sits on it.
The left column places the normal Air label directly on Regular. In dark mode
the coral washes out the right side of the word. The middle column keeps the
edge and adds an Air surface behind the label. The right column shows the
same bounds and type with transparency removed.

![Exposure over raw Regular, the proposed Air Glass face and an opaque surface, in light and dark](../../docs/air/evidence/air-glass/labels.png)

| Minimum foreground contrast | Regular | Air Glass |  Opaque |
| --------------------------- | ------: | --------: | ------: |
| Light appearance            |  5.33:1 |    8.59:1 | 15.74:1 |
| Dark appearance             |  2.25:1 |    7.25:1 | 15.20:1 |

For each cell we compared the theme's full-strength `--air-ink` with **every
background pixel** in a centred 120 × 20 logical rectangle before painting the
letters. These are the lowest WCAG relative-luminance ratios in 9,600 pixels
per cell, rounded for display. The comparison excludes antialiasing, the rim,
and states such as focus or hover. The minimum for an ordinary label is 4.5:1.
Evaluate unrounded values on the actual control.

### Compose the face

Use the [workspace order](glass-layers.md#inside-a-workspace) to separate
the work from its tools. The following sequence applies inside one control.

1. Paint the image or illustration in its own coordinate space. Sample that
   layer once for the group, before any label, icon, menu, selection or focus
   outline. A control must never pick up an earlier frame of itself.
2. Start from the active Regular surface described below. Keep the outer
   1px visible. Blend in the Air `surface` colour between 1 and 4px from
   the edge. On [verified tools](#one-lens-per-surface) use 40% in light
   appearance and 58% in dark. Apply this blend to the backing layer alone.
3. Keep the full bounds of the foreground at least 4px inside the contour,
   including near curved ends. Use a lifted tile beneath the marker
   and a solid backing beneath a focus ring. Keep supporting copy, validation,
   dense text, scrims and form fields on the opaque path.
4. Paint foreground, interaction states and focus in ordinary UI coordinates.
   Clip the material independently of the [focus outline](glass-web.md#keyboard-focus).
   Use the button’s painted inset and corner curve for the ring. Over
   artwork, extend the solid backing 6px past the face to leave a 1px
   edge beyond the accent. Keep the ring out of the lens. On scroll, move
   only the backdrop detail through the shape. A press can affect the local
   highlight while the other labels remain in place.

Measure `d` inward from the **same continuous contour** used for refraction,
in CSS pixels. A circular mask drifts away from the rim at the shoulders.
Use the same sRGB encoding for both inputs.

```text
t = clamp((d − 1) / 3, 0, 1)
alpha = themeAmount × t² × (3 − 2t)
face = (1 − alpha) × regular + alpha × surface
```

The earlier 60% and 68% treatments gave 5.53:1 and 5.26:1 against
untreated black or white. That bound belongs to the original plates.
The current finish depends on the tone response. Measure the full
composite, then crop each label region. [Check the actual readings](../../docs/air/validation.md#air-glass-liquid-surfaces)
and switch to a solid face if ordinary text falls below 4.5:1.

For **the original fixed illustrations** keep the earlier adaptive tint. Start at 40% in light and 50% in dark. Increase by two percentage
points until every fully covered pixel meets 7:1 with `ink` or the fixed
amount is reached. Check the final pixels again. Use one amount for the
whole group, including gaps and unselected slots. Exposure takes 40% and
62%. Never estimate this value from a user's content or change it when
the selected item moves. Follow the current [live recipe](#one-lens-per-surface) for interactive work.

## Control sizes and contrast

The [editor](glass-web.md) uses the same material on the sky and the water.
The [compact presets](glass-web.md#one-selection-three-states) keep all five
choices. Each group samples the original illustration once per render, before
any other control is drawn. The lowest ratios below compare `ink` against the
tinted backing before painting state, text or icons.

| Group in CSS pixels         | Light 1× | Light 2× | Dark 1× | Dark 2× |
| --------------------------- | -------: | -------: | ------: | ------: |
| Compare and zoom · 208 × 48 |  13.48:1 |  13.45:1 |  7.37:1 |  7.38:1 |
| Presets · 404 × 48          |   7.42:1 |   7.42:1 |  7.20:1 |  7.17:1 |
| Compact presets · 282 × 36  |   7.87:1 |   7.87:1 |  7.22:1 |  7.17:1 |

Both scales use 40% for all three light groups. Dark Compare and zoom takes
64% and both dark preset groups take 58%. Across the **entire interior**,
the lowest measured contrast is 7.01:1 on the dark compact presets at 2×.

Sample a 20px-high band centred on each foreground item. Use 20px width for
an icon, 44px for the zoom value and 52px for a wide preset. The compact
bands each measure 42px inside a 52px slot. Check
both the advance and the ink bounds of each preset. Require full tint coverage
at every sampled pixel. Repeat after a font, translation or corner change.

Test the opaque states separately. In light and dark respectively, `ink` on
the preview fill measures 13.40:1 and 11.42:1. The accent mark and focus ring
on `surface` measure 5.94:1 and 8.92:1. The [picker check](glass-web.md#popups-menus-and-modals)
on `surface-soft` measures 5.30:1 and 7.82:1. These colour pairs meet the
4.5:1 text and 3:1 indicator thresholds. Verify placement, clipping and
visibility again in the actual control.

## Panels and button faces

Use the [current panel and action colours](#one-lens-per-surface) in the
interactive study. The following recipes reproduce the earlier fixed
plates, including the opaque button press comparison. Follow the
[paired examples](glass-web.md#one-language-across-the-interface) from the outside in. The same light catches the edge of the dialog, the close
action and the selected format. The file name sits in a shallow recess.

The [three corner actions](glass-proportions.md#corner-actions) share
the same circular rim. Paint the face inside the target and centre the
symbol over it. Leave the SVG transparent. Use a 2.2-unit round stroke
in a 24-unit view box rendered at 20px. Keep the parent lens continuous
beneath the buttons. Derive the outer curve from the body gutter plus
the 16px face radius. Use that same curve for the rim and displacement.
Compare the [current spacing](../../docs/air/evidence/air-glass/header-spacing.webp)
and the [earlier press and focus detail](../../docs/air/evidence/air-glass/corner-detail.webp).

- **Panel.** Mix equal parts `surface` and `surface-soft`. The pictured
  detached panels take 8% colour from a 4 × 4 reduction of the illustration
  behind them. This soft variation carries across the panel. Use a local
  neutral colour for menu interiors, sensitive material or unavailable imagery.
  Never capture the screen or read back user documents to obtain the tint.
- **Rim.** For the outer panel edge mix Regular into the face with weight
  `0.74 × (1 − smoothstep(1, 4, d)) + 0.26 × (1 − smoothstep(1, 16, d))`.
  The first term makes the crest. The second softens the transition.
  Keep the foreground beyond this fade. Use a neutral backing under the
  smaller rim of a popup. Keep the sides of an attached panel flush.
- **Button.** Use the standalone button path on a constant backing in the
  button colour. Its weight is `0.55 × (1 − smoothstep(1, 4, d))`. At rest
  use a contact shadow with 2px vertical offset and 6px blur. On press use
  1px and 2px. The [press study](glass-web.md#press-drag-and-release)
  shifts each face channel by 20 levels before rendering the rim. Clamp
  each channel to the sRGB range before interpolation. A wash above the
  label changes the ink too and leaves little feedback on the primary.
- **Corners.** Use the [painted outer radius](glass-proportions.md#corner-radii)
  for the perimeter and mask. Inset the centre of a stroke by half its
  width and reduce its radius by the same amount. For a transparent
  border above and below a field, add its width to the outer vertical
  radius so the visible inner edge stays circular. Remove that extra
  radius when forced colours replace the border with padding.
- **Recess.** Fade from `line` to the opaque field colour in the first
  5px. Use `surface-soft` for a segmented group. On a switch, blend 28%
  of the control boundary into the track at the top and fade it over the
  same distance. Keep the enabled blue edge continuous when switched on.
- **Thumb.** The travelling slider example uses Clear with −3px bend on
  the track and blends 80% of the lens with the solid thumb. Keep the
  outline. Resting thumbs use a small local highlight on an opaque fill.
  Use the resting treatment throughout for reduced transparency.

In the [touch example](glass-motion.md#touch-compared-with-glassloom),
the selected face takes 32% `surface` over the protected strip during a
finger drag. The slider thumb takes 38% of its ordinary colour over the
track. Both retain their rims. These percentages apply only to the
moving parts. Leave the strip's backing and the foreground at full
strength. The optical plates keep their separate shader revision.

The [earlier size comparison](../../docs/air/evidence/air-glass/proportions.png)
holds a 44px field, type and row centres fixed to isolate individual parts.
For the current phone, tablet and desktop drawings, use the
[adaptive sizes](glass-proportions.md#the-scale) in the
[layout model](../../docs/air/evidence/air-glass/layout.mjs). The 282×36px
capsule sits inside a 44px target. Measure contrast on the visible glass.
The progress fill and remainder must contrast by at least 3:1. The renderer
checks the colours before encoding, independently of the bar outline.

These are proposed web values. Glassloom supplies the optical passes.
Air supplies the colour limits, geometry, shadows and foreground. For
ordinary CSS retain the same curves, upper reflection, field recess and
press response on an opaque face. Forced colours use the system palette.

The [interactive study](glass-motion.md#verification) uses inset shadows
and a 4px reflection on button faces. Compare the flat interior 16px in
from the left at half height. Light Apply goes from `#222831` to `#0e141d`.
Dark Apply goes from `#e9eef7` to `#fdffff`. These samples check the face
colour only. Compare the reflection around the curve visually against
the shader. Browsers without relative RGB use a simpler tint on press.

For the **floating Export action** the backing and the inner tint share
the response. Mix each with 4% black in light appearance or 4% white in dark
over the same press interval. Applying the opaque button shift to both
coats can wash out the label over bright artwork. Measure while held.

The following bounds describe the earlier plates. Use the [measured
live surfaces](../../docs/air/validation.md#measured-surfaces) for the new finish.

| Contrast bounds outside the decorative rim  |   Light |    Dark |
| ------------------------------------------- | ------: | ------: |
| Required control boundary on a tinted panel |  3.40:1 |  4.18:1 |
| Secondary label on a tinted panel           |  5.45:1 |  6.59:1 |
| Accent on a tinted panel                    |  4.71:1 |  6.51:1 |
| Pressed primary label                       | 18.48:1 | 16.15:1 |
| Pressed secondary label                     | 13.21:1 | 11.74:1 |

The original panel check uses the darkest possible 8% contribution in
light mode and the brightest in dark mode. Its boundary mixes 82%
`line-control` and 18% `ink` in sRGB. The press
check compares the flat interior to the unchanged foreground. The bounds
assume the stated 8-bit sRGB mixes. Check the final rendered control again
for focus, actual text bounds and other backgrounds.

Keep this contrast through a [section change](glass-motion.md#opening-and-interruption).
At 70% opacity, compositing the secondary text over those same limiting
backgrounds gives only 2.99:1 in light mode and 4.09:1 in dark mode.
The study now changes the selected face and leaves the unit at full opacity.

## One highlight inside a picker

Keep the raised rim and shadow on the popup. During a
[drag through options](glass-motion.md#sliding-through-a-picker), move
a single tint behind the active label. Mix 12% `accent` into `surface`
in sRGB. Fade the top reflection to clear at 45% of the row height.
Use a fine inset edge and the row's 10px corners. Keep the same 8px
inset from the popup edge at either end of the list.

Use the row's actual height as type and layout change. The check stays
in the label layer. Keep the text, check and hit areas stationary.
With reduced motion or reduced transparency, show a solid hover fill
on the active row immediately. Increased contrast adds a 2px inset
outline. Forced colours use the system highlight.

## Glass over a rail

Use the same lifted face on a slider and a [switch](#switch-in-motion).
At rest the slider has a pale centre and a fine slate outline. Over 120ms
the centre clears to 38% `surface` and the outline gives way to the
contrasting rim. Keep the value, label, focus ring and hit area still.

Look at the zero tick in the [slider comparison](../../docs/air/evidence/air-glass/slider.mp4).
The tick and rail look a little smaller through the glass. Glassloom
[paints a separate slider lens](https://github.com/cloakyard/glassloom/blob/a876f7007815ea9579661e6d616e47f48163f652/crates/glassloom/src/slider.rs#L43-L65).
Its [negative bend](https://github.com/cloakyard/glassloom/blob/a876f7007815ea9579661e6d616e47f48163f652/shaders/glass.wgsl#L324-L327)
samples farther from the centre along each axis.

For the web study, soften the rail by 0.4px before displacement. Use
the −3px bend from the optical plate. Scale the outward offset on
each axis by distance from centre divided by the corresponding half
size. Limit the reach just inside the source so a clipped sample cannot
leave a step at the rim. One 28 × 22 map at up to 2× serves every
thumb width. Apply it only under a held slider. Keep the 5px or 6px
rail and signed fill at their original dimensions.

If the filter is unavailable, keep the translucent face and rim.
Reduced motion, reduced transparency, increased contrast and forced
colours use an opaque body without displacement or stretch.

## Switch in motion

[Glassloom `dev`](https://github.com/cloakyard/glassloom/blob/bab90adc3af20c67c78d833ddb0b3c060d1380e1/crates/glassloom/src/switch.rs#L360-L461)
lets stretch influence the track tint and draws a rim around the lifted
thumb. The web study uses the visible position alone for tint. At a
given point the track looks the same in either direction.

- **Position.** Measure the fraction `t` of the 18px or 20px travel
  from Off to On. Use `t` for both thumb displacement and the blue track opacity.
  Ease this one value over 120ms on tap and release. During a
  [drag](glass-motion.md#picking-up-a-switch), take it directly from the pointer.
- **Lift.** A press raises the glass even at a stop. During a tap, raise
  it through the first quarter of travel, hold it through the middle half
  and lower it over the last quarter. Use the greater of contact lift
  and `min(1, 4t, 4(1 − t))`. This keeps the edge visible as the colours cross.
- **Finish.** At full lift, use 38% `surface` over the track, a 1px
  dark rim in light mode or pale rim in dark mode and a fine inner
  reflection. Return to an opaque face at rest. Keep the body opaque
  for reduced motion, reduced transparency and increased contrast.
  Forced colours use the system palette.

## Light on a moving selection

Watch where the curved end crosses the **W** in Warm. A highlight that
looks right at rest can pass directly under the letter as the glass moves.
This matters most in dark appearance over a bright photo.

Keep the side edge quiet on the lifted face. Confine its brightest
reflections to the top and bottom, fading to zero 5px in. Move the small
upper reflection towards the leading shoulder as the finger changes
direction. Use the press interval of 120ms for that change, ignoring
drift below 2px. The face itself follows the finger directly. Sample the
image only through the common backing. Leave the mark on a solid backing
as it crosses the strip.

Remove the moving reflection with reduced motion, reduced transparency,
increased contrast or forced colours. The [browser measurement](../../docs/air/validation.md#air-glass-selection-in-motion)
checks the midpoint between two slots as well as the resting state.

## Shape and refraction

The [Rust surface][rust] clamps the radius to half the shorter side. At
Regular strength, with an active window and standard contrast, the shader
limits the distance a ray can travel by the local geometry. For a single
capsule use `r` for its end radius. In a joined group of equal circles use the
member radius. In a mixed trio use half the smallest diameter. For a standalone
button use half its shorter dimension.

| Glassloom path                  | Maximum inward sample distance | Depth where the bend ends |
| ------------------------------- | ------------------------------ | ------------------------- |
| [Single capsule][capsule]       | min(45, r)                     | 0.55 × r                  |
| [Joined toolbar members][group] | min(45, 1.07 × r)              | 0.48 × r                  |
| [Standalone button][button]     | min(45, r)                     | 0.49 × r                  |

These are alternative paths. A continuous group around several actions uses
the **single capsule** path. Its contents retain independent hit targets.
Joining separate circles is appropriate only when the silhouette actually
has several lobes. A lifted thumb has its own optical behaviour. Do not
apply the positive capsule displacement to a switch track.

For an interior point the active Regular approximation in logical units is

```text
u = clamp(inwardDistance / max(1, endDepth), 0, 1)
reach = maximumDistance × (1 − sqrt(u × (2 − u)))
samplePoint = position − outwardNormal × reach
```

For the 52px capsule, the edge limit is 26px and displacement reaches zero
14.3px inside. At half that depth the offset is about 3.48px. The centre stays
registered to the image. Scale coordinates, radius, bend and frost together
once when converting to device pixels. The shader also handles continuous
shoulders, subpixel coverage, tone, blur and the directional reflection.
Use the shader for the full shading model.

The [rim study][rim] explains why a white stroke looks wrong over colour.
Let the crest follow the local hue, strongest on the horizontal edges, with a
fainter transition around the shoulders. Retain a fine dark boundary on the
exposed sides. Keep the silhouette fixed across light and dark. A second inner
border, a pale seam between neighbours or a stripe bent across the label fails
review.

## Check the moving background

![The same Regular capsule over a teal and cream split at minus 40, zero and plus 40 logical pixels in light and dark](../../docs/air/evidence/air-glass/split.png)

In this second fixture the capsule stays fixed. The boundary between teal
`#14666f` and cream `#ffdeb0` moves 40px either side of centre. The samples
below are the raw Regular RGB values at device pixel (256, 128). A static
gradient painted into the control cannot produce this response.

| Appearance | Boundary at −40px | Centred       | Boundary at +40px |
| ---------- | ----------------- | ------------- | ----------------- |
| Light      | 255, 239, 192     | 213, 219, 191 | 91, 176, 185      |
| Dark       | 199, 163, 112     | 140, 156, 130 | 31, 121, 131      |

For a neutral check, render `#808080` and inspect the vertical centre line.
The first two interior rows and the centre measure 245, 219, 179 in light
appearance and 202, 174, 131 in dark, per channel. With Air's finish, before
tint, the same pixels read 248, 226, 179 and 205, 182, 131. The crest
brightens slightly while the neutral centre stays fixed. These values identify
this capture. Review the falloff and colour response across renderers
before interpreting single-channel differences.

## Matching Glassloom Regular

![From left to right, Glassloom Regular with the revised tint, the web lens and the CSS fallback. Identical colour stripes and lake scenes in light and dark.](../../docs/air/evidence/air-glass/liquid-bench.webp)

From left to right, compare **Glassloom Regular**, **the web lens** and
**the CSS fallback** with the same 40% or 58% tint. Only the first two
bend the stripe. Across all eight fixtures, the largest mean absolute
difference between the web lens and the tinted reference is 2.01 levels
in the centre and 6.62 at the rim on a 0–255 scale.
[See measurements and limits](../../docs/air/validation.md#air-glass-liquid-surfaces).

### Earlier comparison

Follow the cream stripe where it crosses the blue edge. In the middle column,
a white line traces the capsule and the stripe dissolves under it. On the
right, blue light gives way to coral. Over the lake, the ridge remains just
visible through the centre.

![Glassloom Regular with Air tint, previous web study and refined web study over the same stripe and lake in light and dark](../../docs/air/evidence/air-glass/reflection.png)

The left column uses Glassloom `dev` at [`2204cd0`][regular-tone] with
Air's [lighting and fixed tint](#compose-the-face). Both shaders match
[the original pin][source] byte for byte. The other columns show Chromium
rendering [review 34][before-light] and the review 35 study on the same
pixels. All three use a 180 × 52px capsule at 2×. The [measurements](../../docs/air/validation.md#air-glass-reflection)
also cover flat grey and a sharp colour split.

![Previous and refined Adjust, Export and preset controls over the sky and water in both appearances](../../docs/air/evidence/air-glass/dock.png)

On the phone, look at the water between **Warm** and **Cool**. Preserve
some texture there. Keep the ink still, the blue marker on its own surface
and the 40px glass inside the same 44px target. The 390 × 844px captures
above show the actual editor at 3×.

### How the web study draws the surface

1. **Keep some detail.** Glassloom combines [fine and soft samples][regular-tone].
   Mix 40% of the original backdrop in light mode or 20% in dark with the
   rest softened at 5px. Bend the mixture once. This keeps the two views
   of the ridge together as it crosses the shoulder.
2. **Set tone before reflection.** Approximate the shader in sRGB. For
   luminance `Y = 0.2126R + 0.7152G + 0.0722B` on a 0–1 scale, each channel
   becomes `1.05(C − Y) + 0.60Y + 0.414` in light mode and
   `1.14(C − Y) + 0.45Y + 0.275` in dark. The dark fit simplifies
   Glassloom's curved response at the brightest and darkest values.
3. **Reflect the local colour.** Follow the [surface normal][regular-rim].
   Put the strongest reflection along the horizontal edges and let it
   fade around each end. Keep the small halo inside the silhouette.
   A fine outer shadow separates the sides from similar colours.
4. **Protect the label.** Apply 40% light or 58% dark `surface` over
   the result. Give the band between 2px and 3px about half coverage
   before feathering by 0.8px. A fractional border alone can snap to
   different widths. Keep the first 4px clear of ink.

## Glass without displacement

The Firefox and WebKitGTK captures below document the earlier tint.
Keep the tint, reflection and silhouette consistent when a browser cannot
bend the background. In the first row the stripe takes a straighter path
through the two web samples. In the second, compare the brightness of the
sky and the amount of detail left in the mountains.

![Glassloom Regular with Air tint, Firefox and WebKitGTK on identical curved stripes and lake backgrounds in both themes](../../docs/air/evidence/air-glass/engines.png)

**Check the pixels.** In the [browser comparison](../../docs/air/validation.md#air-glass-browser-finishes)
Firefox and WebKitGTK accepted the SVG filter and left a sharp, unfiltered
image behind the labels. The study now starts with the CSS finish on
supported browsers. It enables the [bend](#refraction-in-the-browser)
only on Chromium, where the moving split tests show actual displacement.
This is an explicit limit of the study. A browser name cannot establish
support on a device. Verify a new renderer before enabling the bend there.

![Phone toolbar and presets before and after. Firefox in light mode above and WebKitGTK in dark mode below](../../docs/air/evidence/air-glass/browser-controls.png)

Use these [CSS settings](../../docs/air/evidence/air-glass/motion/study.css)
on the toolbar, floating Export button and preset strip.

| Appearance | Backdrop in paint order                                           | Tint at 2–3px | Total from 3px |
| ---------- | ----------------------------------------------------------------- | ------------: | -------------: |
| Light      | `blur(2px) contrast(42%) saturate(175%) brightness(143%)`         |           20% |            40% |
| Dark       | `blur(2px) contrast(45%) saturate(253%)`                          |           29% |            58% |

The filters approximate the [Regular tone response](#how-the-web-study-draws-the-surface).
Paint the two bands on the filtered backing itself. On WebKitGTK a separate
translucent layer made the light centre too pale. A second fill inside the
middle band adds 25% light or 40.845% dark over that band. Keep the base
clip at the border box so the softened colour reaches the outside edge.
Add a narrow upper and lower reflection and leave the first 4px free of ink.
The same bounds, focus ring and hit area apply while a map loads, when
the map budget is exceeded and when the browser returns to solid colours.

## Refraction in the browser

Watch the cream stripe where it meets the top edge on the right. It turns
towards the centre, straightens under **100%** and turns again on the way
out. Move the background in the [offline study](glass-motion.md#try-the-study).
The type, focus ring and hit area stay still.

[![Previous blur and refined edge over the same curved stripe in light and dark](../../docs/air/evidence/air-glass/refraction.png)](../../docs/air/evidence/air-glass/refraction.mp4)

[Watch the original bend comparison from review 30](../../docs/air/evidence/air-glass/refraction.mp4).
The first half uses a 128 × 64px capsule. The second uses a 76 × 72px
control on a sharp colour boundary. The left column keeps the previous
8px blur. The right combines a 4px blur with the bend. Both use the same
two coats, edge reflections, shadow and foreground.

Glassloom's [web port at `f9596cb`][fit] on `dev` fits each default lens to
the current short axis. Its [shape checks][shape-test] revisit the original
size and move the image behind one lens and a group of nine. The glass shader and copy
pass still match [the earlier pin][source]. All 15 reference images reproduced
byte for byte. This review changes how we approximate that material on the web.

**Preserve the quiet highlight.** Glassloom's [lighting measurements][lighting]
vary rim width, highlight and halo separately against SwiftUI. At 2× in
dark mode, halving the highlight reduced mean rim error on the compact blue
sample from 11.50 to 8.85 levels, but raised the nine-sample mean from
8.04 to 8.25. Increasing it by half raised the mean to 12.63. These are
Glassloom's Chromium WebGPU results. Compare several colours and aspect
ratios before increasing the strength of the [current reflection](#matching-glassloom-regular).

1. **Fit the visible face.** Measure the painted box after layout. Use half
   the shorter side, capped by its explicit corner radius. The compact
   282 × 36px strip takes an 18px end inside a 44px target. A wrapped strip
   takes the 24px panel corner. Refit when the layout changes.
2. **Bend the backdrop once.** Use the [Regular capsule curve](#shape-and-refraction)
   on the outside shape of the toolbar, floating Export action and preset
   strip. Follow the browser's rounded rectangle so the optical edge meets
   the CSS clip. Glassloom's shader has a more continuous shoulder. The
   comparison uses one Air profile across these three floating tools.
3. **Keep the interaction separate.** The [browser example][offsets] stores
   horizontal and vertical offsets in red and green. Blue holds the strength
   of the reflection. The selected tile, moving thumb, icons and ink stay
   above the filter. Dragging, changing the preview or switching themes
   reuses the same map. The map contains no artwork and stays out of exports.
4. **Limit the cost.** Coalesce resize work to one pending animation frame.
   The study caps map resolution at 2×, 2,048 pixels on either axis and
   160,000 pixels per map. Use the [CSS finish](#glass-without-displacement) while a map loads, when it
   exceeds those limits or if the browser cannot build it. Solid preferences
   remove both the filter and the map. There is no idle animation.

These limits are for the isolated example. Check the actual pixels and
frame times on the target browser before enabling refraction. Accepting
`url()` syntax alone does not prove that a browser displaces the backdrop.
The [browser checks](../../docs/air/validation.md#air-glass-reflection)
set the displacement scale to zero to isolate the bend while holding
blur, reflection and tint fixed.

## Web rendering choices

| Situation                                                      | Treatment                                                                                                                                              |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Detached tools above a renderer that already owns the backdrop | The measured Regular shape and Air label treatment are the visual target. Keep sampling bounded to the necessary area.                                 |
| Floating tools in the [web study](#refraction-in-the-browser)  | Mix fine and soft detail, bend once and [light the group](#matching-glassloom-regular). Never sample each child separately.                               |
| Standard DOM treatment                                         | Use the [CSS finish](#glass-without-displacement) for floating tools and a 13px blur with the same tone curve for panels. Keep menus, fields and reading surfaces opaque. |
| Opaque UI or uncertain support, cost or contrast               | Keep Air `surface`, `ink` and role-specific separation. The target, indicator, name, focus and behaviour stay identical.                               |

The [shared panel](#one-lens-per-surface) replaces the earlier two
coats that left 7.6% of the scene at the centre. A docked sheet blends
down from its top edge over 6px so
the attached sides and bottom have no seam. Keep the menu interior opaque.

Draw the solid version first. A supported filter alone cannot establish
contrast or performance. Prefer solid surfaces for reduced transparency,
increased contrast, constrained devices and failed effects. Respect forced
colours and remove decorative response with reduced motion. On deactivation
let the highlight settle without changing the selection or theme. Avoid
extra passes over the full editor, screen capture, document readback and
idle redraws. No product depends on WebGPU or the study renderer.

For a future implementation, inspect the raw image, resting control, press,
reversal, release, keyboard focus and solid fallback at the same bounds.
Repeat with fine rules, high-frequency text, a photograph, partial occlusion,
scrolling and a scale change at 1× and 2×. A passing surface keeps the
background aligned, every label readable and all foreground geometry stable.
Check cancellable interactions, focus and output independently of still images.

## Reproduce the plates

The [offline renderer](../../docs/air/evidence/air-glass/render.mjs) reads
the [glass shader][shader] and [copy pass][copy] from Glassloom commit
`100ba76f982ab2da50b71da8fc1da3a03aed2bfd`. It checks both SHA-256 digests
before compiling. A separate shader pass calls Glassloom's `continuous_member`
to record the tint ramp, contour coverage and panel falloff in three 8-bit channels.
This leaves the raw material pass unchanged.

The calibration scenes use paths and colour stops. The editor uses the
[alpine illustration](../../docs/air/evidence/air-glass/alpine.webp) generated
for the original Air Glass study. The renderer reads light and dark colours
from [Air CSS](air.css) and draws the controls as static annotations.
These captures use Chromium 156.0.8078.79, SwiftShader and Playwright 1.62.1.
On the Linux host the proposed [type stack](glass-web.md#typography) resolves
to Noto Sans. The current Air stack resolves to Liberation Sans. Both resolve
400 and 500 to their regular face on this host. The renderer measures both
stacks using browser text at 100% and 200% before drawing the proposed one.
Canvas places each line from the font’s ascent and descent. A suffix shares
the value’s baseline. The renderer requires equal digit advances for these
fixtures because Canvas lacks the CSS tabular numeral switch.

From the Cloakyard repository root, supply the local Glassloom checkout and a
fresh output directory. Use Node 24 with Playwright and a WebGPU-capable
Chromium available. `PLAYWRIGHT_MODULE` and `CHROME_PATH` can select external
installations.

```sh
node docs/air/evidence/air-glass/render.mjs /path/to/glassloom /tmp/air-glass-review
```

For the [matched browser comparison](#matching-glassloom-regular), use
the same checkout and browser. The first command writes the four input
scenes and both Regular targets. The check saves both browser captures
and compares the rim, face and sharpness of the colour split.

```sh
node docs/air/evidence/air-glass/render.mjs /path/to/glassloom /tmp/air-regular --calibrate
node docs/air/evidence/air-glass/motion/pack.mjs /tmp/air-glass-motion.html
node docs/air/evidence/air-glass/motion/verify-material.mjs /tmp/air-glass-motion.html
node docs/air/evidence/air-glass/motion/verify-finish.mjs /tmp/air-glass-motion.html /tmp/air-regular
```

Append `--css` to the last command to exercise an unrecognised browser
identity in Chromium. To check another engine, append `--fixtures` instead.
Open the resulting `light.html` and `dark.html` in a 900 × 680px viewport
at 2×. Capture the composited content after the controls settle. Save the
top-left 1024 × 512 device pixels as `capture-light.png` and `capture-dark.png`
in the same directory. Run the last command with `--captures` to score them.
Check that the capture includes backdrop effects before trusting the result.

The default run prints the measurements as JSON and writes `material.png`,
`labels.png`, `split.png`, `editor.webp`, `states.png`, `family.webp`,
`press.png`, `details.png`, `proportions.png`, `scales.png`, `export.webp`, `touch.webp`, `landscape.webp`,
`typography.webp` and `viewports.webp`. The [responsive checks](glass-coverage.md#responsive-export-checks)
use the same export layout for all the device figures. The contact sheet
uses 1× frames. The larger detail figures use 2× frames. For matched
light and dark examples the renderer compares drawing operations, label
content and placement independently of the palette.

All readings precede image encoding. It checks foreground coverage and
contrast, the direction of the moving split and the falloff of the neutral
crest. Compare the images before accepting a revision.

Each 256 × 128 calibration fixture uses a 512 × 256 `rgba8unorm` texture,
five mip levels, linear sampling, one centred member, continuous corners,
26px radius and 45px input bend. Floating groups use their actual positions
and half their height for the radius. Both use normal contrast in an active
window. Only the separate button and selected tile passes set the button flag.

This is a browser replay of pinned Glassloom shading on synthetic content.
Native views, live editor performance, browser parity, touch and physical
display acceptance remain separate checks.

[regular-tone]: https://github.com/cloakyard/glassloom/blob/2204cd0c5c601d1f3b1f3bd3e58b33b4077bc91a/shaders/glass.wgsl#L412-L454
[regular-rim]: https://github.com/cloakyard/glassloom/blob/2204cd0c5c601d1f3b1f3bd3e58b33b4077bc91a/shaders/glass.wgsl#L683-L719
[before-light]: https://github.com/cloakyard/cloakyard/tree/cbf175811ef1639de68630f2693f5cebf69310e3/docs/air/evidence/air-glass/motion
[source]: https://github.com/cloakyard/glassloom/tree/100ba76f982ab2da50b71da8fc1da3a03aed2bfd
[fit]: https://github.com/cloakyard/glassloom/blob/f9596cb02d3e575937eadc64a1d0f8048bb17f63/ports/web/surface.mjs#L5-L31
[shape-test]: https://github.com/cloakyard/glassloom/blob/f9596cb02d3e575937eadc64a1d0f8048bb17f63/site/scripts/test-shapes.mjs#L33-L78
[lighting]: https://github.com/cloakyard/glassloom/blob/f9596cb02d3e575937eadc64a1d0f8048bb17f63/evidence/web/shapes.json
[offsets]: ../../docs/air/evidence/air-glass/motion/refraction.mjs
[previous]: https://github.com/cloakyard/cloakyard/tree/9eb15037fe7ea9493c8da0535730c49eed220f77/docs/air/evidence/air-glass
[web]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/ports/web/glass.mjs#L3-L46
[rust]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/crates/glassloom/src/lib.rs#L445-L459
[shader]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/shaders/glass.wgsl
[copy]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/ports/linux/renderer/copy.wgsl
[capsule]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/docs/research.md#regular-capsule-calibration
[group]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/docs/research.md#refraction-under-moving-content
[button]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/shaders/glass.wgsl#L304-L324
[rim]: https://github.com/cloakyard/glassloom/blob/100ba76f982ab2da50b71da8fc1da3a03aed2bfd/docs/research.md#toolbar-rim-and-highlights
