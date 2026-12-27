# Moraine Systems website

Next.js App Router prototype for Moraine's public website. The production domain must not be deployed from this milestone.

## Local setup

Requires Node.js 20 or newer and pnpm 10. Copy `.env.example` to `.env.local`, then run:

```sh
pnpm install
pnpm dev
```

Open http://localhost:3000. `pnpm build`, `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, and `pnpm test` are the release checks. Playwright needs `pnpm exec playwright install chromium` once.

Open http://localhost:3000/admin in development for the read-only site overview. It is unavailable in production builds.

## Deployment

Set `NEXT_PUBLIC_DEPLOYMENT_ENV=staging` on all previews. Staging disallows all crawlers and marks pages noindex. The production setting must be used only after domain, content, redirects, and product facts are approved. See [deployment procedures](docs/DEPLOYMENT.md).

Content publishing is controlled in `src/config/routes.ts` and the relevant content record. Draft routes return 404; samples render with noindex and do not enter the sitemap.
