# Cold Open

A static Astro portfolio where the titles are the project selector. Each selection changes the artwork and the credit. Try **Swap inks** on the megaphone, choose **Railcut** to read a real diff from the included example, then follow **View project** for its explanation, working demo and code.

## Run the site

Use Node.js 24 LTS and npm. Open a terminal in this folder and run

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. Run `npm run check` for the strict Astro and TypeScript diagnostics. Use `npm run build` followed by `npm run preview` to inspect the production version. Upload the contents of `dist` to a static host. No backend, external fonts, API credentials or database are required.

## Make it yours

Replace the contents of [src/data/profile.ts](src/data/profile.ts). That file controls the name, role, biography, contact, projects, links and ink palette. The sample profiles, employers, stories and schedules are fictional. Use your own contact address and accurate project evidence before publishing.

```ts
import type { Owner } from './schema';

export const profile: Owner = {
  name: 'Jo Tan',
  role: 'Developer tools engineer',
  email: 'jo@example.com',
  bio: 'I maintain publishing tools for small newspapers.',
  ink: 'vermilion',
  projects: [
    {
      id: 'edition-check',
      title: 'Edition Check',
      contribution: 'I added a check that flags stories without a print edition.',
      role: 'CLI developer',
      stack: ['TypeScript', 'Node.js'],
      problem: 'A missing edition could keep a late story out of the morning paper.',
      notes: 'The tool prints the article ID and desk so the right editor can correct it.',
      output: 'Story 427 · City desk · missing edition'
    }
  ]
};
```

1. Keep at least one record in `projects`. The first opens by default. A stable `id`, `title` and first-person `contribution` are enough. Add, remove or reorder objects to change the index, case pages and next links. IDs accept lowercase ASCII letters, digits and single internal hyphens. Duplicate IDs stop the build with a message. Renaming a title leaves its URL intact.
2. Add `image: { file: 'photos/editor.webp', alt: 'The edition warning beside the story ID' }` to a project. Put that file inside `public/photos`. Use a local file path relative to `public`. A wide or portrait screenshot fits inside the print frame. A missing file falls back to optional `output`, then a short note or the project title. For a CLI, omit the image and paste a safe, genuine run in `output`. A long run scrolls inside the sheet. Keep your best example short.
3. Add `github` on the owner or a project and `demo` on a project as absolute HTTPS URLs. Add any further destinations with `links: [{ label: 'Documentation', url: 'https://example.org/docs/' }]`. Only HTTP and HTTPS links are shown. Use `source` for a small public code excerpt you have permission to share. It is displayed as escaped text. The sample GitHub link is explicitly labeled as a reference to the SVG specification. The sample implementations run locally and live in this folder.
4. Omit `bio`, `experience`, `year`, `stack`, `problem`, `notes` or other optional fields as appropriate. Experience takes an array of `{ when, work }` records. See [schema.ts](src/data/schema.ts) for every field. The optional `example` field activates one of the four bundled interactive samples. Leave it out of your own records.
5. Pick `vermilion`, `blue` or `amber` in `ink`. The palette and type tokens are in [global.css](src/styles/global.css). Test contrast when changing them. Set `lang` for the document language. Translate the English interface labels in the pages and [switch.ts](src/switch.ts) if needed. Short Latin names are set as individual paper letters. Long and mixed-script strings keep their natural shaping and line breaks. Characters outside the local font coverage use system fonts. No lettering drawings or project-specific masks are required.

## Navigation and motion

Use the pointer, touch, or Tab and Enter. Arrow keys only switch projects while a title link has focus. On phones the active title moves between two arrows and the remaining titles stay below the credit. Choosing the current title or **View project** opens its permanent case. With one project, the title opens its case directly.

The address `/#work-railcut` selects the second sample and `/work/railcut/` opens its page. Back, Forward and reload preserve selection. A fast second choice cancels the projected headline and uses a shorter cut. Reduced motion switches immediately. Without JavaScript all titles link directly to the static cases. Proofs, credits and source excerpts remain available. The interactive demo controls require JavaScript.

## Alternate examples and deployment

The default profile is owner 1. [alternatives.ts](src/data/alternatives.ts) contains Bo, a single CLI project with minimal metadata, and María-José Watanabe / 渡辺まり, seven projects with bilingual text, a long repository title and missing images. Build one owner at a time. Clear preview variables before building your own site.

```sh
# POSIX
P4_OWNER=2 npm run build
P4_OWNER=3 npm run dev
ASTRO_BASE=/demos/cold-open/ npm run build
```

```powershell
# Windows PowerShell
$env:P4_OWNER = "3"
npm run build
Remove-Item Env:P4_OWNER
```

For a subdirectory deployment use the exact mount prefix including both slashes in `ASTRO_BASE`. Serve `dist` at that prefix. The root build requires no environment variables. Use an HTTP server for the static files.

Add another permanent page by creating `src/pages/notes.astro`, importing `Page` from `../layouts/Page.astro` and rendering `<Page title="Notes"><main id="main">…</main></Page>`. Use `asset('notes/')` from [site.ts](src/data/site.ts) when linking to it from the main page. That helper respects the mount prefix.

Everything in `public` is copied to the build. Delete unused captures and personal files before sharing. To keep just your profile, replace the owner selection in `site.ts` with `export const owner = profile` and remove the alternatives import. You can remove `alternatives.ts` and unused sample artwork. Retain the font licenses and any artwork you still reference.

## Artwork and rights

See [ARTWORK.md](ARTWORK.md) for editable files, capture instructions and font provenance. The code, authored artwork and sample data are covered by [LICENSE](LICENSE). The four bundled font families have separate SIL Open Font License 1.1 notices.

Each title is a normal link to its case page. With JavaScript, selecting a title on the poster updates the featured text and the Read link. Share the case URL directly for readers without scripting. The #work- fragment changes the poster selection only with scripting enabled.
