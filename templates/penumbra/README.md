# Penumbra

A brass instrument introduces a checkout incident. Its screen resolves into two receipts, a keyhole and a key. The work index, written accounts and proof are accessible without operating it.

Keep `sample: true` while the example content remains. It displays a fictional profile notice and adds `noindex` to the home page. After replacing the example, omit `sample` or set it to `false` to allow indexing of your standalone site. The hosted gallery demos always exclude search engines.

## Run this folder on its own

Use Node.js 24 LTS (24.16 or later) and npm. Run `npm ci` then `npm run dev`. Run `npm test`, `npm run check` and `npm run build` before using `npm run preview`. The static output is in `dist/`. For a subdirectory set the same `ASTRO_BASE` for build and preview, for example `ASTRO_BASE=/work/ npm run build` on a POSIX shell. There is no external service or runtime library to configure.

## Edit only the writing

Start with [src/data/portfolio.ts](src/data/portfolio.ts). Keep the types at the top. Replace the object below them. Keep IDs unique, stable and safe for lowercase URL fragments. A note with ID `harbour` is available at `#case-harbour`. Use plain text, confirm all links and remove the sample flag only after replacing the fiction.

```ts
export const portfolio: Portfolio = {
  name: "Ida Marín",
  role: "Cartographer",
  intro: "I draw the walk from the ferry to the market.",
  email: "ida@example.org",
  incidents: [],
  notes: [{
    id: "harbour",
    title: "Landfall",
    summary: "A map that folds into a ferry ticket.",
    text: "I used the cranes as a landmark because the street sign is hidden from the ramp."
  }]
}
```

Remove `display` to make the instrument an independent optical study. The introduction then belongs to the owner, and the instrument opens at the keyhole. No part of the geometry depends on a new owner’s projects. Add a short `note`, `year` or `source` to an entry if useful. Add `about`, `experience`, `github` or `resume` only if there is material to share. If both lists are empty the contact route remains.

## Write an incident report

Use `incidents` for structured reports. Name the problem, what was observed, what changed and your part. Add the initial assumption, verification and uncertainty when relevant. Do not publish customer data, internal addresses, credentials or raw traces. Keep existing case IDs if people have shared them.

Keep `display` **only** for a leading case about duplicate intent matching these three views. Its `id` selects that case. Edit the two short lines in `start`, `middle` and `end` with the corresponding `before`, `question` and `after` captions. Check the longest on a narrow screen. The optional `exercise` runs [replay.ts](src/replay.ts) during the build. It illustrates sequential reuse of one in-memory entry. It cannot establish concurrent safety, retention, durability or payment behaviour.

## Replace the artwork

Ordinary owners need no artwork. With no replacement images the supplied frame and cuts remain. Remove `public/meridian.webp`, `public/rest.webp` and `public/ward.webp` and rebuild to use the engraved outline and the live projection. The script-free page shows the stand and a static view. The optional printed views appear beside About. The closing switches to a vector engraving automatically. Keep `etching.svg`, `grain.png` and font notices. To draw a new frame use a transparent 760 × 1180 image with the spindle at (380,532). See [ASSETS.md](ASSETS.md) before changing the actual silhouettes.

## Keep the index useful

Use unique IDs across both lists. Each row is a native disclosure, with the full report and any source link inside. A single record starts open. A fragment such as `#case-counterfoil` opens a specific report even after a reload. Opening a record by hand changes the URL. The Work index link gathers the records back into a list. Reading several cases together is possible. With scripting off all reports are initially open, including their text for find-in-page. Browsers vary in how they index a closed disclosure.

For a short note the title and summary form the index line. For an incident the name and title do. Use a short title describing the problem, then give the full evidence in the body. Mixing the two types is fine. Only a real incident about repeated intent should use the three-part headline.

No illustration work is required. The optional `motif` property on either type accepts `"echo"`, `"iris"` or `"transit"`. These are the split registration, shutter and overlapping discs. Without it, the ID chooses the drawing and orientation. Reusing a family is possible. Renaming the title or rearranging the rows leaves the mark alone.

To include a short explanation of the template illustration, set `instrumentNote: true` and supply About or experience. Omit it otherwise. The contact address is ordinary text with natural wrapping points and a mail link. The GitHub and résumé fields are independent. Keep the demonstration flag on fictional examples.

## Test a change

Try the three stops. Drag horizontally over the instrument. Tab to the brass handle on the plain gold track. Try the arrow keys, Home and End. The angle above the slider shows the current value. Use Enter on the named stops. Try Back from a case, the code disclosure and the contact links. With scripts off check the first plate, printed views and case text. With reduced motion the selected stop is immediate.

Run `npm test` to check the projected shapes, the rotating leaves and the sequential replay. These tests use only Node and the code in this starter.

See [ASSETS.md](ASSETS.md) for artwork, font notices and the limits of the optical simulation. Keep the [license](LICENSE) with the site.
