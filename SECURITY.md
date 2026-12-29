# Security

Please report suspected vulnerabilities privately using **Email** on the [maintainer’s site](https://yoruxyv.dev/#about). Include the affected path or starter, commit or ZIP date, impact and a minimal reproduction. Use dummy data. Keep credentials, private customer files and working exploits out of public issues and pull requests.

## Using a starter

Review editable content, links, scripts and assets before building or deploying. Only build trusted inputs. Astro’s build tools process local SVGs and stylesheets. Do not feed arbitrary uploads to the build. The hosted collection serves static files and has no upload endpoint.

Treat everything in a starter as distributable. Public directories are copied into the site, and starter downloads include tracked source files. Keep secrets outside both. If a credential is exposed, revoke it at the provider first and notify the maintainer privately.

For a dependency advisory, identify the affected lockfile, the code path and whether it runs during development, the build or a visitor’s session. Test compatible updates in the standalone starter and the collection. See [Testing](TESTING.md) and [Hosting](docs/hosting.md) for verification and rollback.
