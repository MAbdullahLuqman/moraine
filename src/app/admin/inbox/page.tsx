import Link from 'next/link'
import { requireAdmin } from '@/lib/admin/auth'
import { adminCmsClient } from '@/lib/cms/store'
import { StudioShell } from '@/components/admin/studio-shell'
import { SupportStatus } from '@/components/admin/support-status'

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>
}) {
  const user = await requireAdmin()
  const query = await searchParams
  const status = ['new', 'in_progress', 'resolved'].includes(query.status ?? '')
    ? query.status
    : ''
  const number = Math.max(
    1,
    Math.min(10000, Number.parseInt(query.page ?? '1') || 1),
  )
  const client = await adminCmsClient()
  const membership = await client.rpc('cms_is_admin')
  let request = client
    .from('cms_support_messages')
    .select('*')
    .order('created_at', { ascending: false })
    .range((number - 1) * 50, number * 50)
  if (status) request = request.eq('status', status)
  const { data, error } = await request
  const setup = membership.error || !membership.data || error
  const messages = setup ? [] : (data ?? [])
  return (
    <StudioShell email={user.email} active="inbox">
      <header className="studio-heading">
        <p className="eyebrow">Moraine / Support</p>
        <h1>Help inbox</h1>
        <p>
          Support requests sent from the Help page. Read the details, respond by
          email, and keep the request status up to date.
        </p>
      </header>
      {setup ? (
        <p className="studio-message">
          The Help inbox is not connected yet. Run the current{' '}
          <code>supabase/setup.sql</code> in your Supabase SQL Editor. It is
          safe to rerun and keeps existing records.
        </p>
      ) : (
        <>
          <form className="studio-inbox-filter" action="/admin/inbox">
            <label htmlFor="inbox-filter">Show requests</label>
            <select id="inbox-filter" name="status" defaultValue={status}>
              <option value="">All statuses</option>
              <option value="new">New</option>
              <option value="in_progress">In progress</option>
              <option value="resolved">Resolved</option>
            </select>
            <button className="studio-button" type="submit">
              Filter
            </button>
          </form>
          <div className="studio-inbox-list">
            {messages.slice(0, 50).map((message) => (
              <article
                className="studio-editor-card studio-inbox-message"
                key={message.id}
              >
                <header>
                  <div>
                    <span className="eyebrow">{message.topic}</span>
                    <h2>{message.name}</h2>
                    <a
                      href={`mailto:${message.email}?subject=${encodeURIComponent(`Moraine support · ${message.id.slice(0, 8)}`)}`}
                    >
                      {message.email}
                    </a>
                  </div>
                  <time dateTime={message.created_at}>
                    {new Intl.DateTimeFormat('en-GB', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                      timeZone: 'UTC',
                    }).format(new Date(message.created_at))}{' '}
                    UTC
                  </time>
                </header>
                <p className="studio-support-body">{message.message}</p>
                <SupportStatus
                  key={`${message.id}:${message.status}`}
                  id={message.id}
                  status={message.status}
                />
              </article>
            ))}
          </div>
          {!messages.length && (
            <p className="studio-empty">No support requests match this view.</p>
          )}
          <nav className="studio-inbox-pagination" aria-label="Inbox pages">
            {number > 1 && (
              <Link href={`/admin/inbox?page=${number - 1}&status=${status}`}>
                Previous requests
              </Link>
            )}
            {messages.length > 50 && (
              <Link href={`/admin/inbox?page=${number + 1}&status=${status}`}>
                More requests
              </Link>
            )}
          </nav>
        </>
      )}
    </StudioShell>
  )
}
