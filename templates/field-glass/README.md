# Field Glass

An illustrated portfolio for someone who can explain a decision by pointing to a detail. Your name and introduction lead into an interactive illustration and a full-width project catalogue. The first project accompanies the image. The other projects need only text. The sample profile is fictional. Its generated butterfly is an illustration.

## Run independently

Use Node.js 24 LTS (24.16 or later) and npm. Run `npm ci`, then `npm run dev`. Before sharing the build, run `npm test`, `npm run check`, `npx --no-install tsc --noEmit` and `npm run build`. Preview `dist/` with `npm run preview`. Set the same base when building and previewing a subdirectory.

```sh
ASTRO_BASE=/work/ npm run build
ASTRO_BASE=/work/ npm run preview
```

Keep `sample: true` while the example content remains. It displays a fictional profile notice and adds `noindex` to the home page. After replacing the example, omit `sample` or set it to `false` to allow indexing of your standalone site. The hosted gallery demos always exclude search engines.

## Edit the portfolio

Start in [src/data/portfolio.ts](src/data/portfolio.ts). Set the name, role, email and short introduction. The name is the page heading. The role appears in the header. Keep the visible sample notice until the fictional material is gone. Supply biography, history, GitHub and résumé links only where relevant.

Each entry in `work` needs a unique lowercase URL-safe `id`, a title and a summary. Preserve published IDs when renaming projects to keep shared `#record-…` links intact. Add a date, tools, paragraphs and a source URL as needed. The optional `motif` selects a small illustration beside the project title. The available drawings are `viewer`, `label`, `proof` and `transcript`. Omit the property for an automatically generated blue ornament. Each project gets its own row. Use `built` for the visible explanation. Add `cost` or `check` for expandable limitations or verification details. Leave both out to omit the disclosure.

The optional `specimen` belongs to the first entry. If you reorder the work, review that pairing and its `linkText`. Put a licensed image in `public/` and use its relative filename without a leading slash. Give the image an alternative description and, where helpful, a short title, caption and visible credit. SVG files need explicit width, height and a matching viewBox. Use self-contained, correctly oriented files.

The sample uses the first project to discuss the viewer. Replace the project with your own work even if you keep the viewer. Inspect the full source for private information before adding images.

### Position observations

Use percentages of the entire unrotated image, measured from the top left. For a mark 900 pixels across and 180 pixels down a 1200 × 800 file, add this object to `specimen.points`.

```ts
{
  title: "Clock tower",
  x: 75,
  y: 22.5,
  note: "The clock is directly above the middle arch."
}
```

Calculate `x = 100 × left / width` and `y = 100 × top / height`. Values from 0 through 100 are valid. A new crop or rotation needs new coordinates. Check the first observation on a phone. Up to three short labels share a mobile strip. Additional or long labels use the written list.

Omit `points` for free inspection. The lens enlarges a raster up to 4×, limited to one source pixel per CSS pixel. The page leaves enlargement room for files at least 480 px wide. A very small source can appear as a static plate with written observations. Vector artwork uses 3× magnification.

### Compose the closing plate

Replace the entire sample `specimen` to reset the butterfly’s special crop. The default closing illustration frames the first observation in a circular window, or the centre if there are no observations. To change it, set `closing` to another pair of percentages. The window stays filled near an edge, so a subject near a corner can move off centre. Pick a point slightly inward if the crop misses a detail.

```ts
closing: { x: 32, y: 38 }
```

For a transparent cutout, try `closing: { x: 23, y: 45, bleed: true }`. This lets the edge of the drawing cross the page boundary. On phones a smaller crop sits in the upper right above the address. Check both views. For a photograph, drawing on paper or screenshot, omit `bleed`. The opening, thumbnails, lens and ending all use the same file.

Omit `specimen` entirely for an engraved bookplate with the initials of the first two words of your name and a matching gold seal at the end. Remove unused artwork from `public/`, including the sample butterfly, and update [ASSETS.md](ASSETS.md). Keep the [licence](LICENSE) and font notices.

## Try the viewer

Choose a marked detail, tap the plate or drag the glass. Tapping inside the glass centres the detail you touched. A swipe on the paper scrolls normally. Full view removes the glass. With keyboard focus on the picture, use arrows to move, Shift for fine steps, Enter or Space to toggle and Escape to dismiss. Tab to the observation buttons and use Enter or Space to choose one. Open the first project and return through a named detail. Without scripts, the full image, observations, catalogue and contact remain readable.

## Check your edits

Run `npm test` for the coordinate and zoom calculations. Resize the preview and check marks near the edges, the address and the closing crop. Open a copied `#record-…` link and make sure its heading stays visible. With JavaScript disabled, check that every project and observation can still be read.

The following example uses just a name, introduction, contact and one project. Replace the object after `export const portfolio: Portfolio =` in the data file.

```ts
{
  name: "Ida Marín",
  role: "Cartographer",
  intro: "I map paths from the ferry to the old market.",
  email: "ida@example.org",
  sample: true,
  work: [{
    id: "landfall",
    title: "Landfall",
    summary: "A harbor map that folds into a ferry ticket."
  }]
}
```

The page generates a bookplate and initials for this example. Remove the unused `public/specimen.webp` file before distributing a site without the butterfly.
