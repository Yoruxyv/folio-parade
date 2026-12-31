# Photo Finish

Race two implementations on the same clock, stop at the first observed difference and inspect the measurements behind the finish.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. The signature uses the first and last words of your name, or a single initial for a one-word name. Remove `sample: true` after replacing the fictional material.

One implementation choice. Pairs of elapsed times and completed units are optional. Add comparisons only when you can describe the test conditions. Preserve gaps and use the same units. Delete the sample traces before sharing your own results.

Compare record imports on the same device. Keep the work unit and target fixed. Report setup overhead even when the batch wins.

The illustrated athlete and track can stay with any dataset. Start with the colors and type sizes in src/styles.css. Check the narrow layout before changing the spacing.

## Review the result

Start the race. Try the slower batch and the tie, then open the timing controls. Choose a pair above the track. Expand the timing controls for individual samples.

The race uses synthetic observations. It makes no claim about the speed of a real application. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
