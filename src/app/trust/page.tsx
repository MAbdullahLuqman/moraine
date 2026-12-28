import type { Metadata } from 'next'
import { InfoPage } from '@/components/marketing/info-page'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine trust center',
  'How Moraine prepares transfers in your browser and what to review before sending.',
  '/trust',
)

export default function Page() {
  return (
    <InfoPage
      label="Trust"
      title="Know what moves, and when."
      answer="Moraine prepares conversation transfers in your browser. According to the Chrome Web Store listing, conversations do not route through Moraine servers. You inspect the draft and decide when to press Send."
      sections={[
        {
          title: 'Your review step',
          body: 'Check the text and any attachments in the destination assistant. File support and formatting vary; some files need manual reattachment. Remove anything you do not want to share.',
        },
        {
          title: 'Your next assistant',
          body: 'The destination assistant receives the content you choose to send. Consider its data practices and your organisation’s policies before sharing sensitive material.',
        },
        {
          title: 'Website analytics',
          body: 'This staging website has no active analytics provider. Any future website analytics require a separate review from extension privacy.',
        },
        {
          title: 'An informed evaluation',
          body: 'Test representative, non-sensitive conversations before relying on a workflow. Exact pair behavior, file handling, security statements and formal policies still need review.',
        },
      ]}
      note="Source: public Chrome Web Store listing, reviewed 21 December 2026. This is a product overview, not a security audit or approved legal privacy policy."
      links={[
        { label: 'Privacy overview', href: '/privacy' },
        { label: 'Security overview', href: '/security' },
        { label: 'Help centre', href: '/help' },
      ]}
    />
  )
}
