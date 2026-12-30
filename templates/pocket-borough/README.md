# Pocket Borough

An independent static Astro portfolio. Each project is a shop on a canal. Open a lit shop to read its notes. Select another building or its sign, use Previous and Next, or jump straight to a permanent page through All projects. No game runtime, account, analytics service, backend or remote assets are required.

## Run locally

Use Node 22.23.4+ or Node 24. From this folder run

```sh
npm ci
npm run dev
```

Check the finished site with `npm run check`, `npm run build` and `npm run preview`. Open the local URL Astro prints. For deployment, serve the contents of `dist/` on a static HTTP host with normal directory indexes. For a subdirectory, set `ASTRO_BASE=/my-portfolio/` for both build and preview. On PowerShell use `$env:ASTRO_BASE = "/my-portfolio/"` before the npm commands.

## Make the street your own

Edit `src/profile.ts`. Enter a name, professional role, contact email and at least one project. A short biography, GitHub profile and additional source or demo links are optional. All sample owners and projects are fictional. Replace their contact addresses, project records and any sample art before publishing.

### Add a shop in one edit

Paste this record into the projects array. Save and watch a new storefront appear. On a narrow screen, use Next or choose On street in All projects to reach the new address. Its permanent notes page is available at `work/ledger/`.

```ts
{
  id: "ledger",
  title: "Ledger",
  summary: "A receipt reader that flags duplicate charges before export.",
  contribution: "I wrote the duplicate check and made the export reversible.",
  example: "Two charges for the same order → keep one, flag the second.",
  stack: ["Rust", "SQLite"],
  shop: "radio",
  paint: "denim",
},
```

- Keep the unique lowercase slug stable when editing a title. It controls the permanent page, the shared street link `#shop-ledger` and default building. Use letters, digits and single hyphens. Reorder whole records to change the street. Remove a record to take down its page and address.
- Omit `shop` for automatic selection by ID. To direct the art, choose `press`, `glasshouse`, `radio`, `studio`, `clock` or `observatory`. The optional `paint` choices are `poppy`, `bay`, `lilac`, `denim` and `honey`. These are architectural kits. Motifs can repeat.
- Place a screenshot in `public/` and set `image: { file: "my-shot.png", alt: "Describe the result in the picture" }`. Use a relative filename. A file absent at build time is skipped. A text-only project works with an example or the contribution alone.
- Paste public URLs in `source`, `live` or your profile’s `github`. Missing links stay off the page. An optional `snippet` appears under See the code. The Inkwell example runs a small local TypeScript function when the site is built. When replacing that project, remove its two sample imports at the top of the profile too.
- CSS color tokens live in `src/styles/base.css`. The five shop palettes and counter drawings are in `src/art/shops.ts`. The common scenery lives in `sky.ts`, `harbor.ts` and `inks.ts`. No art files need editing for an ordinary project change.

### Check different owners

The default build uses the edited profile. Build with `P4_OWNER=2 npm run build` to see Jo’s single timer, or `P4_OWNER=3 npm run build` for Amélie’s ten projects. The other two portfolios are in `src/examples.ts`. `P4_COUNT=2` and `P4_COUNT=6` build prefixes of the ten-project example. Leave the environment variables unset for your own work. The count override takes priority over owner selection.

## Navigation and accessibility

Each building opens a case page without script. The complete text directory links directly to every page. With script, the street keeps the selected address in the URL. Normal Back and Forward work. Arrow keys change projects while a storefront or a turn button has focus. On a phone, neighboring buildings remain a visual cue. The two large arrows and the full index avoid dragging. Wide titles may shorten on small signs, with full text in the selected description, index and notes. At large text sizes or on short screens, scroll to read the entire case.

The motion toggle controls stars, smoke, water, the boat, shop activity and camera shifts. Reduced-motion preferences start with all movement off. The image system runs at build time in Node, producing embedded PNG sprites. There is no browser canvas loop. The first page grows with your project count and is intended for a small portfolio.

## License

MIT covers original code, illustrations and sample content to the extent of the contributors’ rights. See LICENSE. The two fonts keep their own SIL Open Font Licenses. See ASSETS.md.

Street signs use a number for titles over 26 characters. The full name stays on the link, the selected description and the text directory. Each entry opens directly from All projects.
