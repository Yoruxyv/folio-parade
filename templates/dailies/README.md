# Dailies

Scrub a reel and see who made each shot. Give reviewers a printable breakdown with plates, tasks and collaborators. Built for compositors, motion designers and vfx artists. A cleared reel or still, your role and a shot credit.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/reels.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Remove unused media before publishing. The build omits the three reserved sample files (`umbra.mp4`, `umbra.webm`, `f0.webp`) from `dist/assets/` unless a reel uses them. The source ZIP includes the complete example. All other files in `public/` still ship. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Dailies workflow

For a still, set `poster`, remove `video`, `alternate` and `captions`, and omit each shot’s `range`. Check the files in `dist/assets/` before uploading.

Set shot ranges in seconds, inclusive start and exclusive end. The index and printed sheet show times to the nearest millisecond. Keep them ordered, nonoverlapping and within the actual edit. A cue link pauses and seeks. If the video cannot reach the shot, the player labels the selected credits as text only and links to the corresponding part of the breakdown. Press play or scrub to follow the actual footage again. Live updates can lag the cut. Unassigned time has no credit.

Supply a local MP4 with the index at the front (fast start) and optionally a VP9 WebM alternative (offered first to compatible players). Serve each format with its correct media type. Rebuild after replacing files so the site records their sizes.

On the first shot selection for a clip up to 8 MiB, the player requests `bytes=0-1`. A `206 Partial Content` response keeps native seeking. When a static host returns the whole file with `200 OK`, the browser can reuse that response through one local Blob URL. If you set your own Content Security Policy, allow same-origin fetches and `media-src 'self' blob:`.

Larger reels stay on the native player. Choose a host supporting byte ranges for these. Check for a `206` response and `Content-Range: bytes 0-1/…` when requesting the first two bytes. In a fresh tab, select a later shot before pressing Play and compare the frame with your edit. A credits-only message means the cue could not be verified.

Supply a poster and a written description of the visual action. The bundled reel is silent. For speech or meaningful sound, include a local WebVTT captions file with the correct language and describe important sounds in the text alternative. The printable `/breakdown/slug/` contains the reel description, shot timings where supplied, and credits. It works without video or JavaScript. Add a reel to reveal the programme.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `reels.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Start at the second shot URL. Play across a cut and compare with the printable breakdown. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

Umbra, an original silent procedural study. The C++ renderer traces a ring plane, cloud bands and orbiting bodies, then adds a flare in the second shot. MP4 (H.264) and WebM (VP9) are 24 fps encodes of the same 288 frames. The WebP is the first frame. No external plates or studio credit.

- `display.woff2` is the unmodified Latin subset from [archivo](https://fontsource.org/fonts/archivo), `@fontsource-variable/archivo` 6.0.0, `archivo-latin-wght-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [dm-sans](https://fontsource.org/fonts/dm-sans), `@fontsource-variable/dm-sans` 6.0.0, `dm-sans-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.
