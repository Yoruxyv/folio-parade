# One-Person Club

An illustrated personal homepage for a maker with a second interest. In the sample, **Roof Map** has a week missing from its arc. Try **Astronomy** to discover why. The print stays on its easel as the room changes. Choose the paper bird for a small greeting. Select the print or **Look closer**, then **Turn over** for the story written on its back.

## Run your copy

Install Node.js 24 LTS and npm. In this folder run the following commands and follow the local URL in your terminal.

```sh
npm ci
npm run dev
```

This is an independent static Astro site. The people, work, histories, quotes and email addresses are fictional examples. The prints illustrate projects described in the portfolio. They are still images, with no underlying chart application or recorder.

## Start with a single piece

Edit [src/data/owner.ts](src/data/owner.ts). Replace all its contents with the small example below to try the one-club layout. Put your name, occupation, room title and public contact address in the first few lines. Include a genuine decision in your note. Reserve the longer explanation for `story`.

```ts
import type { Owner } from "../club";

export const owner: Owner = {
  lang: "en",
  name: "Mina Wood",
  role: "Pattern maker",
  room: "Spare Thread",
  email: "mina@example.com",
  fold: "gold",
  clubs: [
    { id: "sewing", name: "Sewing", props: "drawing", cloth: "stripe",
      fabric: "#a95739", light: "morning" }
  ],
  works: [
    {
      id: "pocket",
      title: "A pocket for chalk",
      role: "Pattern design",
      detail: "A hand-sewn apron pocket for the workshop.",
      notes: ["A short diagonal seam keeps the chalk apart from the scissors."],
      story: "The first time I knelt down, everything tipped out. I moved the seam and tried again with both hands full.",
      sample: "Chalk pocket\n8 cm × 5 cm\n5 mm seam allowance"
    }
  ]
};
```

- To add a reading, append a second object in `clubs` and a second note in the corresponding project's `notes`. Their order matters. A project with one note skips the switch. Keep a club and at least one project. A single project also hides exhibit navigation.
- To change the order, move a whole project within `works`. The first one leads the page. Give each project and club its own lowercase ID using letters, numbers and single hyphens. Keep IDs stable for bookmarks. Leave `work`, `about`, `top`, `exhibition` and the `case-` prefix for the page.
- The notes area shows `story`, `notes`, optional `tools` and the complete `sample`. Aim for a sentence or two per note and about three short lines of sample output. The miniature print has limited space.
- Add `links: [{ label: "Source", href: "https://example.org/" }]` to a project or the owner. The first project link appears at the table and all appear in the notes. Supply real destinations using HTTPS, HTTP, mailto, a page fragment or a local path starting with `./`. Inspect each destination before publishing.
- Omit `bio`, `experience`, `portrait` and owner `links` to remove About and its navigation item. The contact button always opens an email. Set `lang` to the main language and translate visible labels and accessibility text in [index.astro](src/pages/index.astro), [Mugi.astro](src/components/Mugi.astro) and [exhibition.ts](src/exhibition.ts) for another language.

## Dress the table

| Setting | Options |
| --- | --- |
| Owner `fold` | `coral`, `gold`, `ink`, `leaf` control Mugi and accent colors |
| Club `props` | `drawing`, `orbit`, `sound`, `botany`, `letters` |
| Club `cloth` | `check`, `star`, `stripe`, `flower`, `plain` |
| Club `fabric` | A six-digit hex color such as `#308479` |
| Club `light` | `morning`, `evening`, `sunset`, `rain` |

The choices live in [club.ts](src/club.ts). Try three complete alternatives in [examples.ts](src/data/examples.ts) with the `P4_OWNER` environment variable. Choose `2` for Sol's field tapes, `3` for Hana's herbarium or `4` for Nico's radio software. The default is `1`. Restart the dev server after changing the variable.

```sh
P4_OWNER=3 npm run dev
```

In PowerShell, run `$env:P4_OWNER = "3"` on a separate line before `npm run dev`. Remove the variable with `Remove-Item Env:P4_OWNER` before the final build. Only the selected profile renders. All files in `public/` ship in the build, so remove unused project images before publishing.

The hanging glass chime carries the current club’s symbol and fabric color. A ribbon at the shelf uses the same accent as the bird. Morning, evening, sunset and rain are chosen deliberately for each reading. The sky never accesses a weather service, the visitor's location or their clock.

## The two sides of a print

**Look closer** opens the actual exhibit at reading size. A screenshot keeps its aspect ratio. A text exhibit reproduces the title and full sample, falling back to the summary when the sample is absent. **Turn over** reuses the story, tools, sample and both notes from the same project record. No extra copy or thumbnail is needed. **See front** turns the print back. Scroll long notes inside the sheet, and use **Close**, Escape or the dim area outside it to return. The work and club selection stay intact.

The character occupies a little of the lower right corner of the table print. Keep critical details away from that corner or direct visitors to the unobstructed close view. The case below the room is always readable independently.

## Add artwork

Put trusted images directly in `public/assets/`. Use a plain filename with PNG, JPG, JPEG, WebP, AVIF, GIF or SVG extension. Add `image: { file: "pocket.webp", alt: "Apron pocket with a diagonal seam and two separate compartments." }` inside a work, or a `portrait` object with the same fields on the owner. Aim for roughly 1440 × 872 for a landscape print and a square portrait. Use descriptive alt text and check the result at phone size. A missing print falls back to a typeset sample or the short description. A missing portrait is omitted. Rebuild after any file changes.

For a new wall painting, replace both `daylight.webp` and `daylight-small.webp` with matching 16∶9 crops at 1672 and 1030 pixels wide. The night sky and rain are clipped to the individual window panes of this painting. For a different room geometry, redraw the panes in [Sky.astro](src/components/Sky.astro) or remove the Sky component and its import from the page. Use the same top-center crop for the SVG and both raster sizes. The artwork register in [public/assets/ORIGINS.md](public/assets/ORIGINS.md) identifies the editable sources. Adjust inks and typography in [club.css](src/styles/club.css). Keep text contrast and keyboard focus visible. The paper bird and cloth timing live in [motion.css](src/styles/motion.css). The brass binding, close view, wind chime, window light, and additional timing are styled in [studio.css](src/styles/studio.css). The chime and foreground leaves are drawn in [Breeze.astro](src/components/Breeze.astro).

## Links and navigation

Try `#roof-map/astronomy`, open Project notes, then use Back to the table or browser Back. The selected exhibit with one note uses `#project-id`. Without scripting the full notes, both interpretations, media, email and links are available down the page. Use `#case-roof-map` to share a specific entry with or without scripts. Tab follows native links and buttons. The pause control stops the continuous wind chime movement and motes. Reduced motion leaves the bird still and changes readings and print sides instantly. Without native dialog support, the full notes remain available in the document.

For another page create `src/pages/sketchbook.astro` with an HTML document and a home link such as `<a href={import.meta.env.BASE_URL}>Home</a>`. Add `{ label: "Sketchbook", href: "./sketchbook/" }` to the owner's `links`. The trailing slash matters for subdirectory hosting.

## Check and publish

```sh
npm run check
npm run build
npm run preview
```

Run `check` for strict TypeScript and Astro diagnostics, then build for content validation. Open the preview URL and check every link, phone layout and long title. Upload the contents of `dist/` to a static host. For a subdirectory set `ASTRO_BASE` to a path such as `/portfolio/` for both build and preview. The default is `/`. The project requires no database or runtime API.

The [MIT license](LICENSE) covers the starter and original artwork to the extent of the contributors' rights. Keep the separate font notices with the files. Replace demonstration material before using it to represent your work.
