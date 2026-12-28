# Route inventory

## Implemented in this milestone

Published in the registry: `/`, `/download`, `/help`, `/transfer`, `/export`, `/trust`, `/use-cases`, `/community`, `/about`, and four distinct use case pages at `/use-cases/developers`, `/use-cases/researchers`, `/use-cases/everyday-users`, and `/use-cases/organisations`. Sample and noindex: `/pricing`, `/security`, `/privacy`, `/transfer/chatgpt-to-claude`. Technical routes: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/opengraph-image`, and the custom 404.

The source registry contains 13 published pages, 4 noindex samples, and 32 proposed draft routes. Runtime CMS records can publish or archive managed routes without changing the source defaults. The staging environment keeps every page noindex and its sitemap empty.

Private admin routes: `/admin`, `/admin/transfer`, `/admin/export`, `/admin/use-cases`, `/admin/features`, `/admin/pages/[...path]`, and `/admin/inbox` provide the overview, page collections, revision editor, and support inbox. `/admin/login` provides sign-in. All require appropriate authorization, stay noindex, and are absent from the public registry and sitemap. Missing configuration denies admin access.

## Proposed, unpublished

All other requested transfer, comparison, export, documentation, company, and business routes are recorded as `draft` in `src/config/routes.ts`. They are not empty public pages. The comparison template exists but no comparison record has been approved.

## Legacy verification required

The repository contained no previous site. A full live crawl, Search Console export, analytics landing pages, server redirects, and extension links are needed before the old URL inventory can be marked verified. Public search results suggest `moraine.systems`, but the production hostname and canonical policy await founder confirmation.

## Staging crawl supplied 2026-12-22

`/Users/macbookair/Moraine.csv` contains 29 crawled URLs from `prismatic-bubblegum-1a60be.netlify.app` at 02:00 UTC on 2026-12-22. Seventeen are HTML pages with canonicals on `moraine.systems`. This is evidence of staging pages, not a verified live-domain crawl. No redirects have been added from this file alone.

Seven HTML paths are absent from the route registry: `/second-opinion/`, `/contact/`, `/accessibility/`, `/export-ai-chat/`, `/usage-limit/`, `/chatgpt-to-claude/`, and `/terms/`. The old `/chatgpt-to-claude/` path differs from the current noindex sample at `/transfer/chatgpt-to-claude`.

Of the ten HTML paths that matched the registry in that crawl, `/`, `/use-cases/`, `/help/`, and `/about/` now have published pages. `/pricing/`, `/security/`, and `/privacy/` are noindex overviews. `/developers/` and `/teams/` remain absent because their content lives under `/use-cases/`; `/guides/` remains a draft that returns 404.

The crawl also found a 302 at `/api/license/portal` to `https://moraine.systems/pricing/` and eleven asset URLs. Check the portal and any external links to those assets before replacing the old host. Confirm live responses, traffic, backlinks, and suitable destinations before preserving or redirecting each HTML path.

## CMS-managed routes

The three hubs `/transfer`, `/export`, and `/use-cases` and their 15 child records are editable in Supabase. Transfer children: `chatgpt-to-claude`, `gemini-to-claude`, `chatgpt-to-gemini`, `gemini-to-chatgpt`, `claude-to-chatgpt`, `chatgpt-to-perplexity`. Export children: `chatgpt`, `claude-conversation`, `gemini`, `grok`, `chatgpt-to-markdown`. Use-case children: `developers`, `researchers`, `everyday-users`, `organisations`.

The supplied Phase 1 copy targets `/transfer/chatgpt-to-claude`, `/transfer/gemini-to-claude`, `/export/claude-conversation`, `/export/chatgpt`, and `/export/gemini`. It is imported as saved drafts until their saved revisions are approved and published. Workflow notes are optional following the owner’s updated instruction. Do not infer publication from route compilation or the existence of an editor record. The earlier `/export/claude` spelling is not implemented; the supplied canonical is `/export/claude-conversation`.

Public navigation, footer child lists, and sitemap entries use live CMS snapshots. The general export hub is public. Support submissions use a Server Action on `/help`; the inbox has no public read endpoint.

## Feature drafts

Four feature pages are editable under `/admin/features`: `/context-preservation`, `/conversation-brief`, `/attachment-transfer`, and `/token-preview`. All start unpublished with placeholder copy and no content review date. They return 404 and stay out of public links and the sitemap until an approved revision is published. Apply `supabase/migrations/202612280004_feature_pages.sql` to existing databases, then initialize the page library to save their first drafts. The eight supporting pages await supplied names or URLs.
