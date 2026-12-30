# Breathing Room

Select a skill to see where it shows up in the work. The type narrows to make space for the matching work and your part in it.

## Run this folder independently

Use Node 24 and npm. Run `npm ci` and `npm run dev`. Run `npm test` for the local logic, `npm run check` for Astro and TypeScript and `npm run build` for static output in `dist/`. Inspect it with `npm run preview`. For a subdirectory, set `ASTRO_BASE` to its path, such as `/work/`, for build and preview. No service credentials or root workspace dependencies are needed.

## Make it yours

Edit [src/data/portfolio.ts](src/data/portfolio.ts). Start with your name, role, introduction, biography and email. Use plain text and unique lowercase URL-safe ids. Keep existing ids for shared links. Remove optional employment, résumé and source links you do not use. Remove the sample flag after replacing the fictional material.

A list of skills and a project tagged with the skills you used. Give each skill a consistent name. Use the same spelling on projects. Keep the verb short and supply a contribution for each project.

Tag a shader tutorial with both drawing and teaching. Leave teaching off a private rendering experiment.

Use a supplied study, choose none or add your own image with alternative text. Start with the colors and type sizes in src/style.css. Check the narrow layout before changing the spacing.

## Review the result

Choose a verb to explore a skill. Select it again to return. Above four projects the verbs can be combined, with Clear and an undo action for empty results. Keep the skills on the opening screen in use on at least one project.

Each match comes from the skills listed on the fictional projects. With five or more projects, selecting more verbs narrows the results. The initial HTML includes the reading route. Check it with scripts disabled and with reduced motion. Use the keyboard to test the work links, then open a copied project fragment and check Back. Check the longest title at phone width, remove unused public files and verify outbound links before publishing.

See [ASSETS.md](ASSETS.md) for artwork and font notices and [LICENSE](LICENSE) for code terms.
