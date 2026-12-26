[![Folio Parade. Free Astro website templates with a notebook, a print rack, an engineering model, an essay archive and a photo viewer.](showcase/public/folio-parade.jpg)](https://templates.yoruxyv.dev/)

# Folio Parade · Free Astro website templates

**Twenty free Astro websites for creatives, professionals and independent businesses.** Pick a template, download its source and edit two data files. Each builds to a static site with local fonts. No account required.

[**Try all twenty**](https://templates.yoruxyv.dev/) · [Run one locally](#run-one-template) · [Every layout](#desktop-and-phone) · [License](#license-and-example-content)

## Which template should I choose?

| I have… | Try | Files |
| --- | --- | --- |
| A few projects and a résumé to print | [Looseleaf](https://templates.yoruxyv.dev/portfolios/looseleaf/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/looseleaf.zip) |
| A technical problem, a decision and the result | [Bitfield](https://templates.yoruxyv.dev/portfolios/bitfield/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/bitfield.zip) |
| A sketch people can play with | [Noctilume](https://templates.yoruxyv.dev/portfolios/noctilume/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/noctilume.zip) |
| A product change to explain step by step | [Daymark](https://templates.yoruxyv.dev/portfolios/daymark/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/daymark.zip) |
| An identity to show across applications | [Overprint](https://templates.yoruxyv.dev/portfolios/overprint/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/overprint.zip) |
| Prints to browse or commission | [Jam Parade](https://templates.yoruxyv.dev/portfolios/jam-parade/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/jam-parade.zip) |
| Photographs that belong in sequence | [Northfall](https://templates.yoruxyv.dev/portfolios/northfall/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/northfall.zip) |
| Built spaces, plans and project notes | [Sill](https://templates.yoruxyv.dev/portfolios/sill/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/sill.zip) |
| Essays to read from start to finish | [Second Edition](https://templates.yoruxyv.dev/portfolios/second-edition/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/second-edition.zip) |
| Papers to find, cite and share | [Estuary](https://templates.yoruxyv.dev/portfolios/estuary/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/estuary.zip) |
| Live type proofs | [Counterform](https://templates.yoruxyv.dev/portfolios/counterform/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/counterform.zip) |
| A level that changed after playtesting | [Switchback](https://templates.yoruxyv.dev/portfolios/switchback/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/switchback.zip) |
| Sound effects that change with the game | [Footfall](https://templates.yoruxyv.dev/portfolios/footfall/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/footfall.zip) |
| A reel with individual shot credits | [Dailies](https://templates.yoruxyv.dev/portfolios/dailies/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/dailies.zip) |
| A hardware test and a design revision | [Witness Mark](https://templates.yoruxyv.dev/portfolios/witness-mark/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/witness-mark.zip) |
| Garments to inspect inside and out | [Selvedge](https://templates.yoruxyv.dev/portfolios/selvedge/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/selvedge.zip) |
| Menus by service | [Half Past](https://templates.yoruxyv.dev/portfolios/half-past/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/half-past.zip) |
| A comic or manga sequence | [Gutter](https://templates.yoruxyv.dev/portfolios/gutter/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/gutter.zip) |
| Furniture & fit | [Trestle](https://templates.yoruxyv.dev/portfolios/trestle/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/trestle.zip) |
| A band to book in different lineups | [Load-in](https://templates.yoruxyv.dev/portfolios/load-in/) | [↓ ZIP](https://templates.yoruxyv.dev/downloads/load-in.zip) |

All 20 starters use strict TypeScript for site data and browser interactions. Run `npm run check` inside a starter to check its TypeScript and Astro components.

<a href="https://templates.yoruxyv.dev/templates/looseleaf/"><img src="docs/motion/looseleaf.webp" width="49%" alt="Looseleaf opens the notebook into a printable résumé"></a>
<a href="https://templates.yoruxyv.dev/templates/jam-parade/"><img src="docs/motion/jam-parade.webp" width="49%" alt="Pippa skates across the Jam Parade print rack as the selection changes"></a>

Try [opening the résumé](https://templates.yoruxyv.dev/templates/looseleaf/), [sending Pippa skating](https://templates.yoruxyv.dev/templates/jam-parade/), [taking apart a project](https://templates.yoruxyv.dev/templates/bitfield/) or [opening a book](https://templates.yoruxyv.dev/templates/second-edition/).

## Run one template

Install Node.js 24 LTS. Extract a ZIP and open the folder with `package.json` in a terminal. From a clone of this repository, start in a folder such as `templates/looseleaf/`.

```sh
npm ci
npm run dev
```

Open the local address Astro prints. Edit `src/data/profile.ts`, then the content file in that same folder. Keep one example as a guide, remove unused entries and replace any media under `public/assets/`. Each starter’s README lists optional fields and a quick check for its main interaction.

Keep the field names and value types in the example. After editing, run `npm run check` before building. Preview the result to check your links, images and text length.

### What happens with just one project?

In [Looseleaf’s project file](templates/looseleaf/src/data/projects.ts), replace the first entry with your own and remove the others. Set `campus: []` in [the profile](templates/looseleaf/src/data/profile.ts) to hide the extra page. The résumé uses the same entry.

```ts
export const projects = [
  {
    meta: "Club project",
    title: "Borrowing equipment from the robotics club",
    description: "I built a checkout log for our club. A database constraint stops two members booking the same board at once.",
    stack: "TypeScript, SQL",
    source: "",
    demo: "",
  },
];
```

<img src="docs/looseleaf-example.webp" loading="lazy" width="49%" alt="One project, a long name and no campus activities in Looseleaf">
<img src="docs/bitfield-example.webp" loading="lazy" width="49%" alt="One engineering write-up about retrying uploads in Bitfield">

These are real builds with [replacement data](tests/replacements.mjs). In [Bitfield](templates/bitfield/src/data/projects.ts), a reader can inspect a failed invoice upload and its fix through ordinary text. The interactive model is optional.

### Deploy

Run `npm run build` and `npm run preview`. Upload the generated `dist/` folder to a static host. For Git-based builds, set the starter folder as the project root, use `npm run build` and publish `dist`. For a subdirectory, set `ASTRO_BASE` to the path, such as `/my-work/`, before building and previewing. Check the links, images, email and titles on the final URL.

## Desktop and phone

### Looseleaf · Students & early careers

Turn a few projects, skills and optional campus activities into a notebook that opens into a printable résumé. One project, your role and skills. No photograph required.

<a href="https://templates.yoruxyv.dev/templates/looseleaf/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/looseleaf-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/looseleaf-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/looseleaf-1792.avif"><img src="showcase/public/previews/looseleaf.jpg" loading="lazy" width="76%" alt="Looseleaf desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/looseleaf-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/looseleaf-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/looseleaf-mobile-780.avif"><img src="showcase/public/previews/looseleaf-mobile.webp" loading="lazy" width="22%" alt="Looseleaf on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/looseleaf/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/looseleaf.zip) · [Editing guide](templates/looseleaf) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/looseleaf/)

### Jam Parade · Illustration

Hang prints by category and let clients start an email about a specific piece. Pippa skates across the sign when visitors change filters. One piece, its medium, category and brief. Add the artwork and alt text.

<a href="https://templates.yoruxyv.dev/templates/jam-parade/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/jam-parade-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/jam-parade-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/jam-parade-1792.avif"><img src="showcase/public/previews/jam-parade.jpg" loading="lazy" width="76%" alt="Jam Parade desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/jam-parade-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/jam-parade-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/jam-parade-mobile-780.avif"><img src="showcase/public/previews/jam-parade-mobile.webp" loading="lazy" width="22%" alt="Jam Parade on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/jam-parade/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/jam-parade.zip) · [Editing guide](templates/jam-parade) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/jam-parade/)

### Bitfield · Software engineering

Explain a constraint, your technical decision and its outcome. Visitors can read the project list or explore the same work through an interactive model. One build, the stack, a problem and an observed outcome. No 3D files.

<a href="https://templates.yoruxyv.dev/templates/bitfield/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/bitfield-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/bitfield-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/bitfield-1792.avif"><img src="showcase/public/previews/bitfield.jpg" loading="lazy" width="76%" alt="Bitfield desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/bitfield-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/bitfield-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/bitfield-mobile-780.avif"><img src="showcase/public/previews/bitfield-mobile.webp" loading="lazy" width="22%" alt="Bitfield on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/bitfield/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/bitfield.zip) · [Editing guide](templates/bitfield) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/bitfield/)

### Second Edition · Writing & essays

Publish complete essays with book covers, adjustable type and permanent reading links. The first story leads the issue. One finished piece with a title, date and paragraphs. Cover art is optional.

<a href="https://templates.yoruxyv.dev/templates/second-edition/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/second-edition-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/second-edition-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/second-edition-1792.avif"><img src="showcase/public/previews/second-edition.jpg" loading="lazy" width="76%" alt="Second Edition desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/second-edition-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/second-edition-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/second-edition-mobile-780.avif"><img src="showcase/public/previews/second-edition-mobile.webp" loading="lazy" width="22%" alt="Second Edition on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/second-edition/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/second-edition.zip) · [Editing guide](templates/second-edition) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/second-edition/)

### Northfall · Photography

Sequence photographs as full prints. Visitors can inspect detail when the original has enough resolution, then open the complete image. At least one photograph, a caption and descriptive alt text.

<a href="https://templates.yoruxyv.dev/templates/northfall/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/northfall-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/northfall-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/northfall-1792.avif"><img src="showcase/public/previews/northfall.jpg" loading="lazy" width="76%" alt="Northfall desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/northfall-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/northfall-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/northfall-mobile-780.avif"><img src="showcase/public/previews/northfall-mobile.webp" loading="lazy" width="22%" alt="Northfall on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/northfall/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/northfall.zip) · [Editing guide](templates/northfall) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/northfall/)

### Sill · Architecture & interiors

Pair a photograph with a drawing from the same project. The register keeps the location, brief and your contribution together. One space, its brief and project details. Add a photo or a paired drawing if available.

<a href="https://templates.yoruxyv.dev/templates/sill/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/sill-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/sill-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/sill-1792.avif"><img src="showcase/public/previews/sill.jpg" loading="lazy" width="76%" alt="Sill desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/sill-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/sill-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/sill-mobile-780.avif"><img src="showcase/public/previews/sill-mobile.webp" loading="lazy" width="22%" alt="Sill on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/sill/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/sill.zip) · [Editing guide](templates/sill) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/sill/)

### Daymark · Product & UX design

Show how a design changed. Visitors can flip through the problem, decision and status, then share the full case study. One case, your role, a decision and its status. Screenshots are optional.

<a href="https://templates.yoruxyv.dev/templates/daymark/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/daymark-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/daymark-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/daymark-1792.avif"><img src="showcase/public/previews/daymark.jpg" loading="lazy" width="76%" alt="Daymark desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/daymark-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/daymark-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/daymark-mobile-780.avif"><img src="showcase/public/previews/daymark-mobile.webp" loading="lazy" width="22%" alt="Daymark on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/daymark/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/daymark.zip) · [Editing guide](templates/daymark) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/daymark/)

### Overprint · Brand & graphic design

Show an identity on a real application. Swap between the original and a second supplied image, or scan the credits in a compact list. One project, service, year and brief. A second image enables the swap.

<a href="https://templates.yoruxyv.dev/templates/overprint/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/overprint-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/overprint-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/overprint-1792.avif"><img src="showcase/public/previews/overprint.jpg" loading="lazy" width="76%" alt="Overprint desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/overprint-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/overprint-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/overprint-mobile-780.avif"><img src="showcase/public/previews/overprint-mobile.webp" loading="lazy" width="22%" alt="Overprint on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/overprint/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/overprint.zip) · [Editing guide](templates/overprint) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/overprint/)

### Noctilume · Creative coding

Let visitors run an experiment beside your notes. One sketch plays at a time, with room to explain its controls. One self-contained HTML sketch or an HTTPS demo link, plus instructions.

<a href="https://templates.yoruxyv.dev/templates/noctilume/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/noctilume-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/noctilume-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/noctilume-1792.avif"><img src="showcase/public/previews/noctilume.jpg" loading="lazy" width="76%" alt="Noctilume desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/noctilume-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/noctilume-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/noctilume-mobile-780.avif"><img src="showcase/public/previews/noctilume-mobile.webp" loading="lazy" width="22%" alt="Noctilume on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/noctilume/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/noctilume.zip) · [Editing guide](templates/noctilume) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/noctilume/)

### Estuary · Research & academia

Give each publication a stable link, expandable abstract and copyable citation. Keep the paper, DOI and publisher destinations distinct. One paper with authors, title, year, venue and a checked reference.

<a href="https://templates.yoruxyv.dev/templates/estuary/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/estuary-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/estuary-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/estuary-1792.avif"><img src="showcase/public/previews/estuary.jpg" loading="lazy" width="76%" alt="Estuary desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/estuary-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/estuary-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/estuary-mobile-780.avif"><img src="showcase/public/previews/estuary-mobile.webp" loading="lazy" width="22%" alt="Estuary on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/estuary/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/estuary.zip) · [Editing guide](templates/estuary) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/estuary/)


### Counterform · Type & lettering

Set a visitor’s word on a street sign, menu and receipt. Try a different weight or bring one application closer. One licensed webfont, a sample word, credits and licence details.

<a href="https://templates.yoruxyv.dev/templates/counterform/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/counterform-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/counterform-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/counterform-1792.avif"><img src="showcase/public/previews/counterform.jpg" loading="lazy" width="76%" alt="Counterform desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/counterform-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/counterform-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/counterform-mobile-780.avif"><img src="showcase/public/previews/counterform-mobile.webp" loading="lazy" width="22%" alt="Counterform on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/counterform/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/counterform.zip) · [Editing guide](templates/counterform) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/counterform/)

### Switchback · Level design

Follow a route through a playable space. Compare the blockout with its revision and see what testers missed. A level objective, your role, an observation and a design change.

<a href="https://templates.yoruxyv.dev/templates/switchback/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/switchback-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/switchback-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/switchback-1792.avif"><img src="showcase/public/previews/switchback.jpg" loading="lazy" width="76%" alt="Switchback desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/switchback-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/switchback-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/switchback-mobile-780.avif"><img src="showcase/public/previews/switchback-mobile.webp" loading="lazy" width="22%" alt="Switchback on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/switchback/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/switchback.zip) · [Editing guide](templates/switchback) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/switchback/)

### Footfall · Game audio

Listen to one game action on different surfaces and read what triggers each sound. A cleared short clip, a listening note and the event that triggers it.

<a href="https://templates.yoruxyv.dev/templates/footfall/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/footfall-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/footfall-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/footfall-1792.avif"><img src="showcase/public/previews/footfall.jpg" loading="lazy" width="76%" alt="Footfall desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/footfall-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/footfall-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/footfall-mobile-780.avif"><img src="showcase/public/previews/footfall-mobile.webp" loading="lazy" width="22%" alt="Footfall on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/footfall/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/footfall.zip) · [Editing guide](templates/footfall) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/footfall/)

### Dailies · Visual effects

Scrub a reel and see who made each shot. Give reviewers a printable breakdown with plates, tasks and collaborators. A cleared reel or still, your role and a shot credit.

<a href="https://templates.yoruxyv.dev/templates/dailies/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/dailies-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/dailies-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/dailies-1792.avif"><img src="showcase/public/previews/dailies.jpg" loading="lazy" width="76%" alt="Dailies desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/dailies-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/dailies-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/dailies-mobile-780.avif"><img src="showcase/public/previews/dailies-mobile.webp" loading="lazy" width="22%" alt="Dailies on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/dailies/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/dailies.zip) · [Editing guide](templates/dailies) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/dailies/)

### Witness Mark · Prototyping

Follow a part from first trial to retest. Compare compatible readings and see the test method, design change and remaining doubt. One part, test question, observed outcome and next action.

<a href="https://templates.yoruxyv.dev/templates/witness-mark/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/witness-mark-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/witness-mark-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/witness-mark-1792.avif"><img src="showcase/public/previews/witness-mark.jpg" loading="lazy" width="76%" alt="Witness Mark desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/witness-mark-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/witness-mark-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/witness-mark-mobile-780.avif"><img src="showcase/public/previews/witness-mark-mobile.webp" loading="lazy" width="22%" alt="Witness Mark on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/witness-mark/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/witness-mark.zip) · [Editing guide](templates/witness-mark) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/witness-mark/)

### Selvedge · Garments & construction

Study a garment at full length, then follow a seam into a construction note, detail photograph or technical flat. One look or drawing with a material, role and a feature worth explaining.

<a href="https://templates.yoruxyv.dev/templates/selvedge/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/selvedge-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/selvedge-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/selvedge-1792.avif"><img src="showcase/public/previews/selvedge.jpg" loading="lazy" width="76%" alt="Selvedge desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/selvedge-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/selvedge-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/selvedge-mobile-780.avif"><img src="showcase/public/previews/selvedge-mobile.webp" loading="lazy" width="22%" alt="Selvedge on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/selvedge/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/selvedge.zip) · [Editing guide](templates/selvedge) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/selvedge/)

### Half Past · Cafés & restaurants

Turn a morning bakery into an evening kitchen. Each branch has its own menu, hours, prices and printable page. A location, opening hours, currency and one menu. Food photography is optional.

<a href="https://templates.yoruxyv.dev/templates/half-past/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/half-past-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/half-past-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/half-past-1792.avif"><img src="showcase/public/previews/half-past.jpg" loading="lazy" width="76%" alt="Half Past desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/half-past-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/half-past-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/half-past-mobile-780.avif"><img src="showcase/public/previews/half-past-mobile.webp" loading="lazy" width="22%" alt="Half Past on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/half-past/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/half-past.zip) · [Editing guide](templates/half-past) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/half-past/)

### Gutter · Comics

Read sequential pages in the intended order. Move between facing pages and a continuous strip, with a transcript for each folio. A titled sequence, page images and transcripts in story order.

<a href="https://templates.yoruxyv.dev/templates/gutter/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/gutter-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/gutter-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/gutter-1792.avif"><img src="showcase/public/previews/gutter.jpg" loading="lazy" width="76%" alt="Gutter desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/gutter-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/gutter-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/gutter-mobile-780.avif"><img src="showcase/public/previews/gutter-mobile.webp" loading="lazy" width="22%" alt="Gutter on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/gutter/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/gutter.zip) · [Editing guide](templates/gutter) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/gutter/)

### Trestle · Furniture & objects

Compare a table’s closed and extended footprint on one scale. Carry the chosen size, material and finish into an enquiry. One piece, its material, verified dimensions and one named finish.

<a href="https://templates.yoruxyv.dev/templates/trestle/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/trestle-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/trestle-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/trestle-1792.avif"><img src="showcase/public/previews/trestle.jpg" loading="lazy" width="76%" alt="Trestle desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/trestle-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/trestle-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/trestle-mobile-780.avif"><img src="showcase/public/previews/trestle-mobile.webp" loading="lazy" width="22%" alt="Trestle on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/trestle/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/trestle.zip) · [Editing guide](templates/trestle) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/trestle/)

### Load-in · Concerts & bookings

Hear the lineup you want to book. Compare set lengths, check stage needs and send the right advance sheet to a venue. An act, one bookable format, a contact and stage requirements.

<a href="https://templates.yoruxyv.dev/templates/load-in/"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/load-in-1152.avif"><source media="(min-resolution: 2.25dppx)" type="image/avif" srcset="showcase/public/previews/load-in-2880.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/load-in-1792.avif"><img src="showcase/public/previews/load-in.jpg" loading="lazy" width="76%" alt="Load-in desktop layout"></picture></a>
<a href="https://templates.yoruxyv.dev/previews/load-in-mobile-1170.avif"><picture><source media="(max-width: 540px)" type="image/avif" srcset="showcase/public/previews/load-in-mobile-520.avif"><source media="(min-width: 541px)" type="image/avif" srcset="showcase/public/previews/load-in-mobile-780.avif"><img src="showcase/public/previews/load-in-mobile.webp" loading="lazy" width="22%" alt="Load-in on a phone"></picture></a>

[**Live preview**](https://templates.yoruxyv.dev/templates/load-in/) · [Download ZIP ↓](https://templates.yoruxyv.dev/downloads/load-in.zip) · [Editing guide](templates/load-in) · [Compare alternatives](https://templates.yoruxyv.dev/portfolios/load-in/)

If you’d like to come back when your next project is ready, star the repository.

## Preview the collection

Use a Git clone for the gallery. It packages tracked files into the individual template ZIPs. GitHub’s **Download ZIP** works for running one template but omits the Git metadata needed for the collection build.

```sh
git clone https://github.com/Yoruxyv/folio-parade.git
cd folio-parade
npm ci
npm run setup
npm run check
npm run build
npm run preview
```

The root check runs each starter’s own `astro check` and stops on the first failure. Keep browser code in `src/` as TypeScript. Noctilume’s example sketch in `public/assets/light-study.html` includes its own JavaScript so you can replace the whole document. Astro configuration, collection tooling and tests use Node.js modules.

Keep each starter self-contained. Declare its dependencies in its own `package.json` and commit the matching lockfile. Stage new source files before building the collection, then extract the starter from `showcase/dist/downloads/` outside the clone and run `npm ci`, `npm run check` and `npm run build` there.

The default build leaves the sitemap empty and requests no indexing when `SITE_URL` is unset. To check changes, run `npx playwright install chromium` and `npm test` after `npm run build`. Checks include navigation, keyboard controls, permanent pages, print styles, content replacement and ZIP contents. See the [design notes](docs/design-research.md) and [interaction decisions](docs/field-review.md).

### Build for production

`npm run build:production` reads [production.env](production.env) and writes a static site to `showcase/dist/`. It does not deploy. `SITE_URL` sets the canonical origin and sitemap for `https://templates.yoruxyv.dev`. `PUBLIC_REPOSITORY_URL` points to [Yoruxyv/folio-parade](https://github.com/Yoruxyv/folio-parade). The build pins template source links to the checked-out commit by default.

Existing shell variables take precedence. For a fork, set both URLs to your own destinations and update the absolute links in this README and the starter guides. Serve the output at the domain root. Keep secrets out of the tracked settings and `public/`.

### Refresh the HiDPI screenshots

The gallery reads `templates/*/template.json`. For each changed template, open `/demos/<slug>/` on the local preview server. Capture the first viewport as a PNG at device scale with reduced motion, after fonts and visible images have loaded. Use the template folder name for `<slug>`.

| View | CSS viewport | Device scale | Captured pixels | AVIF widths in pixels |
| --- | --- | --- | --- | --- |
| Phone | 390 × 844 | 3× | 1170 × 2532 | 260, 520, 780, 1170 |
| Desktop | 1440 × 900 | 2× | 2880 × 1800 | 480, 768, 1152, 1792, 2880 |

Generate each size directly from the corresponding PNG, preserving its aspect ratio. Save the following files in [showcase/public/previews/](showcase/public/previews/) and keep the PNGs outside the public folder.

- **Phone** `<slug>-mobile-<width>.avif`, `<slug>-mobile-small.webp` (390 px) and `<slug>-mobile.webp` (780 px).
- **Desktop** `<slug>-<width>.avif`, `<slug>-small.webp` (1152 px) and `<slug>.jpg` (1728 px).

Keep all 13 files per template in sync with [PreviewImage.astro](showcase/src/PreviewImage.astro) and the image markup above. Stage the changes, rebuild and check both gallery views and the template guide at phone and desktop widths.

## License and example content

The [MIT license](LICENSE) covers the template code. See the [asset register](docs/asset-register.md) for artwork, fonts and package scope. Local fonts retain their individual SIL Open Font License notices under `public/assets/`. The sample identities, roles, research, results and clients are fictional. Demonstration artwork includes images generated for these examples. Replace it with your own work before using a portfolio professionally.
