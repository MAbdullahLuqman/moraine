import 'server-only'

import { cache } from 'react'
import { cookies } from 'next/headers'
import { connection } from 'next/server'
import {
  createAdminAuthClient,
  requireAdmin,
  adminCookie,
} from '@/lib/admin/auth'
import { pageSeeds, seedByPath } from '@/content/cms/seed'
import {
  contentSchema,
  managedPaths,
  type PageRecord,
  type Publication,
  type Revision,
} from '@/content/cms/schema'

export class CmsSetupError extends Error {}

function missingSchema(error: { code?: string }) {
  return ['PGRST202', 'PGRST205', '42883', '42P01'].includes(error.code ?? '')
}

export async function adminCmsClient() {
  await requireAdmin()
  return createAdminAuthClient((await cookies()).get(adminCookie)!.value)
}

type PublicRow = {
  exists: boolean
  path: string
  family: PageRecord['family']
  baseline: PageRecord['baseline']
  content: unknown
  revision: number
  published_at: string | null
}

function liveRecord(row: PublicRow): PageRecord | null {
  const seed = seedByPath.get(row.path)
  if (!row.exists) return seed && seed.baseline !== 'draft' ? seed : null
  if (!row.content) return null
  return {
    path: row.path,
    family: row.family,
    baseline: row.baseline,
    content: contentSchema.parse(row.content),
  }
}

export const getPublicPage = cache(
  async (path: string): Promise<PageRecord | null> => {
    const seed = seedByPath.get(path)
    if (!seed) return null
    if (
      !process.env.NEXT_PUBLIC_SUPABASE_URL ||
      !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    )
      return seed.baseline !== 'draft' ? seed : null
    await connection()
    const { data, error } = await createAdminAuthClient().rpc(
      'cms_public_page',
      { p_path: path },
    )
    if (error) {
      if (missingSchema(error)) return seed.baseline !== 'draft' ? seed : null
      throw new Error('Published content is temporarily unavailable')
    }
    return liveRecord({ ...data, path })
  },
)

export const getPublicPages = cache(async (): Promise<PageRecord[]> => {
  const baseline = pageSeeds.filter((page) => page.baseline !== 'draft')
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  )
    return baseline
  await connection()
  const { data, error } = await createAdminAuthClient().rpc('cms_public_pages')
  if (error) {
    if (missingSchema(error)) return baseline
    throw new Error('Published content is temporarily unavailable')
  }
  return (data as PublicRow[])
    .filter((row) => (managedPaths as readonly string[]).includes(row.path))
    .map(liveRecord)
    .filter((page): page is PageRecord => Boolean(page))
})

export type StudioPage = {
  path: string
  family: PageRecord['family']
  baseline: PageRecord['baseline']
  live_revision: number | null
  archived: boolean
  published_at: string | null
  revisions: Revision[]
  publications: Publication[]
}

export async function getStudioPages(): Promise<StudioPage[]> {
  const client = await adminCmsClient()
  const membership = await client.rpc('cms_is_admin')
  if (membership.error || !membership.data)
    throw new CmsSetupError(
      'Apply the content migration and grant this account CMS administrator membership in Supabase.',
    )
  const [pages, revisions, publications] = await Promise.all([
    client.from('cms_pages').select('*').order('path'),
    client
      .from('cms_revisions')
      .select('*')
      .order('revision', { ascending: false }),
    client
      .from('cms_publications')
      .select('*')
      .order('id', { ascending: false })
      .limit(100),
  ])
  if (pages.error || revisions.error || publications.error)
    throw new CmsSetupError(
      'The content database could not be loaded. Check the migration and Supabase connection.',
    )
  return pages.data
    .filter((page) => (managedPaths as readonly string[]).includes(page.path))
    .map((page) => ({
      ...page,
      revisions: revisions.data
        .filter((revision) => revision.page_path === page.path)
        .map((revision) => ({
          ...revision,
          content: contentSchema.parse(revision.content),
        })),
      publications: publications.data.filter(
        (job) => job.page_path === page.path,
      ),
    })) as StudioPage[]
}

export async function getSiteImages() {
  const client = await adminCmsClient()
  const { data } = await client.storage
    .from('site-images')
    .list('', { limit: 100, sortBy: { column: 'created_at', order: 'desc' } })
  return [
    { name: 'Alpine horizon', url: '/brand/alpine-horizon.jpg' },
    { name: 'Moraine mark', url: '/brand/moraine-logo.jpg' },
    ...(data ?? [])
      .filter((file) => file.id)
      .map((file) => ({
        name: file.name,
        url: client.storage.from('site-images').getPublicUrl(file.name).data
          .publicUrl,
      })),
  ]
}

export function cmsError(error: { message?: string; code?: string }) {
  const messages: Record<string, string> = {
    CMS_CONFLICT:
      'Another revision was saved first. Your text is still here; copy it before refreshing and merging the latest draft.',
    CMS_FIXED_DATE:
      'The original publication date is fixed after the first save.',
    CMS_FORBIDDEN:
      'This account does not have content editing access in Supabase.',
    CMS_APPROVAL_REQUIRED: 'Approve this saved revision before publishing it.',
    CMS_REVIEW_REQUIRED:
      'Add SEO fields, limitations, useful links, and a valid content review date before approval.',
    CMS_PAIR_CHECK_REQUIRED:
      'The database still requires the previous workflow check. Run migration 202612280003_optional_workflow_checks.sql to update the publishing rule.',
    CMS_ARCHIVED:
      'Restore this archived page to a draft before approving or publishing.',
    CMS_SUPERSEDED:
      'A newer publication is already live. This older queued publication was not applied.',
    CMS_NOT_FOUND: 'This page or revision could not be found.',
  }
  if (missingSchema(error))
    return 'Apply the content migration in Supabase before saving pages.'
  return (
    messages[error.message ?? ''] ??
    'The content operation could not finish. Your draft has not been discarded. Please try again.'
  )
}
