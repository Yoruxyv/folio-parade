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

### Start with one screenshot

A screen capture is enough. Crop out anything private, save it as `public/assets/library.png` and try this record inside the `levels` array. Substitute your own observation. Start without a pin.

```ts
{
  slug: "library",
  title: "Night Library",
  role: "Narrative",
  objective: "Escape a locked library.",
  map: { file: "library.png", alt: "The ringing book offers Answer and Close the cover." },
  stops: [{
    slug: "book",
    place: "Ringing book · second choice",
    observedBy: "Paper test",
    observation: "Players missed Close the cover.",
    change: "I numbered the actions.",
  }],
}
```

1. Check the unmarked screenshot at 320 CSS pixels. Keep the place name precise enough to locate the choice from the route notes alone. **Open full image** links to the original without pins.
2. To add a pin, find an empty patch beside the evidence. Divide its centre’s x and y coordinates by the image width and height respectively, then multiply each by 100. For example, (720, 270) in a 900 × 500 screenshot gives `point: [80, 54]` on that stop. A pin at `[14, 53]` might cover the second line of a left-aligned menu.
3. Allow roughly 24 CSS pixels clear in every direction on a phone and check again on desktop. Use **Hide pins** to compare against the unmarked image. For paired views, supply `before` and `beforeAlt` in `map`, match crop and aspect ratio, then check both **Before** and **Revised**. Keep the number clear of text, other numbers and edges on every view.
4. Use up to eight stops, each with both percentages between 5 and 95. Omit a point to hide the whole set if the image is crowded. The keyboard route list and stop links still work. Additional levels get routes and an index. An optional `build` URL can point to your own project page.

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
