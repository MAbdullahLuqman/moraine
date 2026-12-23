import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import { site } from '@/config/site'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine help centre | Set up and move a chat',
  'Find answers about installing Moraine, preparing a conversation, supported files, and reviewing a draft before sending.',
  '/help',
)

const questions = [
  {
    question: 'How do I move a conversation?',
    answer:
      'Install Moraine in desktop Chrome, open the conversation you want to carry, and choose Full chat or Brief. Drop the prepared handoff into the destination assistant, review the draft and any files, then press Send yourself.',
  },
  {
    question: 'What is the difference between Full chat and Brief?',
    answer:
      'Full chat carries the conversation sequence. Brief prepares a shorter handoff using fixed rules on your device. Choose the version that gives the next assistant enough context, and check the result before sending.',
  },
  {
    question: 'Does Moraine send the message for me?',
    answer:
      'No. Moraine prepares a draft in the destination assistant. You inspect it and decide when to press Send.',
  },
  {
    question: 'Will every attachment transfer?',
    answer:
      'No. Attachment handling varies by site and file type. Check the destination draft and manually reattach any missing files before sending.',
  },
  {
    question: 'Which assistants have been checked?',
    answer:
      'The Chrome Web Store listing reports checked drag and drop on ChatGPT, Claude, Gemini and Grok. Other integrations are experimental. Exact pair behaviour still needs manual verification.',
  },
  {
    question: 'Do conversations pass through Moraine servers?',
    answer:
      'According to the current Chrome Web Store listing, conversations are prepared in your browser and do not route through Moraine servers. Review what you share with the destination assistant.',
  },
] as const

export default function Page() {
  return (
    <>
      <section className="bg-[#e9f1eb] py-16 sm:py-24">
        <div className="container-page">
          <Breadcrumbs items={[{ name: 'Help', path: '/help' }]} />
          <p className="eyebrow">Help centre</p>
          <h1 className="section-title mt-5">Help with your next handoff.</h1>
          <p className="body-lg mt-7 max-w-3xl">
            Moraine prepares an AI conversation for another assistant in desktop
            Chrome. Start with the extension, choose how much context to carry,
            and review the destination draft before you send.
          </p>
          <p className="mono mt-6 text-xs text-muted">
            Product information reviewed 2026-12-21
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/download">Get Moraine for Chrome</ButtonLink>
            <Link className="button button-outline" href="/transfer">
              Explore transfers
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page section grid gap-12 lg:grid-cols-[.65fr_1fr]">
        <div>
          <p className="eyebrow">Common questions</p>
          <h2 className="section-title mt-5">Find an answer.</h2>
          <p className="body-lg mt-6">
            File handling and formatting depend on the destination. Always
            inspect the prepared draft and reattach missing files yourself.
          </p>
        </div>
        <div className="space-y-3">
          {questions.map(({ question, answer }) => (
            <details className="surface bg-white p-5" key={question}>
              <summary className="cursor-pointer font-bold">{question}</summary>
              <p className="mt-4 leading-7 text-muted">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="container-page grid gap-8 md:grid-cols-2">
          <div>
            <p className="eyebrow">More detail</p>
            <h2 className="section-title mt-5">Keep exploring.</h2>
            <div className="mt-7 flex flex-col items-start gap-4">
              <Link
                className="font-bold text-green hover:underline"
                href="/use-cases"
              >
                Browse use cases <ArrowUpRight className="inline" size={17} />
              </Link>
              <Link
                className="font-bold text-green hover:underline"
                href="/trust"
              >
                Read the trust overview{' '}
                <ArrowUpRight className="inline" size={17} />
              </Link>
              <Link
                className="font-bold text-green hover:underline"
                href="/pricing"
              >
                Check pricing status{' '}
                <ArrowUpRight className="inline" size={17} />
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-paper p-8">
            <h2 className="text-2xl font-bold">
              Need help with a specific handoff?
            </h2>
            <p className="mt-4 leading-7 text-muted">
              Tell us which assistants you used, what you expected to move, and
              what happened. Avoid sending private conversation content unless
              you choose to share it.
            </p>
            <a
              className="mt-6 inline-flex items-center gap-2 font-bold text-green hover:underline"
              href={`mailto:${site.contactEmail}?subject=Moraine%20support`}
            >
              Email Moraine support <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
