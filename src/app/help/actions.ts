'use server'

import { revalidatePath } from 'next/cache'
import { z } from 'zod'
import { createAdminAuthClient } from '@/lib/admin/auth'
import { adminCmsClient } from '@/lib/cms/store'

const supportSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  topic: z.enum(['installation', 'transfer', 'export', 'account', 'other']),
  message: z.string().trim().min(20).max(5000),
})

export async function submitSupport(form: FormData) {
  if (form.get('website'))
    return { error: 'The request could not be accepted.' }
  const parsed = supportSchema.safeParse(Object.fromEntries(form))
  if (!parsed.success)
    return {
      error:
        'Add your name, a valid email address, a topic, and a message between 20 and 5,000 characters.',
    }
  try {
    const { data, error } = await createAdminAuthClient().rpc(
      'cms_submit_support',
      {
        p_name: parsed.data.name,
        p_email: parsed.data.email,
        p_topic: parsed.data.topic,
        p_message: parsed.data.message,
      },
    )
    if (error)
      return {
        error:
          error.message === 'SUPPORT_RATE_LIMIT'
            ? 'Three requests have already been sent with this email in the last hour. Please wait before sending another.'
            : 'Your request could not be saved. Please try again or email Moraine using the link on this page.',
      }
    if (typeof data !== 'string')
      return { error: 'The request could not be confirmed. Please try again.' }
    return { receipt: data }
  } catch {
    return {
      error:
        'Support is temporarily unavailable. Your message is still here; please try again.',
    }
  }
}

export async function updateSupportStatus(id: string, status: string) {
  const client = await adminCmsClient()
  const parsed = z
    .object({
      id: z.string().uuid(),
      status: z.enum(['new', 'in_progress', 'resolved']),
    })
    .safeParse({ id, status })
  if (!parsed.success)
    return { error: 'Choose a valid support request and status.' }
  const { error } = await client.rpc('cms_update_support', {
    p_id: parsed.data.id,
    p_status: parsed.data.status,
  })
  if (error)
    return { error: 'The support status could not be saved. Please try again.' }
  revalidatePath('/admin/inbox')
  return { success: true }
}
