# Deployment procedure

1. Install with pnpm and run typecheck, lint, format check, build, and Playwright tests.
   Generate and commit a pnpm lockfile before the first release; this sandbox could not complete a registry install.
2. Deploy a preview with `NEXT_PUBLIC_DEPLOYMENT_ENV=staging`; verify `X-Robots-Tag` or page noindex, `/robots.txt` disallow, empty `/sitemap.xml`, and sample noindex.
3. Review the live route inventory and redirects, production host, product facts, pair evidence, pricing, legal pages, structured data, and Chrome Web Store link with the founder.
4. Only after approval, set `NEXT_PUBLIC_DEPLOYMENT_ENV=production` and the confirmed `NEXT_PUBLIC_SITE_URL`. Recheck canonicals, sitemap, robots, links, 404s, redirects, and real browser performance before changing DNS.

No live deployment is part of this milestone. The build is a staging prototype.
