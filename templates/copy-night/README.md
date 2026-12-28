# Copy Night

A street print shop for creative developers. Put a project on the platen, see the original turn into a two-ink print, then keep a real A6 PNG. Each print is generated once during the static build.

## Start locally

Use Node 22.23.4 or a current Node 24 release and npm. In this folder, run `npm ci`, then `npm run dev`. Use `npm run check` and `npm run build` before publishing. Review the output with `npm run preview`. The build writes `dist/`. Deploy only that folder. No server-side code runs in production.

## Make it yours

1. Edit [src/data/owner.ts](src/data/owner.ts). Change the name, occupation, biography and shop name. Pick the gear, star or moth sticker. Omit credit, contact or links to remove those items. Contact takes an email address. Links take complete HTTPS addresses.
2. Replace the project list with at least one project. Use a short, stable, lowercase slug for each id and a full title in `name`. The button and headline follow that title automatically. Long names use an abbreviated title on the key and poster. Only set `key` or `flyer.headline` if you want a fixed override, and update those overrides if you rename the work. Role, summary and note identify your contribution. The note supplies your case study. An optional site or source link goes directly to your work. Add more projects by duplicating an entry with a new id. Remove old entries and their unused assets.
3. Choose a palette for each project. The five starting palettes are in [src/data/types.ts](src/data/types.ts). Add a new named set there to change the wall, print ink, action key and sticker accents. Use dark ink on pale keys and test text contrast against the new wall. Customize the mark in [src/lib/chip.ts](src/lib/chip.ts) or choose a different provided sticker. Replace [public/icon.svg](public/icon.svg) for your own browser icon.
4. Put a local image in `src/stock/` using a short filename with letters, numbers, hyphens or underscores. Use PNG, JPEG, WebP or trusted self-contained SVG. Reference the filename in image.file and describe the image in alt. Wide 2.1:1 captures at 1440 px or more work well. Portrait originals stay upright and fit in the glass. A missing file falls back to the excerpt or project title. Omit image entirely for command-line tools. Use short text or newlines in excerpt.
5. Check permissions below. Replace the public example references with your own destinations. Rebuild, check the deployment URL from a fresh window, compare the downloaded PNG and print preview, then remove the fictional flag. Demo names, projects and synthetic screens are fictional. Demo links point to public technical references. No association is claimed.

## Permission and export checklist

- An image needs `display: true` to be included in the built site. Set `derivative: true` only when your rights also cover the halftone treatment and its redistribution. A displayed file is public at `stock/<filename>` even if the flyer is text-only. Conflicting display permissions for the same filename stop the build. Keep confidential material out of both the source and the public folder.
- Set `flyer.publish` to true only if you can distribute the print, including all text. The print also needs a complete, working HTTPS destination. A disabled export or ineligible URL produces a **public preview**. The site omits Download and Print, but anyone can retrieve `flyers/<id>.png`. Its headline, title, credit and summary metadata are public. Only include approved text.
- Use a short `label` a reader can understand on paper. For a return trip, use “Project case study” and set `destination` to your deployed HTTPS address including its subdirectory and `#case-<id>`. If sending readers elsewhere, name the third party and the resource. Check the exact URL printed on the downloaded sheet in a fresh browser and confirm it opens the intended case or reference.
- A publication grant without derivative permission produces the typography edition. Use the optional `headline` for a short poster treatment. A one-word headline repeats for emphasis. The full name is printed below the plate. For text-only work, `includeCommand: true` explicitly permits the first excerpt line to appear beside the credit.
- The address check rejects internal and test names, user info, IP literals, whitespace and non-HTTPS addresses. Use a short public URL of up to 114 characters. The build checks syntax offline, without checking that the host is reachable or that the destination is yours. Test your live link separately.
- The PNG is 1240 × 1748 pixels at 300 ppi. The full project name and credit appear on every sheet. Only exportable sheets carry the destination and optional command. Its Title, Author, Description and Comment metadata come from the same record. Print controls use the browser print dialog. Choose A6 with no headers, footers or scaling where supported. Printer margins vary. For larger paper, print the PNG at 105 × 148 mm. The two-ink style uses RGB artwork with simulated dot screens.
- The screen ships Latin fonts and a Japanese web subset covering 街の標本. Other characters rely on system fallback. The print renderer also bundles a build-only Noto Sans JP face covering kana and 12,747 characters in the U+4E00–U+9FFF range. Some rare kanji, Simplified Chinese characters, Korean hangul, Arabic, Indic scripts and emoji are outside that coverage. Add your licensed font to the face lists in [src/styles/shop.css](src/styles/shop.css) and [src/lib/press.ts](src/lib/press.ts) for additional scripts. Proof your exact text on screen and in the full-resolution PNG. Check for missing glyphs, line direction, shaping, long names and wrapping.

## Inspect a flyer

The mark next to each project number identifies the active key. Press **Make flyer** to see the carriage follow the light on the glass. On an image edition, the project color appears first, then dark dots settle into the same contour. The brief color pass uses the approved PNG. Reduced motion skips the moving parts and shows the finished sheet immediately.

The dashed rule and side marks on the paper evoke perforation and registration. Compare the two sets of tints along the foot of the PNG with a test print. If two steps merge, inspect the printer settings before running a batch. These are visual checks for the simulated inks. A printer with margins may trim the outer marks. The small flecks affect the display lettering only. To remove them, omit the final grain loop in [src/lib/press.ts](src/lib/press.ts) and rebuild.

## Alternatives and extension

The default site uses the first owner. Two more independent data examples in [src/data/examples.ts](src/data/examples.ts) show a multilingual archive and audio developer. To try one build, set `P4_OWNER=2` or `P4_OWNER=3` in your terminal environment. In PowerShell use `$env:P4_OWNER = "2"` before running `npm run build`. Remove the environment variable to return to the primary owner. Restart the dev server after changing the project list or replacing source images so it regenerates static paths. Rebuild before a final inspection.

Use a base path such as `ASTRO_BASE=/demos/copy-night/` when building below a domain root. The overview is a static page with genuine project fragments. Share `#night-shift` for the sample selection or `#case-night-shift` for its notes. Add Astro pages under `src/pages/` and link to them using `import.meta.env.BASE_URL`. Keep `flyers/` and `stock/` reserved for the generated plates and permitted images. No custom runtime API or asset host is needed.

See [src/ARTWORK.md](src/ARTWORK.md) for the editable files, licenses and original asset inventory.
