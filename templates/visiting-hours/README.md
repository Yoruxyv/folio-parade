# Visiting Hours

A personal calling card. You can use it with one sentence and two links. There is no need to supply a photo, projects or other sites in a ring.

## Try it

Use Node 22.23.4 or a later supported release. Run `npm ci`, then `npm run dev`. For a static build run `npm run check`, `npm run build` and `npm run preview`. Host the entire generated dist folder. The local fonts and artwork travel with it.

## Make the card yours

Replace the record in **src/profile.ts**. Replace the entire links array with your destinations. Label a shared topic or public list as such. Use a direct profile link for your own GitHub account and remove any example email or site button you do not use.

```ts
import type { Owner } from "./owner";
export const profile: Owner = {
  name: "Sam Guo",
  introduction: "I make small maps of places I can walk to.",
  links: [
    { label: "GitHub", href: "https://github.com/your-account" },
    { label: "OpenStreetMap", href: "https://www.openstreetmap.org/" },
  ],
};
```

Add destinations to links in display order. Each entry needs descriptive text and an absolute HTTP or HTTPS address. To link an additional local page, put a file such as notes.astro in src/pages and add its full public URL. Add `email` only if you want a public mail link. Set `language` for the document and optionally `breakAfter` to choose a word boundary in a longer name. The stamp follows the first and last initials. You can type Korean or other scripts using your local system fonts.

## Offer a site button

Add `linkBack` with a public `url` and an optional short `label`. Enter the final public home address including any deployment subfolder. Use your own domain. The reserved .example URLs in the demonstration do not resolve. Set SITE_URL at build time to override the address when moving domains. If you serve at a subpath also set ASTRO_BASE to its path, for instance /people/sam/. Check that the URL ends with that same path.

Without linkBack there is no disclosure or button file. With it, the build emits button.svg and the home page offers selectable markup for a link with or without the graphic. The graphic is 88 by 31 pixels and uses a built-in drawing. The accessible name comes from the full name in your profile. To avoid third-party requests, visitors can save the SVG on their own host and change only the img src. The copy control needs a secure context and clipboard permission. When blocked it selects the field for manual copying. Links, disclosure, download and text selection work without JavaScript.

## Samples and checks

P4_OWNER=1 is the main record. P4_OWNER=2 uses the minimal Korean student card. P4_OWNER=3 uses a long name and three destinations. See src/examples.ts. These are build-time options, with no runtime account or external service. Verify a replacement by checking the postmark, link host, page title and button alt text. Test the full-sized button on a separate page before sharing. Art and font licenses are listed in ARTWORK.md.
