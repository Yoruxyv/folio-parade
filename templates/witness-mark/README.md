# Witness Mark

Follow a part from first trial to retest. Compare compatible readings and see the test method, design change and remaining doubt. Built for hardware engineers and robotics students. One part, test question, observed outcome and next action.

## Start here

Install Node.js 24 LTS. In this directory run `npm ci` then `npm run dev`. Open the local address printed by Astro.

1. Set your name, role, language tag and email in `src/data/profile.ts`. Leave `contactUrl` empty for an email draft or provide a complete HTTPS page for the main contact action. Keep the email for direct correspondence. A real form, calendar or payment flow needs a separate service.
2. Edit `src/data/trials.ts`. The first entry opens at the homepage. Keep at least one entry and give each a unique lowercase URL slug using letters, digits and hyphens. Keep existing slugs when people have saved links. Use the TypeScript interface above the examples as your field list.
3. Put cleared files directly in `public/assets/`. Use simple filenames such as `sample-01.webp` and match the exact case. Delete unused example media. Everything in public is shipped. Remove private metadata and use truthful credits. Avoid identifiers used by the page itself such as `work`, `jump` and `silhouette` for anchors.
4. Remove all sample claims and switch `demo` to `false` only when the information is real. Translate the interface strings in `src/components/`, `src/pages/` and `src/scripts/` too if changing language. The bundled faces cover Latin. Include a licensed replacement with the glyphs you need.

## Witness Mark workflow

Start with one run if all you have is an observation. For example, place this object in the `trials` array in `src/data/trials.ts`. Replace the example with what you actually saw.

```ts
{
  slug: "label", title: "Label lift", part: "Paper seal", role: "Sample preparation",
  question: "Does the label lift when chilled?",
  method: "Chill a sealed jar overnight and inspect the edges.",
  runs: [{
    slug: "first", label: "Dry label", condition: "Cold glass",
    observation: "The paper curled at the seam.",
  }],
  uncertainty: "One jar. I did not control humidity.",
  next: "Repeat with a dry control jar.",
}
```

Without a photo the single observation sits beside its uncertainty. Leave out readings, units and domain if you took no measurements. For two runs, keep each observation with its conditions and use `method` to explain what you did. The selected photo or method accompanies both runs.

Write one or two runs per trial. Keep strings for decimal readings to retain displayed precision. A matched pair needs the exact same condition ID, condition text, instrument, metric, method and unit. Choose an explicit two-number domain covering both readings. Difference is second minus first at the coarser decimal precision. This display is for ordinary decimal bench readings, not scientific computation. Never infer significance or pass/fail from the marker. Omit photos freely. Use one trial per pair, link additional projects through the bench index and remove lab or client identifiers.

## Extend it

Duplicate a record for a new route. `src/pages/[slug].astro` generates it automatically. Add a standalone page at `src/pages/about.astro` if needed. Import `root` from `../site` there or in `src/components/Site.astro` to link to `root + "about/"`. Add shared fields to the profile interface and project-specific fields to `trials.ts`, then render them in the relevant component. Avoid reusing existing route names. For new type, replace the faces and notices in assets and update `src/styles/base.css`. The composition and colours live in `src/styles/main.css`. The browser interactions live in `src/scripts/`.

## Check and publish your copy

Select both builds and check the values and method. Changing a unit should suppress the common scale. Test the contact destination and open the site at phone width and with JavaScript off.

```powershell
npm run check
npm run build
npm run preview
```

For a subdirectory run `$env:ASTRO_BASE = "/my-site/"` before building, then `Remove-Item Env:ASTRO_BASE` after the build. Serve the contents of `dist/` at that path with directory indexes. Keep source and secrets off the host. This static starter does not need a service or the parent collection.

## Rights

See `LICENSE` for MIT code and original project art. Retain all separate font and media notices. The portfolio and contacts are fictional.

Two original Blender Cycles renders of a fictional bearing fixture. Both the model and results are illustrative. Neither represents an independently verified engineering measurement or certified design.

- `display.woff2` is the unmodified Latin subset from [space-grotesk](https://fontsource.org/fonts/space-grotesk), `@fontsource-variable/space-grotesk` 6.0.0, `space-grotesk-latin-wght-normal.woff2`. Keep `display-OFL.txt` alongside it.
- `text.woff2` is the unmodified Latin subset from [inter](https://fontsource.org/fonts/inter), `@fontsource-variable/inter` 6.0.0, `inter-latin-wght-normal.woff2`. Keep `text-OFL.txt` alongside it.
