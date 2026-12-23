import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { assistants } from '@/content/assistants'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'AI assistant transfers | Moraine',
  'Explore supported assistant information and a labelled sample transfer guide.',
  '/transfer',
)
export default function Page() {
  return (
    <div className="container-page section">
      <Breadcrumbs items={[{ name: 'Transfers', path: '/transfer' }]} />
      <p className="eyebrow">Assistant directory</p>
      <h1 className="section-title mt-5">
        Move between assistants with context.
      </h1>
      <p className="body-lg mt-6 max-w-3xl">
        Moraine prepares transfers in desktop Chrome. The Chrome Web Store
        listing reports checked drag and drop on ChatGPT, Claude, Gemini, and
        Grok. Attachment behavior varies by destination.
      </p>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {assistants.map((a) => (
          <div className="surface p-6" key={a.id}>
            <h2 className="text-xl font-bold">{a.name}</h2>
            <p className="mt-3 text-sm leading-6 text-muted">
              {a.platform}. {a.fileHandling}.
            </p>
            <a
              className="mt-5 inline-block text-sm font-bold text-green"
              href={a.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              Official website ↗
            </a>
          </div>
        ))}
      </div>
      <div className="mt-16 border-t border-[var(--line)] pt-10">
        <h2 className="text-2xl font-bold">Sample guide</h2>
        <p className="mt-3 text-muted">
          Explore the transfer page format while compatibility details are
          checked.
        </p>
        <Link
          className="mt-5 inline-block font-bold text-green"
          href="/transfer/chatgpt-to-claude"
        >
          ChatGPT to Claude sample guide ↗
        </Link>
      </div>
    </div>
  )
}
