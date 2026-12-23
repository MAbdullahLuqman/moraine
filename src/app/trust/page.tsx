import type { Metadata } from 'next'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine trust center',
  'How Moraine prepares transfers in your browser and what to review before sending.',
  '/trust',
)
export default function Page() {
  return (
    <article className="container-page section max-w-4xl">
      <p className="eyebrow">Trust center</p>
      <h1 className="section-title mt-5">Know what moves, and when.</h1>
      <p className="body-lg mt-6">
        Moraine prepares conversation transfers in your browser. According to
        the current Chrome Web Store listing, it does not route your
        conversations through Moraine servers or automatically send a message to
        the destination assistant.
      </p>
      <h2 className="mt-12 text-2xl font-bold">Your review step</h2>
      <p className="mt-4 leading-7 text-muted">
        Check the draft and any attachments before pressing Send. Some
        assistants receive text instead of files, and some files require manual
        reattachment.
      </p>
      <h2 className="mt-10 text-2xl font-bold">Website analytics</h2>
      <p className="mt-4 leading-7 text-muted">
        This staging website has no active analytics provider. Any future
        website analytics will be reviewed separately from the extension’s
        privacy behavior and will not collect conversation content.
      </p>
      <p className="mt-10 text-xs text-muted">
        Source: current public Chrome Web Store listing. Last reviewed 21
        December 2026. Security and privacy overviews are available; formal
        policy language still requires founder review.
      </p>
    </article>
  )
}
