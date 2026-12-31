# Cutaway · 29

Use Cutaway to show how a converter, reporting tool or importer arrived at a result. Bring one public input, its recorded output and a short explanation tying each value to the original words. You get a working evidence viewer, links to individual results, keyboard navigation and a readable transcript even with JavaScript disabled.

Pipdocket and its produce orders are fictional. Everything here is prewritten. Visitors explore recorded examples only. This static site has no uploads, live processing or analytics. Keep that distinction clear even if the product you link to runs live.

## Try it locally

Use Node.js 24 LTS and npm. From the extracted starter folder run these commands.

```sh
npm ci
npm run dev
```

Open the local URL Astro prints. Select **Oranges** to see a correction and **Limes** to see an unresolved amount. Switch to **Café** and check the missing pickup time. Try Tab, Enter and browser Back.

## Replace the demo in two files

Edit [profile.ts](src/data/profile.ts). Replace the exported object with this one for a fictional audio tool. The name, headline and description also supply the page metadata.

```ts
export const profile: Profile = {
  name: "Cue ledger",
  description: "Trace a recorded mix sheet back to session notes.",
  headline: ["Session", "to mix."],
  intro: "Choose a track to check the engineer’s notes.",
  fictional: true,
  theme: "sea",
  illustration: "pages",
}
```

Keep the type imports in both files. In [samples.ts](src/data/samples.ts), replace the entire exported array with the following. Each `[[id|phrase]]` marks a specific occurrence in the input. Only the phrase reaches the transcript. The result’s `refs` select which phrases to highlight.

```ts
export const samples: Sample[] = [
  {
    id: "mix", name: "Rough mix",
    sources: [
      { id: "pass", label: "First pass",
        text: "Set keys to [[keys|−6 dB]] and drums to [[drums|−6 dB]]." },
      { id: "edit", label: "Revision",
        text: "Bring [[raise|keys up to −4 dB]]. [[bass|Bass in the intro?]]" },
    ],
    results: [
      { id: "piano", label: "Keys", value: "−4 dB", status: "corrected",
        refs: ["keys", "raise"], why: "The revision replaces the first level for keys." },
      { id: "kit", label: "Drums", value: "−6 dB", status: "supported",
        refs: ["drums"], why: "The second level applies to drums. The revision leaves it alone." },
      { id: "opening", label: "Bass", value: "Include?", status: "ambiguous",
        refs: ["bass"], why: "The engineer asks a question. Confirm the entrance." },
      { id: "voice", label: "Vocals", value: "Missing", status: "absent",
        refs: [], why: "Neither note gives a vocal level. Ask for one." },
    ],
  },
]
```

Open `#mix.kit` and check that only the **second** −6 dB is marked. Reverse the sources and move Drums to the top. The link still points to that exact mention. Open `#mix.piano` to compare the earlier level with its replacement.

| Status | What to supply |
| --- | --- |
| `supported` | One or more references. Explain any calculation, such as an addition. |
| `corrected` | At least two references, earlier evidence first and the replacement last. Earlier phrases get a dotted underline. Check that the solid highlight lands on the replacement and explain the change. |
| `ambiguous` | Cite the uncertain wording and use a question or review label as the value. |
| `absent` | Use `refs: []` and say how to confirm the missing fact. |

To add a scenario, copy one complete sample inside the array. Give it a new `id`, `name`, sources and results. The switcher and transcript update automatically. One scenario hides the switcher links. An empty array shows an unavailable message.

- Keep IDs stable. Use lowercase letters, digits and hyphens, starting with a letter. Fragment IDs must be unique across all sources in the same sample. Other samples may reuse them. Keep references in the order you want readers to see the evidence.
- For literal `[[` or `]]`, or to keep structured data, replace a source’s `text` with `parts: ["Set keys to ", { id: "keys", text: "−6 dB" }, " and drums to ", { id: "drums", text: "−6 dB" }, "."]`. Use one format per source.
- Keep marked phrases short. Long inputs show nearby context with ellipses. Choose **Read in context** to reach the exact phrase in the full text. Browser Back restores the result. A sample links to `#mix`, its transcript to `#transcript.mix` and a source to `#source.mix.pass`.
- Editing a quantity in a source changes the transcript and excerpts only. You supply `value`, `status` and `why` for each result. The page uses `refs` to highlight the marked words without parsing the order. For a correction, cite both the old and new phrases, then check the explanation against **Read in context**.
- Every example, including hidden text, ships in the HTML. Use cleared material and remove unused files. The build catches broken IDs. Check the values and reasoning yourself.

## Choose the artwork

No images are required. Choose a `theme` of `"grove"`, `"sea"` or `"orchid"`. Use `illustration: "citrus"` for the orange, `"pages"` for a stack of paper or `"rings"` for abstract artwork. Omitting the setting gives you rings.

For your own split illustration, drop a local PNG, JPG, WebP, AVIF or SVG into [src/images/](src/images/). Replace the illustration setting in the profile with this field, using your filename and description.

```ts
illustration: { file: "cover.webp", alt: "A silver reel of tape" },
```

A square image with a centered subject and clear edges works best. The two halves share one file and keep its proportions. Keep the lower-right corner clear for the desktop View source button. Put important information in the text too. A source can also include `image: { file: "notes.png", alt: "Mix sheet with revised keys level" }` alongside its text. Missing files fall back to rings for the opening or text alone for a source.

## Adapt and publish

For a real product, replace the fictional content, remove `fictional` and set an accurate `version` or omit it. Optional profile fields include `productUrl`, `email`, `guide` steps and `lang`. Individual sources also accept `lang`. See [types](src/data/types.ts). Translating interface labels takes edits to [the page](src/pages/index.astro) and [components](src/components/). Custom colors and layout live in [styles](src/styles/). A live processor or searchable archive needs a separate implementation. Use `productUrl` to link out.

```sh
npm run check
npm run build
npm run preview
```

Open the printed preview URL. Test direct links, a long source on a phone, repeated wording, keyboard controls and any product link. Upload the **contents** of `dist/` to your static host. For a subdirectory set `ASTRO_BASE` for both build and preview. For example, run `export ASTRO_BASE=/demo/` in a POSIX shell or `$env:ASTRO_BASE = "/demo/"` in PowerShell before the commands above. Visit `/demo/`. Reset the variable to `/` for a root build.

The original source, examples and artwork use the [MIT license](LICENSE). Keep both local fonts with their OFL notices in [public/assets/](public/assets/). See the [asset register](src/ASSETS.md).
