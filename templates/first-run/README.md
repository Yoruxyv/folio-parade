# First Run · 24

A single-page Astro instruction sheet for a CLI or library. A support reply can link straight to a particular failure and the next step on that version. The website only switches recorded text. Visitors run commands themselves after inspecting the downloads.

Rowmark is fictional. Both Node scripts are real, small demonstrations of header checking for simple unquoted CSV files. The scripts read the entire file into memory, inspect the first line only and never modify it. Their purpose is to make these six examples reproducible. Use small trusted text files.

## Start locally

Use Node.js 24 LTS and npm. The minimum for this starter is Node.js 22.23.4. In PowerShell or a shell from the extracted root, run the following.

```powershell
npm ci
npm run dev
```

Open the printed local address. Stop the server with Ctrl+C. Check the stock recordings offline, then check the site and inspect the production build.

```powershell
node src/verify-demo.mjs
npm run check
npm run build
npm run preview
```

## Reproduce the failure

1. Open the page at `#v2-duplicate`. In Local setup save both downloads into an empty folder. Keep the exact filenames. Browsers may append a counter to a second download.
2. Open that folder in a terminal. Run `node rowmark-2.mjs --version` and check for 2.1.0. Run `node rowmark-2.mjs sales.csv`. The error names net in columns 2 and 3. In PowerShell, inspect `$LASTEXITCODE` immediately for 2.
3. Edit only the third field of line one from `net` to `tax`. Keep the file in UTF-8. Repeat the command and compare the result to `#v2-corrected`. Exit 0 confirms the header check passed.
4. Switch to 1.4.0. It uses a separate script, preserves case and prints different messages. The command and downloads change with the selected version. Use the earlier script with this version.

## Replace the demonstration

- In [profile.ts](src/data/profile.ts) edit the product name, headline and summary. The demo opens on the failing recording to show the duplicate and its diagnostic together. Set `start` to `valid`, `duplicate` or `corrected`, or omit it to open on success. A direct recording link takes precedence. Remove `demo: true` for your real product. Add an optional `docs` field with the full HTTPS URL for an external reference. Replace [icon.svg](public/assets/icon.svg) with your square logo.
- In [examples.ts](src/data/examples.ts) keep one release first. Change the stable lowercase ID, version, sample filename, setup prose, installation command, example command and reference entries. The first release is the default. IDs start with a letter and accept lowercase letters, digits and hyphens. With one release there is no version switch.
- For a package install, omit `binary` and put the real install command in `install`. For an optional tiny local script, put it in `public/assets`, give its plain filename in `binary` and use its version check in `install`. Only publish code you have reviewed and may redistribute. Downloads are embedded in the HTML. Link large packages from your documentation.
- Keep the internal keys `valid`, `duplicate` and `corrected` for success, failure and recovery. The middle label can describe any failure. Paste checked input, output, exit status, a short label and the next action into each record. Escape quotes and newlines as in the examples. A per-case `command` overrides the shared command. Omit `mark` if no particular text needs focus. Otherwise the last occurrence is underlined. The input download adds a final newline. Use plain text and omit shell prompts, escape sequences and private data.
- To show an exact replacement, set `mark: "net"` on the failed run and `mark: "tax"` on the corrected run in the supplied example. The repair caption appears only when replacing those marked occurrences accounts for the entire change. Copy and download always use the recorded input alone.
- For example, a caption linter can use `opening.vtt`, three captions and a single package command. Record a valid file, reversed timestamps and the corrected timing. Keep the diagnostic in the output. Give the exact correction in the failure note. Remove the Rowmark scripts and [demo verification](src/verify-demo.mjs) when replacing the tool. Supply your own release test. The generic [validator](src/data/validate.ts) checks structure and exit conventions only.
- To support another release duplicate a full entry and recheck each case on that version. Retain shipped IDs to preserve links such as `#v1-duplicate`. For more than three states extend the keys, validator and next-step logic in [Strip.astro](src/components/Strip.astro). The generic data, scanner and result drawings are in [Drawings.astro](src/components/Drawings.astro). Change colours and spacing in [sheet.css](src/styles/sheet.css).

## Checks and limitations

Run the type check and build after each change. Follow a direct link to every failure and verify the single documented correction locally. Test keyboard use, narrow widths, unwrapped lines and the selected download. Copy uses the clipboard when available and selects text for manual copying when access fails. Without JavaScript all records are printed in sequence with ordinary fragment links and selectable text. The browser never receives a shell or uploads a file.

Each version has one short workflow. All fragments share a page title and metadata. This starter assumes a successful exit of zero, text downloads and English interface labels. For translation edit the interface text in the page, components and [controls](src/controls.ts) separately from literal commands. For extensive searchable docs use the external documentation link.

## Deploy

Publish the contents of `dist/` to a static host over HTTPS. For a subdirectory match the build and preview base. In PowerShell use the following.

```powershell
$env:ASTRO_BASE = '/guide/'
npm run build
npm run preview
```

Clear the override with `Remove-Item Env:ASTRO_BASE`. Retain the MIT [license](LICENSE) and the SIL Open Font License notices for [Manrope](public/assets/manrope-OFL.txt) and [DM Mono](public/assets/dm-mono-OFL.txt). The graphics and demo scripts ship with the starter. No external runtime assets are required.
