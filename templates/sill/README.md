# Sill

**Architects, interior designers and spatial designers.** Pair a photograph with a drawing from the same project. The register keeps the location, brief and your contribution together.

**Start with** one space, its brief and project details. Add a photo or a paired drawing if available.

In the local Folio Parade gallery, open `/templates/sill/` for the demo or `/portfolios/sill/` for the guide and ZIP.

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Pair a photograph and a drawing

Start with one space and set `showModel: false` in [profile.ts](src/data/profile.ts). Export a photograph and a section through the **same** room to `public/assets/`. Replace the example array in [spaces.ts](src/data/spaces.ts). Adapt both filenames and describe your own contribution.

```ts
export const spaces = [{
  title: "Courtyard laundry",
  location: "Semarang",
  year: "2026",
  type: "Retrofit",
  area: "",
  role: "Measured survey and bench layout",
  description: "I moved the bench against the wall so carts could clear the door.",
  image: "laundry.webp",
  alt: "A timber bench sits against the far wall of the laundry.",
  drawing: {
    image: "laundry-section.png",
    alt: "A section through the doorway shows the clear route beside the bench.",
    caption: "Section through the entrance · Diagram, not to scale",
  },
}];
```

Use **Drawing** and **Photograph** to compare the two views. Open each at full size to check the lines, labels and project credit on a phone. With scripts disabled both views are visible. For a drawing alone, keep `drawing` and set the outer `image` and `alt` to empty strings. For a photograph alone, omit `drawing`. Remove private site details and obsolete files before publishing.

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [spaces.ts](src/data/spaces.ts). Keep one project, set `type` to its use and `area` to a measurement including the unit, or leave it blank. Put the constraint in `description`. Supply the plate’s filename and alt text or set `image` to `""` for a text sheet.
3. Put your own files in [public/assets](public/assets). Remove unused example records, open a plate and check the project details and contact address.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

`showModel: "sample"` follows the supplied Harbor House record and its file. Replace that record to retire the pavilion. Choose `false` to omit it unconditionally or `true` to keep the separate demonstration. **Open demo** lets visitors rotate the pavilion and lift its roof. Never present it as evidence of your own building. The practice and contact details are independent of the study.

## Credit the work

The four bundled plates (`harbor.webp`, `reading.webp`, `hut.webp`, `court.webp`) are AI-generated illustrations of fictional projects. For each replacement in `spaces.ts`, name the design practice and collaborators in `description`, specify your scope in `role` and credit the photographer and drawing author in the visible description or drawing caption. Check permission to publish each image, plan and site detail with the rights holders and client. Keep any required credits with the files in `public/assets/`.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
