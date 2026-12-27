# Footfall

Listen to one game action on different surfaces and read what triggers each sound. Built for game sound designers and foley artists. A cleared short clip, a listening note and the event that triggers it.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/cues.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Delete unused example media. Everything in public is shipped. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Footfall workflow

Each action holds one or more variants. Give each a short unique slug and, when possible, a locally cleared MP3. Use similar listening levels. The current attack starts afresh on Play. Selecting a heading only changes context. Escape stops playback. The written rule describes what would happen in a game. The browser plays an example, with no middleware. Optional surface images are decorative wide crops. The direct links work without scripting.

For one recording, keep one action and one variant. Omit `image` to give the listening note more space. A complete set of images follows the selected take. A partial set appears beside the corresponding notes. Omit `file` if you can share only a written cue. A blank or missing file also removes the playback controls for that take.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `cues.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Play each take, change the condition without playback, then use Escape. Also listen from the direct file link. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

Three original effects created with OpenAI Sound for the example, individually trimmed, gain adjusted and encoded to MP3. No external samples supplied. Distributed under the project licence to the extent of contributor rights. These are illustrative, with no field recording claim. The matching WebP texture strips are original procedural height fields.

- `display.woff2` is the unmodified Latin subset from [anton](https://fontsource.org/fonts/anton), `@fontsource/anton` 6.0.0, `anton-latin-400-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [work-sans](https://fontsource.org/fonts/work-sans), `@fontsource-variable/work-sans` 6.0.0, `work-sans-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.
