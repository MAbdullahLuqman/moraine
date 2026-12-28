import Link from 'next/link'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'

export function InfoPage({
  label,
  title,
  answer,
  sections,
  links,
  note,
}: {
  label: string
  title: string
  answer: string
  sections: { title: string; body: string }[]
  links: { label: string; href: string }[]
  note: string
}) {
  return (
    <>
      <section className="interior-hero">
        <div className="container-page">
          <Breadcrumbs
            items={[{ name: label, path: `/${label.toLowerCase()}` }]}
          />
          <p className="eyebrow">{label}</p>
          <h1 className="section-title mt-5 max-w-4xl">{title}</h1>
          <p className="body-lg mt-7 max-w-3xl">{answer}</p>
          <p className="interior-reviewed">
            Product information reviewed 2026-12-21
          </p>
          <p className="mono mt-6 text-xs text-muted">
            Product information reviewed 2026-12-21
          </p>
        </div>
      </section>
      <section className="interior-facts container-page section grid gap-8 md:grid-cols-2">
        {sections.map((section, index) => (
          <div
            className="surface rounded-2xl border border-[var(--line)] bg-white p-8"
            key={section.title}
          >
            <span className="eyebrow">0{index + 1} / Moraine</span>
            <h2 className="text-2xl font-bold">{section.title}</h2>
            <p className="mt-4 leading-7 text-muted">{section.body}</p>
          </div>
        ))}
      </section>
      <section className="interior-checks bg-white py-16">
        <div className="container-page">
          <h2 className="text-2xl font-bold">What to check</h2>
          <p className="mt-4 max-w-3xl leading-7 text-muted">{note}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {links.map((link) => (
              <Link
                className="font-bold text-green hover:underline"
                href={link.href}
                key={link.href}
              >
                {link.label} →
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
