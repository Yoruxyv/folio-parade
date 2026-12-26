# What visitors can do in each portfolio

These 44 decisions compare the earlier Pippa prototype with the current templates. The goal is to preserve the character of each design while making the work and its evidence reachable with ordinary owner content. The decisions are product judgments. Star growth, time to customize, buyer conversion and willingness to tip remain unmeasured.

For a quick check, open any template’s README, edit the two data files and run its local build. Run the repository’s `npm run build` and `npm test` to exercise the gallery, static pages, downloaded source fixtures, accessibility fallbacks and signature interactions in Chromium. The tests use illustrative content. A rendered example does not validate a creator’s credentials, a paper’s DOI or a commercial claim.

## [Northfall](../templates/northfall/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 01 | Contact sheet and stepping | Keep | Select any thumbnail or step through the series. The selected print and rail stay together. A solo print has no strip. |
| 02 | Iris shutter | Refine | A deliberate change closes the iris. A second choice within 440 ms cancels the running effect and cuts to the requested print. |
| 03 | Movable loupe and zoom | Conditional | The loupe starts off. Fit and device scale cap the lens at native source detail. Below 1.2× the control disappears. Zoom stays on one line. |
| 04 | Full frame and original | Keep | The large view links to the file. Without scripts all prints have direct links alongside their captions. |

## [Sill](../templates/sill/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 05 | Project register and wipe | Keep | The register opens a matching plate and description. A supplied contribution appears under its own label. Ordinary fragment links work without scripting. |
| 06 | Full architectural plate | Extend | A photograph and a real drawing of the same project can trade places. Each links to its own file. Either can stand alone. |
| 07 | Open and rotate pavilion | Conditional | The starter pavilion is clearly labelled as an independent demonstration. Replacing Harbor House turns it off with the default configuration. |
| 08 | Lift and reseat roof as a project story | Separate | Opening the roof still explains that study. A commission’s own drawings and photographs carry the project story. No project generates a pretend model. |
| 09 | Practice and contact | Refine | Practice details and contact work inline. The dialog replaces the inline presentation once it can open. |

## [Looseleaf](../templates/looseleaf/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 10 | Page corner and section tabs | Keep | Drag the folded corner, cancel a partial turn or change tabs by keyboard. A single section has no false tab choice. |
| 11 | Gather into résumé | Keep | The ring-bound layout unfolds into selectable résumé content. Reduced motion changes views immediately. |
| 12 | Direct print and project links | Keep | The print button skips animation and prints both populated sections. The static page also prints. Each optional source or demo uses the owner’s URL. |
| 13 | Visit-only pencil star | Remove | Remove the visit-only project stars. See projects now focuses the first project section and sends the pencil along the heading. No bookmark storage. |

## [Bitfield](../templates/bitfield/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 14 | Build log, next and evidence links | Extend | Native project disclosures stand alone. Selected projects carry source and live links into the expanded reading area where provided. |
| 15 | Explode, tap layers and reassemble | Refine | Choosing a layer changes its isolation and the visible project text together. Returning to the assembled geometry keeps the build log available. |
| 16 | Drag, rotate and pause | Keep | Drag or use rotation buttons. Pause and reduced motion keep the controls usable while stopping automatic movement. |
| 17 | Knot or wave | Keep | Choose either procedural form in overview. Both work independently of project data. |
| 18 | Manual separation slider | Remove | Layer choice now drives separation. No additional amount slider competes with the three reading choices. |
| 19 | Cut and restore link | Conditional | Both the Relaybox title and explicit receipt example are required. Edited projects keep the geometry without the recovery exercise. |

## [Second Edition](../templates/second-edition/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 20 | Featured piece, shelf and opening jacket | Refine | The opening piece and three curated archive volumes get inline readers. Older titles link directly from the date index. |
| 21 | Reader, close and progress | Keep | The selected reader opens from its cover. Text remains selectable, reading progress responds to size changes and Escape closes it. |
| 22 | Larger type | Refine | Text size follows the reader across dialogs and standalone essays in the same tab when session storage is available. |
| 23 | Permanent essay link | Keep | Every slug has an independent article route. A large archive creates only four dialogs. |

## [Noctilume](../templates/noctilume/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 24 | Study selector and restart | Refine | All study descriptions and destinations are present before enhancement. The selector mounts one sketch and unloads it on a change. A restart notice explains why. |
| 25 | Play, pause, drag and Fold in sample works | Keep | The supplied sketches retain their own playback and Fold controls. The surrounding arrow keys are scoped to gallery navigation. |
| 26 | Open sketch, external demo and source | Refine | A local HTML study can open in its own tab. External demos and repositories are ordinary links. Invalid or missing destinations are omitted. |
| 27 | Studio information and enquiry | Refine | The artist statement appears inline until a working studio dialog takes over. The email address stays visible. |

## [Jam Parade](../templates/jam-parade/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 28 | Category filter and print rearrangement | Keep | Category buttons rehang the existing prints. The current selection can replay the mascot without changing the filter. One category needs no bar. |
| 29 | Skating dog and replay | Keep | Pippa’s full 1.5-second crossing, stride, wheels, scarf, tail, ears and return stay enabled. Reduced motion and custom mascots stay still. The awning also controls gingham. |
| 30 | Print to brief | Refine | Each print opens its own brief. Without scripts the brief and enquiry are inline. A missing picture leaves an intentional text layout. |
| 31 | Commission draft and direct contact | Keep | Commission drafts identify the piece and medium and ask for intended use, timing and budget. A copyable address remains in the biography. |

## [Estuary](../templates/estuary/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 32 | Low or High Tide and direct water drag | Remove | The mangrove plate is drawn once. Neither a range input nor a drag gesture suggests the illustration is evidence. |
| 33 | Publications jump and year index | Refine | On phones the index precedes the artwork. More than three publications across multiple years get compact links to the first item of each year. |
| 34 | Abstract and paper destination | Extend | Titles anchor to paper identifiers. Keep authors, venue, year and an optional finding together. Details reveal abstracts. DOI, publisher, data, code and bibliography use supplied destinations. |
| 35 | Copy reference | Keep | Copy the displayed reference exactly, preferring a supplied citation and otherwise one canonical DOI or publisher URL. Blocked clipboard access selects the text for manual copying. |
| 36 | Current work jump and email | Refine | The current section has a customizable research label. Omit it entirely when unused. Email remains a direct link. |

## [Overprint](../templates/overprint/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 37 | Posters and list | Refine | Posters open in the original colours. Compact rows retain all original and application links. With no images, the typographic list stands alone. |
| 38 | Pull proof and drag ink coverage | Conditional | Ink simulation is an explicit project option only when there is no second application. Its reversible wipe compares the same file with a treatment of itself. |
| 39 | Full artwork and inset | Extend | Swap a supplied application and the main image with matching captions. On phones the switch stays near the resulting artwork. Unrelated views are never wiped over each other. |
| 40 | Get in touch | Keep | The visible address and studio enquiry link remain independent of the view switch. |

## [Daymark](../templates/daymark/README.md)

| # | Interaction reviewed | Decision | Result |
|---|---|---|---|
| 41 | Select work and stage change | Keep | Select a project to change the product stage. Each selection is also a link to the full case when scripting is off. |
| 42 | Overview and decision notes | Refine | Role, stage and supplied summary come before the product on phones. Problem and decision notes remain attached to the selected project. |
| 43 | Quick view dialog | Shorten | Quick view contains role, status and at most two short excerpts. A two-section case reserves the second section for the full page. The large product is omitted from the dialog. |
| 44 | Permanent case and contact | Refine | The permanent case link precedes the visual on phones. The separate case page keeps the original slug and all sections. Email stays directly accessible. |
