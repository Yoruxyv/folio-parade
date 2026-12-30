# Thread Count

Switch a textile between arrival order and sequence order. A broken diamond shows what happens when a pipeline treats delivery time as row order.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. Remove the sample flag after replacing the fictional material.

In `order`, list the twelve row IDs in arrival order. A prefix of `[2, 0, 1, …]` means row 2 arrived first. Use each integer from 0 to 11 once. Omitting the field selects the sample order. A missing, duplicate or out-of-range row in a supplied list stops the build.

[weave.ts](src/weave.ts) generates the stitch paths and calculates each row’s arrival position at build time. The button swaps between these positions and numbered order. The pattern illustrates displacement. The buffering decisions and results in `work` are written examples. Replace `check` with evidence from your own replay, including how you handled a late or missing event and what waiting cost.

All strips are drawn locally from paths and repeatable stitches. Start with the colors and type sizes in src/style.css. Check the narrow layout before changing the spacing.

## Review the result

Use arrival order, inspect the broken pattern and restore row order. The woven sample occupies its own row. A full-width control changes the order beneath it.

This is a fixed sequence of twelve sample rows. It illustrates reordering without a live data stream. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
