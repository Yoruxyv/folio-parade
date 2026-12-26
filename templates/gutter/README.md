# Gutter

Read sequential pages in the intended order. Move between facing pages and a continuous strip, with a transcript for each folio. Built for comic artists, manga creators and illustrators. A titled sequence, page images and transcripts in story order.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/sequences.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Delete unused example media. Everything in public is shipped. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Gutter workflow

Keep pages in story order and supply the actual pixel width and height. Choose ltr or rtl to control facing pages only. Export double art as a single wide image and set spread on that entry. Set openingSingle for a separate cover. In a strip, use a numbered link for a shareable page address. Native zoom and Original expose the art. Every page needs a short alternative and a transcript with lettering in order. Missing art retains its place. A single page is an excerpt. Add a sequence for the story shelf.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `sequences.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Jump to a middle page, change reading mode, narrow the viewport and check the transcript and page number. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

Last Light is a six-page original sequential story, with purpose-drawn vector art, lettering and colour. The WebP pages contain raster lettering set in DejaVu Sans Bold, with no font binary embedded. No external scenes or characters.

- `display.woff2` is the unmodified Latin subset from [young-serif](https://fontsource.org/fonts/young-serif), `@fontsource/young-serif` 6.0.0, `young-serif-latin-400-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [dm-sans](https://fontsource.org/fonts/dm-sans), `@fontsource-variable/dm-sans` 6.0.0, `dm-sans-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.
