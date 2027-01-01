# Bitfield

**Software, systems and infrastructure engineers.** Explain a constraint, your technical decision and its outcome. Visitors can read the project list or explore the same work through an interactive model.

**Start with** one build, the stack, a problem and an observed outcome. No 3D files.

In the local Folio Parade gallery, open `/templates/bitfield/` for the demo or `/portfolios/bitfield/` for the guide and ZIP.

## Run locally

Use Node.js 24 LTS and npm. Run these commands inside this folder. You can copy the whole folder out of the collection first.

```sh
npm ci
npm run dev
```

## Make it yours

1. Edit [profile.ts](src/data/profile.ts). Set `lang` for the page language and replace the name, role, email, bio and remaining personal details. This also updates the page metadata. The header takes one initial from each word in your name. A name without spaces gives one letter.
2. Edit [projects.ts](src/data/projects.ts). Keep one build. Use one sentence for `summary`, an actual constraint for `problem` and how you checked the result for `outcome`. Delete the optional `example: "receipt-queue"` line when replacing Relaybox. That one example adds a local link failure and replay. The model still works without the simulation. Use `source` for the public code repository and `demo` for the running app. Paste complete HTTP or HTTPS addresses. Leave either string empty to hide its link. Clear `experience` with `[]` to hide the history and its menu item.
3. Remove unused example records. Keep at least one record. Expand the first build by keyboard. With a single project on a phone, the project precedes the model. Rotate while paused to check the still view.

You can do all three steps without touching an Astro component. Colors and typography are in `src/styles/main.css`. Keep fonts with their OFL notices. Replace sample work and any demo artwork with your own before using the portfolio professionally.

### A build without a simulation

For an import tool, replace the example array with a record like this. Describe what you actually tested and any limits on that evidence.

```ts
export const projects = [{
  title: "Stock import",
  stack: "Go · SQLite",
  year: "2026",
  summary: "Load a count after a shift offline.",
  problem: "An operator could import the same file twice and double the count.",
  outcome: "I stored the batch ID. A second import of my test file added no rows.",
  source: "",
  demo: "",
}];
```

If none of your projects have public links, you can remove the `source` and `demo` lines entirely. Run `npm run check` after editing the array.

For a text-only portfolio, set `showModel: false` in `src/data/profile.ts`. The first build opens with its constraint, outcome and links. The disclosures work without JavaScript. No model, inspection controls or replay appear.

With `showModel: true` (the default), the first ordinary build shows its constraint and outcome beside **Inspect**. Other builds keep both in the list. Editing the fields changes the text, links and model layers.

Relaybox’s power-cut result is fictional. **Cut link** and replay animate a fixed sequence (three acknowledgements, then receipts 04–06). Rotation and layer separation recalculate point positions. Neither the model nor the replay writes a queue to disk or measures throughput. In `outcome`, describe your own test input, procedure and observed result. Link the test if you can share it.

## Try the model

Expand any project in **Selected builds** to read its brief, constraint, outcome and links in place. The model is optional. The **Inspect** button names your first project and shows its summary. Put the work you want to lead with first in `projects.ts`. Choose **Inspect layers** in any expanded record to inspect that project instead. Select a ring or its label to separate the layers and read the brief, constraint and outcome. Drag horizontally or use the two rotation buttons. **Pause** stops automatic motion. The geometry is a reading aid and represents no measurements.

Full HTTP or HTTPS `source` and `demo` links appear both in the log and in the selected build. With scripts disabled the native disclosures still work. Only the starter project titled Relaybox with `example: "receipt-queue"` has the local receipt simulation. Remove this line when replacing it. No other project requires simulation code.

## Publish

Run `npm run check` after editing the TypeScript files in `src/data/`. Fix any reported errors, then run `npm run build` followed by `npm run preview`. Upload `dist/` to a static host. For a subdirectory, set the environment variable `ASTRO_BASE` to your path (e.g. `/portfolio/`) at build and preview time. The default is `/`.

The code is MIT licensed. See [LICENSE](LICENSE) for the scope and asset terms.
