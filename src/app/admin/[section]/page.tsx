import { notFound } from 'next/navigation'
import { families, type PageRecord } from '@/content/cms/schema'
import { requireAdmin } from '@/lib/admin/auth'
import { StudioShell } from '@/components/admin/studio-shell'
import {
  CollectionHeader,
  loadLibrary,
  PageLibrary,
  SetupNotice,
} from '@/components/admin/page-library'

export default async function Page({
  params,
}: {
  params: Promise<{ section: string }>
}) {
  const { section } = await params
  if (!families.includes(section as PageRecord['family'])) notFound()
  const user = await requireAdmin()
  const { pages, setupError } = await loadLibrary()
  const collection = pages.filter((page) => page.family === section)
  return (
    <StudioShell email={user.email} active={section}>
      <CollectionHeader family={section as PageRecord['family']} />
      <SetupNotice
        error={setupError}
        needsImport={collection.some((page) => !page.revisions.length)}
      />
      <PageLibrary pages={collection} setupError={setupError} />
    </StudioShell>
  )
}
