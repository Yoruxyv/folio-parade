# Rights and replacement guide for the three additions

The existing collection register covers the ten earlier templates and shared gallery artwork. The following entries cover assets added for numbers 11, 17 and 19. Paths are relative to each starter. The MIT licence covers contributor-authored code, copy, vector drawings, marks and compositions to the extent of the contributors’ rights. Keep the copyright and permission notice with substantial copies. The sample businesses and product specifications are fictional. Replace their names, contacts and demonstration data before publishing.

## 17 · Half Past

- `public/assets/morning.webp` and `morning-small.webp` are resized WebP copies of the butter croissants by [Herry Wibisono (herryway)](https://commons.wikimedia.org/wiki/File:Croissants_au_beurre_%2818953292873%29.jpg). Used for breakfast.
- `public/assets/evening.webp` and `evening-small.webp` are resized WebP copies of the Margherita pizza by [Akahito Yamabe](https://commons.wikimedia.org/wiki/File:Margherita_pizza.jpg). Used for supper.
- Both specific Commons file records mark these works [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Copying, adapting and redistribution are permitted without required attribution. Credits are retained for provenance. This applies to the linked works only. Supply your own photographs or equally cleared replacements.
- `src/components/Seal.astro`, `Menu.astro` and `src/styles/cafe.css` contain the original seal, sign, awning and icons. Edit the name and service tone through the two data files. The original drawings and CSS use the included MIT licence.

Bundled fonts use the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). The files are unmodified Fontsource 6.0.0 Latin subsets, renamed locally. Redistribution with the site or starter is permitted with copyright and licence notices. Retain each matching text file. Do not sell a font by itself. Check reserved names before distributing changes. When substituting a font, replace its file and notice, check the supported ranges, then verify coverage and line breaks.

- `public/assets/fraunces.woff2` and `fraunces-OFL.txt` for sign and menu. [Fraunces](https://fontsource.org/fonts/fraunces) · Copyright 2018 The Fraunces Project Authors. Source `@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2`.
- `public/assets/sans.woff2` and `sans-OFL.txt` for interface and body text. [DM Sans](https://fontsource.org/fonts/dm-sans) · Copyright 2014 The DM Sans Project Authors. Source `@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2`.

## 11 · Counterform

- `src/components/Applications.astro`, `Flower.astro`, `Proof.astro` and `src/styles/objects.css` hold the original printed layouts, mark, rosette, screws, paper edges and decorative barcode. These are MIT-licensed markup and styles. Edit the live specimen in `families.ts` and the business in `profile.ts`. No raster assets are needed.

Bundled fonts use the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). The files are unmodified Fontsource 6.0.0 Latin subsets, renamed locally. Redistribution with the site or starter is permitted with copyright and licence notices. Retain each matching text file. Do not sell a font by itself. Check reserved names before distributing changes. When substituting a font, replace its file and notice, check the supported ranges, then verify coverage and line breaks.

- `public/assets/bricolage.woff2` and `bricolage-OFL.txt` for variable specimen. [Bricolage Grotesque](https://fontsource.org/fonts/bricolage-grotesque) · Copyright 2022 The Bricolage Grotesque Project Authors. Source `@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2`.
- `public/assets/young-serif.woff2` and `young-serif-OFL.txt` for static specimen. [Young Serif](https://fontsource.org/fonts/young-serif) · Copyright 2023 The Young Serif Project Authors. Source `@fontsource/young-serif/files/young-serif-latin-400-normal.woff2`.
- `public/assets/sans.woff2` and `sans-OFL.txt` for interface and body text. [DM Sans](https://fontsource.org/fonts/dm-sans) · Copyright 2014 The DM Sans Project Authors. Source `@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2`.
- `public/assets/dm-mono.woff2` and `dm-mono-OFL.txt` for small printed information. [DM Mono](https://fontsource.org/fonts/dm-mono) · Copyright 2020 The DM Mono Project Authors. Source `@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2`.

## 19 · Trestle

- The eight `public/assets/field-{160,190}-{oil,smoke}[-open].webp` views each have a `-small.webp` companion. Each pair depicts one measured footprint, finish and extension state. `bench.webp` and `bench-small.webp` show the fixed bench. Original 3D models, materials, camera and lighting were composed for this project in Blender, rendered with Cycles and denoised with Open Image Denoise. These are illustrative renders, with no manufacturing or photographic claim. Project-authored work is covered by the included MIT licence.
- The wood diffuse texture is [Wood Table 001](https://polyhaven.com/a/wood_table_001), photographed by Dimitrios Savva and processed by Rico Cilliers. [Poly Haven asset licence](https://polyhaven.com/license). [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) permits modification and redistribution without mandatory attribution. The starter contains the finished views only. Change the still, alt text and identifying caption together.
- `src/components/Drawing.astro` and `ObjectPage.astro` contain the original MIT plan, leaders and joinery mark. Edit measurements in `pieces.ts`. Chips are CSS colour suggestions, never scanned finish samples.

Bundled fonts use the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). The files are unmodified Fontsource 6.0.0 Latin subsets, renamed locally. Redistribution with the site or starter is permitted with copyright and licence notices. Retain each matching text file. Do not sell a font by itself. Check reserved names before distributing changes. When substituting a font, replace its file and notice, check the supported ranges, then verify coverage and line breaks.

- `public/assets/newsreader.woff2` and `newsreader-OFL.txt` for headings. [Newsreader](https://fontsource.org/fonts/newsreader) · Copyright 2020 The Newsreader Project Authors. Source `@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2`.
- `public/assets/manrope.woff2` and `manrope-OFL.txt` for interface and body text. [Manrope](https://fontsource.org/fonts/manrope) · Copyright 2018 The Manrope Project Authors. Source `@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2`.

## Catalogue screenshots

Each stem `counterform`, `half-past` and `trestle` in `showcase/public/previews/` has desktop suffixes `-480.avif`, `-768.avif`, `-1152.avif`, `-1792.avif`, `-2880.avif`, `-small.webp` and `.jpg`. Phone suffixes are `-mobile-260.avif`, `-mobile-520.avif`, `-mobile-780.avif`, `-mobile-1170.avif`, `-mobile-small.webp` and `-mobile.webp`. All are project browser captures of the sites above, with the corresponding permissions. Rebuild them directly from the current pages following the root README. No reference screenshots are included.
