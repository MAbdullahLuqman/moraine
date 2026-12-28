import 'server-only'

import { createClient } from '@supabase/supabase-js'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { z } from 'zod'

export const adminCookie = 'moraine-admin'

export function adminAuthConfigured() {
  return Boolean(
    z
      .url({ protocol: /^https?$/ })
      .safeParse(process.env.NEXT_PUBLIC_SUPABASE_URL).success &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY.startsWith(
      'sb_secret_',
    ) &&
    process.env.ADMIN_USER_IDS?.trim(),
  )
}

export function createAdminAuthClient(token?: string) {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      global: {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        fetch: (input, init) => fetch(input, { ...init, cache: 'no-store' }),
      },
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    },
  )
}

export function isAdmin(user: { id: string; email_confirmed_at?: string }) {
  return Boolean(
    user.email_confirmed_at &&
    process.env.ADMIN_USER_IDS?.split(',')
      .map((id) => id.trim())
      .filter(Boolean)
      .includes(user.id),
  )
}

export async function requireAdmin() {
  const token = (await cookies()).get(adminCookie)?.value
  if (!adminAuthConfigured() || !token) redirect('/admin/login')

  try {
    const { data, error } = await createAdminAuthClient().auth.getUser(token)
    if (!error && data.user && isAdmin(data.user)) return data.user
  } catch {
    // Auth outages must never grant access.
  }
  redirect('/admin/login?error=session')
}
