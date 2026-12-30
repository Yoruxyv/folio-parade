# Field Glass

Give readers a movable lens and named points on one image. Pair the close views with the engineering behind a collection viewer.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. Remove the sample flag after replacing the fictional material.

One project. A high-resolution image and annotated points are optional. Replace specimen with a local image filename, alternative text and named points. Coordinates are percentages from the top left. Omit specimen for a text catalogue.

Mark a faint detail near an image edge. Explain how you keep it under the lens after a resize and give it a keyboard target.

Place the file in public/ and check permission for enlarged views. Remove the bundled plate if you replace it. Start with the colors and type sizes in src/style.css. Check the narrow layout before changing the spacing.

## Review the result

Try Copper ring, then drag the lens to a wingtip. Tap an annotation or drag the lens over the plate. Read the note below the image.

The illustrated butterfly is a study image. Its labels explain the viewer mechanics without making biological claims. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
