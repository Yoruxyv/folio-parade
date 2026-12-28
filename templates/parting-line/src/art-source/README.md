# Parting Line · art and license register

## Reusable originals

The root [MIT license](../../LICENSE) covers the original layout, code, examples, modeling instructions and demonstration graphics. Retain the copyright and permission notice. Nothing from the visual research archive ships in this template.

| Files | Origin and editing path |
| --- | --- |
| [coupling.py](coupling.py) and [the six WebP files](../../public/art/) | Original procedural assembly modeled and rendered in Blender 4.3.2 with Cycles. No downloaded meshes, image textures, HDRIs or game art. Edit the script for different materials, engineering details, lens or lighting. |
| [Coupling.astro](../components/Coupling.astro), [site.css](../styles/site.css) | Original split drafting sheet, registration lines, ground shadow, label leaders and extraction paths. The six-contact end elevation is drawn in SVG from the insert profile and contact radii in coupling.py at 1,000 drawing units per model unit. Labels and evidence are live HTML. |
| [Icon.astro](../components/Icon.astro), [mark.svg](../../public/mark.svg) | Original symbols and two parallel strokes repeated on the cartridge. |
| [station.svg](../../public/station.svg) | Original demonstration of Unicode composition using literal code points. This optional image belongs to the bilingual sample and may be removed. |
| [Example source](../data/examples/) | Original small functions run while Astro builds. The first describes a specific clock-change day, not a general time-zone library. |

## Type

Each bundled WOFF2 file is unmodified and keeps its own SIL Open Font License 1.1. Keep distributed notices with the files.

- [Barlow Condensed 800 Latin](../fonts/barlow-condensed.woff2), The Barlow Project Authors. Bundled from the Latin normal weight 800 file in [Fontsource 6.0.1](https://www.npmjs.com/package/@fontsource/barlow-condensed/v/6.0.1). [OFL notice](../../public/fonts/barlow-condensed-OFL.txt).
- [Archivo variable Latin](../fonts/archivo.woff2), The Archivo Project Authors. Existing Folio Parade Right Build font at revision 9d16f44. [OFL notice](../../public/fonts/archivo-OFL.txt).
- [DM Mono regular Latin](../fonts/dm-mono.woff2), The DM Mono Project Authors. Same source revision as Archivo. [OFL notice](../../public/fonts/dm-mono-OFL.txt).

System fallback fonts stay on the reader’s device. The small IN and OUT molds are rendered with Blender’s built-in lettering. No Blender font file is distributed.

## Optional rebuild

No part of these steps runs during an ordinary installation or build. From the starter root, use Blender 4.3 with Cycles and ImageMagick 7 with WebP support. Example for a POSIX shell

```sh
blender -b -t 3 -P src/art-source/coupling.py
for name in inlet core outlet; do
  for size in 1080 2400; do
    magick "src/art-source/renders/$name.png" -resize "${size}x" -define webp:method=6 -quality 90 "public/art/$name-$size.webp"
  done
done
```

The render script starts a clean scene. Run it as a separate Blender process. The default 2400 × 1680 render uses 76 samples per layer. Set PL_WIDTH, PL_SAMPLES or PL_OUTPUT to change working size, sample count or output directory. PL_LAYERS accepts space-separated layer names. Use all for a single assembled proof. Preserve the full transparent extents, aspect ratio and common camera across the final three layers. The unit disconnects along its own axis, then the cartridge clears the pins. The models depict a software boundary, not a functional electrical design. Adjusting owner data never requires this process.
