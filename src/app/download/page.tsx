import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight,
  Check,
  Chrome,
  FileText,
  Layers3,
  Send,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { storeUrl } from '@/config/site'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Download Moraine for Chrome',
  'Install the Moraine Chrome extension to prepare and review conversation transfers.',
  '/download',
)

export default function Page() {
  return (
    <>
      <section className="interior-hero download-hero">
        <div className="container-page">
          <Breadcrumbs items={[{ name: 'Download', path: '/download' }]} />
          <p className="eyebrow">A small extension. A new starting point.</p>
          <h1 className="section-title mt-5 max-w-4xl">
            Take your next
            <br />
            <em>conversation further.</em>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Install Moraine in desktop Chrome. Carry the work behind your
            conversation into a draft you can review before sending.
          </p>
          <div className="mt-9">
            <ButtonLink href={storeUrl}>
              <Chrome size={19} /> Add to Chrome
            </ButtonLink>
          </div>
          <p className="interior-reviewed">
            Desktop Chrome · Independent of the assistants you use
          </p>
        </div>
      </section>
      <section className="download-steps container-page">
        <div className="editorial-section-heading">
          <div>
            <p className="eyebrow">Your first handoff</p>
            <h2>Three steps to your next chapter.</h2>
          </div>
        </div>
        <ol>
          {[
            {
              icon: Layers3,
              title: 'Choose a conversation',
              body: 'Open the chat you want to continue in desktop Chrome.',
            },
            {
              icon: FileText,
              title: 'Prepare your context',
              body: 'Choose Full chat or a shorter Brief. Check selected files.',
            },
            {
              icon: Send,
              title: 'Make the next move',
              body: 'Review the draft in the destination assistant, then press Send yourself.',
            },
          ].map(({ icon: Icon, title, body }, index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <Icon size={27} />
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="download-check container-page">
        <div>
          <Check size={25} />
          <h2>Review before you send.</h2>
        </div>
        <p>
          Transfer and attachment support varies by site. Reattach missing files
          and check formatting in the destination draft. Moraine is independent
          of the assistants it works with.
        </p>
        <Link href="/help">
          Get help with the first handoff <ArrowRight size={17} />
        </Link>
      </section>
    </>
  )
}
