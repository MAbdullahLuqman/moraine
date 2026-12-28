'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { adminCmsClient, cmsError } from '@/lib/cms/store'
import {
  approvalProblems,
  contentSchema,
  managedPathSchema,
  type Publication,
} from '@/content/cms/schema'
import { pageSeeds } from '@/content/cms/seed'
import { phaseOneDrafts } from '@/content/cms/phase-one'

function refreshPages(path?: string) {
  revalidatePath('/admin', 'layout')
  if (path) revalidatePath(path)
  revalidatePath('/sitemap.xml')
  revalidatePath('/transfer')
  revalidatePath('/export')
  revalidatePath('/use-cases')
}

export async function initializeContent() {
  const client = await adminCmsClient()
  const { error } = await client.rpc('cms_initialize', {
    p_pages: pageSeeds.map((page) => ({
      path: page.path,
      content: page.content,
    })),
  })
  if (error) return { error: cmsError(error) }
  refreshPages()
  return { success: true }
}

export async function importPhaseOneContent() {
  const client = await adminCmsClient()
  const initialized = await client.rpc('cms_initialize', {
    p_pages: pageSeeds.map((page) => ({
      path: page.path,
      content: page.content,
    })),
  })
  if (initialized.error) return { error: cmsError(initialized.error) }
  let imported = 0
  for (const page of phaseOneDrafts) {
    const { data, error } = await client
      .from('cms_revisions')
      .select('*')
      .eq('page_path', page.path)
      .order('revision', { ascending: false })
      .limit(1)
      .single()
    if (error) return { error: cmsError(error) }
    const content = {
      ...page.content,
      publicationDate: data.content.publicationDate,
    }
    if (
      JSON.stringify(contentSchema.parse(data.content)) ===
      JSON.stringify(contentSchema.parse(content))
    )
      continue
    const saved = await client.rpc('cms_save_revision', {
      p_path: page.path,
      p_expected: data.revision,
      p_content: content,
    })
    if (saved.error) return { error: cmsError(saved.error) }
    imported++
  }
  refreshPages()
  return { imported }
}

export async function saveContent(
  path: string,
  expected: number,
  input: unknown,
) {
  const client = await adminCmsClient()
  const parsed = z
    .object({
      path: managedPathSchema,
      expected: z.number().int().min(0),
      content: contentSchema,
    })
    .safeParse({ path, expected, content: input })
  if (!parsed.success)
    return {
      error: parsed.error.issues
        .map((issue) => `${issue.path.join('.')}: ${issue.message}`)
        .join(' '),
    }
  const { data, error } = await client.rpc('cms_save_revision', {
    p_path: parsed.data.path,
    p_expected: parsed.data.expected,
    p_content: parsed.data.content,
  })
  if (error) return { error: cmsError(error) }
  refreshPages()
  return { revision: Number(data) }
}

export async function approveContent(path: string, revision: number) {
  const client = await adminCmsClient()
  managedPathSchema.parse(path)
  z.number().int().positive().parse(revision)
  const { data, error: readError } = await client
    .from('cms_revisions')
    .select('content')
    .eq('page_path', path)
    .eq('revision', revision)
    .single()
  if (readError) return { error: cmsError(readError) }
  const content = contentSchema.safeParse(data.content)
  if (!content.success)
    return {
      error:
        'This revision contains invalid fields. Edit and save a corrected draft.',
    }
  const problems = approvalProblems(path, content.data)
  if (problems.length) return { error: problems.join(' ') }
  const { error } = await client.rpc('cms_approve_revision', {
    p_path: path,
    p_revision: revision,
  })
  if (error) return { error: cmsError(error) }
  refreshPages()
  return { success: true }
}

export async function queuePublication(path: string, revision: number) {
  const client = await adminCmsClient()
  managedPathSchema.parse(path)
  z.number().int().positive().parse(revision)
  const { data, error } = await client.rpc('cms_queue_publication', {
    p_path: path,
    p_revision: revision,
  })
  if (error) return { error: cmsError(error) }
  refreshPages()
  return { id: Number(data) }
}

export async function finishPublication(id: number) {
  const client = await adminCmsClient()
  z.number().int().positive().parse(id)
  const { data, error } = await client.rpc('cms_process_publication', {
    p_id: id,
  })
  if (error) return { error: cmsError(error) }
  const publication = data as Publication
  refreshPages(publication.page_path)
  return publication.status === 'failed'
    ? { error: cmsError({ message: publication.error ?? '' }) }
    : { publication }
}

export async function archiveContent(path: string, archived: boolean) {
  const client = await adminCmsClient()
  managedPathSchema.parse(path)
  z.boolean().parse(archived)
  const { error } = await client.rpc('cms_archive_page', {
    p_path: path,
    p_archived: archived,
  })
  if (error) return { error: cmsError(error) }
  refreshPages(path)
  return { success: true }
}

export async function uploadContentImage(form: FormData) {
  const client = await adminCmsClient()
  const file = form.get('image')
  if (!(file instanceof File) || file.size === 0 || file.size > 4194304)
    return { error: 'Choose an image under 4 MB.' }
  const bytes = new Uint8Array(await file.arrayBuffer())
  const signature = Array.from(bytes.slice(0, 12), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
  const type = signature.startsWith('89504e470d0a1a0a')
    ? ['image/png', 'png']
    : signature.startsWith('ffd8ff')
      ? ['image/jpeg', 'jpg']
      : signature.startsWith('474946383761') ||
          signature.startsWith('474946383961')
        ? ['image/gif', 'gif']
        : signature.startsWith('52494646') &&
            signature.slice(16, 24) === '57454250'
          ? ['image/webp', 'webp']
          : null
  if (!type || type[0] !== file.type)
    return {
      error:
        'Upload a PNG, JPEG, GIF, or WebP image with a matching file type.',
    }
  const name = `${crypto.randomUUID()}.${type[1]}`
  const { error } = await client.storage
    .from('site-images')
    .upload(name, bytes, { contentType: type[0], upsert: false })
  if (error)
    return {
      error:
        'The image could not be uploaded. Check the site-images bucket and its admin access policy.',
    }
  return {
    url: client.storage.from('site-images').getPublicUrl(name).data.publicUrl,
  }
}
