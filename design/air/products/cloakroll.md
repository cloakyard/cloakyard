## CloakRoll website requirements

**Air Glass review.** The filmstrip keeps its own photographic treatment.
Check the replay action, release link and compact navigation for consistent
focus, including with motion disabled. Keep hardware requirements and
originals handling legible on a solid surface.

- Scope is the static Astro website under `apps/site`: landing, privacy, recovery,
  header/footer, release links and local artwork. Native SwiftUI stays unchanged.
- Preserve the product's Apple silicon/macOS 26+ requirements, actual beta status,
  USB/local-originals behavior, no-overwrite guarantees and pending hardware gates.
- The privacy document preserves `docs/PRIVACY.md` and separately describes website
  hosting. Keep native policy wording and its 28 October 2026 revision unchanged.
- The five-scene filmstrip is neutral frosted glass with a violet edge and visible perforations.
  One exposure and its moving subject identify the still and motion originals in the shared folder.
  The decorative animation is finite (2.66 seconds) and static
  under reduced motion/forced colours/constrained conditions. Preserve its existing
  local lifecycle; no new shader, React runtime or network request is needed.
- Keep the 36px web mark, real synthetic-library screenshots and actual release-index
  destination. Never imply that a website deployment publishes the native app.
- Required website gates: `npm run verify`, `npm run check:worker`, portable Air
  validation, responsive light/dark/keyboard/coarse/enlarged-text and no-JS checks.
  Record scope and evidence in `docs/air/`; native/hardware acceptance stays separate.
