# Cloakyard web menu verification · 9 December 2026

The Air 1.9.1 production build passed the local web navigation checks. The compact Menu expands and fades over 180ms and collapses over 160ms. Selecting **The tools** closes it before scrolling. The full-width navigation remains inline.

- Chrome and WebKit showed intermediate heights on entry and exit, reversed on rapid activation and settled immediately with reduced motion. The first link accepted keyboard focus, Escape returned to Menu and the closing links stayed out of the tab order.
- The home, privacy and recovery layouts were checked in light and dark across phone portrait, phone landscape, tablet, laptop and desktop. Checks included enlarged text, focus and link geometry. The prerendered privacy page retained native disclosure control with JavaScript disabled.
- Additional coverage included directory links.

## Family motion review

| Interaction             | Before                                                                        | Verified change                                                                          | Why                                                       |
| ----------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Open the compact header | The CloakIMG header grew from 68 to 265 CSS pixels in a single frame at 390px | A single grid row grows to fit over 180ms. The chevron and opacity follow the same curve | Links keep their natural line height throughout           |
| Dismiss or tap twice    | The space remained during the fade and disappeared at the end                 | Collapse takes 160ms and reverses from the current size on another tap                   | The summary stays in place and outgoing links ignore taps |
| Follow a section link   | A collapsing prototype overshot headings in WebKit by up to 241px             | The menu closes before fragment positioning                                              | No second scroll or wait for an animation                 |
| Tab into a menu         | The reveal clipped the focus ring at the grid edges                           | Keyboard focus finishes the reveal and releases the clip                                 | The complete outline is visible even on the last link     |
| Resize a reading page   | WebKit could retain the old wrapped row height after resizing                 | Rows use the height of their current content                                             | Closing and reopening returns to the same size            |

**Review decision — approved for the tested web menus.** Native disclosure behavior remains available when the enhanced CSS is unsupported. Reduced motion removes the transition.

## Coverage ledger

| Website     | First section followed by touch | Additional surfaces checked                                         |
| ----------- | ------------------------------- | ------------------------------------------------------------------- |
| Cloakyard   | The tools                       | Directory links                                                     |
| CloakPDF    | Editor                          | Editor Actions and Export                                           |
| CloakDrop   | Product                         | Download and product links                                          |
| CloakResume | Get started                     | Editor Actions and template picker                                  |
| CloakRoll   | Product                         | Download and product links                                          |
| CloakIMG    | Start editing                   | Editor Actions, Export, crop and batch Add step                     |
| CloakTools  | Product                         | Support, source and install contents. License has header links only |

The Chrome family comparison covered 756 home and 360 secondary layouts. The policy suite checked 476 layouts and 29 journeys. The per-site link checks covered 2,924 layout states and 1,070 keyboard checks, including all seven recovery pages. No layout deviations or browser errors were reported by the family or policy comparisons.

The menu-specific test covered 68 layouts across Chrome and WebKit, including an enlarged tablet header and phone and laptop contents. Firefox received a separate 390px check on each home and privacy page using sampled heights over 250ms. Its computed pseudo-element opacity could report the endpoint before the grid settled. Rapid toggles continued from intermediate heights and returned to rest.

The editor checks covered 36 Actions combinations across three editors, two engines, two themes and three compact layouts. The existing Actions sheets already used 240ms entry and 160ms exit. The existing CloakIMG batch menu animated on open and pointer dismissal. Escape immediately returned focus to Add step. No editor motion was retimed.

Reproduce from Cloakyard with seven production origins in the order listed above in `AIR_FAMILY_URLS`. The commands are `node scripts/test-air-menu-motion.mjs`, `node scripts/test-air-family.mjs`, and `AIR_ACTION_MENUS=1 AIR_PROFILES='[[390,844],[844,390],[768,1024]]' node scripts/test-air-presence.mjs`. Set `AIR_PRIVACY_URLS` to the same origins for `node scripts/test-air-privacy.mjs`.

## Limits

Browser emulation covered navigation and the named surfaces. Physical devices, assistive technology, unrelated tool states, native applications and the live deployment were outside this check.
