# Looseleaf

**Students, recent graduates and early-career developers.** Turn a few projects, skills and optional campus activities into a notebook that opens into a printable résumé.

**Start with** one project, your role and skills. No photograph required.

[Live preview](https://templates.yoruxyv.dev/templates/looseleaf/) · [Download ZIP](https://templates.yoruxyv.dev/downloads/looseleaf.zip) · [Desktop and phone guide](https://templates.yoruxyv.dev/portfolios/looseleaf/)

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [projects.ts](src/data/projects.ts). Keep one project, edit its title, description and stack. Paste a source or demo URL, or leave those strings empty. Set `campus` to `[]` or `skills` to `""` to omit them.
3. Remove unused example records. Keep at least one record. Choose **Campus** or pull the folded corner. Use **Résumé** to see all sections together. Then print using A4 with browser headers and footers off. Check that both populated sections and the project links are present.

You can do all three steps without touching an Astro component. To change colors and typography, start with the files listed in [main.css](src/styles/main.css). Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

## Web and print

The HTML is the résumé. The paper uses that same text for its two temporary surfaces. A small, bundled worker draws the bend. The site still supports instant view changes if animation is unavailable. The notebook temporarily separates its sections on screen. **Print résumé** works directly from either mode. The print layout uses A4 margins and preserves source and demo links. More entries or longer descriptions may need more pages. Esc, scrolling, resizing or moving keyboard focus ends the page animation. Reduced motion changes the layout immediately.

**See projects** brings the first project into focus and the pencil traces its heading. The cue leaves no stored marks. With `campus: []` the tabs and folded corner go away. Keep links as complete HTTP or HTTPS addresses. Without scripts the page opens as a readable résumé. Use the browser’s Print command. For longer résumés, check the page breaks in the preview with your chosen paper size.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
