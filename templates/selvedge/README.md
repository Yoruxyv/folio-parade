# Selvedge

Study a garment at full length, then follow a seam into a construction note, detail photograph or technical flat. Built for fashion designers, costume makers and textile students. One look or drawing with a material, role and a feature worth explaining.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/looks.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Delete unused example media. Everything in public is shipped. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Selvedge workflow

In `looks.ts` replace the maker, role, fabric, credit and features. Name your contribution explicitly. A hero and each detail take a file and descriptive alternative. Use an uncropped photograph or flat. The small preview is a decorative crop. The full feature always opens uncropped. If no detail image is available keep the method and reason. Click Inside links to share a detail. Add looks for an index and use Print making sheet for an offline handoff. Obtain permission from the maker, photographer, model and collaborators as applicable.

For a single garment, keep one entry in `looks` and one feature. Use `hero` for a full view on a hanger or a flat lay in even light. Omit `detail` if you have no close-up. The note stays open alongside your photograph. Select its heading to share that note. If you are studying someone else’s work, credit the maker and photographer and describe your role as a study.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `looks.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Open a detail, return to the silhouette, try another look and print its making sheet. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

- `ember.webp`, `fold.webp`, `leaf.webp` and `trail.webp` are the front, drape, trim and three-quarter photographs of [Madame Elise’s ball gown, c. 1875](https://www.metmuseum.org/art/collection/search/84434), C.I.69.14.5a–c. Gift of Mary Pierrepont Beckwith, 1969.
- `sage.webp` and `back.webp` are two views of the [House of Worth ball gown, c. 1872](https://www.metmuseum.org/art/collection/search/81112), 46.25.1a–d. Gift of Mrs. Philip K. Rhinelander, 1946.
- The Metropolitan Museum of Art marks these objects Public Domain. [Open Access policy](https://www.metmuseum.org/policies/image-resources), [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). WebP versions resized for delivery. The fictional portfolio presents attributed research studies of existing designs.

- `display.woff2` is the unmodified Latin subset from [playfair-display](https://fontsource.org/fonts/playfair-display), `@fontsource-variable/playfair-display` 6.0.0, `playfair-display-latin-wght-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [outfit](https://fontsource.org/fonts/outfit), `@fontsource-variable/outfit` 6.0.0, `outfit-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.
