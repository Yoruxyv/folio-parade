[![Folio Parade — Free Astro website templates. Jam Parade prints, a Looseleaf notebook and the view from Last Train Home.](showcase/public/folio-parade.jpg)](#which-template-should-i-choose)

# Folio Parade

**Free Astro templates for portfolios, products and small businesses.** Turn a class project into a printable résumé, help someone pick the right installer or publish a café’s supper menu. Each starter is a standalone static site with local fonts, editable TypeScript data and an [MIT license](LICENSE).

**[Live gallery][gallery]** · [All previews](#which-template-should-i-choose) · [Run one](#run-one-template) · [See two one-project portfolios](#one-project-two-ways) · [License and assets](#license-and-example-content)

| [Looseleaf](templates/looseleaf/) | [Jam Parade](templates/jam-parade/) |
| --- | --- |
| <a href="docs/motion/looseleaf.webp"><picture><source media="(prefers-reduced-motion: no-preference)" srcset="docs/motion/looseleaf.webp"><img src="showcase/public/previews/looseleaf-small.webp" alt="Looseleaf notebook opening into a printable résumé"></picture></a> | <a href="docs/motion/jam-parade.webp"><picture><source media="(prefers-reduced-motion: no-preference)" srcset="docs/motion/jam-parade.webp"><img src="showcase/public/previews/jam-parade-small.webp" alt="Pippa skating across the print stall as the illustration filter changes"></picture></a> |
| Turn the page, then print the same projects as a résumé. [Replay](docs/motion/looseleaf.webp) | Pick a print category and follow Pippa across the sign. [Replay](docs/motion/jam-parade.webp) |

[Parting Line](docs/previews.md#parting-line--software-engineering) pulls apart a coupling to explain one contribution. [Right Build](docs/previews.md#right-build--software-releases) turns a cassette into an installer picker. Organizing a meetup? [Aftertalk](docs/previews.md#aftertalk--meetups-and-talk-archives) lets guests save a talk to their calendar.

## Run one template

Choose **Download ZIP** in the [gallery][gallery] or **ZIP** below any preview. Extract it and open the folder containing `package.json`. You only need **Node.js 24 LTS** and npm.

Prefer Git? Replace `looseleaf` with the [folder name](templates/) you want.

```sh
git clone --filter=blob:none --depth 1 --sparse https://github.com/Yoruxyv/folio-parade.git
cd folio-parade
git sparse-checkout set templates/looseleaf
cd templates/looseleaf
```

From the starter folder, run

```sh
npm ci
npm run dev
```

Open the address Astro prints. Replace the first example in the starter’s [content file](docs/content-guide.md), then [build and deploy](#deploy).

## Which template should I choose?

Select a **name** for its source and editing guide, or a **screenshot** for desktop and phone views. **Guide** explains what to edit. **Demo** opens the working site. **ZIP** downloads just that starter.

<!-- catalogue:start -->

[gallery]: https://templates.yoruxyv.dev/

**[Open the live gallery ↗](https://templates.yoruxyv.dev/)**

[Developer portfolios](#developer-portfolios) · [Creative portfolios](#creative-portfolios) · [Software and tools](#software-and-tools) · [Games and creative coding](#games-and-creative-coding) · [Local businesses and services](#local-businesses-and-services) · [Writing and research](#writing-and-research) · [Personal sites](#personal-sites) · [Events and workshops](#events-and-workshops)

### Developer portfolios

| 01 · [Looseleaf](templates/looseleaf/) | 34 · [Parting Line](templates/parting-line/) |
| --- | --- |
| [![Looseleaf desktop and phone comparison](showcase/public/previews/looseleaf-small.webp)](docs/previews.md#looseleaf--students--early-careers) | [![Parting Line desktop and phone comparison](showcase/public/previews/parting-line-small.webp)](docs/previews.md#parting-line--software-engineering) |
| Turn student projects into a notebook and a printable résumé.<br>[Guide](https://templates.yoruxyv.dev/portfolios/looseleaf/) · [Demo](https://templates.yoruxyv.dev/templates/looseleaf/) · [ZIP](https://templates.yoruxyv.dev/downloads/looseleaf.zip) | Pull a system apart to show the engineering rule you wrote.<br>[Guide](https://templates.yoruxyv.dev/portfolios/parting-line/) · [Demo](https://templates.yoruxyv.dev/templates/parting-line/) · [ZIP](https://templates.yoruxyv.dev/downloads/parting-line.zip) |

| 32 · [Pocket Borough](templates/pocket-borough/) | 31 · [Cold Open](templates/cold-open/) |
| --- | --- |
| [![Pocket Borough desktop and phone comparison](showcase/public/previews/pocket-borough-small.webp)](docs/previews.md#pocket-borough--software-engineering) | [![Cold Open desktop and phone comparison](showcase/public/previews/cold-open-small.webp)](docs/previews.md#cold-open--software-development) |
| Give each coding project its own shop on a pixel-art street.<br>[Guide](https://templates.yoruxyv.dev/portfolios/pocket-borough/) · [Demo](https://templates.yoruxyv.dev/templates/pocket-borough/) · [ZIP](https://templates.yoruxyv.dev/downloads/pocket-borough.zip) | Pair a playable app demo with your development credits.<br>[Guide](https://templates.yoruxyv.dev/portfolios/cold-open/) · [Demo](https://templates.yoruxyv.dev/templates/cold-open/) · [ZIP](https://templates.yoruxyv.dev/downloads/cold-open.zip) |

| 03 · [Bitfield](templates/bitfield/) | 21 · [Upstream](templates/upstream/) |
| --- | --- |
| [![Bitfield desktop and phone comparison](showcase/public/previews/bitfield-small.webp)](docs/previews.md#bitfield--software-engineering) | [![Upstream desktop and phone comparison](showcase/public/previews/upstream-small.webp)](docs/previews.md#upstream--open-source-contributions) |
| Explain an engineering constraint, your decision and the result.<br>[Guide](https://templates.yoruxyv.dev/portfolios/bitfield/) · [Demo](https://templates.yoruxyv.dev/templates/bitfield/) · [ZIP](https://templates.yoruxyv.dev/downloads/bitfield.zip) | Show your open source work across code, reviews and translations.<br>[Guide](https://templates.yoruxyv.dev/portfolios/upstream/) · [Demo](https://templates.yoruxyv.dev/templates/upstream/) · [ZIP](https://templates.yoruxyv.dev/downloads/upstream.zip) |

| 41 · [Murmur](templates/murmur/) | 42 · [Hand to Hand](templates/hand-to-hand/) |
| --- | --- |
| [![Murmur desktop and phone comparison](showcase/public/previews/murmur-small.webp)](docs/previews.md#murmur--creative-development) | [![Hand to Hand desktop and phone comparison](showcase/public/previews/hand-to-hand-small.webp)](docs/previews.md#hand-to-hand--open-source) |
| Lead from a living sunset into engineering field notes.<br>[Guide](https://templates.yoruxyv.dev/portfolios/murmur/) · [Demo](https://templates.yoruxyv.dev/templates/murmur/) · [ZIP](https://templates.yoruxyv.dev/downloads/murmur.zip) | Pass a patch between author and reviewer.<br>[Guide](https://templates.yoruxyv.dev/portfolios/hand-to-hand/) · [Demo](https://templates.yoruxyv.dev/templates/hand-to-hand/) · [ZIP](https://templates.yoruxyv.dev/downloads/hand-to-hand.zip) |

| 45 · [Breathing Room](templates/breathing-room/) | 46 · [Fold Distance](templates/fold-distance/) |
| --- | --- |
| [![Breathing Room desktop and phone comparison](showcase/public/previews/breathing-room-small.webp)](docs/previews.md#breathing-room--creative-coding) | [![Fold Distance desktop and phone comparison](showcase/public/previews/fold-distance-small.webp)](docs/previews.md#fold-distance--software-architecture) |
| Compress a type poster to find projects that share skills.<br>[Guide](https://templates.yoruxyv.dev/portfolios/breathing-room/) · [Demo](https://templates.yoruxyv.dev/templates/breathing-room/) · [ZIP](https://templates.yoruxyv.dev/downloads/breathing-room.zip) | Fold an engineering timeline to compare decisions.<br>[Guide](https://templates.yoruxyv.dev/portfolios/fold-distance/) · [Demo](https://templates.yoruxyv.dev/templates/fold-distance/) · [ZIP](https://templates.yoruxyv.dev/downloads/fold-distance.zip) |

| 47 · [Penumbra](templates/penumbra/) | 49 · [Key Travel](templates/key-travel/) |
| --- | --- |
| [![Penumbra desktop and phone comparison](showcase/public/previews/penumbra-small.webp)](docs/previews.md#penumbra--backend-systems) | [![Key Travel desktop and phone comparison](showcase/public/previews/key-travel-small.webp)](docs/previews.md#key-travel--accessibility-engineering) |
| Turn two receipts into a key and inspect the retry.<br>[Guide](https://templates.yoruxyv.dev/portfolios/penumbra/) · [Demo](https://templates.yoruxyv.dev/templates/penumbra/) · [ZIP](https://templates.yoruxyv.dev/downloads/penumbra.zip) | Use a working keyboard to visit accessibility cases.<br>[Guide](https://templates.yoruxyv.dev/portfolios/key-travel/) · [Demo](https://templates.yoruxyv.dev/templates/key-travel/) · [ZIP](https://templates.yoruxyv.dev/downloads/key-travel.zip) |

### Creative portfolios

| 07 · [Jam Parade](templates/jam-parade/) | 05 · [Northfall](templates/northfall/) |
| --- | --- |
| [![Jam Parade desktop and phone comparison](showcase/public/previews/jam-parade-small.webp)](docs/previews.md#jam-parade--illustration) | [![Northfall desktop and phone comparison](showcase/public/previews/northfall-small.webp)](docs/previews.md#northfall--photography) |
| Take illustration enquiries for a particular print or commission.<br>[Guide](https://templates.yoruxyv.dev/portfolios/jam-parade/) · [Demo](https://templates.yoruxyv.dev/templates/jam-parade/) · [ZIP](https://templates.yoruxyv.dev/downloads/jam-parade.zip) | Sequence a photo series and let visitors magnify the details.<br>[Guide](https://templates.yoruxyv.dev/portfolios/northfall/) · [Demo](https://templates.yoruxyv.dev/templates/northfall/) · [ZIP](https://templates.yoruxyv.dev/downloads/northfall.zip) |

| 02 · [Daymark](templates/daymark/) | 10 · [Overprint](templates/overprint/) |
| --- | --- |
| [![Daymark desktop and phone comparison](showcase/public/previews/daymark-small.webp)](docs/previews.md#daymark--product--ux-design) | [![Overprint desktop and phone comparison](showcase/public/previews/overprint-small.webp)](docs/previews.md#overprint--brand--graphic-design) |
| Walk a client through a product or UX design decision.<br>[Guide](https://templates.yoruxyv.dev/portfolios/daymark/) · [Demo](https://templates.yoruxyv.dev/templates/daymark/) · [ZIP](https://templates.yoruxyv.dev/downloads/daymark.zip) | Show how a brand identity works across different surfaces.<br>[Guide](https://templates.yoruxyv.dev/portfolios/overprint/) · [Demo](https://templates.yoruxyv.dev/templates/overprint/) · [ZIP](https://templates.yoruxyv.dev/downloads/overprint.zip) |

| 06 · [Sill](templates/sill/) | 16 · [Selvedge](templates/selvedge/) |
| --- | --- |
| [![Sill desktop and phone comparison](showcase/public/previews/sill-small.webp)](docs/previews.md#sill--architecture--interiors) | [![Selvedge desktop and phone comparison](showcase/public/previews/selvedge-small.webp)](docs/previews.md#selvedge--garments--construction) |
| Pair architectural photographs with plans and detail drawings.<br>[Guide](https://templates.yoruxyv.dev/portfolios/sill/) · [Demo](https://templates.yoruxyv.dev/templates/sill/) · [ZIP](https://templates.yoruxyv.dev/downloads/sill.zip) | Show how a garment fits and how you constructed it.<br>[Guide](https://templates.yoruxyv.dev/portfolios/selvedge/) · [Demo](https://templates.yoruxyv.dev/templates/selvedge/) · [ZIP](https://templates.yoruxyv.dev/downloads/selvedge.zip) |

| 11 · [Counterform](templates/counterform/) | 14 · [Dailies](templates/dailies/) |
| --- | --- |
| [![Counterform desktop and phone comparison](showcase/public/previews/counterform-small.webp)](docs/previews.md#counterform--type--lettering) | [![Dailies desktop and phone comparison](showcase/public/previews/dailies-small.webp)](docs/previews.md#dailies--visual-effects) |
| Let visitors try their own words in a type specimen.<br>[Guide](https://templates.yoruxyv.dev/portfolios/counterform/) · [Demo](https://templates.yoruxyv.dev/templates/counterform/) · [ZIP](https://templates.yoruxyv.dev/downloads/counterform.zip) | Tie each VFX credit to the right shot in your reel.<br>[Guide](https://templates.yoruxyv.dev/portfolios/dailies/) · [Demo](https://templates.yoruxyv.dev/templates/dailies/) · [ZIP](https://templates.yoruxyv.dev/downloads/dailies.zip) |

### Software and tools

| 22 · [Right Build](templates/right-build/) | 24 · [First Run](templates/first-run/) |
| --- | --- |
| [![Right Build desktop and phone comparison](showcase/public/previews/right-build-small.webp)](docs/previews.md#right-build--software-releases) | [![First Run desktop and phone comparison](showcase/public/previews/first-run-small.webp)](docs/previews.md#first-run--command-line-tools) |
| Match your app’s installer to the visitor’s platform and processor.<br>[Guide](https://templates.yoruxyv.dev/portfolios/right-build/) · [Demo](https://templates.yoruxyv.dev/templates/right-build/) · [ZIP](https://templates.yoruxyv.dev/downloads/right-build.zip) | Show a working CLI command and how to fix a failed run.<br>[Guide](https://templates.yoruxyv.dev/portfolios/first-run/) · [Demo](https://templates.yoruxyv.dev/templates/first-run/) · [ZIP](https://templates.yoruxyv.dev/downloads/first-run.zip) |

| 27 · [Screen Test](templates/screen-test/) | 29 · [Cutaway](templates/cutaway/) |
| --- | --- |
| [![Screen Test desktop and phone comparison](showcase/public/previews/screen-test-small.webp)](docs/previews.md#screen-test--mobile-development) | [![Cutaway desktop and phone comparison](showcase/public/previews/cutaway-small.webp)](docs/previews.md#cutaway--software-demonstrations) |
| Walk through a mobile app feature one screen at a time.<br>[Guide](https://templates.yoruxyv.dev/portfolios/screen-test/) · [Demo](https://templates.yoruxyv.dev/templates/screen-test/) · [ZIP](https://templates.yoruxyv.dev/downloads/screen-test.zip) | Trace your tool’s output back to the source text.<br>[Guide](https://templates.yoruxyv.dev/portfolios/cutaway/) · [Demo](https://templates.yoruxyv.dev/templates/cutaway/) · [ZIP](https://templates.yoruxyv.dev/downloads/cutaway.zip) |

| 35 · [Copy Night](templates/copy-night/) | 39 · [Low Water](templates/low-water/) |
| --- | --- |
| [![Copy Night desktop and phone comparison](showcase/public/previews/copy-night-small.webp)](docs/previews.md#copy-night--software-engineering) | [![Low Water desktop and phone comparison](showcase/public/previews/low-water-small.webp)](docs/previews.md#low-water--software-development) |
| Turn a software release into a printable flyer.<br>[Guide](https://templates.yoruxyv.dev/portfolios/copy-night/) · [Demo](https://templates.yoruxyv.dev/templates/copy-night/) · [ZIP](https://templates.yoruxyv.dev/downloads/copy-night.zip) | Show what replaced a retired tool and how to migrate.<br>[Guide](https://templates.yoruxyv.dev/portfolios/low-water/) · [Demo](https://templates.yoruxyv.dev/templates/low-water/) · [ZIP](https://templates.yoruxyv.dev/downloads/low-water.zip) |

| 43 · [Two Ways to Say It](templates/two-ways-to-say-it/) | 44 · [Photo Finish](templates/photo-finish/) |
| --- | --- |
| [![Two Ways to Say It desktop and phone comparison](showcase/public/previews/two-ways-to-say-it-small.webp)](docs/previews.md#two-ways-to-say-it--interface-engineering) | [![Photo Finish desktop and phone comparison](showcase/public/previews/photo-finish-small.webp)](docs/previews.md#photo-finish--performance-engineering) |
| Turn a shop sign to explain two meanings of one word.<br>[Guide](https://templates.yoruxyv.dev/portfolios/two-ways-to-say-it/) · [Demo](https://templates.yoruxyv.dev/templates/two-ways-to-say-it/) · [ZIP](https://templates.yoruxyv.dev/downloads/two-ways-to-say-it.zip) | Race two implementations on one clock.<br>[Guide](https://templates.yoruxyv.dev/portfolios/photo-finish/) · [Demo](https://templates.yoruxyv.dev/templates/photo-finish/) · [ZIP](https://templates.yoruxyv.dev/downloads/photo-finish.zip) |

### Games and creative coding

| 36 · [Press Start Here](templates/press-start-here/) | 12 · [Switchback](templates/switchback/) |
| --- | --- |
| [![Press Start Here desktop and phone comparison](showcase/public/previews/press-start-here-small.webp)](docs/previews.md#press-start-here--games) | [![Switchback desktop and phone comparison](showcase/public/previews/switchback-small.webp)](docs/previews.md#switchback--level-design) |
| Launch an indie game with screenshots and a press kit.<br>[Guide](https://templates.yoruxyv.dev/portfolios/press-start-here/) · [Demo](https://templates.yoruxyv.dev/templates/press-start-here/) · [ZIP](https://templates.yoruxyv.dev/downloads/press-start-here.zip) | Map a game level and show what changed after a playtest.<br>[Guide](https://templates.yoruxyv.dev/portfolios/switchback/) · [Demo](https://templates.yoruxyv.dev/templates/switchback/) · [ZIP](https://templates.yoruxyv.dev/downloads/switchback.zip) |

| 13 · [Footfall](templates/footfall/) | 04 · [Noctilume](templates/noctilume/) |
| --- | --- |
| [![Footfall desktop and phone comparison](showcase/public/previews/footfall-small.webp)](docs/previews.md#footfall--game-audio) | [![Noctilume desktop and phone comparison](showcase/public/previews/noctilume-small.webp)](docs/previews.md#noctilume--creative-coding) |
| Compare game sound cues recorded for the same action.<br>[Guide](https://templates.yoruxyv.dev/portfolios/footfall/) · [Demo](https://templates.yoruxyv.dev/templates/footfall/) · [ZIP](https://templates.yoruxyv.dev/downloads/footfall.zip) | Exhibit playable sketches alongside their source code.<br>[Guide](https://templates.yoruxyv.dev/portfolios/noctilume/) · [Demo](https://templates.yoruxyv.dev/templates/noctilume/) · [ZIP](https://templates.yoruxyv.dev/downloads/noctilume.zip) |

### Local businesses and services

| 17 · [Half Past](templates/half-past/) | 23 · [Callout](templates/callout/) |
| --- | --- |
| [![Half Past desktop and phone comparison](showcase/public/previews/half-past-small.webp)](docs/previews.md#half-past--cafés--restaurants) | [![Callout desktop and phone comparison](showcase/public/previews/callout-small.webp)](docs/previews.md#callout--mobile-services) |
| Publish café menus and hours by branch and service.<br>[Guide](https://templates.yoruxyv.dev/portfolios/half-past/) · [Demo](https://templates.yoruxyv.dev/templates/half-past/) · [ZIP](https://templates.yoruxyv.dev/downloads/half-past.zip) | Show which repair jobs you cover in each district.<br>[Guide](https://templates.yoruxyv.dev/portfolios/callout/) · [Demo](https://templates.yoruxyv.dev/templates/callout/) · [ZIP](https://templates.yoruxyv.dev/downloads/callout.zip) |

| 19 · [Trestle](templates/trestle/) | 26 · [In Scope](templates/in-scope/) |
| --- | --- |
| [![Trestle desktop and phone comparison](showcase/public/previews/trestle-small.webp)](docs/previews.md#trestle--furniture--objects) | [![In Scope desktop and phone comparison](showcase/public/previews/in-scope-small.webp)](docs/previews.md#in-scope--freelance-and-studio-services) |
| Offer furniture sizes and finishes before taking enquiries.<br>[Guide](https://templates.yoruxyv.dev/portfolios/trestle/) · [Demo](https://templates.yoruxyv.dev/templates/trestle/) · [ZIP](https://templates.yoruxyv.dev/downloads/trestle.zip) | Help freelance clients define a brief and agree on deliverables.<br>[Guide](https://templates.yoruxyv.dev/portfolios/in-scope/) · [Demo](https://templates.yoruxyv.dev/templates/in-scope/) · [ZIP](https://templates.yoruxyv.dev/downloads/in-scope.zip) |

### Writing and research

| 08 · [Second Edition](templates/second-edition/) | 18 · [Gutter](templates/gutter/) |
| --- | --- |
| [![Second Edition desktop and phone comparison](showcase/public/previews/second-edition-small.webp)](docs/previews.md#second-edition--writing--essays) | [![Gutter desktop and phone comparison](showcase/public/previews/gutter-small.webp)](docs/previews.md#gutter--comics) |
| Publish a new essay collection and keep back issues readable.<br>[Guide](https://templates.yoruxyv.dev/portfolios/second-edition/) · [Demo](https://templates.yoruxyv.dev/templates/second-edition/) · [ZIP](https://templates.yoruxyv.dev/downloads/second-edition.zip) | Publish comic pages in sequence with transcripts.<br>[Guide](https://templates.yoruxyv.dev/portfolios/gutter/) · [Demo](https://templates.yoruxyv.dev/templates/gutter/) · [ZIP](https://templates.yoruxyv.dev/downloads/gutter.zip) |

| 25 · [Sidecar](templates/sidecar/) | 09 · [Estuary](templates/estuary/) |
| --- | --- |
| [![Sidecar desktop and phone comparison](showcase/public/previews/sidecar-small.webp)](docs/previews.md#sidecar--technical-journals) | [![Estuary desktop and phone comparison](showcase/public/previews/estuary-small.webp)](docs/previews.md#estuary--research--academia) |
| Keep a technical project journal with a feed.<br>[Guide](https://templates.yoruxyv.dev/portfolios/sidecar/) · [Demo](https://templates.yoruxyv.dev/templates/sidecar/) · [ZIP](https://templates.yoruxyv.dev/downloads/sidecar.zip) | Share research papers with abstracts and copyable citations.<br>[Guide](https://templates.yoruxyv.dev/portfolios/estuary/) · [Demo](https://templates.yoruxyv.dev/templates/estuary/) · [ZIP](https://templates.yoruxyv.dev/downloads/estuary.zip) |

| 48 · [Thread Count](templates/thread-count/) | 50 · [Field Glass](templates/field-glass/) |
| --- | --- |
| [![Thread Count desktop and phone comparison](showcase/public/previews/thread-count-small.webp)](docs/previews.md#thread-count--data-engineering) | [![Field Glass desktop and phone comparison](showcase/public/previews/field-glass-small.webp)](docs/previews.md#field-glass--digital-collections) |
| Reorder woven strips to explain late data.<br>[Guide](https://templates.yoruxyv.dev/portfolios/thread-count/) · [Demo](https://templates.yoruxyv.dev/templates/thread-count/) · [ZIP](https://templates.yoruxyv.dev/downloads/thread-count.zip) | Inspect an illustration and explore the project catalogue.<br>[Guide](https://templates.yoruxyv.dev/portfolios/field-glass/) · [Demo](https://templates.yoruxyv.dev/templates/field-glass/) · [ZIP](https://templates.yoruxyv.dev/downloads/field-glass.zip) |

### Personal sites

| 33 · [Last Train Home](templates/last-train-home/) | 40 · [One-Person Club](templates/one-person-club/) |
| --- | --- |
| [![Last Train Home desktop and phone comparison](showcase/public/previews/last-train-home-small.webp)](docs/previews.md#last-train-home--developer-portfolio) | [![One-Person Club desktop and phone comparison](showcase/public/previews/one-person-club-small.webp)](docs/previews.md#one-person-club--personal-websites) |
| Connect a development project with a personal interest.<br>[Guide](https://templates.yoruxyv.dev/portfolios/last-train-home/) · [Demo](https://templates.yoruxyv.dev/templates/last-train-home/) · [ZIP](https://templates.yoruxyv.dev/downloads/last-train-home.zip) | Exhibit a creation and its backstory on opposite sides of a card.<br>[Guide](https://templates.yoruxyv.dev/portfolios/one-person-club/) · [Demo](https://templates.yoruxyv.dev/templates/one-person-club/) · [ZIP](https://templates.yoruxyv.dev/downloads/one-person-club.zip) |

| 38 · [Visiting Hours](templates/visiting-hours/) | 37 · [Double Bill](templates/double-bill/) |
| --- | --- |
| [![Visiting Hours desktop and phone comparison](showcase/public/previews/visiting-hours-small.webp)](docs/previews.md#visiting-hours--personal-websites) | [![Double Bill desktop and phone comparison](showcase/public/previews/double-bill-small.webp)](docs/previews.md#double-bill--personal-websites) |
| Publish a personal link page and share a badge.<br>[Guide](https://templates.yoruxyv.dev/portfolios/visiting-hours/) · [Demo](https://templates.yoruxyv.dev/templates/visiting-hours/) · [ZIP](https://templates.yoruxyv.dev/downloads/visiting-hours.zip) | Recommend a film, book or game through another work.<br>[Guide](https://templates.yoruxyv.dev/portfolios/double-bill/) · [Demo](https://templates.yoruxyv.dev/templates/double-bill/) · [ZIP](https://templates.yoruxyv.dev/downloads/double-bill.zip) |

### Events and workshops

| 28 · [Aftertalk](templates/aftertalk/) | 20 · [Load-in](templates/load-in/) |
| --- | --- |
| [![Aftertalk desktop and phone comparison](showcase/public/previews/aftertalk-small.webp)](docs/previews.md#aftertalk--meetups-and-talk-archives) | [![Load-in desktop and phone comparison](showcase/public/previews/load-in-small.webp)](docs/previews.md#load-in--concerts--bookings) |
| Keep meetup talks, slides and recordings together.<br>[Guide](https://templates.yoruxyv.dev/portfolios/aftertalk/) · [Demo](https://templates.yoruxyv.dev/templates/aftertalk/) · [ZIP](https://templates.yoruxyv.dev/downloads/aftertalk.zip) | Share your band’s lineup and the stage setup it needs.<br>[Guide](https://templates.yoruxyv.dev/portfolios/load-in/) · [Demo](https://templates.yoruxyv.dev/templates/load-in/) · [ZIP](https://templates.yoruxyv.dev/downloads/load-in.zip) |

| 30 · [Bench Check](templates/bench-check/) | 15 · [Witness Mark](templates/witness-mark/) |
| --- | --- |
| [![Bench Check desktop and phone comparison](showcase/public/previews/bench-check-small.webp)](docs/previews.md#bench-check--workshop-preparation) | [![Witness Mark desktop and phone comparison](showcase/public/previews/witness-mark-small.webp)](docs/previews.md#witness-mark--prototyping) |
| Adapt a workshop checklist to the kit each student has.<br>[Guide](https://templates.yoruxyv.dev/portfolios/bench-check/) · [Demo](https://templates.yoruxyv.dev/templates/bench-check/) · [ZIP](https://templates.yoruxyv.dev/downloads/bench-check.zip) | Document a hardware prototype, a failed trial and a retest.<br>[Guide](https://templates.yoruxyv.dev/portfolios/witness-mark/) · [Demo](https://templates.yoruxyv.dev/templates/witness-mark/) · [ZIP](https://templates.yoruxyv.dev/downloads/witness-mark.zip) |

<!-- catalogue:end -->

## One project, two ways

These are **fictional customization examples** rendered with the same starters. Only the owner data changed.

| Starter | One project |
| --- | --- |
| [![Looseleaf with three projects and a campus tab](showcase/public/previews/looseleaf-small.webp)](templates/looseleaf/) | [![Looseleaf with one equipment tracker and no campus tab](docs/looseleaf-example.webp)](docs/looseleaf-example.webp) |
| [![Bitfield with a field sensor queue and other builds](showcase/public/previews/bitfield-small.webp)](templates/bitfield/) | [![Bitfield with one case about resuming interrupted uploads](docs/bitfield-example.webp)](docs/bitfield-example.webp) |

**Looseleaf.** Set `campus: []` in [profile.ts](templates/looseleaf/src/data/profile.ts). Keep one record in [projects.ts](templates/looseleaf/src/data/projects.ts). Add your repository URL to `source` for the link shown above. Both the notebook and the résumé read it.

```ts
export const projects = [{
  meta: "Robotics club · 2026",
  title: "Where did the last Arduino go?",
  description: "I wrote a small loan tracker. A return scan closes the loan " +
    "and tells the next person in the queue that a board is ready.",
  stack: "Python, SQLite",
  source: "",
  demo: "",
}];
```

**Bitfield.** Keep one record in [projects.ts](templates/bitfield/src/data/projects.ts). Describe the failure in `problem` and what changed in `outcome`. Remove the optional `example` field to drop the sample queue illustration. The example keeps the sculpture. To skip it, set `showModel: false` in [profile.ts](templates/bitfield/src/data/profile.ts).

## Deploy

Check the whole starter for leftover sample profiles, locations, contact links and downloads. Remove unused assets, confirm you have the rights to publish each file and check the credits. Stop the development server, check the types and preview the static build.

```sh
npm run check
npm run build
npm run preview
```

Test the links, downloads and print views at phone and desktop sizes. Deploy the contents of the starter’s `dist/` directory to a static host. For Git-based builds use the starter folder as the project root.

If your site lives in a subdirectory, set `ASTRO_BASE` before building and previewing. Use `export ASTRO_BASE=/my-work/` in a shell or `$env:ASTRO_BASE = "/my-work/"` in PowerShell. Open that same path when checking the result.

Before publishing, edit the page titles, descriptions, icon and image descriptions to match your content. Follow the starter README for any domain settings. Use your final HTTPS address for canonical links, absolute social image URLs and any sitemap. Configure your host to serve `404.html` with status 404 for missing paths.

Review storage and third-party services on your own site and explain how you use visitor data. The examples have no submission server. If you connect a form, validate input and payload size on the server, limit repeat submissions and show success only after delivery is confirmed.

## Preview the collection

Start in a separate directory with Node.js 24 LTS (24.16 or later in the 24.x line). One build creates a gallery with working previews, guides and individual ZIP downloads. Use a Git clone because the packager reads tracked files. A source archive without Git history still works for [an individual starter](#run-one-template).

```sh
git clone https://github.com/Yoruxyv/folio-parade.git
cd folio-parade
npm ci
npm run setup
npm run check
npm run build
npm run preview
```

Open the local address and search by name, category, role or task. Choose **Live preview** to try the site or **Download ZIP** to keep its source and editing guide. In a live preview, choose another template and press **Open** to switch while keeping the same width. [The combined output](scripts/collection.mjs) lives in `showcase/dist/` and can be served as a single static site at a domain root.

## Creative influences

[Cold Open](templates/cold-open/) takes its off-centre headlines and rebellious editorial rhythm from *Persona 5*. [Copy Night](templates/copy-night/) interprets the tactile controls and street graphics of *Zenless Zone Zero* as a print shop. [Parting Line](templates/parting-line/) draws on the industrial precision of *Arknights: Endfield* to label a working mechanism.

These are independent design interpretations. Folio Parade has no affiliation with or endorsement from the games’ creators. [Asset credits and licenses](docs/asset-register.md) are documented separately.

## Contributing

[Report a bug, request a feature or suggest a template](https://github.com/Yoruxyv/folio-parade/issues/new/choose) without writing code. [Contributing](CONTRIBUTING.md) covers feedback and focused changes. See [Testing](TESTING.md) for the full checks and [Security](SECURITY.md) for private reporting.

The [catalogue script](scripts/catalogue.mjs) pairs the short captions with the starter names, preview headings and existing desktop captures. Run `node scripts/catalogue.mjs` after editing those entries. It updates only the marked section above.

<details>
<summary>Checks, production settings and preview images</summary>

### Check an edit

Each starter has its own dependencies, lockfile and strict TypeScript configuration. Stage new source files before building the collection. Remove ignored files from `public/` and `src/`, including local environment files. Run `npm run lint` at the root for JavaScript, TypeScript, Astro markup, embedded scripts and selected accessibility rules. `npm run lint:fix` applies automatic fixes. Review its diff. These tools are optional for an extracted starter. Keep using `npm run check` for type-aware Astro diagnostics. After `npm run build` run `npx playwright install chromium` and `npm test`. Extract the changed ZIP from `showcase/dist/downloads/` outside the clone and run `npm ci`, `npm run check` and `npm run build` there too.

### Build for production

The default build requests no indexing and writes an empty sitemap. `npm run build:production` reads [the public site settings](config/site.json) to generate canonical URLs, a sitemap and source links pinned to the current commit. Commit starter and showcase inputs first. The command builds locally without deploying.

Use `npm run test:production` with production output and `npm test` with a default build. See the [hosting guide](docs/hosting.md) for source visibility, verified deployments and search checks.

### Recover an interrupted collection build

The root commands build into a unique folder under `showcase/.collection-build/` and replace `showcase/dist/` only after all demos and ZIPs succeed. They ignore old per-starter output. A failed command can leave the **previous** good site at `showcase/dist/`. Only release after a successful command, never from staging. A ZIP includes tracked starter sources and their sample media even when those files are absent from a rendered site.

Run one collection build at a time. After a hard stop, first make sure no build is still running. If `showcase/dist/` is missing and `showcase/.collection-build/previous/` exists, move that previous directory back to `showcase/dist/`. Move the remaining `.collection-build` directory outside the repository and build again. Close preview tools that hold files open if a rename fails on Windows.

### Local settings

No environment file is required. A fork can change both URLs in [config/site.json](config/site.json) and regenerate the catalogue. Clear conflicting shell overrides for production builds. Keep credentials out of Git and public assets.

### Refresh the HiDPI screenshots

The gallery reads `templates/*/template.json`. For each changed template, open `/demos/<slug>/` on the local preview server. Capture the first viewport as a PNG at device scale with reduced motion, after fonts and visible images have loaded. Use the template folder name for `<slug>`.

- **Phone** — 390 × 844 at 3× gives 1170 × 2532 pixels. Export AVIF widths 260, 520, 780 and 1170.
- **Desktop** — 1440 × 900 at 2× gives 2880 × 1800 pixels. Export AVIF widths 480, 768, 1152, 1792 and 2880.

Generate each size directly from the corresponding PNG, preserving its aspect ratio. Save the following files in [showcase/public/previews/](showcase/public/previews/) and keep the PNGs outside the public folder.

- **Phone** `<slug>-mobile-<width>.avif`, `<slug>-mobile-small.webp` (390 px) and `<slug>-mobile.webp` (780 px).
- **Desktop** `<slug>-<width>.avif`, `<slug>-small.webp` (1152 px) and `<slug>.jpg` (1728 px).

Keep all 13 files per starter in sync with [PreviewImage.astro](showcase/src/PreviewImage.astro) and the [preview index](docs/previews.md). Stage the changes, rebuild and check both gallery views and the template guide.

Run `node scripts/banner.mjs` from the repository root with Playwright Chromium installed to regenerate the [README and social cover](showcase/public/folio-parade.jpg). The [script](scripts/banner.mjs) uses three desktop previews, the gallery fonts and the original fan mark.

</details>

## License and example content

Keep the [MIT notice](LICENSE) with copies of the code and original artwork. The [asset register](docs/asset-register.md) lists artwork, media credits and the SIL Open Font License notices for bundled fonts. Each starter keeps these notices in `public/assets/`, `public/fonts/` or `public/licenses/`.

Replace the sample identities, contact details, work, claims and downloads before publishing. Some demonstration artwork and audio were generated for these examples. Use material you have permission to share and retain the relevant notices.
