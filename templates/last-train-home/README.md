# Last Train Home

A static personal homepage for the things you make and the interests that shape them. The view through the train window keeps moving until you pause, open the connection note or leave the scene. Everything essential works without JavaScript.

## Run it on your machine

Use Node.js 22.23.4 or newer and npm. From this directory run

```sh
npm ci
npm run dev
```

Open the local address printed by Astro. For a production check run

```sh
npm run check
npm run build
npm run preview
```

The output is the complete `dist/` folder. Serve it over HTTP from any static host. No server process is needed after building.

## Put yourself in the window

Edit **[src/profile.ts](src/profile.ts)**. It is the only content file required. The [types](src/types.ts) document the fields. This minimal replacement is ready to adapt.

```ts
import type { Owner } from "./types";

const profile: Owner = {
  name: "Ivo",
  role: "Data engineer",
  about: "I look after a river charity’s water sampling records.",
  email: "ivo@example.org",
  light: "day",
  onSill: ["soda"],
  projects: [{
    id: "reed",
    title: "Reed",
    summary: "A check for duplicate sample bottles in field notes.",
  }],
};
export default profile;
```

- Replace the fictional addresses and example links before sharing. GitHub, Flickr and archive links in the examples point to public subject pages. Replace those with your own accounts. They are not the developers’ profiles. Use HTTPS for external links. The name, role and biography also supply document metadata.
- Add a project object for each permanent page. Use stable unique IDs with lowercase ASCII letters, numbers and single hyphens. Titles and text can use other scripts. Each ID generates `projects/<id>/`. A short summary is enough. Add `body` as an array of paragraphs, `role`, `stack` and `links` as useful. Enter source and demo links as objects such as `{ label: "Source", href: "https://github.com/your-name/your-repo" }`.
- For an optional image copy your screenshot to `public/projects/reed.webp` and set `image: { file: "projects/reed.webp", alt: "Reed identifies two rows with the same bottle number." }`. Keep the path relative to `public/`. Add `caption` alongside `alt` for any takeaway, times and cautions that readers need without the picture. The caption stays on the page even if the file is missing. Enlarge image opens the full-size file, with a scrollable view and Escape to close when scripting is available. Tidebook’s drawing uses illustrative data only.
- Write the project first in `src/profile.ts`. Keep the decision and how you checked it in `body` so a reader can follow the work before any picture loads. Replace the sample biography, personal links and scene with details you can share. Check the link under the window and open `/projects/<id>/` directly on a phone with images off.
- Without an interest, the first project leads. Set `interest: { lead: "reading", title: "Invisible Cities" }` to complete the introductory sentence. Add `related: { id: "reed", text: "A second name for the same city gave me the idea to check aliases." }` inside the interest to explain a decision. The linked project becomes the lead. An unknown project ID or empty explanation fails the build. Delete the connection when removing its project.
- Keep or drop `place`, `links`, `interest` and `notes`. Notes use `{ date: "2026-08-16", text: "..." }` in the order supplied. Omitting them removes the heading and navigation link. No archive or posting cadence is required.
- Select `light` from `"day"`, `"dusk"` and `"night"`. Set `onSill` to `[]` for a bare sill, or add `"soda"` on the left and either `"camera"` or `"radio"` on the right. If using both right-hand objects, choose one for display. The default is camera and soda. Edit cabin colors in `src/styles/base.css`. For a different landscape replace all three 3:1 bay paintings in `public/art/`, keeping the horizon at 75% of image height and the subject near 59% of width for the phone crop.
- To add a standalone page create `src/pages/uses.astro` and link it with `href={url("uses/")}` from another Astro page. Import `url` from `../site` inside `src/pages/`. A complete example follows.

```astro
---
import Page from "../layouts/Page.astro";
---
<Page title="My tools">
  <div class="pages">
    <article><h1>My tools</h1><p>I take a notebook down to the water.</p></article>
  </div>
</Page>
```

## Compare profiles and deploy

The default is Mina with three projects. `P4_OWNER=2` selects Ivo with one short project. `P4_OWNER=3` selects Sofía with seven projects, mixed-language titles and a night view. The extras live in `src/data/examples.ts` and are selected at build time. Return to `P4_OWNER=1` or leave it unset for your own site.

```sh
P4_OWNER=3 npm run build
P4_OWNER=1 ASTRO_BASE=/my-homepage/ npm run build
ASTRO_BASE=/my-homepage/ npm run preview
```

These are POSIX shell examples. In PowerShell assign a variable first, for example `$env:ASTRO_BASE = "/my-homepage/"`, then run the npm command. Use `/` for a domain root. For a subdirectory, put the contents of `dist/` at the matching host path and keep directory indexes enabled. Use the same base during preview. No route rewriting or backend is needed.

## What moves

The water and sky hold still at the horizon. Islands, the distant quay, tiled roofs, wires, alternating poles and the verge cross at different rates. The lit shelf catches a passing shadow. CSS controls travel relative to the aperture height. The small [controller](src/journey.ts) pauses CSS motion without rewinding, watches motion preferences and switches the sky independently. Motion starts paused with reduced motion and the time switches become immediate. Selecting Play explicitly starts the train. Without scripts the owner’s chosen still and native disclosure remain. These settings are local to a page visit.

See [asset origins and licenses](ASSETS.md). The starter uses only local web assets. The stories and owner examples are fictional.

## Reading surface regression check

Run `npm run build` and then `node --test`. These checks inspect the emitted styles and the identical source and production grain SVG. Keep the background color independent from the optional image layer. The P4-D.1 verification kit also tests the exported HTML and deliberately blocks or damages the texture in real browsers.
