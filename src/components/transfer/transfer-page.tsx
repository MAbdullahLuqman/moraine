import Link from 'next/link'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import { storeUrl } from '@/config/site'
import type { transfers } from '@/content/transfers'

export function TransferPage({
  transfer,
}: {
  transfer: (typeof transfers)[number]
}) {
  return (
    <article className="container-page section">
      <Breadcrumbs
        items={[
          { name: 'Transfers', path: '/transfer' },
          {
            name: `${transfer.source} to ${transfer.destination}`,
            path: `/transfer/${transfer.slug}`,
          },
        ]}
      />
      <div className="max-w-3xl">
        <p className="eyebrow">
          {transfer.status === 'sample'
            ? 'Sample guide / compatibility pending'
            : 'Transfer guide'}
        </p>
        <h1 className="section-title mt-5">
          How to move a {transfer.source} conversation to {transfer.destination}
        </h1>
        <p className="body-lg mt-7">{transfer.answer}</p>
        {transfer.status === 'sample' && (
          <p className="mt-6 rounded-xl border border-[#b6d6c2] bg-[#e9f4eb] p-4 text-sm leading-6">
            <strong>Sample page:</strong> The flow below illustrates this page
            template. Pair specific attachment and formatting behavior has not
            been verified. This page is excluded from search indexing.
          </p>
        )}
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={storeUrl}>Add to Chrome</ButtonLink>
          <ButtonLink href="/transfer" secondary>
            Explore assistants
          </ButtonLink>
        </div>
      </div>
      <div className="mt-18 grid gap-14 lg:grid-cols-[1fr_300px]">
        <div>
          <section>
            <h2 className="text-3xl font-bold tracking-tight">Steps</h2>
            <ol className="mt-6 space-y-4">
              {transfer.steps.map((step, i) => (
                <li className="surface flex gap-5 p-5" key={step}>
                  <span className="mono text-green">0{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
          <section className="mt-16">
            <h2 className="text-3xl font-bold tracking-tight">
              What to expect
            </h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <tbody>
                  {[
                    ['Attachments', transfer.attachments],
                    ['Code and formatting', transfer.codeFormatting],
                    ['Full chat or Brief', transfer.modes],
                  ].map(([name, value]) => (
                    <tr className="border-b border-[var(--line)]" key={name}>
                      <th scope="row" className="w-44 py-4 pr-4 align-top">
                        {name}
                      </th>
                      <td className="py-4 text-muted">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="mt-16">
            <h2 className="text-3xl font-bold tracking-tight">Limitations</h2>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-muted">
              {transfer.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="mt-16">
            <h2 className="text-3xl font-bold tracking-tight">Questions</h2>
            {transfer.faqs.map((faq) => (
              <div className="mt-5" key={faq.question}>
                <h3 className="font-bold">{faq.question}</h3>
                <p className="mt-2 text-muted">{faq.answer}</p>
              </div>
            ))}
          </section>
        </div>
        <aside className="surface h-fit p-6">
          <h2 className="font-bold">Related resources</h2>
          <ul className="mt-4 space-y-3 text-sm text-green">
            <li>
              <Link href="/download">Download Moraine</Link>
            </li>
            <li>
              <Link href="/transfer">Supported assistants</Link>
            </li>
            <li>
              <Link href="/trust">Trust overview</Link>
            </li>
            {transfer.related.map((path) => (
              <li key={path}>
                <Link href={`/transfer/${path}`}>
                  {path.replaceAll('-', ' ')}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
      <p className="mt-16 text-xs text-muted">
        Product verification: {transfer.productVerification}. Editorial review:{' '}
        {transfer.reviewedAt || 'pending'}.
      </p>
    </article>
  )
}
