# Hosting the collection

Publish the contents of **one tested directory** at the root of `https://templates.yoruxyv.dev/`. The showcase, guides, preview tools, demos, media and source ZIPs travel together. Nothing in this repository deploys. Even a draft upload can expose all 40 source archives. Get release approval before uploading anything.

## Host choice

Use **Netlify Free** with a manual static deploy. The Dailies shot picker seeks into the reel. A server that ignored byte ranges returned the first frame instead of the selected shot in Chromium. Netlify’s [standard CDN supports range requests](https://answers.netlify.com/t/52848/30). Verify that on the actual domain.

- Check [pricing](https://www.netlify.com/pricing/) and [credit usage](https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/) first. Free includes 300 credits per month. A production deploy uses 15, transfer uses 20 per GB and requests use 2 per 10,000. Exhausting the balance pauses the team’s projects. Keep the personal site out of this pool. Check the free badge on narrow screens and nested previews. Leave paid upgrades and automatic purchases off.
- **Cloudflare Pages Direct Upload** is the fallback if usage or branding rules out Netlify. Wrangler accepts [20,000 files up to 25 MiB each](https://developers.cloudflare.com/pages/get-started/direct-upload/). Static requests are free. Both [Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/) and [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) document full-file responses to range requests. Resolve and retest seeking and iOS playback before switching. Do not assume a host migration is transparent.

## Authorized release

1. Use the [tested site artifact](../TESTING.md#tested-site-artifact) for the approved `main` commit. This reuses all 41 Astro installations and the tested build. Never release a PR merge revision, an interrupted build, or a leftover `dist`. Keep the verified download until rollback is no longer needed.
2. Create a separate manual Netlify project without Git integration. From a clean directory outside the checkout, extract the verified artifact into an empty `site/`. Check for `site/index.html`, `site/404.html` and `site/_headers`. With the [Netlify CLI](https://cli.netlify.com/commands/deploy/) signed in, set `SITE_ID` to this project’s ID. Run `netlify deploy --site "$SITE_ID" --dir site --no-build`. Treat the draft URL as public. Check for preview `noindex` or access protection. A canonical link is not access control.
3. Run the checks below on the draft. Stop for unexpected HTML injection, broken controls, new tracking, a blocked resource or a missing download. Once approved for production, use the **same directory** with `netlify deploy --site "$SITE_ID" --dir site --no-build --prod`. Set `templates.yoruxyv.dev` as the primary custom domain. With [external DNS](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/), add only the `templates` CNAME pointing to the assigned `<project>.netlify.app`. If that name is occupied, resolve ownership first. Leave the apex, `www` and nameservers alone.
4. Wait for the managed certificate. Verify HTTPS, HTTP redirects and the checks below on the custom domain. Check that the provider hostname redirects to the primary origin or declares the same canonical. For rollback, open **Deploys**, select the last known good production deploy and choose **Publish Deploy**. Recheck the domain.
5. After the site and public GitHub source links work signed out, set `liveLinks` in [catalogue.mjs](../scripts/catalogue.mjs) to `true`. Run `node scripts/catalogue.mjs` and `node --test tests/readme.test.mjs`. Review the README diff before committing. The switch uses `production.env` for the homepage and every guide, preview and ZIP.

## Check the actual host

Set `BASE` to the HTTPS origin without a trailing slash. Run these checks on each host.

```sh
curl -sSI "$BASE/portfolios/looseleaf/"
curl -sSI "$BASE/this-path-does-not-exist/"
curl -sSI "$BASE/downloads/looseleaf.zip"
curl -sS -D - -o /dev/null -r 0-1 "$BASE/demos/dailies/assets/umbra.mp4"
curl -sS -D - -o /dev/null -r 0-1 "$BASE/demos/load-in/assets/band.mp3"
```

Expect HTML 200, a true 404, an attachment ZIP and two 206 responses with `Content-Range: bytes 0-1/…`. Compare a downloaded ZIP with the artifact. Check trailing slashes and reload `/demos/dailies/#shot-sunrise` at six seconds. Test iOS Safari and desktop playback, Looseleaf’s page turn, Noctilume’s embedded controls, keyboard search, Back and a phone download. Check for CSP errors. The [headers](../showcase/public/_headers) permit same-origin frames, inline Astro code and bundled workers. Only fingerprinted bundles get immutable caching. Keep HTML, stable preview filenames and ZIPs revalidating.

## Search after approval

- Expect **41 canonical pages** in `/sitemap.xml`, the homepage and 40 guides. Filter and search URLs share the homepage canonical. The viewers, fictional demos, nested pages and downloads use `noindex`. Leave them crawlable so engines can read that directive. Check `/robots.txt`, the sitemap and response headers. Confirm no production-wide `noindex`. Standalone ZIPs retain their own domain settings. Sidecar and Visiting Hours can use the owner’s `SITE_URL`. Double Bill uses `home`. See each starter’s README.
- A verified [Domain property](https://support.google.com/webmasters/answer/34592) for `yoruxyv.dev` includes this subdomain. For separate reporting add the URL-prefix property `https://templates.yoruxyv.dev/` under the same verified account. If automatic verification fails, use Google’s exact verification file at the site root via `showcase/public/`, rebuild, release and keep it there. A separate Domain property requires DNS verification.
- In **Sitemaps**, submit `https://templates.yoruxyv.dev/sitemap.xml` once. In **URL Inspection**, test the live homepage, a guide and a demo. Compare declared and Google-selected canonicals after crawling. Check Page indexing for exclusions and duplicates, then Performance by page and query. Validate breadcrumbs with Rich Results Test. Optionally [import the verified site into Bing Webmaster Tools](https://blogs.bing.com/webmaster/2025/6/Start-Using-Bing-Webmaster-Tools-to-Improve-Your-Site-Visibility/) and confirm the same sitemap.
