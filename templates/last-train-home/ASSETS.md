# Last Train Home · asset register

The template ships local assets. It makes no font, image, weather, sound, geolocation or generation requests at runtime. Ordinary external links open only when activated.

| Path | Origin and grant |
| --- | --- |
| `public/art/dusk.webp` | Original 2172 × 724 coastal environment generated specifically for this project with OpenAI image generation from a text description. No outside image input. |
| `public/art/day.webp`, `night.webp` | Two original lighting edits of the dusk painting made with the same tool. The scene, moon and sea are painted elements. Small local cloud and shoreline details vary with the light. |
| `public/art/town.webp` | Separate original 2172 × 724 transparent roof painting from text, same tool. It travels independently of the horizon. Minor softness around antennas and similar tree silhouettes at either end remain. |
| `public/art/{mark,camera,soda,radio,cedar,lamp,transformer}.svg` | Original editable vector paths, gradients and patterns for the train insignia, belongings and trackside equipment. |
| `src/art/{glass,grain,islets,quay,line,seat}.svg` | Original editable drawings and a procedural paper and paint texture. |
| `src/art/bank.svg` | Original generated verge paths from the deterministic JavaScript drawing in the accompanying artwork package. The SVG itself is editable. |
| `public/projects/tidebook.svg` | Original fictional tide chart with illustrative data. Never use for navigation. |
| `src/components/Icon.astro`, CSS and markup | Original inline paths, compositing, frame and control drawings. |
| `src/fonts/newsreader-*.woff2` | Newsreader, regular and italic Latin and Latin extended variable-weight subsets from [Fontsource 6.0.1](https://www.npmjs.com/package/@fontsource-variable/newsreader/v/6.0.1). Copyright 2020 The Newsreader Project Authors. [SIL OFL 1.1](public/fonts/newsreader-OFL.txt). |
| `src/fonts/hanken-grotesk-*.woff2` | Hanken Grotesk, regular Latin and Latin extended variable-weight subsets from [Fontsource 6.0.1](https://www.npmjs.com/package/@fontsource-variable/hanken-grotesk/v/6.0.1). Copyright 2021 The Hanken Grotesk Project Authors. [SIL OFL 1.1](public/fonts/hanken-grotesk-OFL.txt). |

Original code, writing and art are included under the [MIT grant](LICENSE) to the extent of contributors' rights. Generated imagery may be non-exclusive and copyright protection varies by jurisdiction. The separate artwork archive includes PNG masters, prompt history, WebP encoding recipe and the verge generator. Retain the font licenses. Dependencies retain their own licenses. Reference photography, captures and animation stills were used only for visual study. No character artwork, audio, third-party marks, sampled frames or music are included.
