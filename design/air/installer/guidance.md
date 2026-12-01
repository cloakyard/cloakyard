## Finder installer artwork

The installer has a single light Air canvas, system typography, a family wordmark
and a neutral arrow connecting the app and Applications. Finder supplies both
draggable items and their labels. The Install Guide is a real text file with a
custom folded-paper icon. A graphite question mark printed on the light sheet
identifies it as a help document. Keep the guide legible beside the app at Finder’s 96 pt size and
in a 32 px preview.

The standalone sources live in `apps/macos/scripts/dmg/`. The background renderer
reads `installer.json` for the product name, website and minimum macOS version.
The guide helper attaches `install-guide.svg` to the staged text file before the
disk image is built. Inspect a mounted read-only DMG with its actual Finder
items and confirm the guide contents and Applications alias.
