# Bench Check · 30

Give participants preparation instructions for the equipment they can actually bring. Trainers can publish a complete handout, a link for managed devices and an immediate route to help without running a registration service. Choose this when the same class calls for different checks on different machines or kits. A short note is enough if everyone just needs one file.

Oxbow Sound School, its host and venue are fictional. Checking a box records a participant’s own observation in this tab. This site cannot inspect hardware, verify attendance, reserve equipment, collect submissions or synchronize progress.

## Start on Windows, macOS or Linux

Use Node.js 24 LTS and npm. From the extracted folder run the following.

```powershell
npm ci
npm run dev
```

Open the URL Astro prints. Stop the process with Ctrl+C. After editing run the following commands.

```powershell
npm run check
npm run build
npm run preview
```

## Replace the workshop

1. Edit [profile.ts](src/data/profile.ts). Set your organization, page description and language. Use an optional `email` for the contact link. The sample sets `noindex` while `demo` is true. Remove `demo` after replacing the fictional content if the workshop should be indexed. Choose a `palette` of `marine`, `forest` or `slate`, and a `motif` of `signal`, `grid` or `none`. No photos are required. The waveform is an illustration.
2. Replace the array in [workshops.ts](src/data/workshops.ts). Supply a date, hours with a time zone, venue, a short goal, instructor or help desk, directions for late arrivals and at least one equipment path. `checked` is an optional manual review date. Use public information only.
3. Give each check a short action, a test the participant can observe and a fallback. An optional `link` takes a label and HTTPS URL. Supply a task ID in the equipment path only when the test applies. Use an optional `exempt` sentence to explain what can be skipped. Set `blocked: true` and `tasks: []` for unsupported equipment. A blocked route always provides an alternative.
4. Give each new task its own identifier. **Reuse an ID only when the same observation remains valid after switching equipment.** The headphone packing check can carry over. A recorder’s battery and a phone’s battery have separate IDs. Optional tasks never increase the required tally. Changing class or reloading clears the in-memory record.
5. Add paths for different equipment. Available optional icons are `recorder`, `phone`, `locked`, `laptop`, `bag`, `case` and `other`. Omit the icon for a neutral symbol. A single path hides the picker. Add another workshop to the array for a class index. The web page uses stable IDs rather than class names in links. Keep IDs lowercase, starting with a letter and using letters, numbers or hyphens.

Here is a complete minimal replacement for `src/data/workshops.ts`.

```ts
import type { Workshop } from "./types";

export const workshops: Workshop[] = [{
  id: "paper", title: "Fold a pocket atlas", date: "3 April 2027",
  hours: "14:00 BST", venue: "Library print room",
  summary: "Bring a printout of a map you own.",
  host: "Library desk", help: "Collect a spare print from the desk.",
  paths: [{
    id: "print", name: "Your printout", route: "Bring one loose sheet.",
    tasks: ["size"], alternative: "Use a library copy if yours is bound.",
  }],
  checks: {
    size: {
      title: "Measure the short edge", instruction: "Lay the print on a ruler.",
      expect: "A short edge of at least 20 cm.",
      fallback: "Choose a larger sheet at the desk.",
    },
  },
}];
```

## Share and verify

Try `#class.river`, `#kit.river.managed`, `#check.river.recorder.take` and `#help.river`. The chain links beside tasks use the exact check address. Native links and a grouped handout remain usable with scripts disabled. Print one route from the active page. Without scripts, use the browser’s Print command for all routes. Test a switch after completing a list, open the urgent help link, inspect Print Preview and check contact details before publishing each cohort.

## Deploy and extend

Upload the contents of `dist/` to a static host. For a nested URL set the same base for build and preview. In PowerShell use `$env:ASTRO_BASE = '/class/'` before both commands. Use `Remove-Item Env:ASTRO_BASE` to return to the root. A fresh visit needs connectivity unless a local file has been provided. Print in advance where a connection is uncertain.

Edit typed records for additional classes and handouts. Localize the English interface in [index.astro](src/pages/index.astro) and [board.ts](src/board.ts) if necessary. Saving to accounts, diagnostics, bookings or inventory checks needs additional development.

The original graphics, copy and code use the [MIT license](LICENSE). Oswald and Work Sans are local WOFF2 fonts in `src/fonts`, redistributed under the SIL Open Font License 1.1. Keep [Oswald’s notice](public/assets/display-OFL.txt) and [Work Sans’s notice](public/assets/text-OFL.txt). No external font, icon service or API is needed.
