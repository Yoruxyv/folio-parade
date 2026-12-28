# Parting Line

An independent static Astro portfolio for engineers working inside larger systems. The coupling models a software handoff. Its shape is fictional and makes no engineering claim about the hardware in a project.

Start with the names on the two ends. Choose **Show my part** or tap the coupling. The sender gives way to a literal input, the cartridge lifts above the rule you own, then the result takes the recipient’s place. Follow **Evidence** inside the joint to inspect the example. With reduced motion enabled, the same information appears immediately. The timing illustrates the handoff. No application or device runs in the visitor’s browser.

## Start

Use Node.js 24 LTS and npm. In this folder run

```sh
npm ci
npm run dev
```

Open the address Astro prints. Run `npm run check` for Astro and strict TypeScript checks. Run `npm run build` and `npm run preview` for the production site. Deploy the **contents of dist** to a static host. There is no server process, external font service, API key or database to deploy.

## Make the first edit

1. In [src/data/profile.ts](src/data/profile.ts), replace Mira’s name, role, biography and email. The three example owners and organizations are fictional. Replace the reserved example email with your own address before publishing.
2. Keep one item in `projects`. Use a stable lowercase ID such as `retry-policy`. Describe the situation in `intro`, give the part you own a short noun in `component`, and write your decision in the first person under `rule`. State who sends the value and who receives the answer. Avoid assigning work to imaginary teammates. An external service or device can be a neighbor.
3. Replace `evidence` with a safe, literal sample. The default cases calculate outputs during the build using the three small source files in [src/data/examples](src/data/examples). You can remove their imports and use plain strings instead. One line is enough. Avoid private data, customer records or credentials.
4. Delete unwanted fields or add another project object. The index, contact, case links, next project, metadata and assembly captions follow the selected record. Project IDs are checked for collisions with the page and other fragment names. Keep IDs unchanged when renaming a project so existing links survive.

Here is a complete replacement for the contents of `profile.ts`.

```ts
import type { Owner } from './schema';

export const profile: Owner = {
  name: 'Alex Reed',
  role: 'API engineer',
  email: 'alex@example.com',
  bio: 'I maintain tools for independent publishers.',
  plate: '#9ed8ff',
  projects: [{
    id: 'retry-policy',
    title: 'Retry policy',
    intro: 'A slow checkout sent the same invoice twice.',
    component: 'Retry guard',
    rule: 'I return the saved receipt when the sender repeats a request ID.',
    constraint: 'The app cannot tell whether a timeout happened before or after a write.',
    input: { from: 'Checkout', sample: 'request 407' },
    output: { to: 'Billing', sample: 'receipt 36' },
    evidence: 'Retry 407 → receipt 36 · one invoice stored'
  }]
};
```

## Add only what you need

- [schema.ts](src/data/schema.ts) describes the editable fields. `lang` sets the document language. Translate any English interface labels in [index.astro](src/pages/index.astro) and [interaction.ts](src/interaction.ts) for a fully localized site. Latin titles use a bundled condensed face. Other scripts fall back to available system fonts.
- Set `links` on the owner for social or résumé destinations, and on projects for a repository, test, pull request or live demo. Each item is `{ title: 'Repository', href: 'https://example.org/repository' }`. Only absolute HTTP and HTTPS links render. Omit the whole list when there is nowhere useful to send the visitor. Use `source` for a plain-text excerpt you have permission to publish. Source text is escaped. The optional source link opens the matching code block.
- `experience` is a list of `{ dates, position }`. Delete it to remove the section. Add an optional `portrait` or a project `screenshot` with `{ file: 'photos/trace.webp', large: 'photos/trace@2x.webp', alt: 'What the trace demonstrates' }`. Place files under `public/photos`. Omit `large` for one resolution or an SVG. File names resolve at build time. Missing small files omit the image, while missing large files leave the small one usable. Remove unused private files from `public` because it gets deployed in full.
- Add an optional `shortTitle` when a long project name needs a compact index label. A project’s `plate` overrides the owner’s color. Use a six-digit hex value and review contrast on the assembled and exploded views. Brand color, type and spacing live in [site.css](src/styles/site.css). Replace the two-stroke mark in [Icon.astro](src/components/Icon.astro) and [public/mark.svg](public/mark.svg) if desired. The same two strokes are molded on the reusable cartridge. You never have to change the art to publish new work.
- Keep the two names and samples short if you want the labels on the drawing to change. Each fits up to 19 Latin characters on one line of source text. Characters outside Latin-1 count twice. A longer value, tab or line break leaves that field in the reading copy. Either side can still show its other compact field. If both are long, only IN or OUT appears at that end. A long component name leaves just the Evidence link in the gap. Full names and values always appear in the strip below.
- To highlight the result in the case, copy the exact output into the evidence once. If the same text also occurs among the inputs, end the matching line with `→ ` followed by that output. This is a literal text match at build time. Verify the marked passage after editing. Repeated or absent results can leave the evidence unmarked. Your original log is always shown in full.

## Links, extension and preview examples

The destinations `#clock`, `#clock-part`, `#clock-case`, `#clock-proof` and `#clock-source` demonstrate work, open extraction, explanation, evidence and an optional source. Substitute a project ID. Browser navigation and normal anchors work without a router. A fresh URL selects a work. The Show my part button changes the view in place. With JavaScript off, every case is in the document and the enhancement button is absent.

To add a page, create `src/pages/notes.astro`. Import `Page` from `../layouts/Page.astro` in the frontmatter and render `<Page title="Notes"><main id="main">…</main></Page>`. Add a link to the header via `asset('notes/')` from [site.ts](src/data/site.ts). Use the same helper for public file URLs so root and subdirectory builds both work.

The default build uses your profile. Set the optional environment variable `P4_OWNER` to `2` for Jules, a single-project firmware example with one log, or `3` for Jun’s bilingual project and supplied diagram. The alternate content lives in [alternatives.ts](src/data/alternatives.ts). Only the chosen owner is rendered. Clear that variable before building your own site. To remove the fixtures entirely, replace the owner selection in `site.ts` with `export const owner = profile`, remove the alternatives import, and delete the obsolete fixture and station illustration.

```sh
# POSIX, example subdirectory build
ASTRO_BASE=/demos/parting-line/ npm run build
```

```powershell
# Windows PowerShell, optional owner preview
$env:P4_OWNER = "2"
npm run build
Remove-Item Env:P4_OWNER
```

When mounting at a non-root path, set `ASTRO_BASE` to that exact prefix, with leading and trailing slashes. Serve `dist` at the matching path. A root build needs neither environment variable.

## Rights and artwork

The original model, illustration, examples and starter are reusable under [LICENSE](LICENSE). Preserve the separate OFL notices under [public/fonts](public/fonts). See [the asset register and editable Blender source](src/art-source/README.md) for materials, provenance and optional rendering instructions. Blender is unnecessary for editing content, installing or building this starter.
