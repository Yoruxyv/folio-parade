# Testing Folio Parade

Use a current Node.js 24 release (24.16 or newer) and npm. Run commands at the repository root unless you're working inside one extracted starter. Stage new starter files before building so Git's source inventory can include them.

## From a fresh checkout

```sh
npm ci
npm run lint
npm run setup
npm run check
npm run build
npx playwright install --only-shell chromium
npm test
```

On Linux add `--with-deps` to the Playwright install if system libraries are missing. Run setup again after changing a project lock. It runs `npm ci` inside the showcase and each starter, replacing those installations. Use `npm run setup -- --parallel` and `npm run check -- --parallel` to work in pairs as CI does. Leave off the flag for serial output or limited memory. Don't run setup, checks or the collection build over one another.

The **Quality gate** runs `npm run build:production` and `npm run test:production`. Both use [config/site.json](config/site.json). Start with a clean checkout and clear local overrides for `SITE_URL`, `PUBLIC_REPOSITORY_URL`, `PUBLIC_SOURCE_LINKS` and `PUBLIC_SOURCE_REF`. Neither command deploys.

By default local production builds show links pinned to the checked-out commit. To simulate a private repository, set `PUBLIC_SOURCE_LINKS=false` for **both** commands. Tests also build temporary galleries for the opposite setting and for local development without overwriting `showcase/dist/`. Rebuild after switching modes or changing source.

## Tested site artifact

After all checks pass on a push to `main` or a manual run on `main`, **Portfolio checks** saves the contents of `showcase/dist/` as `showcase-<full commit SHA>-<run attempt>` for one day. Pull requests skip artifact upload and deployment. [Continuous deployment](docs/hosting.md#continuous-deployment-and-rollback) is off unless explicitly enabled. The separate Pages job uses the quality job’s artifact ID, verifies the digest, checks the current `main` revision under a deployment lock and updates only the configured project.

For an authorized release, select a completed, successful run for the intended `main` commit and match the artifact to that run and attempt. Verify the downloaded ZIP against the SHA-256 digest in the upload log before extracting it into an empty directory. The site root contains `index.html` and `_headers`. If the artifact expires, run **Portfolio checks** manually on `main` and verify the revision again.

## Find the shortest reproduction

| Concern | Command | Inputs |
| --- | --- | --- |
| PR title, path and label changes | `node --test tests/labels.test.mjs` | Node only, with simulated GitHub responses |
| Build locking, recovery, input checks and child failures | `node --test tests/release.test.mjs` | Root dependencies and Git |
| Files, ZIP contents, source links and indexing | `node --test tests/output.test.mjs` | Combined build and checkout, no browser |
| Gallery, responsive layouts and interactions | `node --test tests/collection.test.mjs` | Combined build, showcase dependencies and Chromium |
| Owner configurations and rejected content | `node --test tests/replacements.test.mjs` | ZIPs, installed starters and Chromium |
| History, mobile geometry, keyboard controls and print | `node --test tests/browser-smoke.test.mjs` | Same as the gallery |

For a production-configured build add `--import ./scripts/production.mjs` immediately after `node`. For example, to investigate a single failing owner test, run

```sh
node --import ./scripts/production.mjs --test --test-name-pattern="Sidecar keeps" tests/replacements.test.mjs
```

Match the printed test name, including case. Confirm that the intended case ran. An unmatched filter can exit successfully. To diagnose interference, run `node --test --test-concurrency=1 tests/*.test.mjs` on a default build. Keep the first failure. A passing rerun alone doesn't resolve it.

* A ZIP mismatch identifies the slug and source file. Check `git status`, the staged inventory and the build mode. Rebuild before retrying.
* An owner case unpacks the actual download into a temporary directory, links that starter's installed modules, edits sample data, builds and visits the result. Check the owner fixture and the Astro error first. A rejection must identify the intended validation rule.
* For a UI failure, run `npm run preview` and open the failing path at the reported size. Set `DEBUG=pw:api` locally for Playwright actions and waits. In PowerShell use `$env:DEBUG = "pw:api"`, then `Remove-Item Env:DEBUG` afterwards. Keep traces, screenshots and logs containing local content private.
* To verify a changed download independently, extract it outside the checkout with no ancestor `node_modules`. Inside the starter run `npm ci`, `npm run check` and `npm run build`.

## More browsers

Manual **Portfolio checks** runs add Firefox and WebKit smoke checks. To reproduce on a default build with a POSIX shell, run

```sh
npx playwright install --with-deps firefox webkit
FOLIO_BROWSER=firefox node --test tests/browser-smoke.test.mjs
FOLIO_BROWSER=webkit node --test tests/browser-smoke.test.mjs
```

In PowerShell set `$env:FOLIO_BROWSER = "webkit"` before the Node command, then `Remove-Item Env:FOLIO_BROWSER`. This variable applies only to the smoke file. Manual device, assistive technology, animation and print review still matters.

## Adding a regression

Keep deterministic checks in the smallest applicable suite. Add a browser interaction when rendered behavior matters. The entry files ending in `.test.mjs` register the tests. A separate helper file must be imported and called. Use unique names with the affected template and outcome. Check that the old behavior fails for the intended reason. Wait for the specific frame, decoded image or visible control. Give each case its own page and temporary data, and register cleanup immediately. Both full commands run at most two test files at once.

When updating the workflow, verify each pinned action SHA against the official release tag, update the version comment, and check the actual job and steps on the new PR revision. A successful filtered local run cannot stand in for the complete gate.

## Pull request labels

**PR label request** signals an update without write permissions. **PR labels** runs separately on the default branch and reads the current title, changed paths and label history from GitHub. Check that second run in Actions for the result. A fork may need approval before the request runs.

Keep the [type and area mappings](.github/labels.mjs) in sync with repository labels. Create new labels before enabling a mapping. Only stale classifications last applied by GitHub Actions are removed. The quality gate and deployment use neither workflow.
