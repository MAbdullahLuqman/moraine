import { notFound } from 'next/navigation'
import { requireAdmin } from '@/lib/admin/auth'
import { getSiteImages } from '@/lib/cms/store'
import { loadLibrary, SetupNotice } from '@/components/admin/page-library'
import { StudioShell } from '@/components/admin/studio-shell'
import { RevisionEditor } from '@/components/admin/revision-editor'
import { managedPathSchema } from '@/content/cms/schema'
import { pageSeeds, seedByPath } from '@/content/cms/seed'

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ path: string[] }>
  searchParams: Promise<{ revision?: string; edit?: string }>
}) {
  const path = `/${(await params).path.join('/')}`
  if (!managedPathSchema.safeParse(path).success) notFound()
  const user = await requireAdmin()
  const { pages, setupError } = await loadLibrary()
  const page = pages.find((item) => item.path === path)!
  const seed = seedByPath.get(path)!
  const { revision, edit } = await searchParams
  const selected = revision
    ? page.revisions.find((item) => item.revision === Number(revision))
    : page.revisions[0]
  if (revision && !selected) notFound()
  const initial = selected ?? {
    page_path: path,
    revision: 0,
    content: seed.content,
    approved_at: null,
    created_at: '',
  }
  const images = setupError
    ? [
        { name: 'Alpine horizon', url: '/brand/alpine-horizon.jpg' },
        { name: 'Moraine mark', url: '/brand/moraine-logo.jpg' },
      ]
    : await getSiteImages()
  return (
    <StudioShell email={user.email} active={page.family}>
      <SetupNotice error={setupError} needsImport={false} />
      <RevisionEditor
        key={`${path}:${initial.revision}:${page.revisions[0]?.revision ?? 0}:${edit ?? ''}`}
        page={page}
        revisions={page.revisions}
        initial={initial}
        images={images}
        directory={pageSeeds.filter((item) => item.baseline !== 'draft')}
        publication={page.publications[0]}
        setupRequired={Boolean(setupError)}
        startEditing={edit === '1'}
      />
    </StudioShell>
  )
}
