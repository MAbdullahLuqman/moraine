import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ArrowUpRight,
  BookOpen,
  CircleAlert,
  FileText,
  Layers3,
} from 'lucide-react'
import { SpotlightCard } from '@/components/admin/spotlight-card'
import { routes } from '@/config/routes'
import { assistants } from '@/content/assistants'
import { comparisons } from '@/content/comparisons'
import { transfers } from '@/content/transfers'
import { useCases } from '@/content/use-cases'

export const metadata: Metadata = {
  title: 'Site overview | Moraine',
  robots: { index: false, follow: false },
}

export default function Page() {
  if (process.env.NODE_ENV !== 'development') notFound()

  const published = routes.filter((route) => route.status === 'published')
  const samples = routes.filter((route) => route.status === 'sample')
  const drafts = routes.filter((route) => route.status === 'draft')

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" aria-label="Admin sections">
        <div className="admin-sidebar-brand">M / SITE STUDIO</div>
        <p className="admin-sidebar-caption">Local workspace</p>
        <nav aria-label="Admin">
          <a href="#overview" className="admin-sidebar-link">
            <Layers3 size={17} /> Overview
          </a>
          <a href="#routes" className="admin-sidebar-link">
            <FileText size={17} /> Routes
          </a>
          <a href="#review" className="admin-sidebar-link">
            <CircleAlert size={17} /> Review queue
          </a>
        </nav>
        <p className="admin-sidebar-note">
          This panel reads repository content. Edit and review the source files
          before publishing.
        </p>
      </aside>

      <div className="admin-main">
        <div className="admin-topline">
          <span>EDITORIAL OPERATIONS / OVERVIEW</span>
          <span className="admin-environment">Development only</span>
        </div>

        <section
          id="overview"
          className="admin-intro"
          aria-labelledby="admin-title"
        >
          <p className="eyebrow">Moraine systems</p>
          <h1 id="admin-title">Your site, at a glance.</h1>
          <p>
            Review what is published, what stays out of search, and what still
            needs evidence before release.
          </p>
        </section>

        <section className="admin-metrics" aria-label="Route status totals">
          {[
            {
              label: 'Published pages',
              count: published.length,
              detail: 'In the public route registry',
              tone: 'green',
            },
            {
              label: 'Noindex samples',
              count: samples.length,
              detail: 'Visible for review only',
              tone: 'amber',
            },
            {
              label: 'Draft routes',
              count: drafts.length,
              detail: 'Not available as pages',
              tone: 'slate',
            },
          ].map((item) => (
            <SpotlightCard key={item.label}>
              <div
                className={`admin-metric-accent admin-metric-${item.tone}`}
              />
              <p className="admin-metric-label">{item.label}</p>
              <strong className="admin-metric-number">
                {item.count.toString().padStart(2, '0')}
              </strong>
              <p className="admin-metric-detail">{item.detail}</p>
            </SpotlightCard>
          ))}
        </section>

        <div className="admin-columns">
          <section
            id="routes"
            className="admin-panel"
            aria-labelledby="routes-title"
          >
            <div className="admin-panel-heading">
              <div>
                <p className="eyebrow">Content inventory</p>
                <h2 id="routes-title">Routes</h2>
              </div>
              <span>{routes.length} total</span>
            </div>
            <div className="admin-route-list">
              {routes.map((route) => (
                <div className="admin-route" key={route.path}>
                  <div>
                    <strong>{route.title}</strong>
                    <code>{route.path}</code>
                  </div>
                  <div className="admin-route-end">
                    <span
                      className={`admin-status admin-status-${route.status}`}
                    >
                      {route.status}
                    </span>
                    {route.status !== 'draft' && (
                      <Link
                        href={route.path}
                        aria-label={`View ${route.title}`}
                      >
                        <ArrowUpRight size={17} />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="admin-side-panels">
            <section
              id="review"
              className="admin-panel"
              aria-labelledby="review-title"
            >
              <div className="admin-panel-heading">
                <div>
                  <p className="eyebrow">Before release</p>
                  <h2 id="review-title">Review queue</h2>
                </div>
                <CircleAlert size={20} aria-hidden="true" />
              </div>
              <ul className="admin-review-list">
                <li>Confirm the production host and legacy URL redirects.</li>
                <li>
                  Recheck the homepage assistant count against the extension.
                </li>
                <li>
                  Verify transfer pairs, files, and code formatting before
                  publication.
                </li>
                <li>Approve pricing, privacy, and security language.</li>
              </ul>
            </section>

            <section className="admin-panel" aria-labelledby="records-title">
              <div className="admin-panel-heading">
                <div>
                  <p className="eyebrow">Repository content</p>
                  <h2 id="records-title">Content records</h2>
                </div>
                <BookOpen size={20} aria-hidden="true" />
              </div>
              <dl className="admin-records">
                <div>
                  <dt>Assistants</dt>
                  <dd>{assistants.length}</dd>
                </div>
                <div>
                  <dt>Use cases</dt>
                  <dd>{useCases.length}</dd>
                </div>
                <div>
                  <dt>Transfer guides</dt>
                  <dd>{transfers.length}</dd>
                </div>
                <div>
                  <dt>Comparisons</dt>
                  <dd>{comparisons.length}</dd>
                </div>
              </dl>
              <p className="admin-records-note">
                Source files are the current publishing workflow. Changes
                require editorial review and a new build.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
