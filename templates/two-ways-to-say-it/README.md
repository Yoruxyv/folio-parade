# Two Ways to Say It

Turn a sign to show how one word changes meaning across two controls. Pair each label with a message key and the behavior it triggers.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. Remove the sample flag after replacing the fictional material.

One component, its context and an implementation choice. Add a project to work. Copy its sign data only when two contexts clarify your decision. Edit the word, labels and message keys together.

Compare saving a draft with saving money. Explain why the controls need separate keys and how each handles an error.

The sign draws its text separately from the tiger. No lettering edits are needed in the image. Start with the colors and type sizes in src/styles.css. Check the narrow layout before changing the spacing.

## Review the result

Turn the SAVE sign twice to compare a draft action with a discount. The painted sign fits above the case notes. Tap to turn it and compare the two controls.

Both examples use English. The sign illustrates different component behavior in a fictional interface. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
