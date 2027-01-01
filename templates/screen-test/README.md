# Screen Test · 27

A standalone portfolio for iOS, Android, Flutter and React Native engineers. Show one interaction, the part you owned and what changed. A single screenshot works. A text-only case works too.

Mira Venn, Fellray and Ember Lake are fictional. The screens are illustrations of a mobile product. The website lets visitors explore its flow, inspect the captures and read the engineering notes. It does not run an app or calculate real sun positions.

## Who it works for

Choose this for a recruiter, a prospective client or a release write-up when the best explanation is a short journey through a real interface. It works for individual developers and small studios. Start with a name, role, bio, a feature, a description of the user action and a specific contribution. Add one approved screen or write the outcome in words. No landscape illustration, app listing, email address or logo is required.

The starter handles step links, back navigation, mixed screen shapes, full-resolution inspection, keyboard controls, notes and reduced motion together. That saves implementing those details for each project. A runnable product tour, synchronized video, separate searchable case-study pages, translation or an authenticated gallery needs development. If the main goal is to browse dozens of unrelated projects at once, use a gallery instead.

## Run locally

Use Node.js 24 LTS and npm. The package requires Node.js 22.23.4 or newer. From this folder in PowerShell or a terminal, run these commands.

```powershell
npm ci
npm run dev
```

Open the local address Astro prints. Stop the foreground server with Ctrl+C. Run the checks and inspect the production version after edits.

```powershell
npm run check
npm run build
npm run preview
```

## Make the first case yours

1. In [profile.ts](src/data/profile.ts), replace the name, role, page language and bio. Remove `example: true` for real work. Add your own `email` to display a mail link in About. Omit it to hide the mail link. For a portfolio or team site add `website: { label: "Studio website", url: "https://example.org/" }` with your own HTTPS destination. Set `creditLabel: "Our part"` for a team. For the header and browser icon, replace the imported logo with a local square SVG or PNG. Removing both the `logo` field and its import displays the initials of the first two words of your name in the header. A one-word name gives one letter.
2. In [apps.ts](src/data/apps.ts), replace the example records and imports. Keep one app, one feature and one step to start. Use `scope` to credit collaborators. Write one visible change in `action` and one personal engineering decision in `contribution`. Project notes shows the complete sequence at once.
3. Put an approved PNG, JPEG, WebP or AVIF in `src/screens/` and import it at the top of the file. Write `alt` as a description of what a reviewer needs to learn. Leave `round` off to preserve every edge. The optional rounded mask is intended for full-bleed phone captures with empty corners. Opening the image always reveals the original.
4. Delete the example `scene` properties and their imports. Keep the file import for any logo you still use. A quiet backdrop takes its colour from the app’s `accent`. Use one accent across the feature so the change on screen stays easy to spot. No art tools or motion code are required. Clean up unused files in `src/screens/` and remove `src/artwork/` if you do not want the editable demo source.
5. Run the checks and follow a copied step address in a fresh tab. Open About and Project notes. Verify the browser title, example label, links, screenshot permissions and team attribution.

A complete replacement for `src/data/apps.ts` can be as short as this example. Supply your own file at the imported path.

```ts
import type { App } from "./types";
import scan from "../screens/scan.png";

export const apps: App[] = [{
  id: "receiving", name: "Receiving", platform: "Android",
  summary: "Check a delivery against its manifest.",
  scope: "I wrote the scan handler. The warehouse team defined the checks.",
  features: [{
    id: "count", title: "Count cartons", steps: [{
      id: "repeat", title: "Ignore duplicate scans",
      action: "Reading the same label twice leaves the count unchanged.",
      contribution: "I made the shipment and label pair unique in local storage.",
      capture: { file: scan, alt: "Carton 38 already counted. Total remains 18." },
    }],
  }],
}];
```

## Publish a text-only case

All text, including Project notes, metadata and names in step addresses, is public. Get permission for the words you use. Remove identifying details from the source. The static site provides no sign-in or access controls.

In the example above, remove the `scan` import and the `capture` field. Replace it with an optional `result` such as `result: "The second scan leaves the count unchanged."` and adjust the action to avoid repetition. The step explains your contribution directly. For a single step or a text-only feature, the page also shows `scope` beside the project summary. Use it to credit the team.

When imagery must be withheld, set `status: "confidential"` on the app. The page explains that the text is public and images are withheld. The build rejects captures, scenes and store listings on that app. Delete the media and its imports, check the files in `dist/` and remove obsolete uploads from the host. Never rely on this flag to hide files placed in a public directory.

## Add and share work

- Duplicate a step for another state and give it a stable lowercase ID beginning with a letter. The sequence length drives the numbering, previous/next links, notes and restart control. Use only ASCII letters, digits and hyphens. The example above opens at `#receiving-count-repeat`. The build rejects duplicate IDs and ambiguous combined addresses. Reordering records preserves explicit links. Changing IDs breaks old links.
- Add another feature or app for a Work menu. The first feature opens by default. One step hides the navigation. Add an HTTPS listing as `store: { label: "View listing", url: "…" }` only when a real listing exists. It appears in Project notes.
- For retired work, set `status: "retired"`, explain availability in `scope` and remove the store link.
- Set `accent` to a light six-digit hex colour, such as `#b8ea98`. Check text and control contrast if you change it. A custom landscape can be imported as `scene`. This decorative image can crop as the viewport changes. Keep meaningful content in the capture and the caption.
- Check [types.ts](src/data/types.ts) for all fields. [portfolio.ts](src/data/portfolio.ts) validates the collection. Change layout, type and motion in `src/styles/`. The single interaction controller is [walkthrough.ts](src/scripts/walkthrough.ts). No external API, build-time content service or browser tracker is required.

## Interaction and limits

Select a numbered step or use the arrows. Keyboard users can Tab to the controls and use Left or Right. The final forward control restarts the sequence. Browser Back and Forward restore the selected state. Open a capture for a fitted view, select it again for original pixels, then press Escape or the close button. Reduced motion switches directly. Without JavaScript the ordered figures, captions and original-image links remain available.

Never upload a failed build. Astro can write imported images before rejecting a confidential entry. Remove disallowed imports and files, then build again into a fresh directory and inspect its contents. Only distribute a successful build.

This is one static document with fragment links. Projects share page-level metadata and the social preview. A single app appears in the page title. Multiple apps share the developer’s name and role in the title so a direct link never names the wrong app. Native popovers require a modern browser. The interface labels are English. Changing `lang` alone does not translate them. Keep each sequence short, since the active feature loads its captures together. A missing imported file fails the build. A failed deployed image shows its text description with JavaScript enabled. Resize exports before adding them and remove private details, hidden metadata and real personal data from screenshots.

## Deploy

Upload the contents of `dist/` to a static host. Serve the site over HTTP or HTTPS. For a subdirectory, use the same path for building and previewing. This PowerShell example serves under `/portfolio/`.

```powershell
$env:ASTRO_BASE = '/portfolio/'
npm run build
npm run preview
```

Clear that setting with `Remove-Item Env:ASTRO_BASE` when returning to the domain root. No server rewrite rules are required.

See [ASSETS.md](src/ASSETS.md) for editable screen sources, licences and export instructions. Keep [LICENSE](LICENSE) and both font notices when redistributing the starter.

Set website in src/data/profile.ts to link the byline to your portfolio. With only email configured the name opens a draft email. With neither it remains plain text. For a text tour omit capture and scene together and give each step a concrete result.
