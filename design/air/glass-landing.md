# Air Glass landing pages

**Review 63 · 17 December 2026 · Web proposal**

[Watch the reflections](../../docs/air/evidence/air-glass/landing/reflections.mp4) · [Try the study](#try-the-scroll-study) · [Compare screen sizes](../../docs/air/evidence/air-glass/landing/reflections-layouts.webp) · [Audit](../../docs/air/validation.md#air-glass-app-marks)

**Let the visitor start immediately. Give the person who scrolls a reason to keep going.** On Cloakyard, the six hanging marks find their places in the directory. On CloakResume, one sample résumé becomes two useful files. The movement should answer a question the visitor has about the product.

The seven current pages already have that structure. The earlier [platform and selection study](glass-web.md#finding-an-app) explored the first decision but left out much of the journey. Bring its shorter routes and glass caption into the existing scroll sequence. Keep [Air 1.11.4](contract.md#landing-pages) in production until adoption is approved.

## Light on the app marks

[![Cloakyard’s six app marks in light and dark. The thin reflections change angle across the wire.](../../docs/air/evidence/air-glass/landing/reflections.webp)](../../docs/air/evidence/air-glass/landing/reflections.mp4)

**Pull CloakRoll sideways and watch the lower edge.** A short flash of amber and blue travels around the rim as the filmstrip turns. Let go. The light settles with the swing. Scroll slowly and the same reflection follows the mark onto its shelf. Reverse the scroll and it retraces the turn.

- **On the wire.** Keep the original symbol sharp. Give the rim two unequal arcs of white light and a soft shadow below. Vary the angle across the six marks so each catches the light from its position.
- **On the way to the shelf.** Move the picture and [its reflections](glass-rendering.md#round-app-marks) together. Keep the blue selection ring outside the rim. The larger touch areas and focus indicators stay independent of the highlights.
- **At rest.** Leave the reflection still. Use a quieter version on the 36px mark beside the name. Keep the surrounding navigation bare. Reserve the colour split for artwork so it never competes with a status, label or keyboard ring.

[Compare the old and new edges](../../docs/air/evidence/air-glass/landing/reflections-compare.webp) · [See the marks at page scale](../../docs/air/evidence/air-glass/landing/reflections-layouts.webp) · [Check the handoff](../../docs/air/validation.md#air-glass-app-marks)

## Product navigation

[![CloakRoll in light appearance and CloakPDF in dark. The app mark and name sit directly on the page between the back and source icons.](../../docs/air/evidence/air-glass/landing/navigation.webp)](../../docs/air/evidence/air-glass/landing/navigation.mp4)

**Leave the top of the page clear.** Centre the app mark and name on the same grid as the opening illustration. Place **All apps** and **Source** at the outer margins. The page colour continues behind them, with no enclosing shape, shadow or divider. The primary action is the first filled control.

- **Phone.** Below 28rem of usable width, show a back chevron and a branch icon. Keep both action names available to assistive technology. Use a 20px icon in a 44px target. Keep the 36px product mark beside a 1.0625rem name at weight 500.
- **Tablet and laptop.** At 28rem and above, show the two labels with their arrows. Use a 1.125rem name. Give each side the same column width so the name stays centred when the labels differ. Align the outer actions with the page gutters, including the wide layout’s 1200px limit.
- **Scrolling.** Reserve 64px below the safe area. As the first heading approaches, soften the content passing behind the links. Bring in [one continuous layer of glass](glass-rendering.md#one-lens-per-surface) over the first 48px of scroll. Feather the lower edge. Keep the app mark and controls sharp and still. Reverse the effect all the way to clear when scrolling back.
- **Limited space.** Below 34rem of height or 20rem of window width, scroll the header away with the page. When text enlargement leaves less than 17rem inside the gutters, put the name on the next line, restore the back label and let both lines scroll. Keep a visible focus ring around each keyboard target.

[Before and after](../../docs/air/evidence/air-glass/landing/navigation-compare.webp) · [All six products](../../docs/air/evidence/air-glass/landing/navigation-family.webp) · [Phone, tablet and laptop](../../docs/air/evidence/air-glass/landing/navigation-layouts.webp)

## The first screen

[Compare the first-screen layouts](../../docs/air/evidence/air-glass/landing/navigation-layouts.webp) · [Earlier sizing study](../../docs/air/validation.md#air-glass-first-screen)

**Make the decision possible while the illustration is still moving.** On CloakRoll, the visitor can see that copying originals takes a USB cable, check the Mac requirements and choose between a release and a sample. The photographs settle into place beside that decision. The words and controls stay still.

Give each product a two-line title and one short description of the task. Put the main action first. Use ↗ for a link that opens the app or its releases and ↓ for **Try the example** on this page. Keep the Mac requirements directly below both actions. Verify them against the current release before shipping.

- **Phone portrait.** Keep the copy, actions and illustration in reading order. Below 44rem of height in a narrow column, allow 16px between copy and art. Fit the whole 4∶3 illustration into the remaining height, allowing an extra 2rem for Mac requirements. Leave room for safe areas. If the content needs more height, let it scroll.
- **Landscape and split views.** Below 48rem of height, use two columns in landscape or at widths of 34rem and up, provided at least 28rem remains inside the gutters and safe areas. Reserve 4% between columns. Keep a tall tablet’s web opening stacked. At 56rem of usable width use the wide layout.
- **Action labels.** Size the pair by the width beside the illustration. Below 20rem of action space, shorten **Open CloakResume** to **Open app**. Keep the product name in the accessible label and the header. Let longer translations and enlarged text wrap onto separate rows. Keep the body at 1rem.
- **Contact.** Match the visible heights of both actions and keep [44px targets](glass-proportions.md#the-scale). The primary fill stays solid. Give the example a quieter face with a narrow reflection. On press, change the tone and shorten the shadow over [120ms](glass-motion.md#contact-and-release). Keep the label, arrow and target fixed. Use the same treatment for the last action on the page.

[Compare the six phone screens](../../docs/air/evidence/air-glass/landing/navigation-family.webp) · [Inspect the first-screen measurements](../../docs/air/evidence/air-glass/landing/opening.csv)

## Frame the example

The [earlier comparison](../../docs/air/validation.md#air-glass-example-framing) shows how the artwork and selector fit together on short screens.

[Watch the scroll to the example and back](../../docs/air/evidence/air-glass/landing/navigation.mp4)

Choose **Try the example** in CloakRoll. You should see both the bird and the control that moves it. On CloakDrop you should be able to compare the file with the receipt and read the entire checksum without another swipe.

**Scroll to the group. Focus the heading.** Put the heading, artwork, selector and longest result inside a single scroll target. In two columns the illustration can start higher than the first line of text. Use the top of the group to clear the glass header. Keep at least 16px above and below the content when it fits. One press of Tab should reach the selected option without shifting the drawing.

- **Phone portrait.** Keep the illustration between the explanation and the choices. On a short screen, reduce the gaps from 26px to 16px and scale the artwork to the available height. The taller résumé sheet gets a lower width limit. Preserve the 1rem body copy and the [touch targets](glass-proportions.md#the-scale).
- **Landscape and split views.** Below 43rem of height, try two columns in landscape or at window widths of 34rem and up. Require at least 28rem of usable width after gutters and safe areas. Give the artwork 40–44% and leave 4% between columns. Align the heading, choices and result on one leading edge. At 56rem of usable width the regular wide layout takes over.
- **Short landscape.** Let the header scroll away. Centre the pair vertically within the available height, capping the inner space at 24rem. Keep the next section in normal flow. Use ordinary scrolling throughout, with no snapping or pinned artwork.
- **Enlarged text.** When the content needs more height, let it grow and scroll. Stack the choices when necessary. Keep every label, the full result and the next action reachable. Keep the selected value as the layout changes.

[Compare CloakResume and CloakIMG](../../docs/air/evidence/air-glass/landing/sheets.webp) · [Inspect the measured clearances](../../docs/air/evidence/air-glass/landing/framing.csv)

## Compare by touch

[![CloakRoll at rest, during a drag and after release. The bird in the movie takes flight while the still photograph stays put. The blue mark waits under Perched until release.](../../docs/air/evidence/air-glass/landing/compare.webp)](../../docs/air/evidence/air-glass/landing/compare.mp4)

Choose **Perched**. Slide the glass towards **Gliding**. Watch the bird in the movie and the small blue mark under your starting point. Lift to keep that frame, or move outside the strip and let go to return to **Perched**.

**Scrolling tells the story. Touch lets the visitor check a detail.** A vertical swipe over a choice still scrolls the page. Pinching still zooms. Let a sideways drag starting on the selected face move the glass directly. As the finger enters another option, show its drawing and caption together. Keep both labels and targets still. Keep focus, the checked radio, the blue mark and the spoken result on the last confirmed choice.

- **At a boundary**, keep the last neighbour through the [4px gap](glass-motion.md#between-two-choices). A fresh tap there goes to the closer option. Keep the [upper reflection](glass-rendering.md#light-on-a-moving-selection) on the leading edge when reversing.
- **On release**, confirm once. Settle the face and mark from their own positions in 180ms. A tap works without dragging. With a keyboard, move the mark and focus immediately. Keep the arrow keys and support Home and End. Escape during a drag cancels the preview and leaves the visit open.
- **On smaller screens**, let the [visible face](glass-proportions.md#the-scale) shrink to 30px on a small or short window and 34px on a compact phone. Use 36px for tablet touch and 40px for pointer layouts. Keep at least 44px of actual hit height. When enlarged text needs a stack, use equal rows, taps and arrow keys. Leave vertical swipes to the page.
- **With reduced motion**, show each result on selection without travel. In forced colours, outline the chosen face and underline its label. Keep a single radio group, reserve the longest caption’s space and announce only a confirmed change.

Make the difference visible at phone size. On the print sheet, darken the short cut guides and keep their strokes at 1.5 CSS pixels as the artwork scales. For two files shown side by side, keep the quieter one legible. Leave sample names, page numbers and checksums anchored as the visitor compares them.

[Compare all six examples](../../docs/air/evidence/air-glass/landing/examples.webp) · [Watch the phone journey](../../docs/air/evidence/air-glass/landing/navigation.mp4)

## Moving between apps

[![Three layouts showing the centred product identity with labelled links on a laptop and tablet, and icons on a phone.](../../docs/air/evidence/air-glass/landing/navigation-layouts.webp)](../../docs/air/evidence/air-glass/landing/navigation.mp4)

Start at **Web apps** and use the small **Mac apps ↓** link beside the heading. Open CloakRoll from its name or mark. Scroll slowly past the filmstrip. The app name stays still as the light changes under it. Choose **Gliding**, then **All apps**. Look for the selected mark on its shelf. Press Tab to reach its source.

**The directory remembers which app you chose.** Put the other platform’s link beside each heading, within the text column. Leave the path of the moving marks clear. Keep both lists in the document. Return to the app link and its reading position even if the URL still names the platform. If a change of width moves the link out of view, bring that app back into view. Starting at a product fragment in a new tab should still give a safe route to the directory.

**Keep the return path visible.** Use the [product navigation](#product-navigation) above each chapter. Leave clear space above the example heading when jumping to it.

- Preserve keyboard access to both links when their labels give way to icons. On return, focus the original directory link.
- When a directory has less than 19rem of inline space, give the description a full line beneath its mark. Keep the marks at rest on the shelves. Protect read order before trying to preserve the flight.
- With reduced motion, keep both routes, all six selectable marks and the same caption. A tap or an arrow key changes the selection immediately. No pull or movement is required. With increased contrast or reduced transparency, use a solid navigation surface.

[Compare the six product headers](../../docs/air/evidence/air-glass/landing/navigation-family.webp) · [Review the earlier directory routes](../../docs/air/validation.md#air-glass-navigation)

## Follow an app

The [earlier PDF and Roll walkthrough](../../docs/air/evidence/air-glass/landing/family.mp4) shows the example controls before the navigation changes.

**Try the same gesture twice.** On a phone, start a vertical swipe on the PDF mark. The page should follow your thumb and leave your selection alone. Come back and tap the mark. A fine rim follows the paper down to the shelf. The caption stays still so the next tap has a reliable target. A sideways pull moves the paper. Keep pinch zoom available.

Choose **Explore CloakPDF** or follow its name on the shelf. Watch the photograph emerge from the sleeve. Scroll until the photograph and notes meet. Choose **Photo first**. Now reverse the scroll. The page order should still be yours. Use **All apps**, Escape or Back to return to your place. The app name on the shelf and its mark share a destination and a single Tab stop.

The [connected study](../../docs/air/evidence/air-glass/landing/Family.jsx) gives each product one short, working example. **Explore** stays in the study. An outward arrow opens the real product, release information, Privacy or Source. These visits use sample content. Keep the actual picker, draft and download paths in the production layouts described below.

| Product     | What scrolling shows                            | What the visitor controls                                              |
| ----------- | ----------------------------------------------- | ---------------------------------------------------------------------- |
| CloakPDF    | Two sheets settle into a binding.               | Put the notes or photograph first. Page numbers stay in reading order. |
| CloakResume | The same work history separates into two files. | Compare a PDF to share with JSON to reopen. Keep both in view.         |
| CloakIMG    | Four copies align on the print sheet.           | Show or hide the cut guides without moving the portraits.              |
| CloakDrop   | A receipt meets the file and the check settles. | Inspect either sample hash in full. Keep the completed check.          |
| CloakRoll   | The still and the short movie enter one folder. | Step through three moments. Keep the still frame and both names fixed. |
| CloakTools  | A smaller copy separates from the original.     | Compare the two files without implying that the original changed.      |

After a [confirmed change](#compare-by-touch), retire that drawing’s scroll animation for the rest of the visit. A cancelled preview hands the drawing back to its previous state. Keep the receipt checked and the originals in their folder once those stories finish. On short screens let the reader continue down to the controls. Never pin the illustration over them.

[Compare the six examples on a phone](../../docs/air/evidence/air-glass/landing/visits.webp) · [Inspect two tablet layouts](../../docs/air/evidence/air-glass/landing/visit-tablet.webp) · [Compare the original six proposals](../../docs/air/evidence/air-glass/landing/overview.webp)

## Page structure

| In reading order      | What the visitor needs            | What changes in Air Glass                                                                                                                                                                        |
| --------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Header                | Where am I and where can I go?    | Keep brand, skip link, real section links, Privacy and Source where offered. Fold navigation into an in-flow Menu when it cannot fit. Close it before measuring the jump.                        |
| First screen          | Can I do my task now?             | A short heading, one sentence, a primary action and a quieter route. Keep requirements and file limits here. Give the illustration one pool of light.                                            |
| First scroll          | What happens next?                | Follow a recognisable object from the opening. Let the light recede as the first useful section enters. Keep the heading visible without waiting for the art.                                    |
| Product detail        | Will it work for me?              | Show real tools, a working sample or a faithful screenshot. Give each example its own reading space. Use fine dividers and whitespace between chapters.                                          |
| Trust and next action | What stays local? What do I need? | State limits alongside the claim. Return to the picker, draft, release or directory. Keep the actual version, source, licence, installation help and recovery links readable on a solid surface. |

Use three layouts. A **directory** groups by platform. A **browser app** lets the visitor start work before explaining the tools. A **Mac product** lets the visitor inspect the app and its requirements before downloading. The comparison images below show the current local build on the left and the proposed first screen on the right. They use the existing marks, illustrations and text.

## Cloakyard

![Cloakyard changes from Explore the apps and Our approach to Web apps and Mac apps, with a glass link under the mobile.](../../docs/air/evidence/air-glass/landing/directory.webp)

**Current.** Explore the apps starts at the browser group. A Mac visitor passes three unrelated entries. The caption and group description say macOS 27 even where the [app registry](../../src/data/tools.ts) specifies 26+. The six marks can already travel into the directory and back.

**Proposed.** Keep the two groups in reading order. Web apps and Mac apps jump to focusable headings. Preserve `#tools`, Curiosity, Our approach and the footer. Let the caption invite scrolling until someone taps a mark or uses the arrow keys. Then offer **Open** for the browser or **View** for a Mac product site. Keep the destination still and reserve the largest wrapped label. The shelf always carries the actual requirement, source and release state. Opening a product requires a separate activation.

1. **Release.** Start from the real mark positions. The caption clears before a mark crosses it. Let the wire and light fade together. Release the pieces travelling farthest first. The moving copies are decorative and inert.
2. **Land.** Measure each shelf after fonts and images settle. Route the marks through the space between listings on wide screens or down the artwork side on a narrow screen. The local image takes over on arrival. Reverse at the same point, including halfway through a flight. A fast jump goes straight to the corresponding pose.
3. **Explore.** The KERR disc changes viewing angle through 15–85% of its passage. Keep the experiment link separate from the six apps. The folio turns when a principle reaches the middle of the window. An explicit choice wins until the reader moves on. Preserve every explanation in the document.
4. **Close.** Start assembling the family mark when 60% is visible. Let it finish once, then hold the final image. A reader returning to the end sees the completed mark. Keep the invitation and footer interactive throughout.

[![Six moments in the scroll, from the mobile through the directory to KERR, the folio and the finished family mark.](../../docs/air/evidence/air-glass/landing/story.webp)](../../docs/air/evidence/air-glass/landing/scroll.mp4)

The [motion study](../../docs/air/evidence/air-glass/landing/build.mjs) runs the real [travel path](../../src/components/mobile/paper-transit.ts), [folio](../../src/components/Principles.tsx) and [closing sequence](../../src/components/GlassMark.tsx). It retains the current shelf nudge and principle buttons. The earlier [selection study](glass-web.md#finding-an-app) covers the reciprocal platform links, shared shelf link and disclosure focus. Keep those interaction checks when combining both studies. Resolve the release mismatch below before publishing product copy.

## Browser apps

![From top to bottom, CloakPDF, CloakResume and CloakIMG. Compare the file picker or first action with the matching illustration.](../../docs/air/evidence/air-glass/landing/web.webp)

### CloakPDF

**Current.** The single-PDF picker sits before a searchable toolkit, with a second route to explore it. The photograph and loose sheet open around a fixed report over 1,450ms. The privacy chapter returns to the picker.

**Proposed.** Keep the blue front sheet anchored opposite the picker. Put Browse files, one-file guidance, keyboard focus and any rejection in the same stable area. Leave search, keyboard shortcuts and individual tool links usable throughout. As Combine & convert arrives, two loose sheets meet and the binding appears. At Secure & sign the seal follows the ink. At On-device AI the source precedes its answer. At privacy the signed sheet slips into its sleeve. Explain optional OCR and model downloads beside the local-file promise. Preserve tier and device guidance.

### CloakResume

**Current.** Start blank and Explore options precede blank, sample and saved résumé paths. The green insert settles in 1,050ms. Visitors can step through three example roles. Later, Keep a copy separates the outputs.

**Proposed.** Keep the role selector next to the illustration, with a stable baseline as the year and employer change. Give a returning draft a clear resume action. Keep template preview, JSON import, restore and replacement decisions explicit. At export, separate the same career history into a PDF to send and JSON to edit. Keep both endpoints visible together. A scroll or sample choice can never overwrite a draft.

### CloakIMG

**Current.** Browse files, Paste and Open editor precede a working saturation example, tool groups and print preparation. A circular loupe follows a harbour scene for 2,300ms.

**Proposed.** Confine coral light to the frame. Preserve the actual colours beneath the loupe. Keep clipboard failure, blank canvas, draft and recent work paths close to intake. The saturation slider and Reset belong to the visitor. Scroll leaves their values alone. At Ready for paper, keep one portrait fixed while four copies line up on the sheet. Cut guides remain an independent toggle. Preserve privacy and the route into the editor.

## Mac product sites

![From top to bottom, CloakDrop, CloakRoll and CloakTools. Keep the Apple silicon requirement and action ahead of the real product demonstration.](../../docs/air/evidence/air-glass/landing/mac.webp)

Each opening action goes to the release section. Keep the actual download as a second, explicit action. On phones the same page helps someone evaluate a Mac app. Keep the Mac requirement visible there. Show the real screenshot in its own colours, with a readable caption. Avoid putting a simulated glass window over native chrome.

### CloakDrop

**Current.** PKG, ZIP and ISO arrive in the teal tray over 1,630ms. The queue shows transfer progress. The verification example matches a digest. The release block offers **RC 5**, while the directory currently groups Drop under **Beta**.

**Proposed.** Carry the ISO into verification. Let the receipt line up before the check appears. Keep both illustrative fragments and their disclosure readable after the first pass. The example cannot certify a real download. Keep resume limits, the release index, checksums, local signing and notarization status with the appropriate actions. Show Apple silicon and macOS 26+. Reconcile the directory label with the release owner before adoption.

### CloakRoll

**Current.** A five-frame filmstrip forms over 2,660ms. The real library view leads into the Live Photo pair and a beta release. The visitor can choose the next frame.

**Proposed.** Keep the violet edge on the strip. Follow one bird into the HEIC and MOV originals. Stagger their arrivals and leave both names exposed in the folder. Next frame changes only the sample exposure. Keep the cable, destination folder, cloud-only limitations, verification and safe handling of originals in the reading flow. Preserve the beta release index and signing guidance for Apple silicon and macOS 26+.

### CloakTools

**Current.** A template, image and link fan into a cobalt tray over 2,460ms. A Mac screenshot leads into Finder tasks. Get CloakTools leads to a public beta installer.

**Proposed.** Unfold the template into a file, separate a prepared image from its original, then trace a link to its matching browser. Let each result move only within its own example. Keep Inspect the sample rule, the installer, checksums and setup help separate. Preserve Finder scope, signing status and the higher macOS 27+ Apple silicon requirement. Leave enough content after the final example for its motion to finish on a tall phone.

## Scroll choreography

[Download the six scroll examples](../../docs/air/evidence/air-glass/landing/chapters.html)
and open the file in a browser. Follow a pair of loose pages into
the binding, then try the same gesture on the receipt. Scroll up
again. The pages come apart while the completed check stays put.
The examples use the current product drawings and their local
timelines. The controls and file operations remain on the product sites.

**One action owns each movement.** Native scrolling controls position. A clock controls a short introduction. A click, key or tap controls a decision. Never snap to a chapter, lock the reader in a scene or let the page change a field, open a picker, download a file or enter a workspace on scroll.

| Behaviour                | Trigger and end                                                                                                                                   | On return                                                                                                                |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Opening illustration     | Start once when visible and ready. Keep its footprint from first paint. Pause offscreen or hidden.                                                | Resume from the held frame. At rest only explicit replay restarts it.                                                    |
| Light behind the artwork | In the proposal take the light from 100% to 36% opacity across the first 80% of the hero’s exit. On Cloakyard use the wire opacity as the driver. | Restore with scroll. Never dim text, focus, a real sample or a screenshot.                                               |
| Reading block            | Keep the existing 4px rise, 0.6 to full ink and feathered edge over 520ms. Only simultaneous siblings stagger by 240ms.                           | Settle by the viewport midpoint or immediately on focus, skip, anchor or fast passage. Already-read copy stays visible.  |
| Reversible demonstration | Let the subject’s own view timeline drive the drawing. Aim to show the outcome before the visitor reads past it.                                  | Reverse with the reader. Retain any manual setting.                                                                      |
| Completed example        | For Drop and Roll, retire the timeline at 94% visibility or after passing the scene. Entering directly shows the result.                          | Hold the check or file pair. Scrolling back should never imply that verification failed or that an original disappeared. |

Retain these ranges from the current implementations. **Cover** measures from the subject’s leading edge entering to its trailing edge leaving. **Entry** covers only its arrival until it fits or fills the viewport. Both are local to the subject. A percentage of the whole document would drift whenever copy wraps.

| Chapter | Timeline and active interval                                                                                      |
| ------- | ----------------------------------------------------------------------------------------------------------------- |
| PDF     | Cover 17–45% to bind, 12–36% for ink, 29–43% for seal, 27–43% for answer. Entry 10–100% to file the signed sheet. |
| Resume  | Cover 18–44% for the two outputs.                                                                                 |
| IMG     | Cover 14–43% for the four copies.                                                                                 |
| Drop    | Entry 45–76% to align, then 76–94% for the check.                                                                 |
| Roll    | Entry 30–72% for the still and 42–92% for motion.                                                                 |
| Tools   | Cover 14–45% separately for each task.                                                                            |

Use the [existing reveal observer](../../docs/air/landing-reveal.mjs) and [timing tokens](../../docs/air/landing-reveal.css). On transparent shelves mask only the ink. A page-coloured wipe would hide passing marks. Link the exit light to existing progress or a CSS view timeline. Cache landing positions, read geometry before writing transforms, remeasure after resize, type changes or menu reflow, and stop drawing after docking. Avoid a second scroll loop, full-window blur or a separate shader for every app.

## Layout and material

- **Phone.** At 390px keep 16px gutters, then heading, task, assistance and art in that order. Let buttons wrap before text shrinks. Use at least 44px touch targets and the [compact visible faces](glass-proportions.md). Preserve native vertical panning even on a hanging mark. At 320px and 200% text let the caption grow, hold its largest label and delay release if focusing the first mark scrolls the art into view.
- **Tablet.** At 820px keep 24px gutters. Stack the three browser app illustrations so the picker or start choices have room. Keep the Mac hero split when both columns fit. The directory can use a split opening and single listings with an open artwork track on the right. Reflow by available width in split view.
- **Laptop and desktop.** At 1280px use 40px gutters. Retain the existing bounded frame at greater widths. Put the illustration opposite the action with a clear gap. Keep three listings aligned per row where they fit. In short landscape windows reduce artwork and empty space first. Respect safe areas and installed-window insets.
- **Type.** Use the [system type roles](glass-web.md#typography). The regular opening uses `clamp(2.5rem, 5.25vw, 4.25rem)` with 1.065 line height and weight 450 where supported. At a 16px root this gives 40px at 390×844, 43px at 820×1112 and 67px at 1280×800. Allow 32–40px in short portrait layouts and 28–44px in narrow two-column openings. Keep body copy at 1rem, left aligned and legible without the light. Preserve document and screenshot typography.
- **Back to front.** Page colour, bounded light, original art and inert moving copies, then sharp text and live controls. Keep visible focus above the selected face. Use [one lens](glass-rendering.md#one-lens-per-surface) on the floating caption. Keep the intake surface quiet, the main action solid and the [overlay order](glass-layers.md) intact. No travelling object takes a hit or enters the accessibility tree twice.

[All seven phones in dark appearance](../../docs/air/evidence/air-glass/landing/phones.webp) · [All seven tablets in light appearance](../../docs/air/evidence/air-glass/landing/tablets.webp)

## When motion is unavailable

Start with the complete scene, real links and stable controls. Reduced motion, forced colours, Save Data, a reported memory of 4 GiB or less, unsupported timelines or a failed asset must leave the relevant content usable. Missing memory information is safe for lightweight artwork. Respect live changes. Prefer a solid caption with increased contrast or reduced transparency. Disable decorative light for print. Preserve direct fragments, Back, keyboard focus and the reading position. Test a missing image, denied clipboard, invalid file, interrupted restore and unavailable release independently of the animation.

## Try the scroll study

With this branch’s pinned dependencies installed, run the following from the repository root. Choose a fresh output filename. Verification uses Playwright and Chromium, with optional `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH` overrides.

**Directory and six product visits.** Put the [six product revisions](../../docs/air/validation.md#air-glass-landing-blueprint) in one folder under their repository names. Pass that folder as the final argument. The builder reads only the opening artwork from those checkouts. It takes both palettes, the frame sheets and the [chapter drawings](../../docs/air/evidence/air-glass/landing/chapters.html) into one offline file. Try `#visit-roll` to start directly at CloakRoll.

```sh
node docs/air/evidence/air-glass/landing/build.mjs ../air-glass-family.html --family /path/to/checkouts
node docs/air/evidence/air-glass/landing/verify-family.mjs ../air-glass-family.html
node docs/air/evidence/air-glass/landing/verify-discs.mjs ../air-glass-family.html
node docs/air/evidence/air-glass/landing/verify-choices.mjs ../air-glass-family.html
node docs/air/evidence/air-glass/landing/verify-header.mjs ../air-glass-family.html
node docs/air/evidence/air-glass/landing/verify-opening.mjs ../air-glass-family.html
node docs/air/evidence/air-glass/landing/verify-framing.mjs ../air-glass-family.html
```

**Directory only.** This smaller version retains the outward links and the playful shelf nudge. It needs only the Cloakyard checkout.

```sh
node docs/air/evidence/air-glass/landing/build.mjs ../air-glass-scroll.html
node docs/air/evidence/air-glass/landing/verify.mjs ../air-glass-scroll.html
```

Open the file, scroll slowly, stop between the shelves and reverse. Jump straight to Mac apps, go Back and select a mark with the keyboard. Then scroll through the principles and the closing mark. The study packages both palettes and the motion sheets for offline review. External links still require a connection. Its bundle size is not a production loading strategy.

The [study stylesheet](../../docs/air/evidence/air-glass/landing/scene.css) also supplies the six product comparisons. Those show full landing pages from the audited builds. The connected study uses shorter visits to test the movement and controls together. See the [coverage ledger and adoption checks](../../docs/air/validation.md#air-glass-landing-blueprint) before changing production pages.
