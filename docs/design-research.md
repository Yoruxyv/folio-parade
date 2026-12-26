# Would someone choose this portfolio after replacing the demo?

## After owner and interaction testing · 25 December 2026

The [44 decisions and implemented outcomes](field-review.md) take precedence over earlier concepts below. The starting point was the Jam Parade skating interaction.

Three replacement tests changed the defaults. In a long archive, clothbound covers stop helping people scan titles, so only three archive volumes remain on the shelf. A new architect’s photographs should never inherit the demo pavilion as project evidence. A second brand application is more informative than simulated ink, so the simulated treatment now requires explicit configuration. The tide slider, visit-only stars and independent separation slider are retired. Pippa’s run remains an intentional part of the illustration template.

The comparison uses fixture builds and browser inspection. The earlier market evidence remains directional. No launch, adoption study or sales experiment took place.

## Earlier consolidation · 25 December 2026

This section supersedes the earlier design proposals. The comparison draws on two development builds, the field research later in this document and the owner substitutions described here. Preference judgments are editorial. No buyer conversion, new sales or first-time editing times were measured.

### Why these ten designs survived

| Portfolio | Visitor need and decision | Check after editing |
| --- | --- | --- |
| [Northfall](../templates/northfall) | The photographer needs the entire composition visible on arrival. The warm mat, contact sheet and separated biography return. The shutter moves only between plates. Magnification starts off and the original file remains linked. | Start with a single winter image, then try a tall frame. Check both subject coordinates with the loupe and open the full print. |
| [Sill](../templates/sill) | A client needs to know which building a drawing represents. The register changes only the photograph and brief. A drawn elevation opens an explicitly independent courtyard study with rotation, a lifting roof and a contact shadow. | Change projects after raising the roof. The selection and study retain separate state. Disable `showModel` and remove a plate. The written brief still stands on its own. |
| [Looseleaf](../templates/looseleaf) | A recruiter can star work in a bound notebook, switch to a continuous, selectable résumé and print it directly. The curved mesh has separate paper faces and a two-part shadow. It releases to live type at rest. | Remove campus activities. Check the project link, interrupt a turn and print with a starred item. The star remains local to the visit and stays off the paper. |
| [Bitfield](../templates/bitfield) | An engineer can tell the story of a build through its brief, constraint and outcome. Reflective sections separate in sequence. The layer labels track projected points. The geometry is a reading aid. | An invoicing tool retains the knot, direct selection and three texts. Only an explicit queue example gets the illustrative interruption controls. No metrics are derived from the geometry. |
| [Second Edition](../templates/second-edition) | A reader first sees the nameplate, lead and illustration. The shelf contains only the remaining essays. Choosing a volume opens an adjustable reader, with a permanent link to the full text. | One essay with no art gets a generated typographic jacket. Check the lead and archive URLs for duplicates. The permanent article works without scripting. |
| [Noctilume](../templates/noctilume) | The exhibit benefits from expressive titles with quiet controls. Instrument Serif Italic, a changing accent and a marked selection separate title, medium and artist note. Only one sample sketch runs. | Replace three studies with one local lamp sketch. The selector vanishes. New sketches own their controls and reduced-motion support. The [font license](../templates/noctilume/public/assets/instrument-serif-OFL.txt) ships with the Latin subset. |
| [Jam Parade](../templates/jam-parade) | The illustrator needs a recognizable shop and enquiries tied to a piece. Clipped prints settle after a filter change. The sample dog skates across the sign on filter selection. Custom logos stay still. | Check the wrap and landing on a phone, then turn both decorations off. A single library commission without an image still opens its brief and prepares an email with that title. |
| [Estuary](../templates/estuary) | Readers can find a paper, expand an abstract and copy the supplied reference. The reflected light follows the illustrated tide without asserting a measurement. | Disable the tide and fieldwork. A year index replaces the scene. Compare copied text byte for byte with the supplied citation. |
| [Overprint](../templates/overprint) | The designer’s name, cream stock, registration marks and restrained offset inks lead again. The reversible roller reveals a proof while the original stays available. The list offers a quick route through the work. | Pull part of a proof and switch views. The original file remains accessible. An identity with no art uses a type-led index with no proof controls. |
| [Daymark](../templates/daymark) | A hiring manager can move between problem and decision while the result remains visible. A quieter floral field supports the device. Quick view and the permanent case have distinct links. | A portrait screenshot exposed a collapsed frame under size containment. The regression now checks both dimensions and the intrinsic ratio. A single project needs no selector. Missing media uses the project initial. |

The lead essay and shelf solve different reading tasks. This is the strongest reason to retain both. The Sill model needs a studio that can justify exhibiting the exercise. For a practice without that connection, the photo-only setting is the better choice. The photography and illustration templates remain especially sensitive to the owner's work.

### Interaction cost

Times below are milliseconds for the experimental build followed by the consolidated build. Each row is **one paired observation**, useful for finding expensive interactions. The median callback interval rounded to 16.7 ms for every run. Intervals include quiet frames after shorter effects end.

| Template | Action | 95th percentile | Longest gap | Main thread tasks | Style and layout |
| --- | --- | ---: | ---: | ---: | ---: |
| Northfall | Next print | 16.7 / 16.8 | 33.3 / 33.3 | 196 / 212 | 9 / 21 |
| Sill | Lift roof | 16.8 / 16.7 | 33.4 / 16.8 | 363 / 589 | 1 / 2 |
| Looseleaf | Gather résumé | 50 / 50 | 150 / 66.8 | 574 / 503 | 101 / 115 |
| Bitfield | Explore build | 33.3 / 33.3 | 150 / 83.3 | 1071 / 987 | 34 / 37 |
| Second Edition | Open book | 16.8 / 33.3 | 50.1 / 50 | 77 / 87 | 15 / 24 |
| Noctilume | Load Undertow | 16.8 / 16.8 | 100.1 / 66.7 | 880 / 814 | 49 / 59 |
| Jam Parade | Filter prints | 16.7 / 16.7 | 16.8 / 50 | 182 / 233 | 46 / 67 |
| Estuary | Raise tide | 16.7 / 16.8 | 16.8 / 83.3 | 503 / 554 | 1 / 1 |
| Overprint | Pull proof | 16.8 / 16.8 | 16.8 / 16.8 | 261 / 217 | 70 / 31 |
| Daymark | Open memo | 16.7 / 16.8 | 16.8 / 100 | 61 / 58 | 9 / 12 |

The change to the moving book jacket removed a costly texture and moved the sheen by transform. A development run showed a 216.7 ms gap and the next run peaked at 50 ms. That second sample still had a slower 95th percentile than the experiment. Bitfield reuses a lighting lookup and softens the grooves. Its CPU rasterizer still cost the most main-thread time here. Looseleaf reuses a transferable pixel buffer and discards superseded input while its mesh worker is busy. Jam Parade’s restored 1.5-second skate replays the wheel and stride animations with each filter press. Remeasuring that pair showed more task time than the experiment despite matching median and 95th-percentile intervals. Sill spends more time drawing its larger study. Daymark and Estuary still showed isolated delays. Repeat the test on target hardware before setting a performance budget.

To reproduce, install and build as in the [README](../README.md), serve the collection locally and open a demo at 1440 × 900 in Chromium. Use normal motion, no recording and no CPU throttle. Open the pavilion first for Sill. Bring the target into view, let it settle for 1.45 s, then activate it. Record consecutive outer-window `requestAnimationFrame` timestamps from pointer down until 2.02 s have elapsed. Take the 50th and 95th percentiles from sorted positive intervals. Compare the changes in DevTools `Performance.getMetrics` counters for task, layout and style recalculation durations. The sampled environment used headless Chromium 158 on Linux. The parent counters exclude some worker, child-frame and GPU costs. These numbers do not measure every presented frame or input-to-display latency.

### Regression practice

Run `npm test` after building. The suite checks the gallery, template archives, interaction state, alternate content and independent article and case routes. Try the scaled preview with the keyboard as well as by touch. Check that the outer page remains in place when following anchors. Check reduced motion and direct printing before releasing a fork.

In the local review, the second owner used one item and a short biography. A separate stress pass used longer Indonesian text, accented French titles, portrait and landscape images and disabled optional sections. Page language and interface translation are separate choices. The samples assume at least one core record. Owners should verify glyph coverage and translate the interface for their audience. Five-minute setup remains a usability goal. Device testing, paper proofs and commercial results require separate validation.

---

## Research and development history

## Ten independent commissions · 25 December 2026

This pass builds on the competitor and usability work below. The question for each design was what a visitor could learn or do while the object moves. The results are implementation and usability observations. We have no new sales, conversion or star data.

| Portfolio and audience | Decision implemented | What the replacement pass changed or confirmed |
| --- | --- | --- |
| [Northfall](../templates/northfall) · landscape photographers | A movable optical loupe samples the contained image. A mechanical shutter closes over a change of print. Turn off the lens or open the full frame to judge the composition. | Horizontal focus alone missed the subject in the dunes. The optional second percentage now sets the vertical sample too. A single photograph drops the strip. |
| [Sill](../templates/sill) · architects | A rotatable, cutaway pavilion sits alongside the project register. The study is explicitly separate from the supplied photographs. | The first phone layout pushed the model below the photograph. The revised order keeps it near selection. A renovation without a photo retains its written brief. Set `showModel` to false for a practice without a use for the pavilion. |
| [Looseleaf](../templates/looseleaf) · students | The pencil traces a mark beside a project. The same item stays marked in the on-screen résumé, including after a paper turn. | A lone club project still works without a campus sheet. Marks clear on reload and stay off the printed document. |
| [Bitfield](../templates/bitfield) · systems engineers | A selected ring moves forward, opens its individual segments and exposes a calibrated inner rim. Matching controls and depth-based picking update the same field of the build. Drag velocity decays on release. | Adjusting the projection kept the top ring away from the labels. The invoice-retry example works with the owner's three fields and no queue example. |
| [Second Edition](../templates/second-edition) · essayists | Book covers take their typography from each essay. The selected jacket opens onto a reader with larger text and a permanent URL. | Linework takes the place of missing illustrations. The single essay has an excerpt, a complete reader and an independent page. |
| [Noctilume](../templates/noctilume) · creative coders | Three studies explore pleats, currents and lenses. Only the selected document runs. Each study controls playback and motion preferences. | Thousands of gradient strokes made the current slow in software rendering. A reusable pixel buffer now accumulates the light. A separate station sketch replaces the entire set without inheriting any light controls. |
| [Jam Parade](../templates/jam-parade) · illustrators | The print stall rehangs work by category. A skating dog moves through the sign. Each brief opens a commission link carrying the relevant title. | Additional rows needed their own hanging wire. A small repeating tile avoids a large repaint. Set `showMascot` to false to omit the character. The single text-only commission needs no filter. |
| [Estuary](../templates/estuary) · field researchers | A movable tide reveals the roots of a procedural mangrove illustration. The research index keeps publication text and copying independent of the illustration. | The rainfall profile omits the complete scene and fieldwork. The tide is illustrative and carries no measurements. |
| [Overprint](../templates/overprint) · brand designers | Two angled screens produce an optional proof over the supplied image. Drag to compare with the original or switch to the compact index. | Eagerly drawing every dot delayed startup. The design now samples a proof on first contact with its controls. A text-only job bypasses the press. The colours are an artistic approximation. |
| [Daymark](../templates/daymark) · product designers | The first two sections become physical notes behind the prototype. Both the status and permanent case remain available. | A portrait screenshot was clipped in the first iteration. The frame now fits the working area. A single project gets a full-width title, status and case link below the study. |

### Reproduce this pass

Run `npm run setup`, `npm run build` and `npm test` from the root after `npm ci` and installing the Playwright Chromium browser. [Collection checks](../tests/collection.test.mjs) cover the interactions, keyboard paths, reduced motion and navigation. [Replacement cases](../tests/replacements.mjs) and [their checks](../tests/replacements.test.mjs) exercise missing files, sparse records and mixed aspect ratios. For independent use, extract any ZIP from `showcase/dist/downloads` outside the repository and run `npm ci` and `npm run build` there. The starters share no runtime imports or external fonts.

The offline studio includes the prior and revised builds, sample-owner variants and an interaction timing table. The desktop and phone comparisons use Chromium viewports. Neither the visual review nor the measurements establish compatibility with a particular handset, screen reader or graphics driver.


## Two flagship revisions · 25 December 2026

The first interactive prototypes served as the comparison build. The design test from [Garner’s demonstration](https://x.com/sgarnerhall/status/2131506109718680013) was whether the viewer could follow a recognizable object through the transition and use what it became. The code and forms here are original. These observations concern execution and usability. They provide no new evidence about demand.

### Decisions made by watching the transitions

- **Looseleaf.** In the old middle pose, the entire leaf faded and seams opened between vertical slices. [The sheet](../templates/looseleaf/src/scripts/sheet.js) integrates a bend from the bound edge, shares vertices, resolves depth and samples different opaque faces. Hold a partial drag on the upper corner and check the text crossing the card. The sampled patch in the regression test must contain ink and zero translucent pixels. A fixed spread, two boards, a travelling clasp release and contact shadows keep the movement in one coordinate system. The profile and skills arrive before their typed counterparts become visible. The document is still HTML, including its links and print layout.
- **Bitfield.** Previously the mobile action could hide most of the effect below the viewport. Now the identity contracts into the masthead and [three arcs](../templates/bitfield/src/scripts/geometry.js) unwind into rings next to the selected work. Interpolating straight through the centre caused the arcs to collapse. Interpolating angles and radii keeps them recognizable. Tap the frontmost surface or use a labelled button. Each ring reads one real field. The model varies with project text, and its dimensions encode no performance or architectural claims. Remove the sample flag to remove the local receipt example.
- **Ordinary data.** Tested both with a long name, one project, short bio and no experience at 320, 390, 768, 1040, 1440 and 1920 CSS pixels. No horizontal overflow in either resting state. An additional 390 px motion test exposed a 12 px overflow during label entry. The labels now arrive from the model side. No new image assets, content schema, runtime packages or hosting requirements.

### What the timings say

Headless Linux Chromium, one visible tab, real mouse clicks, no recording or time controls. Use the same browser for both builds. Load `/demos/looseleaf/` or `/demos/bitfield/` at 1440 × 900 and 390 × 844. After fonts and initialization, click `#resume` or `#explore`. Sample animation frame timestamps for 1.9 s, return to the initial state, allow 2.14 s to settle and repeat for three openings. Intervals pool positive deltas including the first positive offset. Main is the median delta in CDP `Performance.getMetrics` TaskDuration, excluding worker time. Click is the median Event Timing duration to the next paint. All values are ms. The offline review includes individual clicks, script and style costs and a separate paint trace.

| Interaction | p50 old → new | p95 old → new | Peak old → new | Main old → new | Click old → new |
| --- | --- | --- | --- | --- | --- |
| Looseleaf 1440 | 16.7 → 16.7 | 33.4 → 50.1 | 83.3 → 166.6 | 1131 → 331 | 104 → 24 |
| Looseleaf 390 | 16.7 → 16.7 | 33.3 → 16.7 | 66.6 → 33.4 | 1080 → 303 | 72 → 16 |
| Bitfield 1440 | 16.7 → 16.7 | 16.8 → 33.3 | 83.4 → 150 | 1063 → 985 | 64 → 112 |
| Bitfield 390 | 16.7 → 16.7 | 16.7 → 16.8 | 16.8 → 49.9 | 406 → 425 | 32 → 48 |

The previous 200 ms Looseleaf interval did not recur in the fresh baseline. The old click did include forced layout during text capture. Its exact connection to that outlier is uncertain. A separate WebGL experiment on software graphics reached a 200 ms desktop median. [The chosen worker](../templates/looseleaf/src/scripts/renderer.js) reuses one pixel buffer, discards stale poses and waits for actual ink before hiding HTML. In a separate trace the animation canvas was unhidden after 26 ms, down from 96 ms. Worker completion and frame callbacks differ. Desktop tails worsened on both, and Bitfield’s more expensive geometry and compositing increased interaction latency. Screen capture adds overhead. Fine type softens during bends and ribbing can shimmer. These are viewport tests on one host. Physical phones, Safari and Firefox remain unverified.

## Interactive prototype checkpoint · 25 December 2026

The preceding prototype served as the comparison point for this pass. Earlier results below describe earlier builds. The [motion reference](https://x.com/sgarnerhall/status/2131506109718680013) suggested a useful test. Can the viewer track the same object from the first pose to the last, and does the last pose help them do something? The implementations here use original geometry and the owner’s data. They require no artwork or additional runtime packages.

### Decisions from the rendered review

| Observed problem | Change to check | Reproduce |
| --- | --- | --- |
| Following an anchor could pan the outer preview. Clipping alone left the scaled iframe wider than the grid. | The host clips overflow and allows its grid track and item to shrink to zero. | Toggle preview sizes and follow Daymark’s About link by keyboard. The regression checks inner visibility, outer offsets and document width. |
| A reused Northfall label selector assigned the biography to the wrong grid cell. | Scope the assignment to the caption. Give portrait images more room at tablet widths. | Jump to the photographer at 1440, 820 and 390 px. The label comes first and the biography uses the wide column or the next phone row. |
| A single case left an empty Daymark selector and compressed evidence. | Give one case a full spread. Retain the pilot status, a named permanent link and a separate page. Second Edition’s reader also identifies the permanent essay page. | Use the one-record fixtures. Follow each dialog through to its own URL. |
| The lone Noctilume study kept a navigation column. Switching live studies discarded state silently. | Suppress the single-study rail. Disclose the restart for multiple studies. Keep only the selected sketch loaded. | Change Fold, switch away and back. The initial value returns. Test the unrelated station lamp with one record. |
| Sparse image or writing sets retained empty space and small targets. | Give Jam Parade’s solo brief room and stack tall art on phones. Show Sill’s practice text when the index disappears. Open Estuary’s sole abstract. Prioritize Overprint’s mobile proof and cancel stale layout animations. | Run the missing-image, one-record, mixed-orientation, copy and keyboard checks. Change `lang` in each profile for the document language. Labels still need translation. |

### What the flagships prove

**Looseleaf.** Pull the folded corner. A short pull returns to the current page. A longer pull turns it about the punched edge. Choose Campus, then Résumé. The rings release in sequence, the page bends away from the cover and the profile card and toolkit move to their measured destinations. The [renderer](../templates/looseleaf/src/scripts/main.js) draws temporary textures from text ranges, integrates angles along the sheet and projects strips with depth-dependent shading and a cast shadow. A travelling highlight switches the text at the bend to avoid ghost paragraphs. An owner can skip the effect, print directly, and keep links to real work. The résumé uses the same HTML and prints both sections. A single project with no campus history uses natural height on screen.

**Bitfield.** Change shape, open a project, adjust separation and select the outcome. The [surface model](../templates/bitfield/src/scripts/geometry.js) carries the same vertices from the knot or wave to three planes. Depth sorting, copper routes, pins, signal pulses and a moving selected layer give the diagram spatial continuity. The owner’s brief, constraint and outcome remain readable as ordinary disclosures. The original title and stack influence the pattern. The drawing is illustrative and makes no topology or benchmark claim. Removing `example: "receipt-queue"` removes only the sample cut-and-restore interaction. The one-record invoice fixture exercises the complete explorer without it.

### Timing and compatibility

These are local observations from headless Chromium 158 at device scale 1 with normal motion, warm fonts and no deliberate CPU throttling. To reproduce the interaction windows, run `npm run build`, then `npm run preview` from the collection root. Open the standalone demo in Chromium, wait for `document.fonts.ready`, scroll the model into view on the phone viewport and record adjacent `requestAnimationFrame` timestamps beginning immediately before each click. Repeat three forward transitions per viewport with 1.95 seconds for the reverse between runs. Pool the intervals for each row. The Looseleaf windows are 1.69 seconds on desktop and 1.28 seconds on phones. The Bitfield window is 1.40 seconds. Scheduling intervals include preparation work. They do not measure physical display latency.

| Transition | Viewport | Samples | Median | 95th percentile | Longest interval |
| --- | --- | ---: | ---: | ---: | ---: |
| Looseleaf to résumé | 1440 × 900 | 183 | 16.7 ms | 50.0 ms | 200 ms |
| Looseleaf to résumé | 390 × 844 | 219 | 16.7 ms | 33.3 ms | 50 ms |
| Bitfield to planes | 1440 × 900 | 235 | 16.7 ms | 33.3 ms | 67 ms |
| Bitfield to planes | 390 × 844 | 250 | 16.7 ms | 16.8 ms | 33 ms |

The first desktop paper pass had a median interval of 83.3 ms. Drawing one texture per strip, using axis-aligned blits and lowering the temporary resolution after slow frames helped. The occasional 200 ms interval still warrants testing on real hardware. Bitfield keeps its canvas dimensions stable during a morph and suspends its loop off screen. Summing the emitted module code per design and compressing with gzip level 9 gave 191 → 3,729 bytes for Looseleaf and 948 → 4,260 bytes for Bitfield. This comparison excludes fonts, HTML and CSS.

The [browser checks](../tests/collection.test.mjs) and [replacement builds](../tests/replacements.test.mjs) cover the pull threshold, interrupted motion, keyboard controls, print, optional queue, clipboard behavior, linked pages and imperfect content. To repeat the independent packaging check, extract each generated archive into an empty directory outside the checkout, run `npm ci` and `npm run build` in its top folder, and serve `dist` at the root. Check the index and any case or essay pages at phone width. This separate check used the local npm cache with `--offline`, without shared dependency directories.

**Remaining risks.** The moving paper approximates the visible text and nearby content. Unusual fonts, multiline tokens and complex scripts can shift during the handoff. The HTML controls and final document are authoritative. Larger résumés can span pages. The phone data comes from simulated viewports. Safari, Firefox, assistive technology and physical touch latency still need direct verification. A five-minute owner edit, organic stars and voluntary support remain hypotheses. Only these two designs are proposed for creative approval here.


## Implementation follow-up · 25 December 2026

The [original research checkpoint](#original-research-checkpoint) records the baseline. Its measurements and proposals describe the earlier designs. This section records the changes made during review. The [gallery](../showcase/src/pages/index.astro) and [README](../README.md) lead with a printable student project, a shareable design decision and an engineering constraint. All ten remain independent Astro starters. There is no new library, asset pack or account requirement.

### What a visitor can reach

I repeated the [phone visibility check](#work-visibility) at 390 × 844 using Chromium, the default demo records, loaded local fonts, reduced motion and no scroll. These are rounded CSS pixel offsets from the top of the viewport. They measure placement, not comprehension or conversion.

| Target | Before | Revised | Interpretation |
| --- | ---: | ---: | --- |
| Looseleaf first project title, `#projects h3` | 751 | 612 | A visitor can begin reading the project before reaching the yellow skills note. |
| Daymark case action, `.open .read` | 1,039 | 509 | The labelled reading action is now visible on entry. The previous preview already had a clickable area. |
| Bitfield first project title, `summary h3` | 774 | 327 | A reader can scan all three sample builds before reaching the live geometry. |
| Estuary first paper title, `article h3` | 868 | 585 | The publication enters the first viewport even with the example biography and tide. |

### Decisions, implementation and evidence

The [audiences and competing offers](#ten-decisions) below explain the choice of each task. These checks exercise the resulting behavior. They cannot measure whether a buyer prefers it.

| Template | Finding and implemented response | How to challenge it |
| --- | --- | --- |
| [Looseleaf](../templates/looseleaf) | A blank campus sheet weakened an otherwise useful résumé. Empty history removes both the tab and heading. The turning sheet keeps its binder and folded corner. On small screens the pinned profile drops from upright, avoiding a 29 px excursion at 320 px. | Select Campus and print both sections. Remove campus history and print one robotics project. The test checks one PDF page, the source link and the sheet animation at 50 ms intervals. |
| [Daymark](../templates/daymark) | A recruiter following a link lost the outcome. The selector now uses real case URLs. The role, first two decisions or questions, status and summary come from the same record. The sample app screens require explicit opt-in. | Try the one-case delivery example. Follow the dialog to `/work/delivery/`. The prototype status survives and an empty image shows no unrelated walking app. |
| [Bitfield](../templates/bitfield) | Retain the knot-to-wave interaction as requested. A native disclosure gives the constraint, outcome and links. The canvas uses fewer samples on narrow starts, caps drawing at 32 fps and stops scheduling while off screen. Its points are decorative. | Open the invoice queue with Enter. The row precedes the canvas on phones. Try Play with reduced motion enabled and pause again. |
| [Northfall](../templates/northfall) | The mount used to discard much of a vertical photo. The primary print fits the whole frame. The selection marker and contact sheet remain separate from the print transition. Arrow keys belong to the viewer. | Switch between a phone capture and a wide export. One valid photo removes the rail. With none, the build warns and keeps the profile available. A working photography portfolio still needs photographs. |
| [Sill](../templates/sill) | A repeated building outline misrepresented unrelated work. A moving register line identifies the selected drawing. The sheet pairs a full plate and original-file link with year, location, program, optional area and the design constraint. | Inspect both aspect ratios. Remove the bakery renovation image and its area. The written sheet remains usable without an invented elevation or empty frame. |
| [Jam Parade](../templates/jam-parade) | A commissioner previously had to leave the brief to enquire. Full prints now rearrange when filtered. An unillustrated project shows a brief, and its email draft names the piece and prompts for use, deadline and budget. | Open the library brief by keyboard. The test inspects the draft URL without sending mail, checks the hidden filter and returns focus on Escape. |
| [Second Edition](../templates/second-edition) | A long opening pushed the reading action down. Use the supplied deck, then a sentence or a bounded excerpt. The reader and standalone URL preserve the complete piece and the larger type option. | Remove both illustrations and the summary. Compare the bus essay’s first sentence with its last paragraph at `/essays/waiting/`. |
| [Estuary](../templates/estuary) | The clipboard lost the paper URL. The visible blockquote now supplies the exact copied text, with a selection fallback and a status announcement. Tide, fieldwork and illustration can all disappear. | Expand the urban rainfall paper. The test reads the clipboard, checks the full reference and counts the supplied URL exactly once. |
| [Overprint](../templates/overprint) | A cropped proof could hide key work. The poster and detail now lead to full files. The sticky mode control preserves the current job and moves rows that change position. With no artwork, the brief uses the list. | Switch layouts midway through the work. Try the single repair café job and a long contact address. Verify the service remains legible without a proof or inset. |
| [Noctilume](../templates/noctilume) | Replace the fixed drawing instrument with a sketchbook. The selected local HTML study runs in a sandbox. A remote demo can instead link out. The original light curves are a replaceable example with their own controls. | Toggle the station lamp in an unrelated HTML study. A second fixture supplies only a remote link and verifies that no frame loads. Projects needing storage or external services should use their live URL. |

### Reproduce the follow-up

1. Follow the [collection setup](../README.md#preview-the-collection) with Node 24. Install Playwright Chromium and run `npm test` after building. The [collection suite](../tests/collection.test.mjs) covers the gallery, download boundaries, responsive layouts, keyboard use, motion, print and the six permanent example pages.
2. The [replacement suite](../tests/replacements.test.mjs) unpacks real ZIPs and changes only [owner data and examples](../tests/replacements.mjs). It reuses each starter’s installed dependencies for speed. Ten single-record cases, five mixed portrait and landscape pairs and one link-only study are separate builds. The image assertions check decoding, visible dimensions and `object-fit`. A narrow portrait still occupies less of a wide mount. Judging image readability requires a visual check.
3. For independent verification, extract each `showcase/dist/downloads/<slug>.zip` outside the repository, run `npm ci` and `npm run build` in the extracted folder without `ASTRO_BASE`, and serve its `dist/` at the root. I checked each starter this way, including nested pages, local media and fonts. This is separate from the dependency reuse in the regression suite.
4. Each guide starts with `src/data/profile.ts` and one work file in the same folder. The fixtures prove that changing a sample needs no component edits. The five-minute target still needs a timed session with a new owner. Have the owner prepare a bio, one piece of work and a link, start from the running template, and finish when a second reader can find the evidence. Record setup time separately.

**Launch boundary.** There is no new demand or conversion evidence. Keep optional support hidden. Treat 100 GitHub stars as a first milestone and 1,000–10,000 as a longer-term ambition. Validate usefulness with independent deployments and owner feedback before drawing conclusions from stars. The results here come from Chromium and a visual review. Safari, physical devices, screen readers, real printer margins and first-time editing speed still need independent validation.

## Original research checkpoint

The following record describes the pre-redesign version. Use the pinned snapshot above for the original code links.


Research checkpoint · 25 December 2026 · Historical observations from the original prototypes. Use the [current interaction guide](field-review.md) for the released behavior.

**Recommendation for review.** After the fixes, lead with Looseleaf, Daymark and Bitfield, in that order. Each can demonstrate a different result with one ordinary project. Keep ten independent folders. Preserve four directions, substantially rework five and replace the premise of Noctilume within its existing slot. These are proposals. The application, examples, artwork and gallery are unchanged.

| Decision | Templates | What changed my mind |
| --- | --- | --- |
| Preserve the core | Looseleaf, Daymark, Second Edition, Overprint | A printable project, a shareable design decision, a readable essay and a concise job list each have value without hero art. The shared case and printed résumé still need fixes. |
| Rework the emphasis | Bitfield, Northfall, Sill, Jam Parade, Estuary | The phone layout shows a decorative model before the first build. Three of these layouts crop the work. Estuary’s bio and illustration precede the first paper. |
| Replace the premise | Noctilume | Changing a name is easy. Showing original work requires rewriting the demo’s drawing code. |

## Findings that change the brief

1. **What leaves the site matters.** The case status disappears from a shared Daymark page. Estuary copies a citation without the supplied paper URL. Looseleaf prints an empty section. These are more consequential than another animation pass.
2. **A responsive page can still misrepresent the work.** All 96 viewport checks fit horizontally. Four templates rendered broken image elements with a blank filename. A portrait input left only about a quarter of the original visible in Sill’s desktop frame. Containing everything also fails when a phone screenshot becomes 112 pixels wide.
3. **Free competitors already offer visual polish, accessible controls and editing guides.** Our best opportunity is a clear professional task that works with sparse content. A hosted CMS remains a better fit for someone who wants to edit visually. Freefolio has a simpler setup for someone who wants plain HTML.
4. **Stars and support require different evidence.** Comparable collections have crossed 100 stars. No inspected source establishes a likely star conversion rate or a tip rate for these ten. The strongest sales evidence is for established HTML products. Lead with what each template helps someone do.

[Market evidence](#what-people-have-paid-for) · [Launch histories](#how-people-found-and-reused-templates) · [Rendered comparisons](#rendered-comparisons) · [Ten decisions](#ten-decisions) · [Replacement tests](#replacement-tests) · [Review criteria](#review-criteria)

## What people have paid for

I selected alternatives by the visitor’s task and the owner’s editing workflow. The free and paid pairs below are my closest matches among those inspected. The [cumulative ThemeForest list](https://themeforest.net/category/site-templates/creative/portfolio?sort=sales) mixes agencies, multipurpose bundles and individuals. A rank there would answer the wrong question for a one-person starter.

**Sales** below are public, cumulative item counters. Prices are displayed USD asking prices during inspection. An item may have sold under different prices or versions. Ratings describe a subset of purchasers. Individual complaints suggest tests and do not establish current defects or their frequency. I inspected public examples, source and documentation. I had no access to paid source or seller records and conducted no buyer interviews.

| Item and evidence | Sales · price · reviews when relevant | What the buyer evidence changes |
| --- | --- | --- |
| [Ryan HTML CV](https://themeforest.net/item/ryan-vcard-resume-cv-template/reviews/21584603) | 2,060 · $14 · 4.90/5 from 49 | A buyer expected updates seen in another edition. The author distinguished HTML and WordPress demos. Show exactly what the ZIP runs, including print output and what belongs only to the gallery. |
| [Droow creative portfolio](https://themeforest.net/item/droow-creative-showcase-portfolio-template/reviews/25341293) | 1,697 · $18 · 4.85/5 from 40 | One reviewer praised transitions and support. Another disliked excessive movement and difficulty recombining parts. Keep motion tied to the selected object, with essential text readable immediately. |
| [Lenze photography](https://themeforest.net/item/lenze-portfolio-photography-html-template/reviews/6201131) | 1,438 · $17 · 4.71/5 from 75 | One buyer valued customization and support. Another reported an incomplete folder. Check each extracted starter with changed media, including the large view. |
| [Stories blog](https://themeforest.net/item/stories-personal-blog-html-template/reviews/28453702) | 416 · $19 | A complaint about an unscrollable phone menu makes a long essay, enlarged type, close and return a better test than a hero screenshot. |
| [Sciento](https://themeforest.net/item/sciento-html-personal-page-for-scientists/reviews/19501135) | 262 · $20 · 2 reviews | A beginner liked the layout while learning to edit. Useful support for a small editable publication list. Two reviews cannot validate a research niche. |
| [Illustrator](https://themeforest.net/item/illustrator-a-responsive-minimal-portfolio/17378997) and [Nichol Astro](https://themeforest.net/item/nichol-astro-personal-portfolio-templates/56174602) | 35 · $12 and 2 · $14 respectively | Weak observed sales for two relevant offers. Nichol mentions free images and separately excludes demo images. Prove the product with ordinary replacements. Traffic, age, maintenance and channel fit remain confounders. |

**Other offers.** [Cosmic Themes](https://cosmicthemes.com/themes/portfolio/) puts free Horizon beside $79 Quantum. [Lexington’s Pro FolioX](https://lexingtonthemes.com/templates/profoliox) bundles case studies with teaching and selling tools. Keep the individual download and show how an owner edits the project. Listed prices do not establish paid demand.

### Why someone might voluntarily support free code

- Free downloads alone cannot establish willingness to pay.
- The [Empty Spaces author](https://wpshout.com/pay-what-you-want/) reported 100 downloads, six payments and £41 in the first 26 days. An older WordPress checkout asks at a different moment from optional support after a GitHub download. Do not budget on 6%.
- In a [CHI study of GitHub sponsorship, survey results](https://zhangxunhui.github.io/files/CHI_2022_zxh.pdf#page=9), sponsors cited benefiting from a project (85.8%) and encouraging continued contributions (78.4%). These are self-reports among sponsors. [A separate GitHub Sponsors study](https://ctreude.ca/wp-content/uploads/2022/02/icse22a.pdf#page=10) also describes appreciation as a way to participate. Neither study specifically sampled Astro buyers.

**Decision.** Keep every starter freely downloadable without a purchase, sign-in or star.

## How people found and reused templates

These are snapshots from retrieved pages, sometimes cached at different dates. For the original files follow the pinned README links. The early pull request dates are opening dates. Star and fork counts measure different actions. A credited deployed site is stronger evidence of use than either. Launch events establish sequence. Without dated referral and conversion records they cannot identify the share of stars attributable to a README, event or creator.

| Repository · stars / forks | Earliest material inspected and later distribution | What we can borrow |
| --- | --- | --- |
| [Freefolio](https://github.com/OSSPhilippines/freefolio) · 354 / 117 | The [14 Mar 2020 README](https://github.com/OSSPhilippines/freefolio/blob/231ae70a0bd4364f7861ccf6c784d211d2ecfd8a/README.md) linked one Plain starter and offered setup help. On 23 Sep 2022, contributors opened [a new portfolio](https://github.com/OSSPhilippines/freefolio/pull/2) and [README previews](https://github.com/OSSPhilippines/freefolio/pull/7). [Hacktoberfest cleanup](https://github.com/OSSPhilippines/freefolio/issues/52) documents a community channel. | The current README advertises 15+ and zero dependencies. [Plain](https://github.com/OSSPhilippines/freefolio/blob/main/plain/index.html) can be edited directly. We require Node. Earn that extra step through generated case pages, print or reusable data. Keep gallery links easy to check after [a missing repo link](https://github.com/OSSPhilippines/freefolio/issues/95) and [duplicate demo destinations](https://github.com/OSSPhilippines/freefolio/issues/99) were reported there. |
| [Midudev](https://github.com/midudev/minimalist-portfolio-json) · 963 / 412 | [Education](https://github.com/midudev/minimalist-portfolio-json/pull/4) arrived as a proposal on 30 Jan 2024, [a phone hero change](https://github.com/midudev/minimalist-portfolio-json/pull/9) on 31 Jan. The [31 Jan tutorial](https://www.youtube.com/watch?v=Zwh92LTB-Bk) was indexed at about 87k views on a channel showing 449k followers at inspection. The [early README, 1 Feb](https://github.com/midudev/minimalist-portfolio-json/blob/0d75a3a349d45290e31c010e0b2490aee1af8c19/README.md) led with a cover, JSON Resume, design credit and web/PDF use. | Contribution activity predates that README. The [creator’s post](https://es.linkedin.com/posts/midudev_plantilla-minimalista-para-tu-portafolio-activity-7166094687794139136-UZSd) sold a one-file edit and printable CV. Two readers linked personal versions. Those deployments could not be verified in this check. A [public fork](https://github.com/jrodolforojas/minimalist-portfolio) is verifiable. Borrow the demonstrable result. The channel size at launch and expected reach here are unknown. |
| [Astro Nano](https://github.com/markhorn-dev/astro-nano) · 959 / 300 | The [26 Mar 2024 README](https://github.com/markhorn-dev/astro-nano/blob/3cfd4a381eb1bdb43b9564bd914894733e95a9af/README.md) already had a screenshot, deploy button, documentation inside demo posts and a link to the creator’s earlier Astro Sphere. [Astro Themes](https://astro.build/themes/details/astronano/) supplies another discovery surface. [bhog.dev](https://bhog.dev/) explicitly credits modifying Nano into an engineering blog. | [A favicon question](https://github.com/markhorn-dev/astro-nano/issues/3) and [a request for template creation](https://github.com/markhorn-dev/astro-nano/issues/8) identify the gap between admiring and owning it. Point directly to one starter, the first two files and a visible result of the edit. |
| [al-folio](https://github.com/alshedivat/al-folio) · 16.4k / 13k | [Publication source](https://github.com/alshedivat/al-folio/blob/main/_pages/publications.md), [customization guide](https://github.com/alshedivat/al-folio/blob/main/docs/CUSTOMIZE.md) and [user showcase](https://github.com/alshedivat/al-folio/blob/main/docs/SHOWCASE.md) form a durable workflow. [Martin Bulla’s site](https://martinbulla.github.io/) credits the theme and uses it for real academic work. | A bibliography generator solves a recurring problem. Do not infer that a green academic aesthetic will travel with it. Estuary needs a narrower use case. |

**Check against selection bias.** [Dev-Folio](https://github.com/DopestTech/Dev-Folio) showed 185 stars and 49 forks with three entries in its README and an explicit Hacktoberfest invitation. [Portfolio Gallery](https://github.com/Waqas01CP/portfolio-gallery) showed 1/1 despite a no-install pitch. [SaintZet](https://github.com/SaintZet/portfolio) showed 0/0 with a quick-config promise and a preview pointing to another creator’s site. These are low observed attention examples. Differences in exposure, originality, age and community prevent attributing their results to design. None establishes a minimum winning template count.

An [Astro launch discussion](https://www.reddit.com/r/astrojs/comments/1oe2w9r) on 23 Oct 2025 led with multilingual support. One reader reported starring while flagging a project background mismatch. A [100-star post](https://www.reddit.com/r/reactjs/comments/wrjl7g) on 18 Aug 2022 came **after** the milestone. One commenter found components split into an npm package harder to extend. Keep each design’s source local. Both are qualitative signals, with no evidence of how many stars were organic.

## Rendered comparisons

I opened the following live sites in Chrome, inspected the painted layout, DOM geometry and accessible names, and exercised the controls indicated. Desktop was 1536 × 674 except Nano (1536 × 730) and Gouache (1280 × 800). Phone was an emulated 390 × 844. Values are approximate CSS pixels from the document top on fresh navigation. Reopen the link at the listed width, let fonts and the initial transition settle, then inspect the named element’s top edge. Dynamic pages can change. A heading position measures sequence, never conversion or speed.

| Live demonstration | What the visitor actually encounters | Design consequence |
| --- | --- | --- |
| [Freefolio](https://freefolio.web.app/) | The 60 px desktop pitch shrinks to 36 on phone. The first template link starts near y896 in a three-column grid and y1391 in a single column. A GitHub action sits near the top. | Put an actual portfolio choice in the first phone screen of our showcase. Give the current preview area priority over promotional copy. |
| [Quantum](https://quantum.cosmicthemes.com/) and [Nano](https://astro-nano-demo.vercel.app/) | Quantum uses 16 px JetBrains Mono, a 48 → 30 px greeting and social links before recent posts at y993 on phone. Nano keeps its inline navigation and 16/28 Lora reading rhythm as the column narrows from about 600 to 335 px. Its getting-started link moves from y606 to y801. | Let the engineer show one real build before the optional graphic. Keep explanatory labels readable at body scale. Nano’s [700 ms entrance and 300 ms links](https://github.com/markhorn-dev/astro-nano/blob/main/src/styles/global.css) also have a [Safari stutter report](https://github.com/markhorn-dev/astro-nano/issues/39), unconfirmed here. Avoid making text depend on an entrance effect. |
| [Midudev CV](https://print-portfolio.vercel.app/) | A 46/48 name beside a portrait and aligned labels becomes a stacked 34/35 name. Five contact icons precede Experience at y691 on phone. Short link transitions leave the document still. | A student’s project is as important as experience. Remove redundant greeting and skill-sheet height before shrinking type. |
| [Gridfolio](https://gridfolio.framer.website/) and [Fitt case](https://gridfolio.framer.website/projects/fitt) | Dark rounded tiles, 16 px DM Sans navigation and repeated circular arrows tie profile, résumé and work together near y120 on desktop. On phone the résumé starts at y455, Fitt tile y790, title y1035. Following it reveals a brief and process with placeholder prose and an outbound link to Framer. | Copy and destination matter more than tile treatment. Put a real decision and project link together early. |
| [Maria](https://maria.xocoweb.workers.dev/) | 96 → 44 px Hanken Grotesk with a contrasting italic phrase. The work jump moves from y743 to y595, first case title from y1643 to y1443. Enter on Menu opened a named dialog, focused its home link and Escape returned to Menu. | Borrow focus behavior. Daymark already reaches a named case sooner, but the actual reading action lags. |
| [Dwel](https://dwel-template.webflow.io/) · [Webflow listing](https://webflow.com/templates/html/dwel-architecture-website-template) | Plain Arial, about 60 px desktop gutters, a cinematic opener and paired projects starting around y1122. On phone a play control and compact navigation leave the first two stacked projects at y406 and y714. The [detail](https://dwel-template.webflow.io/work/village-pt) relies on the image. The seller documents a style guide. | An intentional change of sequence beats proportionally shrinking the desktop. Sill needs project facts and a full plate before ornamental drafting. |
| [Northlight](https://northlight-gallery.framer.website/) | Small sans controls over the photo, 46 px serif headline on phone, category links wrapping onto two lines. Activating Mono set its pressed state and transitioned the images to grayscale over 600 ms. | The memorable transition changes how the work is seen. Preserve a viewer’s place when changing photographs and put text on a stable matte away from unpredictable contrast. |
| [Gouache](https://gouache-illustrator.framer.website/) | Large Gambarino on ivory, quiet 15 px General Sans controls. The commission action precedes the project section by over 1,000 px on desktop. Phone pitch is 58/58 in a 335 px column. Menu changed into Close with full-size destinations and email. The trigger appeared as paragraph text in the captured tree. | Make a commission enquiry available from the chosen piece. Use a labelled button with keyboard access. The snapshot alone cannot prove a keyboard failure. |
| [Monograph](https://monograph.xocoweb.workers.dev/) | Scale and spacing do the work. The latest title is 60 → 33.6 px Geist, the deck 24 → 18. The next article begins at y589 → y497. The title has a 280 ms transition. No cover needed. | Second Edition should distinguish an excerpt from a full paragraph and preserve a direct URL. Keep the page turn in the reader. |
| [al-folio](https://alshedivat.github.io/al-folio/) | A 900 px desktop column becomes 345 px. The 40 px Roboto name stays large. Contact, bio, news and posts send the first publication title from y1108 to y1810. | Offer a shorter path for a scholar sending one paper. Leave high-volume bibliography management to al-folio. |
| [CARTRIDGE](https://cartridge-studio.framer.website/) | A machine, physical shelf and typed startup title dominate the viewport. On phone I observed the startup sequence, used Next and saw controls for the project, large view and eject. The machine provides a spatial model for browsing. | Keep the idea of selecting an experiment and returning to it. A startup sequence must never gate the title or source. The listing describes a limited non-WebGL fallback. |


## Ten decisions

Preferences about palette, type, sequencing and timing are design judgments. No public source establishes that users prefer our treatment. Prices below are offers unless the sales table identifies a counter.

### 1. [Looseleaf](../templates/looseleaf) · preserve the notebook and print workflow

**For students applying with coursework and little employment history.** [UT Dallas engineering career guidance](https://engineering.utdallas.edu/engage/students/technical-resume-best-standards-and-practices/) values projects from classes and student organizations. The closest free alternative is [Midudev](https://github.com/midudev/minimalist-portfolio-json) with one JSON file. Paid [Ryan HTML](https://themeforest.net/item/ryan-vcard-resume-cv-template/21584603) has demonstrated CV sales. Another [Astro CV](https://astro.build/themes/details/print-friendly-portfolio-cv/) explicitly hides projects in print. Our reason to choose is the same evidence in a distinctive web notebook and the résumé sent to an employer.

**Proposal.** With no campus history, the [page](../templates/looseleaf/src/pages/index.astro) keeps a blank tab and prints its heading. Hide both, collapse the single remaining tab to a heading and keep project, stack and links in print. Retain blue rings, Manrope and Caveat margin notes. Move the yellow skills note below the first project on phones. Turn only the sheet that changes. Recheck print from either tab with keyboard focus and a hovered control, given [this tooltip report](https://github.com/midudev/minimalist-portfolio-json/issues/49).

### 2. [Daymark](../templates/daymark) · preserve the case selector, repair the evidence

**For a product designer with one or two shipped or in-progress cases.** [Nielsen Norman Group’s hiring research, p. 77](https://media.nngroup.com/media/reports/free/UserExperienceCareers_2nd_Edition.pdf#page=77) distinguishes finished screens from process artifacts and finds a use for both. Free [Maria](https://github.com/xocothemes/maria) already [prioritizes featured cases](https://github.com/xocothemes/maria/blob/main/src/pages/index.astro). Daymark helps a reviewer find the tradeoff and its status without hunting through a gallery.

**Proposal.** Keep the blue numerical index and Inter with one Lora italic phrase. Make the first visible row a real link. Surface role, problem, decision and a truthful result or current status before the screenshot on phones. Feed the [page and dialog](../templates/daymark/src/components/CaseStudy.astro) the same summary. Remove implicit [walking and ticket mockups](../templates/daymark/src/components/Mockup.astro) for custom cases. No image should produce a typeset case summary. One case needs no selector. Use one short transition between selected studies and keep the text stable.

### 3. [Bitfield](../templates/bitfield) · rework the hero around a real build

**For backend and infrastructure engineers with few screenshots.** [GitHub’s résumé guidance](https://docs.github.com/en/account-and-profile/tutorials/using-your-github-profile-to-enhance-your-resume) recommends highlighting projects and explaining them. Free [Nano](https://astro.build/themes/details/astronano/) is stronger for regular writing. Paid [Quantum, $79](https://cosmicthemes.com/themes/portfolio/) already has a convincing technical look. Bitfield should let an interviewer inspect a failure condition, the engineering decision and the evidence in one disclosure.

**Proposal.** The [point cloud](../templates/bitfield/src/components/PointCloud.astro) dominates even when experience is empty. On phone, the first project starts at y774. Put the first build and summary ahead of the canvas, keep the acid-green index, Space Grotesk and aligned DM Mono stack/year. Make the active row reveal the actual constraint, test result and available source link. Keep the disclosure usable with native HTML. Demote the rotating shape to an optional desktop detail or remove it. Never imply that its point density represents performance.

### 4. [Northfall](../templates/northfall) · rework the print mount

**For photographers sending a short, deliberately ordered series to an editor.** [Magnum’s portfolio reviewers](https://www.magnumphotos.com/theory-and-practice/creating-a-portfolio/) value sequencing and coherence. Free [Horizon](https://github.com/Cosmic-Themes/horizon) also covers pricing and testimonials with [content documentation](https://cosmicthemes.com/docs/content/). Paid [Northlight, $49](https://www.framer.com/marketplace/templates/northlight-gallery/) offers 60 demo photographs organized by series, order and caption in one CMS. Our opportunity is a short viewing session with a note beside each intact frame.

**Proposal.** A portrait retains about 30% on the desktop stage. Keep Cormorant captions, single mounted print, numbered contact sheet and full-frame dialog. Fit the entire primary image to a neutral matte, reserving focal cropping for thumbnails. Move the selection marker immediately and dissolve only the print. Scope arrow keys to the [active viewer](../templates/northfall/src/scripts/main.js). Exclude missing photos from navigation, drop all controls for one photo and show a clear author-facing message when none remain. A photographer still needs photographs.

### 5. [Sill](../templates/sill) · rework the drawing register

**For a junior architect or small practice with a few renovation studies.** [CCNY’s review guidance](https://www.ccny.cuny.edu/architecture/grad-application-portfolio-tips) calls for process drawings as well as outcomes. That is admissions evidence, with uncertain transfer to prospective clients. Free [Morrow House](https://www.framer.com/marketplace/templates/69771/) offers fuller studio pages and CMS. Paid [Plan & Section, $49](https://www.framer.com/marketplace/templates/plan-section/) already has a schedule, keyboard comparison and units. Its notes flag placeholder drawings and fixed phone-link widths. A project register by itself cannot distinguish us.

**Proposal.** A vertical drawing loses three quarters of its area and [one decorative house](../templates/sill/src/pages/index.astro) stays the same for every building. Remove the unrelated elevation. Use the fine grid, Jost metadata and light Cormorant title as a real sheet. Selecting a row should expose an uncropped plate, year, program, optional area and one design constraint together. Keep a legible facts-only plate without media. Move only the registration rule, with no sweep obscuring a drawing. Test a vertical section and a wide plan in sequence.

### 6. [Jam Parade](../templates/jam-parade) · rework for commissions

**For illustrators taking editorial and poster commissions.** [Illustrators Ireland](https://www.illustratorsireland.com/commission/) identifies schedules, fees and licensing as part of the enquiry. Free [Astro Art Portfolio](https://astro.build/themes/details/astro-art-portfolio/) supplies Notion and PhotoSwipe. Paid [Gouache, $49](https://www.framer.com/marketplace/templates/gouache/) leads visitors to commissions. A local print rack can let a client start an email referencing the exact piece and medium without setting up a CMS.

**Proposal.** The long name leaves an isolated exclamation on desktop. The [art dialog](../templates/jam-parade/src/pages/index.astro) explains the brief but sends visitors elsewhere to enquire. Bind punctuation to the last word or drop it. Keep pink and yellow mounts, Fraunces and oversized edition numbers. Preserve the complete artwork inside each mount. Replace an absent piece with a labelled text brief, hide irrelevant filters and offer an email with the chosen title as subject. Prompt for usage and deadline. Keep the useful filter rearrangement and remove competing bounces. This segment still needs evidence of demand for code-based editing.

### 7. [Second Edition](../templates/second-edition) · preserve the text-first reader

**For an essayist pitching a few selected clips.** [Editors interviewed by The Open Notebook](https://www.theopennotebook.com/2021/09/21/making-first-contact-with-editors-from-your-desk/) discuss links to work samples and the limits of judging a pitch by clips. Free [Monograph](https://astro.build/themes/details/monograph/) is better for a Markdown archive and search. Paid [Notes Journal, $149](https://www.framer.com/marketplace/templates/notes-journal/) offers categories and CMS publishing. Our advantage is a small authored issue with a readable opening, text-size control and a permanent link to a particular piece.

**Proposal.** Keep the red Playfair masthead, Lora body, restrained rules, reader progress and keyboard return. The [feature](../templates/second-edition/src/pages/index.astro) reproduces the whole first paragraph, even if there is a summary. With a 413-character lead the reading link lands at y789 on phone. Use the existing summary as a deck when supplied. Otherwise use a short opening excerpt ending at a sentence boundary. Keep the full essay intact at its URL. Let a short page open immediately and confine movement to the reader edge.

### 8. [Estuary](../templates/estuary) · rework the field guide as a selected bibliography

**For an early-career researcher sharing a handful of papers.** Free [al-folio](https://github.com/alshedivat/al-folio) automates bibliographies. Paid [Sciento, $20](https://themeforest.net/item/sciento-html-personal-page-for-scientists/reviews/19501135) targets a single academic page. [Crossref](https://www.crossref.org/display-guidelines/) recommends full DOI links alongside bibliographic information. Estuary is a plausible choice for someone who wants to send a short list with abstracts and copyable references without a bibliography toolchain.

**Proposal.** Preserve the year gutter, Fraunces headings and IBM Plex Sans publication details. Move the first entry above optional illustration and field notes on mobile. Make the coastal wave and fieldwork optional so another discipline can use it. The [copy action](../templates/estuary/src/scripts/main.js) reads a [blockquote without the URL](../templates/estuary/src/pages/index.astro). Include the supplied canonical link in the visible and copied citation once. Keep selection fallback, a status announcement and brief disclosure motion. Never invent a DOI.

### 9. [Overprint](../templates/overprint) · preserve the two reading modes

**For independent brand designers pitching a short list of identity jobs.** [Practitioners interviewed by Creative Boom](https://www.creativeboom.com/tips/creatives-share-portfolio-tips-that-really-work/) want context for the brief and reasoning. Free [Roster Studio](https://www.framer.com/marketplace/templates/roster-studio/) derives several views from a CMS. Paid [Pinwheel, $49](https://www.framer.com/marketplace/templates/pinwheel/) carries selected services into a brief and depends on layer names for filtering. Choose Overprint for a typographic service index that can also show the applied design, with no pricing configuration.

**Proposal.** Preserve the condensed Bebas Neue masthead, fluorescent registration bar and poster/list switch. Keep the same job in view and focus on the switch. Animate only items that change position. The [poster](../templates/overprint/src/pages/index.astro) offers no full-image route and shows just 29% of a tall input on desktop. Fit logos and letterheads, link to the full file and render a strong service-and-brief row if the image is missing. Avoid reserving a blank poster.

### 10. [Noctilume](../templates/noctilume) · replace the fixed light instrument

**For creative coders sending one runnable experiment to a collaborator.** Free [Game Dev Portfolio](https://github.com/JohnAllAlong/game-dev-portfolio) already separates a [project shell](https://github.com/JohnAllAlong/game-dev-portfolio/blob/main/p5-template.html) from a [replaceable sketch](https://github.com/JohnAllAlong/game-dev-portfolio/blob/main/projects/die/sketch.html). [An artist’s p5 gallery](https://github.com/ben-tiki/p5js-sketch-gallery) shows that organizing original studies is real practice. Paid [CARTRIDGE, $79](https://www.framer.com/marketplace/templates/cartridge/) supplies strong spatial navigation, but its machine displays images, and some labels and type require code edits. These are different products covering opposite halves of the task. This is the least proven commercial direction.

**Proposal.** Renaming a project still plays the [same equations](../templates/noctilume/src/scripts/main.js). Replace the fixed three-drawing choice with an owner-supplied local sketch or a direct demo link, a plain-language instruction and optional source. Keep the dark instrument surround, numbered study labels and explicit play/pause only when the work supports it. Hide the selector for one piece. Show notes and the link immediately, even if drawing fails. No universal fold slider, custom engine or new dependency. The test is whether one unrelated sketch can replace every visible trace of the demo without editing drawing math.


## Replacement tests

These are observations of the existing application. The later handoff tests are additional to the 96 layout observations. All content substitutions were in copies of the generated starter ZIPs outside the repository. No website changes or new demo artwork were made.

### Reproduce the inputs

1. To repeat the checks against the current version, follow the [root build instructions](../README.md#preview-the-collection). Inspect `showcase/dist/demos/<slug>/` for the built previews. Extract each `showcase/dist/downloads/<slug>.zip` separately. Run `npm ci` in the extracted folder if dependencies are absent. The audit reused the installed template dependencies. It did not retest ten clean installs.
2. In each copy set `src/data/profile.ts` to name **Alexandria Putri Wijayakusuma**, bio **I work independently in Medan.**, email `hello@alexandriaputri.example`. Empty the image string on cover, author art, illustration and fieldwork wherever present. Clear Bitfield’s experience and Looseleaf’s campus arrays. Set Daymark’s heading pieces to “I design tools for”, “local”, “businesses”.
3. Keep the first work record, replace its title using the table below and retain unmentioned example fields. Set Daymark’s slug to `delivery` and summary to “Awaiting the next round of testing.” Set Estuary’s authors to “A. P. Wijayakusuma and K. Lim”. Use “Shot from the pier.” and 50% subject for Northfall. Null Overprint’s inset and empty Second Edition’s summary.
4. For Daymark, Jam Parade, Northfall, Sill and Overprint, set the first image to a plain **390 × 844** screenshot placed in `public/assets`. For the pair test, keep the original second row and give it a **1440 × 900** screenshot. The inputs were existing phone and desktop captures of our own showcase, with “Prototype on mobile” and “Prototype on desktop” alt text. Any images of those dimensions reproduce the crop geometry. These are proxies for mixed formats. They cannot establish the quality of a real photograph or a client’s copy.
5. In the empty variant use one row and `image: ""` on those five. Also rerun Second Edition and Estuary with optional profile art omitted. Those last two duplicate their one-record state. Rebuild each copy with `npm run build`, serve its `dist` at the origin root and open at 1440 × 900, 390 × 844 and 320 × 844. Node 24.24.0, Playwright 1.62.1 and headless Chromium 158.0.8127.0 were used. Local assets only, reduced motion, wait for `document.fonts.ready` and eager image decoding to settle.

**Coverage.** 10 original + 10 one-record + 5 mixed pairs + 7 empty variants = 32 runs at three widths, 96 observations. Zero page-level horizontal overflow. Two repeats bring the distinct configurations to 30. None of the tests measured a real user’s preference.

### Work visibility

Numbers are desktop / 390 px phone top edges in CSS pixels, using `Math.round(document.querySelector(selector).getBoundingClientRect().top)` at scroll position zero. They measure the first named project or selection row, which can be much earlier than a readable description. Compare the two states within a row. These elements serve different purposes across designs.

| Template · selector | Original | One record | Replacement title and result |
| --- | ---: | ---: | --- |
| Looseleaf · `#projects h3` | 306 / 751 | 306 / 690 | Borrowing equipment from the robotics club. The long name fits. At 320 px the original project only starts at y802. |
| Daymark · `[data-select] strong` | 530 / 372 | 497 / 350 | Fixing delivery instructions in a shared household. The original `.open .read` label starts at y1039 on phone, at y1011 with one case. The whole preview is already a link. |
| Bitfield · `summary h3` | 589 / 774 | 466 / 741 | Retrying failed invoice uploads on unreliable connections. Empty history disappears correctly. Shape controls remain before the work. |
| Northfall · `article h2` | 236 / 407 | 243 / 409 | Last ferry before the afternoon rain. One image removes the rail. Full frame preserves the image but the default composition changes. |
| Sill · `.entries button` | 476 / 135 | 559 / 154 | Two rooms above a family-owned bakery. Easy to find. The description only begins at y730 on phone. |
| Jam Parade · `.tiles button span` | 403 / 482 | 590 / 642 | Reading together at the public library. The single-category filter disappears usefully. Desktop punctuation and artwork framing need work. |
| Second Edition · `#feature h2` | 335 / 251 | 442 / 263 | What the last bus home taught me about waiting. Keeps the hierarchy with no cover, author art, summary or archive. |
| Estuary · `article h3` | 265 / 868 | 265 / 693 | Water quality after the first heavy rain in three urban streams. Optional plates disappear. The combined short bio and missing art bring the paper up 175 px on phone. |
| Overprint · `article h2` | 552 / 371 | 591 / 358 | An identity for the neighbourhood repair café. Long condensed type wraps well. List mode survives the missing inset. |
| Noctilume · `#title` | 258 / 497 | 251 / 504 | Your shadow on the station wall. The redundant one-item selector and existing demo drawing both remain. |

### What the frames keep

For `object-fit: cover` the estimated visible fraction of the source is `min(frameAspect / imageAspect, imageAspect / frameAspect)`. For `contain` the same ratio describes occupied frame area. Borders, clipping, overlays and where the subject falls may change the practical result. After decoding, count `img` elements with zero natural width, including hidden thumbnails or dialogs. Several failures can represent one missing file.

| First image | Desktop / phone visible area | Blank image run |
| --- | --- | --- |
| Sill | 25% / 35% | 1 broken element, no full-image route |
| Overprint | 29% / 40% | 1 broken element, switch to list still works |
| Northfall | 30% / 32% | 3 broken elements including secondary copies |
| Jam Parade | 32% / 46% | 2 broken elements including the detail view |
| Daymark | Entire image, 31% / 31% frame occupancy | 0 broken elements, unrelated sample app appears |

The mixed pair exposes a real tradeoff. On a phone two Jam Parade tiles are 148 px square. They show about 46% of the portrait and 63% of the landscape. Overprint’s desktop frame fits the landscape almost exactly while losing most of the portrait. Test both orientations in each position before accepting a fixed crop.

### Following the work out of the homepage

- **Looseleaf.** Print the one-record version using the CSS page size, then inspect the PDF text. It fits one A4 page with the project and a stranded “On campus” heading. Fitting the page alone gives a false pass.
- **Daymark.** In a further isolated copy with no screenshot, use just Problem and Decision sections about a shared address and moving the delivery note from account to order. Keep the testing status in `summary` alone. At 390 px the index contains the status. Open the dialog and then `/work/delivery/`. Both omit it and show the sample walking screen. Escape from the dialog correctly restores focus.
- **Estuary.** Set the venue to “Urban Streams Working Papers” and `url` to `https://example.org/papers/rain`. Expand by keyboard, use Copy reference with local clipboard permission, compare the plain text with the Read paper link. The link points to the supplied URL and the copied text ends at the venue.
- **Second Edition.** With a 413-character opening paragraph and a short second paragraph, Continue reading moves to y805 at 320 and y789 at 390. In the opened reader, Larger text set its pressed state without horizontal overflow at 320, 390 or 1440. Escape returned focus to the opener at all three widths.

### Keyboard and motion

At 390 × 844, reload with reduced motion and Tab from the page start to the specified control, then press Enter. In separate runs with each motion preference, focus the same target, wait out entrance animations, press Enter and inspect `document.getAnimations()` on the next frame. Times are declared durations of representative effects, excluding delays. They do not measure frame rate or blocking time.

| Control | Tabs | Normal motion observed | Recommendation |
| --- | ---: | --- | --- |
| Looseleaf · Campus | 6 | 500 ms page turn plus pin and ink effects | Turn only the changed page. Keep print still. |
| Daymark · second case | 7 | 600 ms unfold, 700 ms rise, 900 ms drawing | Keep the title and status stable. Crossfade the changed screen. |
| Bitfield · first summary | 9 | 400 ms disclosure with a 550 ms entrance | Remove a detour through the model controls. |
| Northfall · second thumbnail | 6 | 750 ms print and 600 ms caption | Keep the caption readable through a shorter print change. |
| Sill · second project | 3 | 700 ms wipe, 500 ms entry | Move the register marker while the plate remains visible. |
| Jam Parade · first category after Everything | 7 | 410 ms rearrangement after several entrance bounces | Keep spatial continuity when filtering. |
| Second Edition · Continue reading | 6 | 460 ms reader entrance | Preserve Escape and return focus. Avoid fading the text twice. |
| Estuary · first abstract | 6 | 360 ms annotation, 1,350 ms tide entrance | Give the abstract priority over the tide. |
| Overprint · List | 5 | 360 ms row effect with stagger, 1,200 ms opening ink effect | Keep the chosen job in place through the mode change. |
| Noctilume · second study | 7 | 600 ms scan and continuing canvas | Make motion depend on the supplied study. |

All ten actions were reachable and changed state. Focused elements had solid outlines in the sampled flows. Reduced motion suppressed sampled CSS and Web Animations effects. Separately, I compared canvas pixels 400 ms apart before and after keyboard activation of Play/Pause. Both Bitfield and Noctilume were still by default with reduced motion and changed after Play. Under normal preferences both changed until paused. Preserve this behavior. These probes do not establish contrast compliance, screen-reader quality, Safari performance or comfort over a long session.

## Review criteria

**GitHub first.** The [current README](../README.md) already shows three examples and an install path. Use its first three spaces to demonstrate outcomes, in order, with Looseleaf’s web-to-print change, Daymark’s case-to-permalink continuity and Bitfield’s project disclosure without an image. Show one ordinary replacement beside the polished result. Keep a direct path to the matching folder. In the existing showcase make a working preview and free ZIP easier to reach than the pitch. No additional site, package or analytics service is required.

**What would change this recommendation?** Before calling a direction launchable, have an intended owner select one folder, replace a project and produce a valid shareable result without help. Ask a second person to find the evidence from the shared output. For image-led work, include one portrait and one landscape. For Noctilume, require a different sketch. If these tasks still need template surgery, reconsider the premise. None of these human sessions has happened yet.

**Treat 100 stars as a milestone.** Once public, record existing GitHub traffic, referrers, unique clones, stars and credited deployments separately over the first two weeks and again in the next two. Note any outside promotion dates. Clones include automation and omit ZIP users. An increase after a post cannot establish attribution. Prioritize real deployments and repeated points of friction when the numbers disagree.

**X later.** The best candidate for a short launch demonstration is one uninterrupted action with user content, such as a student’s project turning into a printable résumé. A second candidate is a study launching from its source-backed entry. These are editorial hypotheses. There is no launch post, reach estimate, paid conversion evidence or validated audience preference for our collection yet. Keep support hidden and stop here for review.
