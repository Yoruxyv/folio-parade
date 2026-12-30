# Hosting the collection

One Cloudflare Pages Free project, `folio-parade`, hosts the entire collection at `https://templates.yoruxyv.dev/`. Use [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) with Wrangler. GitHub Actions builds and tests the showcase and each starter once. Successful pushes to `main` automatically publish the verified artifact. Pull requests never publish the site. A public upload includes all source ZIPs, even if the repository is private.

## Routine updates

Follow **Actions → Portfolio checks** for the merged commit. The Pages job downloads the quality gate’s artifact by ID, checks the digest and site contents, and checks `main` again under a deployment lock. A superseded run skips the upload. The job summary identifies the commit and deployment after Cloudflare confirms the production revision.

[config/site.json](../config/site.json) supplies the HTTPS origin and GitHub URL to the build, tests and [README generator](../scripts/catalogue.mjs). No local credentials are needed. Local `npm run build` also accepts `SITE_URL` and `PUBLIC_REPOSITORY_URL` for testing other origins. Production commands reject conflicting values. The deployment target is independently pinned in [the workflow](../.github/workflows/quality.yml) and [Pages checks](../scripts/pages.mjs). Changing site metadata cannot retarget uploads.

The README links to the public gallery. The reverse links depend on GitHub visibility. Actions sets `PUBLIC_SOURCE_LINKS` from the repository visibility at the start of each run. After a visibility change, run **Portfolio checks** on `main`, verify the deployed revision and try the source and editing links signed out. A visibility change alone does not update static HTML.

## First release or manual recovery

For a new project, leave `CLOUDFLARE_PAGES_ENABLED` unset until the first manual upload, hostname checks and domain association are complete. Automatic deployment requires an existing project with the domain already attached. Skip this setup for a working site.

1. In **Actions → Portfolio checks**, open the successful push or manual run for the current `main` commit. Download [the tested artifact](../TESTING.md#tested-site-artifact) named `showcase-<full SHA>-<attempt>` within one day. Never use a pull request, temporary merge, local build or previous `dist`.
2. Compare the ZIP’s SHA-256 with the upload step’s digest. In a clean PowerShell directory containing that one download, use `Get-FileHash -Algorithm SHA256 .\showcase-*.zip`. Extract it into an empty `site` directory outside the checkout. Confirm that `index.html`, `404.html`, `_headers`, `sitemap.xml`, `license.txt` and `robots.txt` are at its root. Inspect the site and all archives under `downloads/` for secrets, private data and missing asset permissions or notices. Exclude Git metadata, environment files, engineering reports and staging directories. Stop on discrepancies.
3. Use Node.js 24 and PowerShell from the parent of `site`. Sign in through the browser and confirm the account and project.

```powershell
npx.cmd --yes wrangler@4.177.0 login --scopes account:read user:read pages:write zone:read
npx.cmd --yes wrangler@4.177.0 pages project list
```

Create the project **only if absent** with `npx.cmd --yes wrangler@4.177.0 pages project create folio-parade --production-branch main --force`. In this Wrangler release `--force` keeps creation on Pages in automated environments. For updates, verify the existing project belongs to this collection and uses `main`. Pages Free accepts 20,000 files up to 25 MiB each. The dashboard uploader stops at 1,000.

Deploy only the verified contents of `showcase/dist/`. Use the full SHA from the verified artifact name.

```powershell
$sha = Read-Host 'Verified main commit'
if ($sha -cnotmatch '^[0-9a-f]{40}$') { throw 'Expected a full commit SHA' }
npx.cmd --yes wrangler@4.177.0 pages deploy ./site --project-name folio-parade --branch main --commit-hash $sha --commit-message "folio-parade $sha" --commit-dirty=false
if ($LASTEXITCODE) { throw 'Deployment failed' }
npx.cmd --yes wrangler@4.177.0 pages deployment list --project-name folio-parade --environment production
```

Match the production deployment’s source and message in **Workers & Pages → folio-parade → Deployments** with the workflow commit. Record the deployment ID and assigned `pages.dev` hostname, which can include a suffix.

## Domain and acceptance

Check the assigned hostname first. Before attaching `templates.yoruxyv.dev`, record the current portfolio response and inspect the authoritative DNS for `templates`. Stop for owner approval on any conflict. In **Custom domains → Set up a custom domain**, add only `templates.yoruxyv.dev`. Confirm the proposed CNAME if Cloudflare handles DNS. For [external DNS](https://developers.cloudflare.com/pages/configuration/custom-domains/#add-a-custom-subdomain), create a single `templates` CNAME pointing to the assigned project hostname after associating the domain in Pages. Leave the apex, `www`, mail and nameservers untouched. Wait for active HTTPS, check redirects, repeat acceptance on the custom domain and confirm the portfolio is unchanged.

- Check all guides, demos and ZIPs. Compare downloads with the artifact. Verify MIME types, [headers](../showcase/public/_headers), revalidation, a real 404, nested refreshes, search, Back, mobile downloads, Looseleaf’s worker and Noctilume’s embedded sketch.
- [Pages can return HTTP 200 for range requests](https://developers.cloudflare.com/pages/configuration/serving-pages/#behavior). Check real responses, playback and repeated shot changes. Reload `/demos/dailies/#shot-sunrise` at six seconds. Try Footfall and Load-in audio.
- Check `/robots.txt` and the sitemap URLs. Only the homepage and guides should be indexable. Filter states share the homepage canonical. The [privacy and usage page](../showcase/src/pages/about.astro) is linked from the footer and excluded from the sitemap with its own `noindex` directive. Verify `noindex` on `pages.dev`, viewers, demos and downloads. Keep them crawlable. Standalone ZIPs retain the owner’s domain settings. Sidecar and Visiting Hours support `SITE_URL`. Double Bill uses `home`.

## Continuous deployment and rollback

The deployment job checks the account, Direct Upload project, `main` branch and `templates.yoruxyv.dev` association before running Wrangler. If an upload is unconfirmed, check Pages for that deployment before retrying.

1. Create a [Cloudflare token](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) limited to the intended account with **Account → Cloudflare Pages → Edit** only. This grants access to every Pages project in that account. Omit DNS and zone permissions.
2. In GitHub **Settings → Secrets and variables → Actions**, add repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Set the repository variable `CLOUDFLARE_PAGES_ENABLED` to `true` last.
3. Successful pushes and manual runs on `main` deploy the tested artifact to the existing project. Pull requests never publish. Use **Re-run failed jobs** for a failed deployment if the commit remains current and the artifact is available. Otherwise use `gh workflow run quality.yml --ref main`.

To [roll back](https://developers.cloudflare.com/pages/configuration/rollbacks/), set the variable to `false`, cancel queued production runs and let any active uploads finish. Runs already queued can retain the previous setting. Choose the last good production deployment’s **⋯ → Rollback to this deployment**. Verify both hosts. Fix `main` before re-enabling.

## Discovery

The canonical site indexes the homepage and one guide per registered starter. Keep previews, demos, downloads and Pages aliases crawlable so search engines can [observe `noindex`](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

1. In Search Console, select the verified [Domain property](https://support.google.com/webmasters/answer/34592) for `yoruxyv.dev` if available. It covers this subdomain. For a separate view, verify the URL-prefix property `https://templates.yoruxyv.dev/`.
2. In **Sitemaps**, [submit](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap) `https://templates.yoruxyv.dev/sitemap.xml` once. Use **URL inspection** on the homepage and a guide. Check live access and the selected canonical. Confirm that a demo is excluded.
3. Monitor sitemap processing, page indexing and crawl errors. A successful live test does not guarantee indexing. Optionally [import the verified site into Bing Webmaster Tools](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) and check its sitemap and URL inspection results.
