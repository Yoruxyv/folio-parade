# Callout · 23

A travel area checker for a mobile trade. Share a particular job and district, publish route exceptions and let someone prepare a message before calling. The static directory, service choices and enquiry text all use the same coverage records. Quick Spoke, Havers Bay and the telephone number are fictional examples.

Choose this for a small operator with different boundaries for different jobs. A short public list is easier to maintain for identical routes. This site provides no dispatch, live availability, quotation, geolocation, delivery or booking service. It stores no customer data. An edited enquiry stays in the browser and resets on a new selection. Copy needs browser permission in a secure context. The draft stays selectable if permission is unavailable.

## Run locally

Use Node.js 24 LTS and npm. Minimum Node.js 22.23.4. Extract the complete folder, open a terminal or Windows PowerShell in it and run

```powershell
npm ci
npm run dev
```

Open the address Astro prints. Stop with Ctrl+C. Check and preview the production build after edits.

```powershell
npm run check
npm run build
npm run preview
```

## Replace the business

1. Edit [profile.ts](src/data/profile.ts). Keep a name, type of trade, town, public number and calling hours. Use digits with optional spaces and a country prefix for the phone. Replace the example number before going live. Remove `example` when all demonstration data is gone. Drop `wheel` to remove the cycle motif. A missing question defaults to “Service coverage”. Remove the optional note to omit it.
2. Edit [services.ts](src/data/services.ts). Start with one job. Keep IDs short and permanent, using lowercase letters, digits and hyphens. The first job opens with no assumed district. A service link like `#visit-puncture` lets customers choose their area before seeing an answer or drafting an enquiry. Optional icons suit bike repairs. Remove `icon` to use just lettering. The optional `detail` describes the task and `bring` asks for useful preparation.
3. Keep districts in one list. An alias is another name for that exact district. It appears in the same menu entry. The build rejects collisions across records after trimming, Unicode normalization and lowercasing. No fuzzy search or postcode guessing takes place. Use a distinct ID for each distinct destination.
4. Each service has its own rules keyed by district ID. Use `covered` for regular service, `ask` for a restriction or `outside` for a known exclusion. Give the reason and a sensible next step in `note`. An absent rule stays unlisted. Keep the final “Somewhere else” choice even with a single district so a visitor can explicitly check an unknown destination. A single service needs no service picker.
5. Rebuild, review every combination, test the call destination and check a permalink with scripting disabled. Confirm holidays and route changes with the owner. Rebuild whenever they change.

Minimal replacement for [services.ts](src/data/services.ts) below the interfaces

```ts
export const districts: District[] = [
  { id: "bay", name: "East Bay" },
];
export const services: Service[] = [{
  id: "tune", name: "Piano tuning",
  rules: {
    bay: { status: "ask", note: "Call first to confirm the Saturday ferry." },
  },
}];
```

## Extend

Copy a service record to add another job. Leave existing IDs in place. Add a district once, then add its rule to each applicable job. The build rejects misspelled district keys. A selected combination writes a fragment such as `#visit-puncture.quay` into the page address. Copy that address to share it. Without JavaScript it points at the matching row in the full directory. Fragments share one search result and document title. This design suits a short local catalogue. Build separate pages or search for a large territory.

Change the three paint colours in [sign.css](src/styles/sign.css). Keep text contrast and focus outlines visible. Replace [icon.svg](public/icon.svg) with a local square icon. The winged wheel fits two words of up to five letters each. Longer names use a stacked sign. For translation set `lang` in the profile, translate headings in [index.astro](src/pages/index.astro), messages in [routes.ts](src/data/routes.ts) and clipboard text in [check.ts](src/check.ts). Check word lengths, font coverage, stripe direction and right-to-left layout before publishing in another script. The defaults target English.

## Deployment and licence

Upload the contents of `dist` to static HTTPS hosting. For a subfolder build, set the base with leading and trailing slashes before building. In PowerShell use

```powershell
$env:ASTRO_BASE = "/repairs/"
npm run build
npm run preview
```

Check the address including the subfolder. Remove the variable with `Remove-Item Env:ASTRO_BASE` for root builds. Use an HTTP server for preview so module scripts load. No live services or remote assets are required.

Code, copy and original SVG artwork use [MIT](LICENSE). Local Bebas Neue and DM Sans are distributed under SIL OFL 1.1 with [Bebas Neue](public/assets/bebas-neue-OFL.txt) and [DM Sans](public/assets/dm-sans-OFL.txt) notices. Retain those notices when redistributing.
