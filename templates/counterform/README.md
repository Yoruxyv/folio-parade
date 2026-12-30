# Counterform

Set a visitor’s word on a street sign, menu and receipt. Try a different weight or bring one application closer. The sample business and contact are fictional.

Use Node.js 24 LTS. Extract this starter, open the folder with `package.json`, then run the following commands.

```sh
npm ci
npm run check
npm run dev
```

Open the local address printed by Astro. Set the name, public email, short description and HTML language tag in `src/data/profile.ts`. Leave `demo` on until all sample information has been replaced. Replace unused media in `public/assets/` and remove unneeded files before shipping. The examples use Latin subsets. Supply fonts with suitable coverage and licences for your languages.

## Edit the type study

Keep the interface in `src/data/families.ts`. A complete one-family edit can use the supplied static file.

```ts
export const families: Family[] = [{
  slug: "study", title: "Young Serif", font: "young-serif.woff2", sample: "Sari",
  weight: 400, designer: "Bastien Sozoo and the Young Serif Project Authors",
  about: "A student study of the curves in a four-letter name.",
  license: "SIL Open Font License 1.1", terms: "young-serif-OFL.txt",
  coverage: "Latin subset, regular only."
}];
```

- Each family has its own `/family/study/` style URL. Keep the slug lowercase and stable. A single family hides the picker.
- Copy your WOFF2 and optional local `terms` file into `public/assets/`. Check web embedding and redistribution separately. A commercial web licence may exclude sharing the font in a downloadable starter. Leave the file out of the package if redistribution is outside your licence. Update `designer`, `license`, `terms` and `coverage` together. The displayed credit alone cannot replace the bundled OFL copyright and licence notices.
- Leave `axis` out for a static face. A file with a real wght axis can use `axis: { min: 200, max: 800 }` with an initial `weight` in range. Read the actual range from the font. The slider follows your settings even if the file cannot render those weights. Only the weight axis is exposed. The supplied fonts cover a Latin subset. Missing scripts depend on system fonts.
- Use a short sample for the opening panel. Test a long word, a word with diacritics and a script outside the subset. Each untouched face opens with its own sample. Type a word, then choose another family in the same tab to compare all three applications. Reset restores that family’s sample, weight and street view. Clear the field to stop carrying a trial.
- Typing does not write to storage. Only when you choose another family does the browser briefly pass the edited word through this tab’s session storage. The next family removes it on arrival. An interrupted navigation can leave a pending word in the tab. If storage is blocked the destination opens with its own sample. Trial text never enters the URL, enquiry or a network request. Reloading the page starts a fresh proof.
- With scripts off, three printed examples remain visible. A failed font request exposes a fallback message when the browser supports the font loading API.

## Replace the example business

Edit `business` in `src/data/profile.ts`. Replace the two sides of the sign, tagline, place, menu heading, edition and subtitle. Put one street or city line in each entry of `receipt.address`. Replace the table reference, time, total label and closing message. The page language and interface labels are in `profile.lang` and `profile.text`. Set `business.locale` separately for the printed material.

Enter prices once in major currency units. With `locale: "id-ID"` and `currency: "IDR"`, one possible entry is `{ name: "Kopi susu gula aren", price: 24000, receipt: "Kopi susu" }`. A receipt label adds one line to the bill. Omit it for a menu-only item. Use `hideOnMenu: true` for a bill-only charge. The total follows the listed receipt items. The example supports a simple item sum without taxes or quantities.

At least one visible menu item and one receipt item are required. For a tidy print start with three to five dishes and a short address. Inspect the sign, menu and receipt at phone width after changing languages or fonts. Long lists make the paper taller. All edits use the two data files and your assets.

## Build and check

Run `npm run check` again, then `npm run build` and `npm run preview`. Upload the contents of `dist/` to a static host that serves directory URLs. For a subfolder, set `ASTRO_BASE` to the path, such as `/studio/`, before building. Keep stable IDs when editing content so previously shared links continue to work. The first entry is the home page. All content is public, including data in links. There is no server, account, analytics, checkout or form processor.

## Assets and licences

- `src/components/Applications.astro`, `Flower.astro`, `Proof.astro` and `src/styles/objects.css` hold the original printed layouts, mark, rosette, screws, paper edges and decorative barcode. These are MIT-licensed markup and styles. Edit the live specimen through `families.ts`. No raster assets are needed.

Bundled fonts use the [SIL Open Font License 1.1](https://openfontlicense.org/open-font-license-official-text/). The files are unmodified Fontsource 6.0.0 Latin subsets, renamed locally. Redistribution with the site or starter is permitted with copyright and licence notices. Retain each matching text file. Do not sell a font by itself. Check reserved names before distributing changes. When substituting a font, replace its file and notice, check the supported ranges, then verify coverage and line breaks.

- `public/assets/bricolage.woff2` and `bricolage-OFL.txt` for variable specimen. [Bricolage Grotesque](https://fontsource.org/fonts/bricolage-grotesque) · Copyright 2022 The Bricolage Grotesque Project Authors. Source `@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-standard-normal.woff2`.
- `public/assets/young-serif.woff2` and `young-serif-OFL.txt` for static specimen. [Young Serif](https://fontsource.org/fonts/young-serif) · Copyright 2023 The Young Serif Project Authors. Source `@fontsource/young-serif/files/young-serif-latin-400-normal.woff2`.
- `public/assets/sans.woff2` and `sans-OFL.txt` for interface and body text. [DM Sans](https://fontsource.org/fonts/dm-sans) · Copyright 2014 The DM Sans Project Authors. Source `@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2`.
- `public/assets/dm-mono.woff2` and `dm-mono-OFL.txt` for small printed information. [DM Mono](https://fontsource.org/fonts/dm-mono) · Copyright 2020 The DM Mono Project Authors. Source `@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2`.
