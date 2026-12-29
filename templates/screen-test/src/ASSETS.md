# Asset register

| Files | Origin | Terms |
| --- | --- | --- |
| `src/screens/window.webp`, `pack.webp`, `offline.webp` | Three 780 × 1688 captures of the original HTML, CSS, SVG and Canvas layouts in `src/artwork/screen.html` | MIT, see LICENSE |
| `src/screens/*-scene.webp` | Three original 1860 × 1200 panoramas drawn by `src/artwork/horizon.js` | MIT |
| `src/screens/mira.svg`, `public/favicon.svg`, `src/components/TopBar.astro`, `Icon.astro`, `Stage.astro`, `src/styles/stage.css` | Original identity, line icons, frame and slatted backdrop | MIT |
| `src/fonts/bricolage.woff2` | Bricolage Grotesque Project Authors, local Folio Parade font asset | SIL OFL 1.1, [notice](../public/assets/bricolage-OFL.txt) |
| `src/fonts/sans.woff2` | DM Sans Project Authors, local Folio Parade font asset | SIL OFL 1.1, [notice](../public/assets/sans-OFL.txt) |

The location, map, phone interface and landscape are fictional. No external map tiles, device image, proprietary artwork, stock photography, video, endorsements or generated image service were used. The operating-system indicators are hand-drawn symbols. Third-party font notices ship with the production site.

## Edit the optional artwork

Open `src/artwork/screen.html` locally in a modern browser. Reload with fragment `#0`, `#1` or `#2` for the time ruler, saved plan and compass. The static document reads the fragment at load. To reproduce the exports, set a 390 × 844 viewport at scale factor 2, wait for DM Sans and capture the viewport. Export as WebP at quality 91. The illustration and map are drawn locally from editable geometry and a deterministic seed.

For the matching background, open the browser console in that same page and run the following. Set the file name to match the current step.

```js
const link = document.createElement("a")
link.href = document.querySelector("#panorama").toDataURL("image/webp", 0.79)
link.download = "window-scene.webp"
link.click()
```

Only the exported images referenced by the portfolio are built into the site. No drawing script, rendering tool or browser automation dependency is needed to use the starter.
