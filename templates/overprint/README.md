# Overprint

**Brand designers, graphic designers and studios.** Show an identity on a real application. Swap between the original and a second supplied image, or scan the credits in a compact list on larger sites.

**Start with** one project, service, year and brief. A second image enables the swap.

In the local Folio Parade gallery, open `/templates/overprint/` for the demo or `/portfolios/overprint/` for the guide and ZIP.

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [projects.ts](src/data/projects.ts). Set one title, service, year and brief. Use `image` and `alt` for the main image. Set `inset: null` to remove the extra detail. Leave `image` empty for a text credit. If no image is present the page opens as a list.
3. Add your own files to [public/assets](public/assets), remove unused records and open each artwork from its plate. Use #plate-1 for the first position. Above four projects with artwork, also check the compact List view.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

The main image is shown in its original colours. For a second application of the same identity, set `inset` to an object with `image`, `alt` and optionally `caption`. Supply a matching `caption` on the main record. For example, use “Cover” and “Stationery” to explain a change of format. The smaller view swaps positions with the large one. Both originals stay linked in the compact list. Leave `inset: null` for a single artwork.

An experiment is available for a single image by adding `experimentalInk: true` to that project. **Pull proof** simulates two inks, with a slider and **Original** to undo. It starts at zero. The simulation is illustrative and unsuitable for colour matching. A real application takes priority whenever supplied. Without scripts all originals are still linked.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
