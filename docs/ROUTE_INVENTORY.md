# Route inventory

## Implemented in this milestone

Published in the registry: `/`, `/download`, `/help`, `/transfer`, `/trust`, `/use-cases`, `/community`, `/about`, and four distinct use case pages at `/use-cases/developers`, `/use-cases/researchers`, `/use-cases/everyday-users`, and `/use-cases/organisations`. Sample and noindex: `/pricing`, `/security`, `/privacy`, `/transfer/chatgpt-to-claude`. Technical routes: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/opengraph-image`, and the custom 404.

Registry totals: 12 published pages, 4 noindex samples, and 25 unpublished draft routes. The staging environment keeps every page noindex and its sitemap empty.

Development-only: `/admin` shows a read-only overview of the route registry and content records. It returns 404 in production builds and is absent from the public registry and sitemap.

## Proposed, unpublished

All other requested transfer, comparison, export, documentation, company, and business routes are recorded as `draft` in `src/config/routes.ts`. They are not empty public pages. The comparison template exists but no comparison record has been approved.

## Legacy verification required

The repository contained no previous site. A full live crawl, Search Console export, analytics landing pages, server redirects, and extension links are needed before the old URL inventory can be marked verified. Public search results suggest `moraine.systems`, but the production hostname and canonical policy await founder confirmation.

## Staging crawl supplied 2026-12-22

`/Users/macbookair/Moraine.csv` contains 29 crawled URLs from `prismatic-bubblegum-1a60be.netlify.app` at 02:00 UTC on 2026-12-22. Seventeen are HTML pages with canonicals on `moraine.systems`. This is evidence of staging pages, not a verified live-domain crawl. No redirects have been added from this file alone.

Seven HTML paths are absent from the route registry: `/second-opinion/`, `/contact/`, `/accessibility/`, `/export-ai-chat/`, `/usage-limit/`, `/chatgpt-to-claude/`, and `/terms/`. The old `/chatgpt-to-claude/` path differs from the current noindex sample at `/transfer/chatgpt-to-claude`.

Of the ten HTML paths that matched the registry in that crawl, `/`, `/use-cases/`, `/help/`, and `/about/` now have published pages. `/pricing/`, `/security/`, and `/privacy/` are noindex overviews. `/developers/` and `/teams/` remain absent because their content lives under `/use-cases/`; `/guides/` remains a draft that returns 404.

The crawl also found a 302 at `/api/license/portal` to `https://moraine.systems/pricing/` and eleven asset URLs. Check the portal and any external links to those assets before replacing the old host. Confirm live responses, traffic, backlinks, and suitable destinations before preserving or redirecting each HTML path.
