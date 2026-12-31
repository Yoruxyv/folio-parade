# Load-in

Hear the lineup you want to book. Compare set lengths, check stage needs and send the right advance sheet to a venue. Built for performers, bands and independent booking agents. An act, one bookable format, a contact and stage requirements.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/sets.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Delete unused example media. Everything in public is shipped. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Load-in workflow

The first entry in `sets.ts` is the opening offer. Enter one public format per record. The label, duration, roster, dated sample, requirements and equipment lists travel together. Put a real cleared recording in assets or supply a performance URL in `performance.href`. The samples are fictional. Replace their dates and descriptions too. Omit `performance` for a contact-only page. For a show photo add `image: {file:"show.jpg",alt:"Your act on stage"}`. Replace the bass artwork via `profile.art` or clear it. Use a short stamp and a short act name for poster-sized lettering.

Use one `lineup` entry per person. A performer doubling on two instruments gets one entry. The poster and advance count the same roster. Omit `role` for “person” or “people” with a mixed group. Replace the sample player wording for a spoken set, for example `lineup: ["Lima"], role: { one: "reader", many: "readers" }`. A panel can use `role: { one: "speaker", many: "speakers" }`. Check both forms when you change the roster.

Keep any recording attribution with the correct lineup. Replace the sample `performance.credit` with the wording cleared by your musicians, or omit it when unnecessary. A credit appears in the footer when that performance has a local file or link. For a lettering-only poster use `art: ""` in the profile. The name expands into the space left by the instrument.

Send technicians the `/advance/your-slug/` URL. The advance includes the same two lists and a print action. Confirm holds, equipment and rates directly. Nothing reserves a date.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `sets.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Choose both formats and verify the recording, duration, draft subject and advance sheet refer to the same lineup. Print the advance. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

- `bass.svg` is an original vector print made for the demo.
- `duo.mp3` and `band.mp3` are original instrumental samples generated using OpenAI Sound for this project, edited to fade and encoded as MP3 at 160 kbps. No reference recordings, artists or third-party songs were supplied. The recordings are illustrative, with no claim that a particular band performed them. They are included under the project licence to the extent of the contributor’s rights. Replace both with recordings cleared by the musicians before presenting a real act.

- `display.woff2` is the unmodified Latin subset from [anton](https://fontsource.org/fonts/anton), `@fontsource/anton` 6.0.0, `anton-latin-400-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [public-sans](https://fontsource.org/fonts/public-sans), `@fontsource-variable/public-sans` 6.0.0, `public-sans-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.

Use performance.credit to name the players, recording engineer and source for each take. Confirm permission before distributing audio. Delete the example files and their credits when changing acts.
