# Air light study

For floating web controls, use the [Air Glass rendering study](glass-rendering.md).
This page covers the separate landing artwork. Keep its logo tint, light motion
and loading lifecycle within the illustration. Control highlights follow their
own backdrop and input state.

This is the canonical, locally bundled landing light. Product wrappers import
`light-runtime.mjs`; the reference gallery uses the same runtime through
`light-controller.mjs`. Production/device acceptance is tracked per app.

`light-renderer.mjs` defines Air's two illuminated planes using the public
`shaders/core` and `shaders/std` APIs. `light-runtime.mjs` owns lazy loading,
pointer response, theme/resize updates, finite drawing and resource disposal.
The SVG in `components.html` uses the same curve geometry as a permanent fallback.
The horizon wrapper supplies the app logo colour through computed CSS `color`;
SVG edges use `currentColor`. The theme pairs in `contract.md` apply only to
artwork. Shared Air tokens retain neutral planes, UI colours, duration and easing.

Build and verify from the Cloakyard checkout:

```sh
node scripts/build-air-light.mjs
node scripts/build-air-light.mjs --check
node scripts/sync-air-design.mjs --bundle
node scripts/sync-air-design.mjs --bundle --check
node scripts/check-air-design.mjs
vp check
vp build
```

Serve the checkout over local HTTP and point `SITE_URL` at `docs/air/components.html`.
Run `node scripts/test-air-light-renderer.mjs` with `PUPPETEER_MODULE` to check
actual GPU drawing, still mode and offscreen disposal in both appearances.

The build is pinned to Shaders 5.0.1. Its core registers a built-in preset catalog.
Air registers one custom generator. The build adapter
excludes that catalog after checking its exact SHA-256 and export interface.
The pnpm patch simplifies the color-function matcher in the embedded Color.js
0.7.1 parser. A single nonempty argument capture preserves the CSS function
syntax. Review the patch and catalog guard when upgrading Shaders. The local
bundle carries the Color.js notice alongside the notices for Shaders, TypeGPU,
tinyest, tsover-runtime and typed-binary.

The approximately 371 kB gzip payload is lazy and separate from the product build.
The 400 kB build ceiling is a study constraint; production adoption still requires
startup, real GPU/battery and device validation. CPU submission measurements shown
in the reference are not GPU timings or proof of battery efficiency. Formatting
and lint ignore generated vendor assets; the reproducible build check and bundle
hashes validate them instead. Source modules remain linted and formatted.

`sync-air-design.mjs --bundle` copies the controller, self-contained renderer and
licenses into every app's reference directory and writes their SHA-256 values in
`bundle.json`. Each reference runs without a sibling checkout or CDN.

Browser evidence and remaining gates are in `docs/air/validation.md` and
`UX_REFRESH_TODO.md`. Fallback simulations are labelled separately from actual
hardware/browser coverage. No screenshots of KERR or graphics in editing canvases
are introduced by this study.

The 2026-10-12 visibility refinement keeps a finite 900ms arrival. The rear/front
planes begin 24px/12px below their resting position at the 200px reference height;
a light concentration sweeps from 14% of the width toward the pointer target.
Pointer movement slightly separates the two planes as well as moving the light.
The existing 30fps/DPR limits, spring, resting state and disposal remain unchanged.
The stronger edge/glow lives below the hero copy. Reduced-motion and still modes
retain the quiet SVG fallback instead of requesting the renderer.
