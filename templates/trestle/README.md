# Trestle

Compare a table’s closed and extended footprint on one scale. Carry the chosen size, material and finish into an enquiry. The sample business and contact are fictional.

Use Node.js 24 LTS. Extract this starter, open the folder with `package.json`, then run the following commands.

```sh
npm ci
npm run check
npm run dev
```

Open the local address printed by Astro. Set the name, public email, short description and HTML language tag in `src/data/profile.ts`. Leave `demo` on until all sample information has been replaced. Replace unused media in `public/assets/` and remove unneeded files before shipping. The examples use Latin subsets. Supply fonts with suitable coverage and licences for your languages.

## Edit the collection

Keep the interfaces in `src/data/pieces.ts`. Replace the sample declarations starting at `const oil`. A single fixed bench needs only a few dimensions.

```ts
export const pieces: Piece[] = [{
  id: "teras", title: "Teras Bench", material: "Ash",
  description: "A short bench with a solid seat.",
  variants: [{ id: "short", title: "Compact", unit: "cm", length: 105,
    depth: 36, height: 45, finishes: [{ id: "clear", name: "Clear oil" }] }]
}];
```

- Set positive measurements with up to three decimal places and one unit per size, `cm`, `mm` or `in`. The rectangular plan uses the same scale on both axes. It represents the bounding footprint. Check any irregular shape separately.
- Add `extended: 165` only for a verified second length with unchanged depth and height. The centred alignment compares outlines and makes no claim about a hinge, seat count, mechanism or room clearance.
- List permitted finishes inside each size. A finish `colour` is an optional six-digit hex approximation. The named finish governs the enquiry. A size can have optional `price` and `lead` text. Omit these when they vary with the finish. The example uses no stock data.
- A piece can have an `image` with `file`, optional `small`, `alt` and `caption`. Use a landscape still near 25:18. The caption must state what is actually pictured. The image stays fixed while configurations change. Omit it for a text and plan sheet.
- Confirm `/pieces/teras/short/clear/`, its printout and its mail draft agree. Only supported combinations get routes. The comparison view resets to closed when a new page loads. The link represents the selected product, size and finish. Both measurements stay in the summary. Use a configured mail client or copy the visible summary.

## Build and check

Run `npm run check` again, then `npm run build` and `npm run preview`. Upload the contents of `dist/` to a static host that serves directory URLs. For a subfolder, set `ASTRO_BASE` to the path, such as `/studio/`, before building. Keep stable IDs when editing content so previously shared links continue to work. The first entry is the home page. All content is public, including data in links. There is no server, account, analytics, checkout or form processor.

## Assets and licences

- `public/assets/field.webp` and `field-small.webp` show the closed table. `bench.webp` and `bench-small.webp` show the fixed bench. Original 3D models, materials, camera and lighting were composed for this project in Blender, rendered with Cycles and denoised with Open Image Denoise. These are illustrative renders, with no manufacturing or photographic claim. Project-authored work is covered by the included MIT licence.
- The wood diffuse texture is [Wood Table 001](https://polyhaven.com/a/wood_table_001), photographed by Dimitrios Savva and processed by Rico Cilliers. [Poly Haven asset licence](https://polyhaven.com/license). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) permits modification and redistribution without mandatory attribution. The original texture is not bundled. Change the still, alt text and identifying caption together.
- `src/components/Drawing.astro` and `ObjectPage.astro` contain the original MIT plan, leaders and joinery mark. Edit measurements in `pieces.ts`. Chips are CSS colour suggestions, never scanned finish samples.

Bundled fonts use the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). The files are unmodified Fontsource 6.0.0 Latin subsets, renamed locally. Redistribution with the site or starter is permitted with copyright and licence notices. Retain each matching text file. Do not sell a font by itself. Check reserved names before distributing changes. When substituting a font, replace its file and notice, check the supported ranges, then verify coverage and line breaks.

- `public/assets/newsreader.woff2` and `newsreader-OFL.txt` for headings. [Newsreader](https://fontsource.org/fonts/newsreader) · Copyright 2020 The Newsreader Project Authors. Source `@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2`.
- `public/assets/manrope.woff2` and `manrope-OFL.txt` for interface and body text. [Manrope](https://fontsource.org/fonts/manrope) · Copyright 2018 The Manrope Project Authors. Source `@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2`.
