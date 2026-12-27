# Architecture

Next.js App Router uses server rendering and static generation for public pages. Interactive navigation and the handoff preview are client components. `src/config/routes.ts` is the publishing registry; `src/content` contains validated assistant and page records. `src/lib/seo` owns metadata and JSON-LD. `src/lib/analytics` is intentionally inert until a provider is approved. `src/styles/globals.css` defines the visual tokens.

Production builds use Next.js's webpack path because Turbopack's CSS worker cannot bind a local port in the current development sandbox. The generated site and MDX integration are validated with that build.

The site has no database, authentication, payment processing, or live transfer integration. The demonstration is local state only. Transfer and comparison pages are generated from content records; drafts 404 and samples are noindex. The staging environment has a disallow-all robots file, noindex metadata, and an empty sitemap.

`/admin` is a development-only, read-only editorial overview. It reads existing route and content modules, has no write path, and returns 404 outside development. Its metric cards adapt the React Bits Spotlight Card component.

Redirects are centrally listed in `src/config/redirects.json` and loaded by Next.js; the list is empty until a complete legacy URL audit is available. Static marketing pages live directly under `src/app`; editorial MDX belongs in `src/content/guides` and is published only after review.
