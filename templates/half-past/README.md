# Half Past

Turn a morning bakery into an evening kitchen. Each branch has its own menu, hours, prices and printable page. The sample business and contact are fictional.

Use Node.js 24 LTS. Extract this starter, open the folder with `package.json`, then run the following commands.

```sh
npm ci
npm run check
npm run dev
```

Open the local address printed by Astro. Set the name, public email, short description and HTML language tag in `src/data/profile.ts`. Leave `demo` on until all sample information has been replaced. Replace unused media in `public/assets/` and remove unneeded files before shipping. The examples use Latin subsets. Supply fonts with suitable coverage and licences for your languages.

## Menu language

Set `lang` to `"id"` or `"id-ID"` in `src/data/profile.ts` for Indonesian. Edit `src/data/labels.ts` for the navigation, accessible labels, directions, print button and printed footer. For another language, set its HTML language tag and translate the English defaults there. The `branch` function places the location name inside your phrase.

Translate the actual dishes, service names, greetings, hours, address and order link in `src/data/menus.ts`. Set each branch’s `locale` and `currency` separately. For Solo, `locale: "id-ID"` with `currency: "IDR"` displays `price: 17000` as Rp 17.000. Switch services, open a second branch and check the date, prices and opening hours in print preview.

## Edit the menu

In `src/data/menus.ts` keep the interfaces and replace the sample records from `const morning` onward. A minimal café can use one all-day service.

```ts
export const menus: Branch[] = [{
  id: "medan", title: "Medan", address: "Jalan Multatuli, Medan",
  opening: "Tue – Sun · 08.00 – 17.00", currency: "IDR", locale: "id-ID",
  services: [{
    id: "day", label: "All day", tone: "day", hours: "08.00 – 17.00",
    reviewed: "2026-12-18",
    sections: [{ title: "Coffee", dishes: [{ title: "Kopi susu", price: 22000 }] }]
  }]
}];
```

- Use lowercase letters, digits and internal hyphens for IDs. The public link is `/medan/day/`. The chooser keeps a matching service ID across branches and otherwise offers the first service with its own hours.
- Set a currency code and locale per branch. Enter numbers in major units. For a nonnumeric price use explicit text such as “Market price”. Add `detail` for ingredients. Check allergens and prices independently.
- Use `tone` of `day` or `night`. The schedule is informational. No automatic availability is inferred. Keep `opening`, optional `exception` and each service’s `hours` accurate. Update `reviewed` in YYYY-MM-DD form.
- The seal uses the service’s optional `greeting`, for example `greeting: "Halo Medan"`. Review it when you change hours. Omit it for a neutral seal. Blank greetings and those longer than 14 characters in uppercase use stars. The `tone` setting controls the illustration and colours.
- Optional branch `directions` and service `destination` use HTTPS. For an external order page supply an object such as `{ label: "Order pickup", url: "https://your-site.example/pickup" }` with your verified address. Omit it when unavailable.
- A service `photo` has a local `file`, optional `small`, meaningful `alt` and a short `caption`. Pick centred food that survives a tall crop on desktop and a broad crop on phones. Omitting a photo typesets the first dish instead.
- Write times in the branch’s local time and include its zone when visitors may order from elsewhere. `locale` formats values. It does not convert opening times. Check overrides on shared services such as `...morning` before changing a dish or price for just one location.
- Have the branch lead open each service URL, test the email and order links and compare the printed address, hours and prices with the screen. Reprint or replace saved PDFs after changes.
- Switch quickly between services, then use Back. This starter prebuilds every menu and keeps the alternatives in inert templates, so it suits a short local menu.

## Build and check

Run `npm run check` again, then `npm run build` and `npm run preview`. Upload the contents of `dist/` to a static host that serves directory URLs. For a subfolder, set `ASTRO_BASE` to the path, such as `/studio/`, before building. Keep stable IDs when editing content so previously shared links continue to work. The first entry is the home page. All content is public, including data in links. There is no server, account, analytics, checkout or form processor.

## Assets and licences

- `public/assets/morning.webp` and `morning-small.webp` are resized WebP copies of the butter croissants by [Herry Wibisono (herryway)](https://commons.wikimedia.org/wiki/File:Croissants_au_beurre_%2818953292873%29.jpg). Used for breakfast.
- `public/assets/evening.webp` and `evening-small.webp` are resized WebP copies of the Margherita pizza by [Akahito Yamabe](https://commons.wikimedia.org/wiki/File:Margherita_pizza.jpg). Used for supper.
- Both specific Commons file records mark these works [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Copying, adapting and redistribution are permitted without required attribution. Credits are retained for provenance. This applies to the linked works only. Supply your own photographs or equally cleared replacements.
- `src/components/Seal.astro`, `Menu.astro` and `src/styles/cafe.css` contain the original seal, sign, awning and icons. Edit the name and service tone through the two data files. The original drawings and CSS use the included MIT licence.

Bundled fonts use the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). The files are unmodified Fontsource 6.0.0 Latin subsets, renamed locally. Redistribution with the site or starter is permitted with copyright and licence notices. Retain each matching text file. Do not sell a font by itself. Check reserved names before distributing changes. When substituting a font, replace its file and notice, check the supported ranges, then verify coverage and line breaks.

- `public/assets/fraunces.woff2` and `fraunces-OFL.txt` for sign and menu. [Fraunces](https://fontsource.org/fonts/fraunces) · Copyright 2018 The Fraunces Project Authors. Source `@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2`.
- `public/assets/sans.woff2` and `sans-OFL.txt` for interface and body text. [DM Sans](https://fontsource.org/fonts/dm-sans) · Copyright 2014 The DM Sans Project Authors. Source `@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2`.
