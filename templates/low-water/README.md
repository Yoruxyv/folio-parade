# Low Water

A static engineering portfolio for people who want an old project link to stay useful. The opening compares a project with its predecessor. A retired project can have a closing note and no replacement. A lone current project keeps the landscape and drops the comparison.

## Run

Use Node 22.23.4 or newer with npm. The starter uses Astro 7 and strict TypeScript.

```sh
npm ci
npm run dev
npm run check
npx tsc --noEmit --strict
npm run build
npm run preview
```

Serve the resulting `dist/` directory through HTTP. Set `ASTRO_BASE=/people/noor/` for a subdirectory at build time and again for preview. All local URLs follow that base. There are no accounts, remote requests, APIs or tracking scripts.

## Make it yours

Edit [src/profile.ts](src/profile.ts). The Noor Tan content is fictional. Replace the contact address and examples before publication. The first entry sets the opening. Add more objects to `projects` to create index rows and individual pages. [src/types.ts](src/types.ts) holds the complete field list.

```ts
{
  id: "parse", title: "Parse", status: "current",
  summary: "A reader for dated lab exports.",
  notes: ["Open a CSV file, then choose the date column."],
  links: [{ label: "CSV specification", href: "https://www.rfc-editor.org/rfc/rfc4180" }]
},
{
  id: "split", title: "Split", status: "retired",
  summary: "My first import script.", ended: "February 2025",
  reason: "It split names containing commas.",
  lesson: "A realistic test record needs punctuation.",
  replacement: { id: "parse", kept: "Parse accepts the same date formats." }
}
```

- Pick permanent lowercase IDs with digits and internal hyphens. A project at `/work/split/` stays there after retirement. The optional `aliases: ["earlier-name"]` also emits a full page at `/work/earlier-name/`. Control of a previous host and routing outside `/work/` stay with the owner.
- Supply an optional `intro` for a different sentence above the water. Enter a publication `year`, author `role`, `notes` paragraphs, one `sample` with `text` and `caption`, or HTTPS `links` to documentation, downloads or evidence. Only supplied dates are shown. Samples render as plain text. Check any logs for secrets and permission to publish.
- Set `status: "retired"` yourself. Explain the decision and lesson. Omit `replacement` for a discontinued project. A successor must name an existing current entry. This prevents chains, cycles and links to obsolete advice. Update earlier replacements when the supported alternative changes.
- With several predecessors, put the featured migration first among them. Each predecessor still has its own permanent entry. A featured retired project can lead straight to the supported recommendation. For an active project with no past version, omit retired entries. The template works with just a title and summary plus the owner’s name and role.
- Add optional `about`, `email` and `links` to your profile. A portrait and screenshots are unnecessary. The built-in fonts cover Latin and Latin Extended. Other scripts use installed system fonts. For another script on hosts with limited fonts, add a suitable licensed local font and retain its notices.

[src/examples.ts](src/examples.ts) includes three alternatives. To try one, set `P4_OWNER` to `2`, `3` or `single` before starting Astro. For example, run `P4_OWNER=3 npm run build` in a POSIX shell or `$env:P4_OWNER='3'` followed by `npm run build` in PowerShell. Clear the variable or choose `1` for your profile. The examples never load at runtime.

## Reading and maintenance

A comparison names both projects above the water. For example, “How Parse replaced Split” opens the history of Split. The label comes from the titles and the explicit `replacement.id`. A retired entry without a replacement stays independent, including when listed next to current work. Put it first to feature its closing note. The index and its navigation link say “Projects & archive” when they include retired work and “Projects” otherwise.

The project title and every index row are normal links. The optional comparison changes the home URL to `#earlier` over HTTP. Browser Back and Forward restore the selected reading immediately. Without JavaScript the historical explanation sits below the landscape and both permanent routes remain usable. Reduced motion skips all transitions. Print includes the relationship even if it is collapsed.

See [ASSETS.md](ASSETS.md) for the drawing sources and font notices. All project choices are independent of the drawing. The moving waterline uses two equal translations. A screenshot of the low view should place the red staff against the exposed support. The check for a bad edit is a visible gap between the staff and its reflection.
