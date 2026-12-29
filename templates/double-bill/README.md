# Double Bill

Give a friend who loved one work a reason to try another. Two titles and one observation make a complete publication. The included authors, works, credits and commentary are fictional samples. They can be replaced without editing a layout or motion function.

## Start here

Use Node 24 LTS. Tested with 24.22.3. In this folder run `npm ci`, then `npm run dev`. Edit **src/profile.ts**. Run `npm run check`, `npm run build` and `npm run preview`. The deployable files live in **dist**. No server-side code, analytics, service keys or external font requests are required.

Try `P4_OWNER=2 npm run dev` for the reader or `P4_OWNER=3 npm run dev` for the one-pair example. In PowerShell, set `$env:P4_OWNER = "3"` before running npm. Clear with `Remove-Item Env:P4_OWNER` to return to the primary profile. See **src/examples.ts** for both alternative profiles and **src/schema.ts** for the typed fields.

## Publish one observation

Start by replacing the profile with something small. This example uses invented titles. Write your own reason for the pairing. Remove the sample flag only after you have replaced the demonstration material.

```ts
import type { Programme } from './schema'

export const profile: Programme = {
  title: 'After the Credits',
  author: 'Sam',
  sample: true,
  works: [
    { id: 'tide', medium: 'Novel', title: 'The Low Tide Table', verb: 'Read' },
    { id: 'tape', medium: 'Album', title: 'Glass Beach', verb: 'Listen' }
  ],
  pairs: [{
    slug: 'sand',
    from: 'tide', to: 'tape',
    reason: 'The whole last chapter takes place between two waves. The opening track fits inside that gap.'
  }]
}
```

1. **Keep the identifiers.** Use short lowercase IDs and URL slugs with digits or hyphens. They must be unique in their respective lists. Edit the visible titles anytime. Add a work once, then use its ID in any number of pairs. The first pair appears on the home page. Its permanent link is also available under `pairs/sand/`. Keep the slug when reordering. Renamed public URLs need redirects on your host.
2. **Offer another way in.** Set `reverse` to a second sentence written for the person who knows the other work. Use `reverse: true` only when the same sentence makes sense in both directions. Omit the field for a one-way recommendation. The “Reverse pair · Try …” link names the work that will be suggested after the change. Check each direction from its own link. The reason, synopsis, destination and share address should all describe that direction. A reversible pair gets a second HTML page at `pairs/sand/reverse/`. The plain link works with scripts off. A browser with scripts changes the picture in place and restores the chosen direction with Back.
3. **Send the reader somewhere.** Each work can have a short `about`, creator, length and a public `link` such as `{label: 'Listen at the label', url: 'https://example.org/replace-this'}`. Replace that address with the actual destination. Supplying both keeps a small on-page note beside the outbound action. Without either, the destination is identified by name. No invented links or automatic ratings are added. Set an optional author `bio` and HTTPS `contact`.
4. **Tell only as much as you want.** Optional `spoiler: {label: 'The ending', text: '…'}` lives inside a closed native disclosure. The text is public in the HTML. Keep spoilers out of the visible reason, titles and share metadata. Any media labels and short verbs work. Add `lang` on an individual work for pronunciation, and set `language` on the publication for its principal language. This edition has an English interface. Translate the small set of interface strings in Page.astro and interactions.ts for a different UI language.
5. **Let the list grow.** One pair omits the archive. Multiple pairs produce an ordered index. Use `archive: false` for direct links only. At five or more entries the index also offers a local title and medium search. With scripting disabled the full list remains available. Share copies the selected permanent URL, with a selectable fallback where clipboard access is unavailable.
6. **Set a public home.** If you know the public URL, set `home` to the full HTTPS directory with the final slash. This generates canonical links and a fixed origin for sharing. The return view is canonicalized to its forward address but retains its own share URL and observation. Otherwise the current site address is used. Set `ASTRO_BASE=/my/bills/` when building for a subdirectory. Match the path in home. Test direct loading of both directions on a static server. The hosted example is excluded from indexing while sample is true.

## Add a second issue

Add any new titles to `works` and append another object to `pairs` with a new slug, two work IDs and a reason. Reuse an existing work ID if it belongs in both issues. No new artwork is needed. To lead with the newest suggestion, move its pair to the front. Share the permanent pair links so earlier recommendations still open correctly after reordering.

## Pictures and typography

Leave out `motif` for a geometric paper rosette (`'fold'`). This works for any media and requires no image files. The record and folded paper appear only when you set `motif: 'echo'`, for example when recommending an album. Use `'sky'` for the kite and whale or `'garden'` for the flower and moth. All are editable in **src/art**. Choose `face: 'bold'`, `'book'` or `'italic'` per title. Headings wrap in ordinary text. Check very long unbroken names at 320 px and with browser zoom.

For a custom photo add a public PNG, JPEG, AVIF or WebP in **src/art**. Give the pair `picture: {file: 'harbor.jpg', alt: 'Kites over the harbour wall', credit: 'Photo by Sam'}`. A centered subject with a little space around it works best. A missing local name fails the build. If the served image is lost, lettering and the sun remain. Everything in this folder may ship with your site. Keep unlicensed or private originals out of the project. Recheck colors and contrast after changing the palette in **src/style.css**.

## Rights

The [MIT license](LICENSE) covers the original template, fictional sample copy and original drawings to the extent of the contributors’ rights. Newsreader, DM Sans and Archivo Black are local OFL fonts. Preserve the notices in **public/fonts**. See **ARTWORK.md** for the full register. No film stills, book covers, game screens or soundtrack are included. Credit and license your own linked or uploaded material separately.

