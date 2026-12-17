## Finder installer artwork

Air Glass applies to the web. Native Mac windows follow Apple’s Human Interface
Guidelines and use the system’s Liquid Glass controls. Sparkle presents its
standard update, progress and error windows. Keep its consent, release notes,
authentication and verification intact. Do not embed a web update dialog.

Finder supplies the Mac installer’s draggable items, selection highlights and
labels. Keep the 760 × 570 pt background light and still. A single arrow leads
from the app at (204, 282) to Applications at (556, 282). Leave the actual
Install Guide at (380, 464) clear. Its folded-page icon must remain legible at
96 pt and in a 32 px preview. Do not draw extra icons, slots or buttons.

The standalone sources live in `apps/macos/scripts/dmg/`. Render `background.swift`
on macOS with `finder.svg`, the local family mark and `installer.json`. Check the
product name, website and minimum macOS version against the release. The guide
helper attaches `install-guide.svg` to the staged text file. Before release,
inspect the mounted read-only DMG at both display scales, test the Applications
alias and open the guide.
