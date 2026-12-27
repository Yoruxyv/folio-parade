# Northfall

**Photographers and artists showing a sequence of images.** Sequence photographs as full prints. Visitors can inspect detail when the original has enough resolution, then open the complete image.

**Start with** at least one photograph, a caption and descriptive alt text.

[Live preview](https://templates.yoruxyv.dev/templates/northfall/) · [Download ZIP](https://templates.yoruxyv.dev/downloads/northfall.zip) · [Desktop and phone guide](https://templates.yoruxyv.dev/portfolios/northfall/)

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [frames.ts](src/data/frames.ts). Keep one frame. Put its filename in `image` and describe the photograph in `alt`. The main print always shows the full frame. Blank or missing files drop out of the sequence. With no valid files, only your profile appears and the build logs a warning.
3. Place your own files in [public/assets](public/assets) and use the exact filenames. Remove unused example records. Keep at least one record. Add a second frame in the intended order. Focus a thumbnail and use Left or Right to switch. Open a full frame and press Escape.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

The contact sheet appears from two photographs. A deliberate change uses the shutter. A fast sequence goes straight to the latest choice. Arrow keys work immediately. Without scripts every photograph has its own link.

Mix upright and horizontal files in the same array. The build reads the image dimensions and uses a side caption on desktop for pictures narrower than 8∶5. Phones keep the notes below the print. Export in the intended orientation, remove location metadata and check the original file at full size. Use `note` for context or a photo credit.

**Magnify** starts off. It appears only if the full file has at least 1.2 times the detail of the fitted print at the current device scale. Zoom stops at native detail or 4.5×, whichever comes first. A smaller window can therefore offer the lens when a large display cannot. Drag on the image or focus the lens and use arrows. Set `subject` to two percentages like `"70% 65%"` for the initial focus. **View full frame** leads to the original. Only include files you are happy to make public.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
