# Deployment procedure

## Cloudflare Worker configuration

`wrangler.json` pins the Worker name and `WORKER_SELF_REFERENCE` service to `moraine`, matching the deployment target in the Cloudflare logs. Keep both names identical; targeting the absent `moraine-website` Worker caused error 10143. The existing R2 bucket remains `moraine-website-opennext-cache`. Keep the Cloudflare dashboard Worker name set to `moraine` and remove any build command override targeting `moraine-website`. OpenNext generates the worker bundle; this configuration does not publish it by itself.

The committed npm lockfile is the install source for CI and Cloudflare; run `npm ci`. CI uses npm throughout so it does not generate an unformatted `pnpm-lock.yaml` during installation.

`npm run build` and `npm run build:worker` build the Next.js app and generate `.open-next/worker.js` plus the compiled OpenNext configuration. OpenNext invokes `npm run build:next` internally to prevent recursive builds. Cloudflare can keep its build command as `npm run build` and its deploy command as `npx wrangler deploy`, targeting `moraine`. Wrangler detects OpenNext and delegates deployment to the adapter; its custom build hook alone does not ensure that the adapter’s compiled configuration exists. Configure environment variables in the hosting environment. Build and dry-run checks do not authorize a live deployment.

Run `node tests/deployment.mjs` after building the Worker to check generated assets, tooling, and the self-reference. CI builds the Worker through OpenNext, which invokes the regular Next.js production build.

## Admin authentication

Create an email/password user in Supabase Authentication, confirm the email, and copy the user's ID into the server-only `ADMIN_USER_IDS` environment variable (comma-separated for multiple admins). Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` from the project settings in `.env.local` for local development and in the hosting environment for deployed builds/runtime. Never put a service-role key in a public variable. Restart the local server after configuration changes.

Visit `/admin/login` to sign in. `/admin` validates the access token with Supabase and checks the allowlist on every request. Missing configuration, invalid tokens, unconfirmed email, and unlisted users deny access. Sign-out clears the HttpOnly, SameSite Strict cookie; production cookies require HTTPS. Sessions expire with the Supabase access token and require signing in again; refresh tokens are not stored. Sign-out clears this browser's cookie, but a copied access token remains valid until expiry. Supabase Auth provides login rate limiting; configure its limits for the deployed project. There is no public signup or password reset flow in this site; manage accounts in Supabase.

Every protected read and mutation calls `requireAdmin`; database RLS separately checks membership in `cms_admins`. Keep both admin allowlists in sync when adding an administrator.

Playwright uses a local mock Auth/Data API backed by embedded PostgreSQL, with test-only credentials and a Next.js process on port 3100. Its output is isolated in `.next-playwright`. It does not contact the real Supabase project or reuse a running development server. Publishing tests run after public link checks to avoid changing their fixtures mid-request.

## Content database and Help inbox

SQL files are intentionally ignored by Git and kept locally. New clones need a private copy of `supabase/setup.sql` for database setup and tests. CI restores it from the repository Actions secret `CMS_TEST_SETUP_SQL`; update that secret whenever the private setup SQL changes. The workflow fails explicitly if the secret is missing. SQL files remain accessible in older Git commits; this change does not rewrite history.

Run the entire local `supabase/setup.sql` file in the Supabase SQL Editor as the database owner. It combines the versioned migrations and is safe to rerun: tables, revisions, support requests, and accounts are preserved. Existing functions and policies are updated in transactions. Do not drop tables to resolve an already-exists error. The initial CMS membership is granted to the confirmed owner account `abdullah@klarai.uk`.

Open `/admin` and choose **Initialize page library** to import the 22 records. The transfer, export, and use-case hubs and four existing use cases preserve their source publication state; the existing ChatGPT-to-Claude sample remains a sample. New guides are drafts. The sidebar provides separate Transfers, Export, Use cases, Features, and Help inbox sections. Main landing pages use the same revision editor as their guides.

Choose **Import Phase 1 copy** to save the five supplied pages without rewriting their public text or SEO fields. The import initializes missing source records, keeps old revisions, and avoids duplicating identical imports. The original publication date remains fixed. The source document recommends real transfer and export checks. The owner subsequently made workflow notes optional; they do not block approval or publication. Run `supabase/migrations/202612280003_optional_workflow_checks.sql` once on an existing database to remove the old mandatory gate. The import never fabricates those checks or marks new copy Live.

Use **Edit draft → Save draft → Preview → Approve saved revision → Publish revision**. Preview does not save or publish. Keep the editor open during publication; reopening it resumes queued work. A completed publication updates runtime pages, footer links, directories, metadata, and the production sitemap. The Transfer and Export footer headings link to their hubs and list only their published child guides. Sample and draft guides are excluded from those footer columns. The export hub is a published general overview.

Uploads use a public `site-images` bucket with a 4 MB limit and admin-only writes. The server checks file signatures and MIME types. Treat uploaded images as public assets; do not upload private material. Body Markdown does not execute MDX or raw HTML. Support messages are private; the form reports success only after the database confirms storage. Requests can be read and triaged in `/admin/inbox`; the website sends no automatic support email.

The same Supabase project shares its live content across environments. Use separate projects for isolated staging and production content. Staging indexing rules remain in effect independently of database publication. Application code must be deployed before an older hosted build can consume these CMS features.

## Release checks

1. Install dependencies and run typecheck, lint, production build, `test:static`, `test:cms`, `node tests/deployment.mjs`, and Playwright. Use `npm ci` with the committed `package-lock.json`.
2. Deploy a preview with `NEXT_PUBLIC_DEPLOYMENT_ENV=staging`; verify `X-Robots-Tag` or page noindex, `/robots.txt` disallow, empty `/sitemap.xml`, and sample noindex.
3. Review the live route inventory and redirects, production host, product facts, pair evidence, pricing, legal pages, structured data, and Chrome Web Store link with the founder.
4. Only after approval, set `NEXT_PUBLIC_DEPLOYMENT_ENV=production` and the confirmed `NEXT_PUBLIC_SITE_URL`. Recheck canonicals, sitemap, robots, links, 404s, redirects, and real browser performance before changing DNS.

Do not change the live domain or DNS without explicit approval. Database publication does not deploy the application.

For an existing database, run `supabase/migrations/202612280004_feature_pages.sql` to add the four Features records without changing existing revisions or publication states. Open `/admin/features` and initialize the page library to save the placeholder drafts. They remain unpublished until explicitly approved and published.
