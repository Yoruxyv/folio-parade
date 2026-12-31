# Aftertalk

A static Astro programme for a recurring event. The sample Bandung meetup, participants, venues, talk materials and mailbox are fictional. No external account is needed.

## Run and publish

Use Node.js 22.23.4 or newer compatible LTS and npm. From the extracted project directory run these commands.

```sh
npm ci
npm run check
npm run dev
```

After editing, use `npm run build`, then `npm run preview`. Publish the contents of `dist/` to any static host. The site defaults to the domain root. To publish below a folder set `ASTRO_BASE=/meetup/` before building. In PowerShell use `$env:ASTRO_BASE='/meetup/'; npm run build`. Serve .ics files as text/calendar and .txt as UTF-8 plain text. Keep the page path unchanged when updating. All sessions are in one index with native fragments. Point links at that page, never at individual generated HTML routes.

## Make it yours

1. Set the name, short description, public email, date formatting locale and a unique domain you control in `src/data/profile.ts`. Set the domain before first publication and keep it stable. UI labels are English. Edit those in `src/pages/index.astro` and `src/switch.ts` for another language. Check font coverage for your scripts.
2. Replace the array in `src/data/events.ts`. The first edition is the default. Duplicate an entry to add a new edition. Keep published edition and session IDs forever, even after a name, date, speaker or status change. Use lowercase ASCII letters, numbers and hyphens. The talk slug has the form `#edition-overnight.midnight`. Use the linked title or Copy link to share. In a file or offline preview only the fragment is portable.
3. Use a unique id, display number, title, venue or online instructions, IANA zone and explicit status for each edition. Include at least one session with id, title, speaker, start and end. Supply local timestamps down to seconds with offsets, even for UTC (+00:00). Include the actual next date for a talk crossing midnight. List sessions in order on one track. Build checks cover offsets, duplicate IDs and invalid ranges. Keep the venue clock authoritative. The time selector changes only session rows using the reader’s device zone or UTC.
4. The fields note, directions, registration, abstract and resources can be omitted. Use a venue note to explain attendance or a schedule change. For optional external registration set `registration` to an object with `url` (HTTPS) and `closes` (local timestamp with offset). The URL is suppressed on expired builds and outside upcoming editions. The visible deadline survives without scripts. This is a dated link, never a seat count.
5. Store plain text handouts in `src/handouts/` and use `assets/filename.txt` as the resource link. Only exact references on completed talks publish them. Remove old handouts from the source before sharing your starter. Keep filenames unique across both directories. Add other local materials to `public/assets/` with simple unique filenames. In a completed session set `resources: [{kind: 'Slides', href: 'assets/deck.pdf'}]` or use a full HTTPS link. Local links download. Remote resources need a connection. Include only material you have permission to publish. Missing resources need no placeholders.
6. Adjust colours at the start of `src/styles/programme.css`. Replace `public/favicon.svg` and the inline header symbol if desired. The date and echo drawing need no separate poster file.

## Editorial calendar

Name a person to review the entry at registration close, event day and immediately afterward. Publish by rebuilding and replacing the deployed directory, including removal of obsolete calendar files. Use upcoming to offer individual UTC calendar files. Use postponed or cancelled with a clear explanation and keep the announced times. When rescheduled, update times on the same IDs. Use completed to replace attendance actions with materials and add further links as clearance arrives. Check a saved talk address after every release.

One edition uses the full programme width. Add a second to reveal the edition index. Once an edition is completed, the Archive link leads to that index. Each completed edition lists the kinds of materials actually available, taken from the sessions’ `resources`. Keep the labels short, for example `Slides` or `Transcript`.

Time and status are owner-maintained. A static build cannot learn cancellations or remove stale data without an update. Scripts recheck registration deadlines, but an older script-free copy can retain an expired link. Imported calendar snapshots cannot update themselves. Notify attendees independently about changes. A single-track schedule is assumed. If the archive becomes large, split editions into static pages and preserve redirects for existing fragments through the original index.

## Check your changes

Load the last talk in the sample before replacing it. At 00:15 Saturday in Jakarta it starts at 17:15 Friday UTC. Confirm DTSTART and DTEND in its download, check the preceding talk across midnight, then revisit an archived title with scripts off. Test contact and links on the deployed base path. Clipboard access depends on browser permissions and a secure origin. On failure select the shown address manually.

Template and demo materials use the included MIT license. Archivo is locally bundled under SIL OFL 1.1 with its notice in `public/assets/archivo-OFL.txt`.
