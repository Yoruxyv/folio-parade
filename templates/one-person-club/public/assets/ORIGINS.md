# One-Person Club artwork register

This register belongs with the standalone starter and its redistributed assets. Paths below are relative to the starter root. When substituting artwork, retain its author, permission and any required attribution here.

## New material for this starter

The project [MIT license](../../LICENSE) grants use, copying, adaptation and redistribution to the extent of the contributors’ rights. Generated material can be non-exclusive, and copyright protection for it can vary by jurisdiction. These examples carry no third-party endorsement.

| Files | Origin and editable source |
| --- | --- |
| `public/assets/daylight.webp` and `daylight-small.webp` | One new still background generated for this project with OpenAI image generation from text direction. The brief called for an empty Japanese school clubroom, warm wooden window frames, side light, a tied sheer curtain, greenery, shelves and handmade hanging stars. No character, signage or separate reference image was used as an input. The original 1672 × 941 PNG is a flattened painting supplied separately in the review materials. The delivered WebPs are compressed copies at 1672 × 941 and 1030 × 580. Replace both together. |
| `src/components/Sky.astro` | Original SVG glazing masks traced to the existing painting, constructed bay and town, stars, moon, sunset, distant birds, glass reflections and rain. Deterministic coordinates are built locally. No additional raster, sky photo, map or forecast data. |
| `src/components/Breeze.astro` and `src/styles/studio.css` | Original vector glass wind chime, streamers, framing foliage and contact animations. The brass notebook, cloth cover, bookmark, print label and two-sided display use original CSS and inline SVG in the page. This refinement reuses the existing raster painting and Mugi. No new generated art or characters. |
| `src/styles/club.css` and `src/styles/motion.css` | Original CSS stationery, mount, motes, choreography and responsive staging. |
| `src/components/Table.astro` and `Kits.astro` | Original SVG geometry, cloth patterns, wood and props, with per-kit definitions. Each club selects a textile, hue, drawing, instrument or personal object from these sources. |
| `src/components/Mugi.astro`, `Icon.astro` and `public/assets/bird.svg` | Original folded-paper character, small pictograms, favicon and seal drawn with SVG paths. Their motion and the change of scenery are authored CSS in `src/styles/motion.css`. |
| `public/assets/roof-map.svg`, `tape.svg`, `press.svg` | Original fictional prints, with deterministic SVG drawing code in `src/artwork/prints.mjs`. Run `node src/artwork/prints.mjs` from the starter root only to overwrite these three examples. No third-party data, audio, photographs or actual observations are embedded. |
| `src/data/owner.ts` and `examples.ts` | Fictional portfolio content prepared for this demonstration. Use your own truthful details and assets before publishing. |

The visual studies informed pacing, staging and atmosphere. The starter contains no game screenshots, ripped assets, protected characters, music, stock illustration or third-party UI pack.

## Fonts

Font binaries and associated notices are unmodified local copies from the Folio Parade baseline, `templates/upstream/public/assets/`. Each uses the SIL Open Font License 1.1. Retain the matching notice when distributing a binary. Font copyrights remain with the respective authors. The names below link to the upstream font projects.

| File in `public/assets` | Author | Notice |
| --- | --- | --- |
| `Caveat_700Bold.woff2` | [The Caveat Project Authors](https://github.com/googlefonts/caveat), 2014 | [caveat-OFL.txt](caveat-OFL.txt) |
| `DMSans_400Regular.woff2`, `DMSans_700Bold.woff2` | [The DM Sans Project Authors](https://github.com/googlefonts/dm-fonts), 2014 | [dm-sans-OFL.txt](dm-sans-OFL.txt) |
| `newsreader.woff2` | [The Newsreader Project Authors](https://github.com/productiontype/Newsreader), 2020 | [newsreader-OFL.txt](newsreader-OFL.txt) |

Operating-system fallbacks cover additional writing systems where installed. External fonts are never requested.
