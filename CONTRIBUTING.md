# Contributing to Folio Parade

You can [open an issue](https://github.com/Yoruxyv/folio-parade/issues/new/choose) without writing code, cloning the repository or offering to implement a feature. A short description is enough to start a conversation.

## Share feedback

- **Report a bug.** Tell us which page or starter you used, how to reproduce the problem and what you expected. Keyboard, screen reader and mobile observations are welcome.
- **Request a feature or share feedback.** Describe what you were trying to do and where you got stuck. This includes improvements to a starter, confusing editing steps, documentation corrections and technical suggestions.
- **Suggest a template.** Who would use it and what should visitors be able to do? Describe a visual direction, an interaction or a sample piece of content. Mention the closest existing options and what they miss. References are optional. You don’t need a complete design.

Suggestions help us choose what to work on. We can’t promise implementation or a timeline.

Issues are public. Remove personal details, credentials and private files from examples and screenshots. [Report security issues privately](SECURITY.md).

## Send a change

Keep each pull request focused. Describe the change and what you checked. A title like `fix(showcase): keep the selected download after filtering` or `docs: clarify setup` helps GitHub label your change. For a visible change, include the screen size or a small before-and-after example.

- **Documentation.** Read the rendered text and check changed links. A typo fix needs no collection build.
- **One starter.** Each folder in [templates](templates/) is a standalone Astro site. [Run just that starter](README.md#run-one-template) with Node.js 24 LTS (24.16 or later) and npm. Run `npm ci`, `npm run check` and `npm run build` in its folder. Try the main interaction with a keyboard and on a narrow screen. Keep content editable and the starter deployable without imports from the parent repository.
- **Assets.** Record permissions and attribution in the starter and the [asset register](docs/asset-register.md). Check that the notices travel with the ZIP.
- **Gallery or packaging.** Stage new source files before building the collection. Test search, preview selection and the selected download for gallery changes. For packaging changes, test the extracted starter outside the checkout. Regenerate the catalogue with `node scripts/catalogue.mjs` when its entries change.

[Testing](TESTING.md) lists focused regression tests and the full checks. CI builds the collection and checks the archives. Pull requests never publish the site.
