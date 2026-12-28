'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { z } from 'zod'
import {
  adminAuthConfigured,
  adminCookie,
  createAdminAuthClient,
  isAdmin,
} from '@/lib/admin/auth'

const credentials = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(1024),
})

export async function signIn(formData: FormData) {
  if (!adminAuthConfigured()) redirect('/admin/login?error=configuration')
  const parsed = credentials.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })
  if (!parsed.success) redirect('/admin/login?error=credentials')

  let session
  try {
    const { data, error } =
      await createAdminAuthClient().auth.signInWithPassword(parsed.data)
    if (!error && data.user && isAdmin(data.user)) session = data.session
  } catch {
    redirect('/admin/login?error=unavailable')
  }
  if (!session) redirect('/admin/login?error=credentials')

  const cookieStore = await cookies()
  // shortcut: no refresh token is stored; sign in again when the access token expires.
  cookieStore.set(adminCookie, session.access_token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: Math.max(
      0,
      (session.expires_at ?? 0) - Math.floor(Date.now() / 1000),
    ),
  })
  redirect('/admin')
}

export async function signOut() {
  const cookieStore = await cookies()
  cookieStore.set(adminCookie, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/admin',
    maxAge: 0,
  })
  redirect('/admin/login')
}
