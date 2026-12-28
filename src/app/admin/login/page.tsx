import type { Metadata } from 'next'
import { signIn } from '@/app/admin/actions'
import { adminAuthConfigured } from '@/lib/admin/auth'

export const metadata: Metadata = {
  title: 'Admin sign in | Moraine',
  robots: { index: false, follow: false },
}

const errors: Record<string, string> = {
  configuration: 'Admin sign-in is not configured yet.',
  credentials: 'Unable to sign in with these credentials.',
  unavailable: 'Sign-in is temporarily unavailable. Please try again.',
  session: 'Your session is invalid or expired. Please sign in again.',
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams
  const configured = adminAuthConfigured()

  return (
    <section className="admin-login" aria-labelledby="login-title">
      <p className="eyebrow">Moraine / Site studio</p>
      <h1 id="login-title">Admin sign in</h1>
      <p>Sign in with your approved administrator account.</p>
      {!configured && (
        <p role="status">
          Sign-in is unavailable until the site owner configures Supabase and
          approves an administrator account.
        </p>
      )}
      {error && errors[error] && <p role="alert">{errors[error]}</p>}
      <form action={signIn}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          maxLength={254}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          maxLength={1024}
          required
        />
        <button
          className="button button-primary"
          type="submit"
          disabled={!configured}
        >
          {configured ? 'Sign in' : 'Sign-in unavailable'}
        </button>
      </form>
    </section>
  )
}
