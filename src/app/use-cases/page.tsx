import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import { useCases } from '@/content/use-cases'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'AI conversation use cases | Moraine',
  'Explore how developers, researchers, everyday users, and organisations can prepare AI conversations for another assistant.',
  '/use-cases',
)

const publishedUseCases = useCases.filter((item) => item.status === 'published')

export default function Page() {
  return (
    <>
      <section className="bg-[#e9f1eb] py-16 sm:py-24">
        <div className="container-page">
          <Breadcrumbs items={[{ name: 'Use cases', path: '/use-cases' }]} />
          <p className="eyebrow">Where Moraine helps</p>
          <h1 className="section-title mt-5 max-w-4xl">
            Keep your work moving between AI assistants.
          </h1>
          <p className="body-lg mt-7 max-w-3xl">
            Moraine prepares an existing conversation in desktop Chrome for
            another supported assistant. Choose Full chat or a shorter Brief,
            then review the destination draft before you send it.
          </p>
          <p className="mono mt-6 text-xs text-muted">
            Product information reviewed 2026-12-21
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/download">Get Moraine for Chrome</ButtonLink>
            <Link className="button button-outline" href="/transfer">
              Explore assistant transfers
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page section">
        <p className="eyebrow">Explore by audience</p>
        <h2 className="section-title mt-5">Find your workflow.</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {publishedUseCases.map((item, index) => (
            <article
              className="surface flex flex-col rounded-2xl border border-[var(--line)] bg-white p-8"
              key={item.slug}
            >
              <span className="mono text-xs font-bold text-green">
                0{index + 1} / 0{publishedUseCases.length}
              </span>
              <h3 className="mt-7 text-2xl font-bold tracking-tight">
                {item.name}
              </h3>
              <p className="mt-3 leading-7 text-muted">{item.description}</p>
              <p className="mt-5 border-t border-[var(--line)] pt-5 text-sm leading-6 text-muted">
                {item.situation}
              </p>
              <Link
                className="mt-7 inline-flex items-center gap-2 self-start font-bold text-green hover:underline"
                href={`/use-cases/${item.slug}`}
              >
                Explore {item.name.toLowerCase()} <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-8 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Before you switch</p>
            <h2 className="section-title mt-5">Review the handoff.</h2>
          </div>
          <div>
            <p className="body-lg">
              File support and formatting vary by destination. Some files need
              manual reattachment, and the new assistant may respond differently
              to the same context. Check the draft and any files before pressing
              Send.
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 font-bold text-green hover:underline"
              href="/trust"
            >
              Read about trust and privacy <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
