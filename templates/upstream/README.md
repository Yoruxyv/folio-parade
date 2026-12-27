# Upstream · 21

A printable open source portfolio for a reviewer, translator, reporter or patch author. One contribution can carry the whole site. The signature correction is optional. The first example gives the menu change to its author and the suggestion to its reviewer. A separate maintainer merged it. The other examples demonstrate language review alone and a patch with independent release evidence.

Mara Bell, all projects, people and source records are fictional. The example links lead to a local register so the portfolio works offline. A real public portfolio requires an HTTPS evidence link for each dated event. No credentials, sync or private repository access are involved.

## Run and check

Use Node.js 24 LTS and npm. The starter minimum is 22.23.4. From the extracted root in PowerShell or a shell, run the following.

```powershell
npm ci
npm run dev
```

Open the local address Astro prints. Stop the server with Ctrl+C. After editing, run the production checks.

```powershell
npm run check
npm run build
npm run preview
```

## Make it yours

1. Replace the name and bio in [profile.ts](src/data/profile.ts). For real work remove `example: true`. Add an optional `website` with `title` and full HTTPS `url`. The optional `unlinked` field is plain public text without a decision or date. Use only approved summaries. Everything in this site is public, including collapsed content.
2. Edit [contributions.ts](src/data/contributions.ts). Replace the example entries with one account first. Use the repository’s public name, your precise role, a lead sentence in `title` and a first-person explanation in `part`. Credit collaborators by name. For a reviewer, identify who actually wrote the change. Keep `by` consistent with the profile name for your own contributions.
3. Add one event with a date, participant, concise account and direct permanent URL. A source title should identify the exact record. Verify the actual URL and permissions manually. The build checks format and structure only. Link to the individual review comment, commit or release note when possible.
4. Optionally add `correction: { from: 'Delete', to: 'Archive', suffix: 'draft' }`. Use the exact words and describe them in the events. Short edits use a manuscript mark. Longer phrases or a shared `prefix` automatically render as two lines of text. Omitting the object gives the lead sentence more space. No screenshot or artwork is needed.
5. Duplicate entries to extend the index. The first receives the largest treatment. Keep contribution and event IDs short, stable and unique, starting with a lowercase letter and using lowercase letters, numbers or hyphens. Link to `#archive` or the corresponding ID. The circled number is a permalink. Reordering entries preserves these addresses.

For a one-event example, replace the exported array with a record like this and supply your actual URL and name. The example.org address is only a placeholder.

```ts
export const contributions: Contribution[] = [{
  id: 'narration', repository: 'Fieldbook / Reader', role: 'Accessibility reviewer',
  title: 'Name the chapter in the audio controls.',
  part: 'I tested two open chapters and reported the identical labels to the patch author.',
  events: [{
    id: 'labels', step: 'Review', by: 'Your name', date: '2026-04-12',
    source: 'Review #51', url: 'https://example.org/reviews/51',
    text: 'Both buttons announce Play. Please include the chapter name in the accessible label.',
  }],
}];
```

## Evidence and maintenance

- Keep events in chronological order using YYYY-MM-DD dates. Use `Report` for a reporter, `Proposal` and `Revision` for an author, `Review` for a reviewer, `Merge` for a maintainer and `Release` for a publisher. Add only documented steps. A single event shows its note beside your account. Write what you did in `part` and the specific observation or decision in `text`. With multiple events, open the discussion to check the sequence.
- A review establishes a review only. A merge without a release record shows Release unconfirmed. A release needs a prior merge and a separate dated source. Removing a merge with its release still present fails validation. For a patch without a merge record, omit both. State any uncertainty plainly in your text.
- One contribution represents one decision and at most one release. Split unrelated patches. For another event type extend [contributions.ts](src/data/contributions.ts) and the labels and ordering logic in [records.ts](src/data/records.ts). The model fits projects where a maintainer merges a change before release. It does not infer adoption, track private work or refresh links.
- Recheck moved sources, names, time order, print output and release attribution after edits. Open a direct fragment on a phone. Use Tab and Enter on the review disclosure, follow a source and test Back. No JavaScript is needed to read the record. Print expands exchanges and restores them afterwards. Use the browser print command with scripts off and expand discussions manually for older browsers. Each contribution starts on a new sheet. Lengthy records and URLs can need additional pages.
- The language is English. Edit page and interface copy in [index.astro](src/pages/index.astro), the date locale in [records.ts](src/data/records.ts) and [Correction.astro](src/components/Correction.astro) for translation. Change colours in [manuscript.css](src/styles/manuscript.css). Replace [mark.svg](public/assets/mark.svg) for the masthead and favicon.

## Publish

Upload the contents of `dist/` to a static HTTPS host. All contribution fragments share the homepage metadata. For a subdirectory set the matching base before building and previewing. PowerShell example follows.

```powershell
$env:ASTRO_BASE = '/work/'
npm run build
npm run preview
```

Clear it using `Remove-Item Env:ASTRO_BASE`. Keep the MIT [license](LICENSE) and the SIL Open Font licenses for [Newsreader](public/assets/newsreader-OFL.txt), [Caveat](public/assets/caveat-OFL.txt) and [DM Sans](public/assets/dm-sans-OFL.txt). The ink strokes are original inline vectors.
