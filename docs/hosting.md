# Hosting the collection

One Cloudflare Pages Free project, `folio-parade`, hosts the entire collection at `https://templates.yoruxyv.dev/`. Use [Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) with Wrangler. GitHub Actions builds and tests all 41 projects once. The first upload makes the site and all 40 source ZIPs public, even while GitHub is private.

## First release or manual update

1. In **Actions → Portfolio checks**, open the successful push or manual run for the current `main` commit. Download [the tested artifact](../TESTING.md#tested-site-artifact) named `showcase-<full SHA>-<attempt>` within one day. Never use a pull request, temporary merge, local build or previous `dist`.
2. Compare the ZIP’s SHA-256 with the upload step’s digest. In a clean PowerShell directory containing that one download, use `Get-FileHash -Algorithm SHA256 .\showcase-*.zip`. Extract it into an empty `site` directory outside the checkout. Confirm that `index.html`, `404.html`, `_headers`, `sitemap.xml` and `robots.txt` are at its root. Inspect the site and all 40 archives under `downloads/` for secrets, private data and missing asset permissions or notices. Exclude Git metadata, environment files, engineering reports and staging directories. Stop on discrepancies.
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

- Check all 40 guides, demos and ZIPs. Compare downloads with the artifact. Verify MIME types, [headers](../showcase/public/_headers), revalidation, a real 404, nested refreshes, search, Back, mobile downloads, Looseleaf’s worker and Noctilume’s embedded sketch.
- [Pages can return HTTP 200 for range requests](https://developers.cloudflare.com/pages/configuration/serving-pages/#behavior). Check real responses, playback and repeated shot changes. Reload `/demos/dailies/#shot-sunrise` at six seconds. Try Footfall and Load-in audio.
- Check `/robots.txt` and the 41 sitemap URLs. Only the homepage and guides should be indexable. Filter states share the homepage canonical. Verify `noindex` on `pages.dev`, viewers, demos and downloads. Keep them crawlable. Standalone ZIPs retain the owner’s domain settings. Sidecar and Visiting Hours support `SITE_URL`. Double Bill uses `home`.

## Continuous deployment and rollback

Leave automation disabled until the initial deployment is verified and activation is separately approved.

1. Create a [Cloudflare token](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/) limited to the intended account with **Account → Cloudflare Pages → Edit** only. This grants access to every Pages project in that account. Omit DNS and zone permissions.
2. In GitHub **Settings → Secrets and variables → Actions**, add repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Set the repository variable `CLOUDFLARE_PAGES_ENABLED` to `true` last.
3. Successful pushes and manual runs on `main` deploy the tested artifact to the existing project. Pull requests never publish. Use **Re-run failed jobs** for a failed deployment if the commit remains current and the artifact is available. Otherwise use `gh workflow run quality.yml --ref main`.

To [roll back](https://developers.cloudflare.com/pages/configuration/rollbacks/), set the variable to `false`, cancel queued production runs and let any active uploads finish. Runs already queued can retain the previous setting. Choose the last good production deployment’s **⋯ → Rollback to this deployment**. Verify both hosts. Fix `main` before re-enabling.

## Discovery

After site verification set `liveLinks` in [catalogue.mjs](../scripts/catalogue.mjs) to `true`, run `node scripts/catalogue.mjs` and `node --test tests/readme.test.mjs`, and review the diff. Keep `PUBLIC_SOURCE_LINKS=false` in `production.env` until GitHub is public. Then enable it, release and check signed-out access.

Only after approval, add `https://templates.yoruxyv.dev/` as a URL-prefix property in Search Console. A verified [Domain property](https://support.google.com/webmasters/answer/34592) for `yoruxyv.dev` covers this subdomain. Submit `https://templates.yoruxyv.dev/sitemap.xml` in **Sitemaps**. Inspect the homepage, a guide and an excluded demo. Compare selected canonicals and track indexing and performance. Optionally [import the verified property into Bing Webmaster Tools](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) after approval.
