# Key Travel

Navigate projects on a miniature keyboard. Use the keys themselves to try the focus behavior described in the case studies.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. Remove the sample flag after replacing the fictional material.

One project, the behavior under test and a reproducible keyboard check. Add a short title to each work record and put the full test sequence in check. Keep ids stable for shared links.

Record where focus lands after closing a dialog. Include the test sequence and what happens if the opener disappears.

The key faces use your text. The keyboard needs no external images. Start with the colors and type sizes in src/style.css. Check the narrow layout before changing the spacing.

## Review the result

One project has a single key that opens its notes directly. With several, focus a project key and press an arrow or End. Press Enter to read the selected case. Tap a project key and then the wide return key. Direct links remain below the keyboard.

The keycaps are navigation controls. The fictional case studies include checks you can repeat with a keyboard. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
