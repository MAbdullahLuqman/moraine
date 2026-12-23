# Milestone 1 handoff

## Repository structure

`src/app` contains the homepage, published core routes, sample transfer, draft comparison route, search files, and 404. `src/components` contains shared layout, UI, product illustration, guided handoff, SEO breadcrumb, and page templates. `src/config` contains site, pricing, route status, and redirect configuration. `src/content` holds validated assistant and transfer records plus editorial folders. `src/lib` holds metadata, structured data, and an inert analytics event interface. `public/fonts` holds local fonts. `docs` contains the project operating guidance. `tests` contains Playwright and static output checks.

## Implemented

The homepage includes the product story, assistants, problem, three step flow, simulated demo with drag and button actions, features, use cases, privacy, FAQ, and installation links. Navigation and footer are responsive. Transfer and comparison templates are data driven. Only one labelled transfer sample renders, and it is noindex. Proposed pairs and comparisons remain drafts and return 404. Staging has noindex metadata, `X-Robots-Tag`, disallow-all robots, and an empty sitemap. No website analytics provider is active.

## Design system

See `DESIGN_SYSTEM.md` for colors, spacing, type, and accessibility rules. The current implementation uses local Inter and Geist Mono. Approved assistant logos were unavailable, so assistant names are text.

## Checks run locally

Next.js 16.3.4 production build with webpack: passed using the available local packages. TypeScript: passed with a temporary local mapping for Playwright and MDX types. ESLint: passed with a temporary local Next config import. Prettier: passed. `tests/static.mjs`: passed for pages, metadata, internal links, staging exclusions, and drafts. The normal pnpm install, final MDX enabled build, and Playwright browser run could not complete because this sandbox blocks Node network access, local listening sockets, and Chromium startup. A pnpm lockfile remains to be generated. Git initialization was blocked by workspace permissions on `.git`.

## Outstanding information and migration

Confirm the canonical production host, legacy URL list, store listing ownership, exact assistant pair behavior, file and code support, commercial terms, approved brand assets, privacy and security copy, and font license provenance. Obtain a live site crawl, Search Console and analytics landing pages, and any server redirects before production migration. `REDIRECTS.md` and `ROUTE_INVENTORY.md` track this work.

## Next milestone

Install dependencies and commit a pnpm lockfile in an unrestricted development environment; run the full MDX enabled build and Playwright suite; verify the legacy inventory and product matrix; publish the first confirmed transfer guides and commercial pages; review policy pages and staging output with the founder. Do not deploy to the existing live domain yet.
