# Sidecar · 25

An engineer’s project history and chronological journal in one static site. Use it when a saved article needs to keep answering which version was tested, what changed later and who wrote it. The sample byline, products, print outlet and test files are fictional. The example site uses a reserved domain. No third-party articles or external assets are included.

## Start locally

Extract the full folder and open a terminal or PowerShell there. Use Node.js 24 LTS and npm. Minimum Node.js 22.23.4.

```powershell
npm ci
npm run dev
```

Open Astro’s local URL. Stop with Ctrl+C. Before sharing, check and preview a production build.

```powershell
npm run check
npm run build
npm run preview
```

## First edits

1. Change [profile.ts](src/data/profile.ts). Supply a journal title, byline, short bio, language and the absolute public HTTPS directory URL ending in a slash. Include your deployment subfolder. The URL controls the RSS feed, item IDs and offline copy fallback. If you set `SITE_URL` at build time it overrides this value. Supply the full HTTPS directory including the trailing slash, e.g. `https://your.domain/writing/` for `ASTRO_BASE=/writing/`. Remove `example` after replacing the fictional data. Remove `about` to keep just a short bio. Add an optional public `email` to About.
2. Replace [projects.ts](src/data/projects.ts). Start with `export const projects: Project[] = [{ id: "atlas", title: "Atlas" }];` below the interface. Add `description` for your role, `url` for a verified project page, `archived: true` for a retired project and `releases` for revisions in your preferred order. Each release requires an ID and a display label. Its date, detail and URL are optional.
3. Replace the files in [entries](src/entries) with at least one Markdown file. All files ending in .md directly in this directory are published. A filename can change. Preserve the frontmatter ID and original date. Use lowercase ASCII letters, digits and hyphens for IDs. Use quoted ISO dates. A first article could look like this.

```markdown
---
id: first-scan
title: The blue edge of the negative
date: "2026-05-12"
summary: I kept one border in the reference scan to check the lamp.
refs:
  - project: atlas
---
The little strip on the left was always bluer than the right. Turning the negative around left the strip exactly where it was.
```

4. Add a release to the project with `releases: [{ id: "r2", label: "Edition 2" }]`. Indent `release: r2` under the matching project in the article, aligned with the word `project`. Add more entries to `refs` to discuss several revisions or projects. Omit the whole field for unrelated writing. The directory and backlinks follow these references automatically.
5. For a subsequent correction, add a second file with a new ID, a later date, its own text and `corrects: first-scan`. Keep the earlier article as published. Test the old URL. The new correction must appear before the original text, with a link back from the new account. Check both release indexes.
6. For someone else’s publication, write your own short summary and add `publication: { label: "Outlet and issue" }`. The journal shows the summary in place of a body. For an online publication add `url` inside this object with the publisher’s full HTTPS link. Omit it for print, as in [listening.md](src/entries/listening.md). The local summary keeps its own stable URL.

## Addresses and maintenance

- Each note has a fragment such as `#note-stop-button`. The opening passage, including corrections, has `#at-stop-button`. The project uses `#project-drift` and a release uses `#rev-drift-21`. Rename a title freely. Keep the IDs. For retired fragments add `aliases: [flush, stop-test]` to an article or project without the leading hash. For a former path like /posts/flush/ configure a redirect on your host to the new complete URL including its fragment. This package does not generate server redirect rules.
- A build rejects duplicate addresses, invalid dates, missing projects or revisions and corrections pointing forward. Review all outbound links manually. Use trusted local Markdown. Keep code blocks short for mobile. Give any hand-authored HTML anchors and Markdown headings unique IDs across the journal. Use emphasis for a simple subheading without an anchor.
- Month and year come from the dates. The [stylesheet](src/styles/paper.css) controls colours. The engraved issue covers and project marks require no image editing. Replace [icon.svg](public/icon.svg) if desired. For another language update the labels in [index.astro](src/pages/index.astro), [Line.astro](src/components/Line.astro) and [rss.xml.ts](src/pages/rss.xml.ts). Check month lengths, script support and reading direction after changing the locale.
- The site prebuilds the entire archive into one document with one search and social preview. It suits a compact journal. Large publications or independent search listings warrant separate pages. Modern browsers use CSS fragment navigation even with scripting off. Older browsers without relational selectors show all sections in sequence. JavaScript adds the current page title, navigation emphasis and clipboard access. If permission fails, select the displayed address. Only hosted URLs can be shared publicly.
- RSS uses one item per note including separate corrections, absolute permanent links, original dates at midnight UTC and stable link-based GUIDs. Changing your public directory URL changes those GUIDs. Check the built rss.xml before release. The header offers a local download and an alternate feed link. Give readers your site address followed by rss.xml to subscribe.

## Host and licence

Publish the contents of dist to a static HTTPS host. For a subfolder match the base to the directory in your profile. Example in PowerShell

```powershell
$env:ASTRO_BASE = "/journal/"
npm run build
npm run preview
```

Remove the variable for root deployment with `Remove-Item Env:ASTRO_BASE`. Preview through HTTP and try an old fragment directly. Check the XML response and its content type after deployment. No runtime database, publishing service or automated link checker is included.

[MIT](LICENSE) covers the code, original sample writing and procedural artwork. The bundled fonts use SIL OFL 1.1. Retain the notices for [Newsreader](public/assets/newsreader-OFL.txt), [Instrument Serif](public/assets/instrument-serif-OFL.txt), [Manrope](public/assets/manrope-OFL.txt) and [DM Mono](public/assets/dm-mono-OFL.txt).
