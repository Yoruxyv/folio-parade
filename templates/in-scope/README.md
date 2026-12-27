# In Scope

A static Astro site for a studio that can name the work it offers. Fold & Field, its contact and the Ink Shed project are fictional. Replace them before use. The page prepares a discussion draft. It sends no enquiry, calculates no price and grants no approval.

## Install and publish

Use Node.js 22.23.4 or newer compatible LTS with npm. Open the extracted project directory and run the following.

```sh
npm ci
npm run check
npm run dev
```

After editing, run `npm run build`, then `npm run preview`. Upload the contents of `dist/` to a static host. The default path is the site root. For a subdirectory, set `ASTRO_BASE=/studio/` before the build. In Windows PowerShell use `$env:ASTRO_BASE='/studio/'; npm run build`. This is a single index page with local fonts, native links and no hosted backend.

## Your first brief

1. Replace the name, short description and public email in `src/data/profile.ts`. Omit `work` to remove both the case and navigation link. If kept, supply a real project, an outcome and the story behind it. The steps array and an existing HTTPS link in href are optional. Omit `notes` to remove the local free-text field.
2. Edit `src/data/offers.ts`. Keep the first entry as the default or replace the array with a single offer. The selector disappears with one. Start with the small example below.
3. Use a unique lowercase id per offer. Use lowercase letters, digits and hyphens. Keep IDs for choices unique within their own group and ensure combinations of offer and request IDs are unique across the page. Write obligations in full. Review the exclusions and revision wording together before a new build.
4. Add a `question` for one standing issue such as a launch date. Add `extras` for unapproved requests, each with its own id, name and question. The discussion margin appears when there is a standing question, available extras or a client note. Selected extras appear under Optional requests with the approval reminder in the paper, printout and copied text. Keep the relevant exclusions in the base service even if a buyer requests an exception. There is no conditional pricing or dependency engine. Separate incompatible commitments into distinct offers.
5. If useful, add `input` with a label and choices using the first example. Each choice has an id, short name and full response under You supply. Put an undecided choice first when appropriate. The first is the default and the script-free wording. Add complete services by duplicating an entry, using a new id and replacing all of its terms.

```ts
export const offers: Offer[] = [{
  id: 'cafe',
  name: 'Bilingual café page',
  included: ['One responsive page with a menu in two languages.'],
  excluded: ['Translation, photography and later menu changes.'],
  client: ['Final approved menus in both languages and one photograph.'],
  revisions: 'One round of corrections before publication.',
}]
```

## How it works

Visitors can email the studio at any time. Choosing services keeps separate requests and notes for each one on this page. Reset all choices clears all services and notes. The page does not save to local storage or put notes in links. Browsers may preserve form values on navigation. Avoid sensitive material. Print and copy include the active notes. The email link opens a blank message addressed to the studio. Only the visitor can choose to paste and send.

Each term is rendered once in the active paper in `src/components/Brief.astro`. Copy reads its visible data-line elements in order. Print styles hide everything outside the selected page, including editing links, and use solid black text. If adding a term to the paper, mark its individual text element with data-line. Avoid nested data-line elements. For translations, check labels in `src/pages/index.astro`, `src/components/Brief.astro` and messages in `src/brief.ts`. Adapt document language and type coverage as needed.

Without JavaScript all offers remain readable and printable with default input wording. Manual copying remains available. With scripts the copy button uses the browser clipboard when permitted and presents a selectable text field if access fails. Print opens the browser dialog. Hosts that embed the site in a sandbox may restrict these actions. Use a standalone tab if needed.

## Check before sharing

Start with an empty brief. Select a blog, remove it and select it again. Verify one question about responsibility, the original exclusions and the same revision limit in both the copied text and print preview. Try a long note, then change services and confirm that it stays with its original offer. Check a narrow viewport, keyboard navigation, the email address and the script-free base offers. Repeat after changing services or terms.

## Visual edits and licensing

Change the ink, paper, desk and pen colours in `src/styles/studio.css`. The wordmark symbol in `src/pages/index.astro` and `public/favicon.svg` can be replaced together. The project and original graphics use the included MIT license. Bundled Young Serif, DM Sans and Caveat come with SIL Open Font License notices in `public/assets/`. Keep those notices with the fonts.
