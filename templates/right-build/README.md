# 22 · Right Build

A static Astro download page for an app developer or release team. Use it for one store listing, an installer with multiple editions or a growing archive. One list of builds drives the selector, installation guides and permanent links. You can add a platform or retire a version without rebuilding that logic by hand.

Spoolset is fictional. Its buttons save plain text descriptions, even when the label ends in `.msi` or `.zip`. The range editor is an illustration. No application or audio ships here.

## Run locally

Use Node.js 22.23.4 or later and npm. Run these commands in the extracted directory.

```sh
npm ci
npm run dev
```

Open the address Astro prints. The folder stands alone. Fonts and artwork are included.

## Replace the example

Bring a name, short headline, one sentence about the benefit, a dated release, system requirements, installation steps, a destination and a way to get help. No images are required. Change just two files. Replace their whole contents to clear all sample versions, FAQs and audio copy.

**1. `src/data/profile.ts`** sets the brand, labels and support. This starting point uses the neutral drive with the same exploded view as the cassette.

```ts
import type { Profile } from "../lib/catalogue";

export const profile: Profile = {
  name: "My App",
  headline: "Find your notes.",
  purpose: "Search every notebook on your computer, even when offline.",
  fictional: true,
  artwork: "drive",
  labels: { windows: "Windows" },
  colors: { windows: "#50cfba" },
  help: [{
    question: "How do I add a notebook?",
    answer: "Choose File → Open folder and select the folder with your notes.",
  }],
};
```

**2. `src/data/releases.ts`** lists only combinations you offer. This version has one build, so the radio controls disappear.

```ts
import type { Release } from "../lib/catalogue";

export const releases: Release[] = [{
  version: "1.0.0", date: "2026-04-15", status: "current",
  changes: ["Search across folders."],
  builds: [{
    system: "windows", requires: "Windows 11", size: "12 MB",
    target: { kind: "sample", filename: "MyApp-1.0.0.msi" },
    steps: ["Run the installer.", "Open My App from Start."],
  }],
}];
```

### Brand, artwork and help

- Keep `artwork: "cassette"` for the reels or choose `"drive"` for a neutral shell. Optional `colors` map system IDs to six-digit hex colours. Add `logo: "brand/logo.svg"` to use a square mark in navigation, footer, favicon and on the shell. Check it on light and dark backgrounds.
- To keep the moving shell **and** show your product, remove `audioExample` and add the `preview` below to the profile. Leave both out to skip Workflow. For a custom hero instead of the shell, set `artwork: { src: "brand/hero.webp", alt: "A notebook with matching lines highlighted" }`. The selector and caption still work. Only the two built-in models have an exploded view.
- Put images under `public/`, for example `public/brand/hero.webp`. Write paths without `public/` or a leading slash. Aim for a roughly square transparent hero and a landscape screenshot around 1600 pixels wide. Images fit without cropping. Describe what the image shows.
- Add `docs` or `support` with a label and HTTPS URL. Both also accept local documents, and support accepts a plain `mailto:` link. Use `help: []` when links are enough. Set `processorGuide: true` on one FAQ to show its answer at the processor choice.

```ts
preview: {
  src: "brand/search.webp",
  alt: "Three matching notes grouped by notebook",
  headline: "Search once.",
  description: "Open any match at the exact line that contains your phrase.",
},
docs: { label: "Read the manual", url: "manual.pdf" },
```

Without a selection link, the selector starts on the first current build. It never inspects the visitor’s device. List only tested combinations in `releases.ts`. Distinguish the OS version from the processor (for example Windows 11 on Arm64 versus x64) in `requires`. Check each package against those requirements and its stated size. Try a missing combination and confirm the previous download disappears.

### Publish real destinations

Keep `fictional: true` while rehearsing with `sample` or `{ kind: "sample-store", label: "Official listing" }`. Before launch, replace **every** target including past versions and set `fictional: false`. This removes the demo notices and noindex tag.

| Target | Fields in addition to `kind` | Action |
| --- | --- | --- |
| `file` | `url`, bare `filename`, optional `sha256` | Download a local file or follow an HTTPS file link |
| `store` | `url`, `label` | Open the HTTPS store listing |
| `upstream` | `url`, `label` | Open the publisher's HTTPS release page |

For the example above, put your file in `public/releases/` and replace its target with this line. For an externally hosted file, use its complete HTTPS URL instead.

```ts
target: { kind: "file", filename: "MyApp-1.0.0.msi", url: "releases/MyApp-1.0.0.msi" },
```

### Expand the catalogue

1. Add `x64: "x64", arm64: "ARM64", setup: "Installer", portable: "Portable"` to `labels`. Keep IDs stable using lowercase letters, digits and hyphens.
2. Add `cpu: "x64", package: "setup"` to the build. Copy it twice, once for x64 portable and once for ARM64 setup. Change the file, requirements, steps and optional size per copy. ARM64 portable is now unavailable automatically. Keep the preferred build first. The page never guesses the visitor's platform.
3. Add another system by giving it a label and a build. Omit `cpu` and/or `package` if irrelevant, such as for an Android store link. Use the same axes throughout each system within a version. Controls with no choice disappear. A platform change that loses a selection asks the visitor to choose again.
4. Put the next version first, mark it `current` and change the previous one to `past`. Keep only working destinations. To retire a release, use `withdrawn`, remove `builds` and supply a `reason`. Preserve the date, changes and version. Versions accept letters, digits, periods and hyphens.

## Check and deploy

Stop the dev server, then run the following commands.

```sh
npm run check
npm run build
npm run preview
```

If Astro is running in the background, use `npm run dev -- stop` or `npm run preview -- stop`. Serve `dist/` on a static HTTP host. For a subfolder, set `ASTRO_BASE` before both build and preview, for example `export ASTRO_BASE=/products/my-app/` in a shell or `$env:ASTRO_BASE = "/products/my-app/"` in PowerShell. Include that path in the preview address.

- Check every destination and installer yourself. The build catches invalid selections, broken local paths, malformed URLs and missing labels. It cannot verify remote availability, compatibility or signatures. Supply only publisher-provided digests.
- Test on a phone, with Tab and arrow keys and with JavaScript disabled. Try `#build/1.0.0/windows/_/_` on the single-build example. Underscores mark omitted choices. Replace `build` with `guide` for the catalogue row. Use `#release/1.0.0` for dated notes. Back and forward restore selections. Missing combinations never retain an old download.
- For a preserved older installer, share its catalogue heading link, for example `#guide/1.2.0/windows/_/_`. The selector link `#build/1.2.0/windows/_/_` shows an older-release warning and links to the notes. It never promotes an older installer to the main button.
- Without JavaScript the complete HTML catalogue, install instructions, notes and support still work. Valid build links point to their rows. An unknown fragment cannot display a custom warning in static HTML.

## Code and assets

Add a new selection axis or destination type in `src/lib/catalogue.ts`, `src/lib/validate.ts`, the selector and target components and `src/scripts/selector.ts`. Edit the Astro components and selector script to translate interface text. CSS is in `src/styles/`. Changing the projected shell geometry requires editing `Cartridge.astro`. The page uses no analytics, storage or remote runtime.

Original copy, release data, cassette, drive, marks, icons, waveform and example interface are editable under the project MIT license. The unmodified Archivo variable Latin and DM Mono Regular Latin fonts live in `src/fonts/`. Preserve the SIL Open Font License 1.1 notices in `public/fonts/archivo-OFL.txt` and `public/fonts/dm-mono-OFL.txt`. System names indicate compatibility only.
