# Asset register

| Asset | Origin and edits | Terms for redistribution |
| --- | --- | --- |
| Reservoir panorama | Original hand-drawn inline vector scenery. [Reservoir.astro](src/components/Reservoir.astro) sets the light, reflection, staff, trees and near shore. [Banks.astro](src/components/Banks.astro) draws the distant banks. [Crossing.astro](src/components/Crossing.astro) lays out the road and railings. [Underpass.astro](src/components/Underpass.astro) draws the weathered spans and optional missing section. No tracing or third-party artwork. | MIT under [LICENSE](LICENSE). May be edited or distributed separately with the notice. |
| Bridge stamp, navigation marks | Original SVG shapes in [Icon.astro](src/components/Icon.astro) and [favicon.svg](public/favicon.svg). | MIT with notice. |
| Owner examples and log excerpts | Original fictional copy, identifiers and sample data in profile.ts and examples.ts. | MIT with notice. Linked external documents remain with their authors. |
| Source Serif 4 | [Fontsource variable package 6.0.1](https://www.npmjs.com/package/@fontsource-variable/source-serif-4/v/6.0.1), upstream [Adobe](https://github.com/adobe-fonts/source-serif). Four unchanged Latin and Latin Extended standard WOFF2 files, regular and italic. | [SIL Open Font License 1.1](public/fonts/source-serif-4-OFL.txt). Redistribute with that notice. |
| IBM Plex Sans | [Fontsource variable package 6.0.1](https://www.npmjs.com/package/@fontsource-variable/ibm-plex-sans/v/6.0.1), upstream [IBM](https://github.com/IBM/plex). Two unchanged Latin and Latin Extended standard upright WOFF2 files. | [SIL Open Font License 1.1](public/fonts/ibm-plex-sans-OFL.txt). Retain the notice and reserved name terms. |

Font files live in `src/fonts`. Astro copies both notices from `public/fonts` into the static build. No external font service, generated photography or game material is part of the site.
