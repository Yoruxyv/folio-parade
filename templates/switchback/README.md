# Switchback

Follow a route through a playable space. Compare the blockout with its revision and see what testers missed. Built for game level designers and encounter designers. A level objective, your role, an observation and a design change.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/levels.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Delete unused example media. Everything in public is shipped. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Switchback workflow

A level has a title, objective, role and one or more observations. In `levels.ts` replace the entire array. Use a short stable slug per stop. Leave `result` out if you have not run a follow-up. The initial diagram is an illustration, and the player counts are fictional. Use consented public summaries.

Without a plan, omit `map` and each stop’s `point`. All observations and revisions stay visible in travel order. Put the first place the player reaches first. Name the evidence in `observedBy`, for example “Solo walkthrough” or “Controller test”. Select a place to copy its address from the browser.

Supply a normal image and alt text to add a plan. The optional `point` contains the left and top percentages of a landmark, e.g. `[35, 52]`. For useful pins, show at most eight well-spaced stops and give all of them a point between 5 and 95 on both axes. Remove a point to use the ordered key alone. Use the same framing and aspect ratio when supplying a before view. State the difference in the notes. Additional levels get routes and an index. An optional external `build` URL can point to your own project page.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `levels.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Choose a stop, compare the plans and use Back. Check each marker against a full-sized plan. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

- `intake.svg` and `first.svg` are two original oblique level diagrams. The reservoir, crossings and route are illustrative. All construction, tree, flag, grid and topographic marks were drawn for this example.

- `display.woff2` is the unmodified Latin subset from [oswald](https://fontsource.org/fonts/oswald), `@fontsource-variable/oswald` 6.0.0, `oswald-latin-wght-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [work-sans](https://fontsource.org/fonts/work-sans), `@fontsource-variable/work-sans` 6.0.0, `work-sans-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.
