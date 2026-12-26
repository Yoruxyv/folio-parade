# Second Edition

**Essayists, journalists and independent writers.** Publish complete essays with book covers, adjustable type and permanent reading links. The first story leads the issue.

**Start with** one finished piece with a title, date and paragraphs. Cover art is optional.

[Live preview](https://templates.yoruxyv.dev/templates/second-edition/) · [Download ZIP](https://templates.yoruxyv.dev/downloads/second-edition.zip) · [Desktop and phone guide](https://templates.yoruxyv.dev/portfolios/second-edition/)

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [essays.ts](src/data/essays.ts). Give your first essay a unique lowercase `slug` and one string per paragraph. The first essay leads the issue. Supply a short `summary` or leave it blank for an automatic excerpt. In your profile, clear the `image` fields under `cover` and `authorArt` to omit illustrations.
3. Place your own files in [public/assets](public/assets) and use the exact filenames. Remove unused example records. Keep at least one record. Open the lead story, enlarge the type, and use its permanent link at `/essays/<slug>/`. One essay hides the archive.

You can do all three steps without touching an Astro component. To change colors and typography, start with the files listed in [main.css](src/styles/main.css). Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

Order the file deliberately. The first essay leads, the next three get clothbound covers and the rest enter a descending date index. Use consistent English dates like `"October 2026"` or ISO dates. Unrecognized dates follow recognized dates in file order. Only these first four entries have inline readers. Every essay has a permanent page at `/essays/<slug>/`. Keep each slug unique and stable after sharing.

Set `cover` and `authorArt` in your profile for the lead and author illustrations. An unillustrated solo essay gets a typographic jacket. To replace the generated linework on a volume, add `art: { image: "cover.webp", alt: "Describe the cover" }`. Text size follows the current tab between the readers and permanent pages when session storage is available. Without scripts the titles open their pages directly.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
