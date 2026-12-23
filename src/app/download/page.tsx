import type { Metadata } from 'next'
import { ButtonLink } from '@/components/ui/button-link'
import { storeUrl } from '@/config/site'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Download Moraine for Chrome',
  'Install the Moraine Chrome extension to prepare and review conversation transfers.',
  '/download',
)
export default function Page() {
  return (
    <section className="container-page section min-h-[60vh]">
      <p className="eyebrow">Download</p>
      <h1 className="section-title mt-5 max-w-3xl">
        Take your next conversation further.
      </h1>
      <p className="body-lg mt-6 max-w-2xl">
        Install Moraine from the Chrome Web Store. Open a conversation in
        desktop Chrome, prepare a Full chat or Brief, then review the draft in
        the destination assistant before you send.
      </p>
      <div className="mt-9">
        <ButtonLink href={storeUrl}>Add to Chrome</ButtonLink>
      </div>
      <p className="mt-6 text-sm text-muted">
        Transfer and attachment support varies by site. Moraine is independent
        of the assistants it works with.
      </p>
    </section>
  )
}
