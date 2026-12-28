import Link from 'next/link'
import { ArrowUpRight, FileText } from 'lucide-react'
import { pageSeeds } from '@/content/cms/seed'
import { familyLabels, type PageRecord } from '@/content/cms/schema'
import { CmsSetupError, getStudioPages, type StudioPage } from '@/lib/cms/store'
import { InitializeLibrary } from './setup-controls'

export async function loadLibrary() {
  try {
    return { pages: await getStudioPages(), setupError: '' }
  } catch (error) {
    if (!(error instanceof CmsSetupError)) throw error
    return {
      setupError: error.message,
      pages: pageSeeds.map((page) => ({
        path: page.path,
        family: page.family,
        baseline: page.baseline,
        live_revision: null,
        archived: false,
        published_at: null,
        revisions: [],
        publications: [],
      })) as StudioPage[],
    }
  }
}

export function SetupNotice({
  error,
  needsImport,
}: {
  error: string
  needsImport: boolean
}) {
  if (error)
    return (
      <section className="studio-setup">
        <FileText size={22} />
        <div>
          <h2>Connect your content database</h2>
          <p>{error}</p>
          <p>
            Run <code>supabase/migrations/202612280001_content_studio.sql</code>{' '}
            in the Supabase SQL Editor, then reload this page. Your existing
            public content stays available during setup.
          </p>
        </div>
      </section>
    )
  if (needsImport)
    return (
      <section className="studio-setup">
        <FileText size={22} />
        <div>
          <h2>Your page library is ready to import</h2>
          <p>
            Import all 18 page records. Existing published content keeps its
            status; new transfer and export guides start as drafts. Existing
            saved revisions are preserved.
          </p>
          <InitializeLibrary />
        </div>
      </section>
    )
  return null
}

export function PageLibrary({
  pages,
  setupError = '',
}: {
  pages: StudioPage[]
  setupError?: string
}) {
  return (
    <div className="studio-library">
      {pages.map((page) => {
        const latest = page.revisions[0]
        const seed = pageSeeds.find((item) => item.path === page.path)!
        const state = setupError
          ? 'Setup required'
          : page.archived
            ? 'Archived'
            : !latest
              ? 'Not saved'
              : page.live_revision === latest.revision
                ? page.baseline === 'sample'
                  ? 'Sample'
                  : 'Live'
                : latest.approved_at
                  ? 'Approved'
                  : 'Draft'
        const landing = page.path === `/${page.family}`
        return (
          <Link
            className="studio-library-row"
            key={page.path}
            href={`/admin/pages${page.path}`}
          >
            <span className={`studio-page-icon ${landing ? 'is-landing' : ''}`}>
              <FileText size={20} />
            </span>
            <span className="studio-page-title">
              <small>
                {landing
                  ? `${familyLabels[page.family]} landing page`
                  : `${familyLabels[page.family]} guide`}
              </small>
              <strong>{latest?.content.title ?? seed.content.title}</strong>
              <code>{page.path}</code>
            </span>
            <span
              className={`studio-status studio-status-${state.toLowerCase().replaceAll(' ', '-')}`}
            >
              {state}
            </span>
            <span className="studio-row-revision">
              {latest ? `Rev ${latest.revision}` : '—'}
            </span>
            <ArrowUpRight size={18} />
          </Link>
        )
      })}
    </div>
  )
}

export function CollectionHeader({ family }: { family: PageRecord['family'] }) {
  return (
    <header className="studio-heading">
      <p className="eyebrow">Page collections / {familyLabels[family]}</p>
      <h1>{familyLabels[family]}</h1>
      <p>
        Edit the main landing page and every guide beneath it. Save a revision,
        review it, and publish when it is ready.
      </p>
    </header>
  )
}
