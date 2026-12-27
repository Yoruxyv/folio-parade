# Sill

**Architects, interior designers and spatial designers.** Pair a photograph with a drawing from the same project. The register keeps the location, brief and your contribution together.

**Start with** one space, its brief and project details. Add a photo or a paired drawing if available.

[Live preview](https://templates.yoruxyv.dev/templates/sill/) · [Download ZIP](https://templates.yoruxyv.dev/downloads/sill.zip) · [Desktop and phone guide](https://templates.yoruxyv.dev/portfolios/sill/)

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata.
2. Edit [spaces.ts](src/data/spaces.ts). Keep one project, set `type` to its use and `area` to a measurement including the unit, or leave it blank. Put the constraint in `description`. Supply the plate’s filename and alt text or set `image` to `""` for a text sheet.
3. Put your own files in [public/assets](public/assets). Remove unused example records, open a plate and check the project details and contact address.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

Each space can include a short `role` describing your contribution. Use `description` for a constraint and your response. To pair a photograph with a drawing of that project, add `drawing: { image: "section.webp", alt: "Cross section at the stair", caption: "Section B" }` to that record. Caption is optional. The views switch in place and each opens at full size. With scripts disabled both are on the page. A photograph needs no companion or model.

For one project, set `showModel: false` and keep the bio short. On desktop the brief sits beside the plate. For a drawing alone, set `image: ""` on the space and keep the filename inside `drawing`. Label sketches and unmeasured studies in the caption.

`showModel: "sample"` follows the supplied Harbor House record and its file. Replace that record to retire the pavilion. Choose `false` to omit it unconditionally or `true` to keep the separate demonstration. **Open model** lets visitors rotate the pavilion and lift its roof. Never present it as evidence of your own building. The practice and contact details are independent of the study.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
