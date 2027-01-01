# Noctilume

**Creative developers, generative artists and interaction designers.** Let visitors run an experiment beside your notes. One sketch plays at a time, with room to explain its controls.

**Start with** one self-contained HTML sketch or an HTTPS demo link, plus instructions.

In the local Folio Parade gallery, open `/templates/noctilume/` for the demo or `/portfolios/noctilume/` for the guide and ZIP.

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [studies.ts](src/data/studies.ts). Keep one record. Replace `file` with your own self-contained HTML filename under `public/assets`. Alternatively set `file: ""` and supply an HTTPS `demo` URL. Use `source` for an optional repository URL. Update `medium`, `note` and `instruction` to fit the work. No slot numbers or drawing code required.
3. Place your own files in [public/assets](public/assets) and use the exact filenames. Remove unused example records. Keep at least one record. Switch between studies and open the sketch full size. Only the selected document runs. The embedded sketch runs with scripts in an isolated frame. Put projects requiring same-origin storage or remote services behind a demo link. Each sketch owns its motion preferences and controls. The three sample variations share `light-study.html` and respect reduced motion.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

### A study hosted elsewhere

Keep one record in `studies.ts` with a direct HTTPS `demo`. You can leave `file` empty or omit it. Use `source` for the public code repository, or omit it to hide the link. Write the gesture in `instruction`. Describe what changes in `brief` and why the study exists in `note`. The link reads **Open** followed by the study title. If you supply both a working local file and a hosted version, **Open sketch** opens the local file and **Launch demo** opens the hosted one. A link needs no embed or cover. Test the link on a phone before publishing. A missing HTML file uses this same layout and retains any valid demo and source links.

To add an optional still to a hosted study, save a JPG, PNG, WebP or AVIF under `public/assets` and add this field to that record.

```ts
still: { image: "loom.webp", alt: "Threads tighten into a dark seam where the pointer slowed." },
```

A missing file or blank alt text omits the still. Check that the file opens, matches the current study and can be shared publicly. Remove obsolete files from the folder.

### A self-contained sketch

Save your own sketch as `public/assets/loom.html`, change the first record to `file: "loom.html"` and remove the other two records. Replace the title, notes and controls text. You can then delete `public/assets/light-study.html`. Confirm that **Open sketch** and the embedded view show the same sketch. Only include HTML you trust. Opening the full page runs it outside the embedded viewer's sandbox.

Use a self-contained `.html` or `.htm` file. Include its styles and scripts inline for portability, use responsive sizing and make controls keyboard accessible. The embedded page runs with `sandbox="allow-scripts"`. Avoid relying on parent-page access, same-origin storage or a server. Supply an external HTTPS `demo` instead if your work needs those features. Check the destination in a separate browser before sharing. A missing file removes the embed and its link.

The sample sketches share a file with distinct fragment names. The viewer mounts only the active file. Switching away unloads it, so returning starts it again. Gallery arrows apply only inside the selector. Your sketch owns its keyboard controls. With scripting disabled, every title, description and supplied destination remains available. Scripts inside the sketch itself may still require JavaScript.

The title uses [Instrument Serif Italic](https://fontsource.org/fonts/instrument-serif), bundled from Fontsource 5.3.1 with the [SIL Open Font License](public/assets/instrument-serif-OFL.txt). Its Latin subset falls back to a local serif for other scripts.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
