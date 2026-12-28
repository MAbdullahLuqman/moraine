# Agent instructions

Read `docs/PRODUCT_FACTS.md` and `docs/ROUTE_INVENTORY.md` before adding claims or routes. Never publish a pair or comparison based only on a proposed slug. Pair details require editorial review. Per the owner’s 2026-12-28 instruction, workflow check dates and notes are optional and must not block approval or publication. Never invent test results. Do not invent prices, attachment support, customer evidence, security certifications, or competitor capabilities.

Use server components by default. Keep the route registry, sitemap, internal links, and documentation in sync. New published pages need unique metadata, a direct answer, limitations, useful links, and a content review date where relevant. Staging stays noindex. Never deploy to the live domain without explicit approval.

Run typecheck, lint, production build, and Playwright tests before reporting a milestone complete. State any check that could not run.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
