# Penumbra

Move a light from a symptom to its cause. Follow the shadow into an incident report that separates the evidence, the fix and the remaining doubt.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. Remove the sample flag after replacing the fictional material.

The incidents, trace details and order IDs are fictional. Write one approved account in `incidents`. Reconstruct the sequence with invented identifiers and amounts. Leave out raw logs, customer details, tokens and internal URLs. State what you verified and what remains unknown.

- Match `display.id` to the incident. The optional `exercise` runs [replay.ts](src/replay.ts), which submits the same key twice to a fresh in-memory map. One stored order demonstrates sequential reuse only. It cannot establish database durability, concurrent safety or payment behavior.
- [optics.ts](src/optics.ts) projects designed cross sections as the light moves. The brass, glow and placement are art-directed. Changing the captions leaves the shapes intact. For a different silhouette, supply new geometry and matching artwork. Omit `display` for the general optical study when the checkout metaphor does not fit.

## Review the result

Move the light between stops or drag the control. If you kept the checkout exercise, follow the case link to the written evidence and retry the same operation.

The brass study uses designed silhouette geometry. The checkout demonstration runs locally on fictional data. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
