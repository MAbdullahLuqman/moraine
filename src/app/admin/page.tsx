import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { requireAdmin } from '@/lib/admin/auth'
import { StudioShell } from '@/components/admin/studio-shell'
import {
  loadLibrary,
  PageLibrary,
  SetupNotice,
} from '@/components/admin/page-library'
import { families, familyLabels } from '@/content/cms/schema'
import { ImportPhaseOne } from '@/components/admin/setup-controls'

export const metadata: Metadata = {
  title: 'Site studio | Moraine',
  robots: { index: false, follow: false },
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>
}) {
  const user = await requireAdmin()
  const { view } = await searchParams
  const { pages, setupError } = await loadLibrary()
  const review = view === 'review'
  const visible = review
    ? pages.filter(
        (page) =>
          !page.archived &&
          page.revisions[0] &&
          page.revisions[0].revision !== page.live_revision,
      )
    : pages
  const live = pages.filter(
    (page) =>
      !page.archived && page.live_revision && page.baseline !== 'sample',
  ).length
  const samples = pages.filter(
    (page) =>
      !page.archived && page.live_revision && page.baseline === 'sample',
  ).length
  return (
    <StudioShell email={user.email}>
      <header className="studio-heading">
        <p className="eyebrow">
          Editorial operations / {review ? 'Review queue' : 'Overview'}
        </p>
        <h1>
          {review ? 'Ready for another look.' : 'Your site, at a glance.'}
        </h1>
        <p>
          One home for your landing pages and guides. Shape the draft, review
          the details, then make it live.
        </p>
      </header>
      <SetupNotice
        error={setupError}
        needsImport={pages.some((page) => !page.revisions.length)}
      />
      <ImportPhaseOne disabled={Boolean(setupError)} />
      <section className="studio-metrics" aria-label="Content totals">
        {[
          ['Published pages', live],
          ['Noindex samples', samples],
          [
            'Draft routes',
            pages.filter((page) => !page.archived && !page.live_revision)
              .length,
          ],
        ].map(([label, count]) => (
          <div key={label}>
            <span>{label}</span>
            <strong>{setupError ? '—' : String(count).padStart(2, '0')}</strong>
          </div>
        ))}
      </section>
      <div className="studio-collections">
        {families.map((family) => (
          <Link href={`/admin/${family}`} key={family}>
            <span className="eyebrow">Collection</span>
            <h2>{familyLabels[family]}</h2>
            <p>
              {pages.filter((page) => page.family === family).length} pages ·
              {familyLabels[family]}
            </p>
            <ArrowUpRight size={20} />
          </Link>
        ))}
      </div>
      <section>
        <div className="studio-list-heading">
          <h2>
            {review ? 'Revisions awaiting review or publication' : 'All pages'}
          </h2>
          <span>{visible.length} pages</span>
        </div>
        <PageLibrary pages={visible} setupError={setupError} />
        {review && visible.length === 0 && (
          <p className="studio-empty">
            No saved changes are waiting for review.
          </p>
        )}
      </section>
    </StudioShell>
  )
}
