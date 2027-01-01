# Looseleaf

**Students, recent graduates and early-career developers.** Turn a few projects, skills and optional campus activities into a notebook that opens into a printable résumé.

**Start with** your name, role, contact details and one project. Skills, campus activities and project links are optional. No photograph required.

In the local Folio Parade gallery, open `/templates/looseleaf/` for the demo or `/portfolios/looseleaf/` for the guide and ZIP.

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

The notebook and résumé use the same two files. Save your edits and check both views in the browser.

### 1. Set your details in [profile.ts](src/data/profile.ts)

Replace `name`, `role`, `email` and `bio`. Use a public contact address. The page title uses your name and role, and the description uses your bio. Set `lang` to the language of your writing.

- **Initials.** Leave `initials: ""` to take the first letter of each of the first three words in your name, keeping their case. `Rafi Wira` gives `RW`. A name without spaces, such as `RafiWira`, gives `R`. Set `initials: "RW"` to choose your own short mark for the header and notebook cover.
- **Stars.** Set `showStar: false` to remove the decorative stars beside the header initials and on the cover. On small screens the header already hides its star.
- **Location and skills.** Set `city`, `country` or `skills` to `""` to hide that detail. A blank city also hides the greeting.
- **Campus.** Replace each activity or set `campus: []` to remove the Campus page, tabs and folded corner.

### 2. Replace the work in [projects.ts](src/data/projects.ts)

Keep at least one project. Delete each unused sample from its opening `{` through its closing `},`. Copy a whole entry to add another project. Put the context and date in `meta`, name your project in `title`, explain your contribution in `description` and list your tools in `stack`.

| Optional field | What to enter | Link shown |
| --- | --- | --- |
| `source` | The public repository where someone can read your code | Source code |
| `demo` | The published site or app someone can try | Live demo |

Use a complete `https://` or `http://` URL. Set either field to `""` or omit it to hide that link. For example, if a hardware project has public code and no hosted app, fill in `source` and leave `demo` blank. Check that visitors can open each link without signing in.

To change colors and typography, start with the files listed in [main.css](src/styles/main.css). Keep fonts with their OFL notices.

## Web and print

Choose **See projects** to jump to your work or **Campus** to turn the page if you kept any activities. **Résumé** shows all sections together.

A bundled worker draws the page bend using the same text. The pencil briefly traces the projects heading. Reduced motion switches views immediately. Esc, scrolling, resizing or moving keyboard focus ends the page animation.

Choose **Print résumé** from either view. Select A4, turn browser headers and footers off and choose a printer or **Save as PDF**. Review page breaks and test the project links in the saved PDF. Longer entries may need more pages. With JavaScript disabled, the page opens as a readable résumé. Use the browser’s Print command.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
