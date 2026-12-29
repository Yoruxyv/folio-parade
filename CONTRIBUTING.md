# Contributing to Folio Parade

Each folder in [templates](templates/) is a standalone Astro site. You can work on one without installing the other 39. For a first edit, [run a starter](README.md#run-one-template), open its README and replace one example with your own content.

## Report a problem

Open an issue with the starter name or page URL, the shortest steps that reproduce the problem, and what you expected and saw. Include the browser and screen size for a layout problem, or the Node.js version and failing command for a build problem. Mention whether you used a ZIP, a clone or the hosted demo. Remove personal data and credentials. [Report security issues privately](SECURITY.md).

## Send a change

- Keep a pull request to one fix. Explain what changed and how you checked it. For a visible change, include the affected screen size or a small before-and-after example.
- In a changed starter, use Node.js 24 and run `npm ci`, `npm run check` and `npm run build`. Try the main interaction with a keyboard and on a narrow screen. Keep content editable and avoid imports from outside the starter.
- Include permission and attribution details for new assets in the starter and the [asset register](docs/asset-register.md). Check that the notices travel with the ZIP.
- Stage new source files before building the collection. For packaging changes, test the extracted starter outside the checkout. For gallery changes, check search, preview selection and the selected download.
- Regenerate the catalogue with `node scripts/catalogue.mjs` when its entries change. Use [Testing](TESTING.md) to find the closest regression test and the full checks.

CI builds the collection and checks the starter archives. Pull requests never publish the site.
