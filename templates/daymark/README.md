# Daymark

**Product designers, UX practitioners and teams explaining a decision.** Show how a design changed. Visitors can flip through the problem, decision and status, then share the full case study.

**Start with** one case, your role, a decision and its status. Screenshots are optional.

[Live preview](https://templates.yoruxyv.dev/templates/daymark/) · [Download ZIP](https://templates.yoruxyv.dev/downloads/daymark.zip) · [Desktop and phone guide](https://templates.yoruxyv.dev/portfolios/daymark/)

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [projects.ts](src/data/projects.ts). Keep one project and set a unique lowercase `slug`. Give it a role, two short sections for the problem and decision, and a `status` such as Pilot or In progress. Put the result or next step in `summary`. Set `image` to a screenshot filename and write its `alt` text. Clear it with `""` for a typographic placeholder. `@local` and `@meadow` explicitly opt into the two sample product illustrations. Clear `about` with `[]` if unused.
3. Place your own files in [public/assets](public/assets) and use the exact filenames. Remove unused example records. Keep at least one record. Open the case, then the full link at `/work/<slug>/`. Verify the status, screenshot and decision in both places.

You can do all three steps without touching an Astro component. To change colors and typography, start with the files listed in [main.css](src/styles/main.css). Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

The first two sections become notes. Keep headings short. Long notes can scroll. Describe your own contribution in `role`. State the actual stage in `status` and give a supported outcome or next step in `summary`. Use “Prototype” if that is where the work stops. **Quick view** gives an excerpt. **Read full case study** opens the permanent `/work/<slug>/` page with the full account and screenshot. Keep that slug stable after sharing. Both draw from one record.

A portrait or landscape screenshot keeps its proportions. A missing image uses the project initial. Set `showFlower: false` to remove the petals. The optional illustration labels in `sample-screens.ts` are unused with your own screenshots. With scripts disabled the project list opens each full case directly.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
