import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { useCases } from '@/content/use-cases'
import { pageMetadata } from '@/lib/seo/metadata'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import { site } from '@/config/site'

export const dynamicParams = false

export function generateStaticParams() {
  return useCases
    .filter((item) => item.status === 'published')
    .map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = useCases.find(
    (entry) => entry.slug === slug && entry.status === 'published',
  )
  return item
    ? pageMetadata(item.title, item.description, `/use-cases/${slug}`)
    : {}
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = useCases.find(
    (entry) => entry.slug === slug && entry.status === 'published',
  )
  if (!item) notFound()

  return (
    <>
      <section className="bg-[#e9f1eb] py-16 sm:py-24">
        <div className="container-page">
          <Breadcrumbs
            items={[
              { name: 'Use cases', path: '/use-cases' },
              { name: item.name, path: `/use-cases/${slug}` },
            ]}
          />
          <p className="eyebrow">Moraine for {item.name}</p>
          <h1 className="section-title mt-5 max-w-4xl">
            {item.title.split(' | ')[0]}
          </h1>
          <p className="body-lg mt-7 max-w-3xl">{item.answer}</p>
          <p className="mono mt-7 text-xs text-muted">
            Product information reviewed {item.reviewedAt}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/download">Get Moraine for Chrome</ButtonLink>
            {slug === 'organisations' && (
              <ButtonLink
                href={`mailto:${site.contactEmail}?subject=Moraine%20organisation%20enquiry`}
                secondary
              >
                Discuss your requirements
              </ButtonLink>
            )}
            <Link className="button button-outline" href="/#how-it-works">
              See how it works <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
      <section className="section container-page">
        <div className="grid gap-12 md:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="eyebrow">The situation</p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight">
              Keep the work behind the answer.
            </h2>
          </div>
          <p className="body-lg">{item.situation}</p>
        </div>
      </section>
      <section className="section bg-white">
        <div className="container-page">
          <p className="eyebrow">Practical workflow</p>
          <h2 className="section-title mt-5">How to use Moraine</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {item.steps.map((step, index) => (
              <li
                className="rounded-2xl border border-[var(--line)] p-7"
                key={step}
              >
                <span className="mono text-sm text-green">
                  0{index + 1} / 03
                </span>
                <p className="mt-8 leading-7">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section container-page">
        <div className="max-w-3xl">
          <p className="eyebrow">Before you send</p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight">
            What to check
          </h2>
          <p className="body-lg mt-5">{item.limitation}</p>
          <h2 className="mt-14 text-2xl font-bold">{item.question}</h2>
          <p className="body-lg mt-4">{item.faqAnswer}</p>
        </div>
      </section>
      <section className="bg-forest py-16 text-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-7">
          <div>
            <h2 className="text-3xl font-bold">Explore the handoff</h2>
            <p className="mt-3 text-white/70">
              See supported assistants, or try the example workflow.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="button bg-white text-ink" href="/transfer">
              Supported assistants
            </Link>
            <Link
              className="button border border-white/40 text-white"
              href="/trust"
            >
              Trust center
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
