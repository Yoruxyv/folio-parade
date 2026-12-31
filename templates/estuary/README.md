# Estuary

**Researchers, graduate students and field scientists.** Give each publication a stable link, expandable abstract and copyable citation. Keep the paper, DOI and publisher destinations distinct.

**Start with** one paper with authors, title, year, venue and a checked reference.

In the local Folio Parade gallery, open `/templates/estuary/` for the demo or `/portfolios/estuary/` for the guide and ZIP.

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata. The header takes the first letter of each word in your name, skipping a leading `Dr.` title.
2. Edit [papers.ts](src/data/papers.ts). Keep at least one record. Provide the authors, title, year and venue exactly as you want them to appear. Delete any unused sample fields.
3. Place your own files in [public/assets](public/assets) and use the exact filenames. Remove unused example records. Keep at least one record. Copy a citation on localhost or HTTPS and check the URL in the pasted text. If clipboard access is blocked the text is selected for manual copying.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

Choose a stable `slug` such as `"open-archives"` per paper. The link becomes `#paper-open-archives`. Without a slug the title supplies the identifier. Keep slugs unique to avoid numeric suffixes. List papers in your preferred order, grouped by year. Four or more papers spanning multiple years get shortcuts to each year’s first item.

Use `finding` only for a result you can substantiate. `abstract` is optional. Supply a bare DOI or DOI URL in `doi`, the publisher in `url` and full HTTP or HTTPS URLs in `dataset`, `code` and `bibliography` when available. Check those destinations yourself. The default reference uses the supplied authors, year, title and venue plus one DOI or publisher URL. For exact punctuation or a different format provide the entire `citation` including its destination. Copy uses the visible text. If clipboard access is denied, copy the selected text manually.

`showTide: false` removes the wave mark, still mangrove plate and sample specimen. Change `researchLabel` to name your current work. Set `fieldwork: null` to remove it. Remove `tideIllustration` from the fieldwork object if using your own photo. The original [procedural drawing](src/scripts/tide.ts) depicts a fictional creek with arching mangrove roots. It illustrates a setting. It supplies no tide reading or survey evidence. The example publications are demonstration copy. Replace the sample records and findings before sharing.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.

Remove the sample flag only on a real publication. The fictional citation label travels with the copied text. Verify author order, venue, year and links against the published record.
