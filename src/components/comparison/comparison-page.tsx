import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import type { comparisonSchema } from '@/content/comparisons'
import type { z } from 'zod'

export function ComparisonPage({
  comparison,
}: {
  comparison: z.infer<typeof comparisonSchema>
}) {
  return (
    <article className="container-page section">
      <Breadcrumbs
        items={[{ name: 'Comparison', path: `/compare/${comparison.slug}` }]}
      />
      <p className="eyebrow">Product comparison</p>
      <h1 className="section-title mt-5">{comparison.title}</h1>
      <p className="body-lg mt-7 max-w-3xl">{comparison.answer}</p>
      <div className="mt-12 overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-green">
              <th className="py-4">Capability</th>
              <th>Moraine</th>
              <th>Alternative</th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr
                className="border-b border-[var(--line)]"
                key={row.capability}
              >
                <th scope="row" className="py-4 pr-4">
                  {row.capability}
                </th>
                <td className="py-4 pr-4">{row.moraine}</td>
                <td className="py-4">{row.alternative}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-14 text-2xl font-bold">Limits and caveats</h2>
      <ul className="mt-4 list-disc pl-5 text-muted">
        {comparison.limitations.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="mt-10 flex gap-3">
        <ButtonLink href="/pricing" secondary>
          Pricing
        </ButtonLink>
        <ButtonLink href="/transfer">Transfer guides</ButtonLink>
      </div>
      <p className="mt-10 text-xs text-muted">
        Reviewed {comparison.reviewedAt}
      </p>
    </article>
  )
}
