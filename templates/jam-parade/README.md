# Jam Parade

**Illustrators, printmakers and artists taking commissions.** Hang prints by category and let clients start an email about a specific piece. Pippa skates across the sign when visitors change filters.

**Start with** one piece, its medium, category and brief. Add the artwork and alt text.

[Live preview](https://templates.yoruxyv.dev/templates/jam-parade/) · [Download ZIP](https://templates.yoruxyv.dev/downloads/jam-parade.zip) · [Desktop and phone guide](https://templates.yoruxyv.dev/portfolios/jam-parade/)

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [artworks.ts](src/data/artworks.ts). Set `intro` and `booking` in your profile. Keep one piece, write the medium, category and brief, then supply its image and alt text. A blank image leaves a readable brief. The filter appears when you have two or more categories.
3. Place your own files in [public/assets](public/assets) and use the exact filenames. Remove unused example records. Keep at least one record. Open the piece and inspect the commission email draft. The work title and medium should match. Sending is up to the visitor.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

`showMascot` and `showAwning` work independently. The latter also controls the gingham. With `showMascot: true` and `mascot: ""`, Pippa skates for 1.5 seconds whenever a category is selected, including repeats. Reduced motion keeps her still. A custom `mascot` filename shows your own static mark. Set `showMascot: false` to remove it.

A single category needs no filter. The commission link opens an editable email draft with the piece, medium, intended use, deadline and budget. Visitors can copy your email from the biography. Without scripts the briefs and links appear under each print.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
