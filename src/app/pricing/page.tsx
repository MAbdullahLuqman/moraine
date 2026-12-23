import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine pricing status | Free access and paid plans',
  'See what is known about Moraine free access and the status of paid plans.',
  '/pricing',
  false,
)

export default function Page() {
  return (
    <>
      <section className="bg-[#e9f1eb] py-16 sm:py-24">
        <div className="container-page">
          <Breadcrumbs items={[{ name: 'Pricing', path: '/pricing' }]} />
          <p className="eyebrow">Pricing status</p>
          <h1 className="section-title mt-5">Start with Moraine for Chrome.</h1>
          <p className="body-lg mt-7 max-w-3xl">
            The current Chrome Web Store listing describes free access. Paid
            prices, limits, entitlements, and availability are still awaiting
            confirmation. This website does not sell paid plans.
          </p>
          <p className="mono mt-6 text-xs text-muted">
            Product information reviewed 2026-12-21
          </p>
          <div className="mt-8">
            <ButtonLink href="/download">Get Moraine for Chrome</ButtonLink>
          </div>
        </div>
      </section>
      <section className="container-page section grid gap-8 md:grid-cols-2">
        <div className="surface rounded-2xl border border-[var(--line)] bg-white p-8">
          <h2 className="text-2xl font-bold">Free access</h2>
          <p className="mt-4 leading-7 text-muted">
            You can install the extension from the Chrome Web Store. Check the
            listing and extension for current limits before relying on them.
          </p>
        </div>
        <div className="surface rounded-2xl border border-[var(--line)] bg-white p-8">
          <h2 className="text-2xl font-bold">Paid and team plans</h2>
          <p className="mt-4 leading-7 text-muted">
            Pro, Teams, and Enterprise terms have not been confirmed. Contact
            Moraine to discuss requirements; no paid offer is stated here.
          </p>
        </div>
      </section>
      <section className="bg-white py-16">
        <div className="container-page">
          <h2 className="text-2xl font-bold">Before you choose</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">
            Attachment support varies by assistant, and some files need manual
            reattachment. Review the draft before sending.
          </p>
          <div className="mt-8 flex flex-wrap gap-5">
            <Link
              className="font-bold text-green hover:underline"
              href="/use-cases/organisations"
            >
              Organisation use case →
            </Link>
            <Link className="font-bold text-green hover:underline" href="/help">
              Help centre →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
