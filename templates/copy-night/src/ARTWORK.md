# Copy Night · editable assets and rights

## Original graphic sources

The following designs and fictional portfolio text were created for this starter as editable vector paths, type, CSS and Canvas commands. The contributor grant in [LICENSE](../LICENSE) covers the original material to the extent of the contributors’ rights. No proprietary game imagery, brand marks, third-party screenshots, downloaded illustrations, audio or soundtracks are bundled.

| Asset | Editable source | Owner control |
| --- | --- | --- |
| Registration wheel, star and moth, face and die cuts | [src/lib/chip.ts](lib/chip.ts), [src/components/Chip.astro](components/Chip.astro), [public/icon.svg](../public/icon.svg) | Set sticker to gear, star or moth. The same die and facial features feed the static print. Replace the browser icon separately. |
| Printed wall, scanner housing, carriage pointer, feed cable, keyed lamps, molded grips, slot, gloss and wear | [src/components/Blanket.astro](components/Blanket.astro), [src/components/Lead.astro](components/Lead.astro), [src/styles/press.css](styles/press.css), [src/styles/shop.css](styles/shop.css) | The carriage, key caps and dot trail are original CSS geometry. Select a named palette or add one in [src/data/types.ts](data/types.ts). |
| Print and navigation marks | [src/components/Icon.astro](components/Icon.astro) | Inline line artwork. |
| Fictional skate map, weather dial, lettering archive and loop editor | [src/stock](stock) | Hand-composed SVG mock screens. The street network, paths, clock, interface data, type arrangement and sample wave shapes are illustrative. No map tiles, personal routes, city data or recordings. |
| A6 halftone and typography plates | [src/lib/press.ts](lib/press.ts), [src/pages/flyers](pages/flyers) | A deterministic static-build renderer uses the individual project record, original die and permitted screen art. The registration targets, perforation rule, lettering flecks and tint bars are original Canvas drawing commands. The animated color pass uses the same approved plate masked in [press.css](styles/press.css). Output to dist/flyers. |

## Type and dependencies

All bundled fonts are distributed under the SIL Open Font License 1.1. Retain the files under public/licenses. Font licensing applies independently from the starter license.

| Typeface | Source | Notice |
| --- | --- | --- |
| Anton | [Google Fonts TTF release](https://fonts.gstatic.com/s/anton/v27/1Ptgg87LROyAm0K0.ttf), Anton Project Authors | [Anton](../public/licenses/anton.txt) |
| Archivo Black | [Google Fonts TTF release](https://fonts.gstatic.com/s/archivoblack/v23/HTxqL289NzCGg4MzN6KJ7eW6OYs.ttf), Archivo Black Project Authors | [Archivo Black](../public/licenses/archivoblack.txt) |
| Archivo | [Omnibus-Type](https://github.com/Omnibus-Type/Archivo), OFL WOFF2 as already distributed in Folio Parade | [Archivo](../public/licenses/archivo-OFL.txt) |
| DM Mono | [Colophon Foundry](https://github.com/googlefonts/dm-mono), OFL WOFF2 as already distributed in Folio Parade | [DM Mono](../public/licenses/dm-mono-OFL.txt) |
| Noto Sans JP | [Google Fonts](https://fonts.google.com/noto/specimen/Noto+Sans+JP), Adobe. The unmodified Google Fonts text API response for 街の標本 at weight 800 is a browser title subset. For build-time print only, jp-print.ttf is a static instance of the [variable TTF](https://github.com/google/fonts/blob/main/ofl/notosansjp/NotoSansJP%5Bwght%5D.ttf), generated with FontTools varLib.instancer at wght=800 without subsetting. | [Noto Sans JP](../public/licenses/noto-jp.txt) |

Astro and TypeScript compile the starter. The only additional development tool is [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas), an MIT-licensed Skia binding used to print high-resolution PNGs at build time. It contributes no JavaScript to the browser. Install development dependencies and platform optional packages for the build. The lockfile records resolved packages and license identifiers.

## Replacement assets

Use original or properly licensed material. The owner must clear screen display, modification, flyer export and distribution of any source archive separately. A project’s source-code license may leave artwork, likenesses and marks outside its grant. A public URL is neither permission nor an endorsement. Keep an origin, terms and attribution record here for every new asset. Remove abandoned inputs from source archives before publishing.
