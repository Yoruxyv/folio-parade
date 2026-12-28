# Artwork register

## Editable sources

The starter code, fictional sample records, SVG artwork, CSS cut shapes and motion are original contributions under the included [MIT license](LICENSE). No character art, game artwork, music, external image services or client-side asset requests to third parties are used.

| Asset | Origin and editing |
| --- | --- |
| [public/art/horn.svg](public/art/horn.svg) | Original SVG paths for the horn, cord, housing, trigger, speaker cone, grille and rim. Four repeating SVG patterns supply the coarse screens. The drawing has two inks and a paper color. Edit it as text or with an SVG editor that preserves custom properties. |
| [public/art/tear.svg](public/art/tear.svg) | Original cut silhouette. The same shape joins the project credit to the biography and separates the case content. |
| [public/mark.svg](public/mark.svg) and [Arrow.astro](src/components/Arrow.astro) | Original browser mark and directional glyph. The original selection burst is inline in [index.astro](src/pages/index.astro). |
| [Type.astro](src/components/Type.astro), [poster.css](src/styles/poster.css) and [motion.css](src/styles/motion.css) | Live type, paper edges, half-tone fields, punched terminal sheet, crop marks, selection and confirmation choreography. |
| [after-hours.webp](public/art/after-hours.webp) and [spectrum.webp](public/art/spectrum.webp) | Original screenshots of the bundled film calendar and contrast tool. The interfaces and editable controls are in [Demo.astro](src/components/Demo.astro) and [case.css](src/styles/case.css). |
| [src/data/examples](src/data/examples) | TypeScript sources for palette changes, timetable comparison, scheduling and WCAG contrast. The rendered terminal output is computed during the build. The input schedules and film program are fictional. |

The starter inlines its trusted drawing to animate the inks. The homepage button changes the two inks independently of the paper. The permanent case allows all three colors to change. For another trusted drawing, keep the variable names and pattern IDs or change the proof code too. For an ordinary user screenshot, add the file under `public`, update the record and omit `example`. The renderer uses an image element for those files. Avoid inserting untrusted markup into the SVG source.

To refresh the WebP captures, build and preview the default profile. Set Chromium to a 1440 × 900 viewport at device scale 2. Open `/work/after-hours/` or `/work/spectrum/`, wait for local fonts and capture the element `.app` inside the demo. Convert each screenshot to WebP at quality 94 and place it at the original path. The initial captures are 1632 × 1222 and 1632 × 1202 pixels. The time input follows the browser locale. Rebuild after changing the files.

## Fonts

All WOFF2 files are unmodified Fontsource Latin and Latin Extended packages. The display faces use regular weight. DM Sans uses the weight-variable file. These files were copied from the npm tarballs below and do not require a package at runtime. Keep each OFL notice with the corresponding files.

| Family | Package | License |
| --- | --- | --- |
| Anton | [@fontsource/anton 6.0.1](https://www.npmjs.com/package/@fontsource/anton/v/6.0.1) | [OFL 1.1](public/fonts/anton-OFL.txt) |
| Archivo Black | [@fontsource/archivo-black 6.0.0](https://www.npmjs.com/package/@fontsource/archivo-black/v/6.0.0) | [OFL 1.1](public/fonts/archivo-black-OFL.txt) |
| Alfa Slab One | [@fontsource/alfa-slab-one 6.0.1](https://www.npmjs.com/package/@fontsource/alfa-slab-one/v/6.0.1) | [OFL 1.1](public/fonts/alfa-slab-one-OFL.txt) |
| DM Sans | [@fontsource-variable/dm-sans 6.0.0](https://www.npmjs.com/package/@fontsource-variable/dm-sans/v/6.0.0) | [OFL 1.1](public/fonts/dm-sans-OFL.txt) |
