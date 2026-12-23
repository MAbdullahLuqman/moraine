import type { Metadata } from 'next'
import { InfoPage } from '@/components/marketing/info-page'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine privacy overview | Current product information',
  'Current public information about Moraine conversation handling and the status of its privacy policy.',
  '/privacy',
  false,
)

export default function Page() {
  return (
    <InfoPage
      label="Privacy"
      title="Know what you choose to share."
      answer="According to the current Chrome Web Store listing, Moraine prepares a conversation in your browser without routing it through Moraine servers. The destination assistant receives what you choose to send after reviewing the draft."
      sections={[
        {
          title: 'Extension handoffs',
          body: 'Choose Full chat or a shorter Brief and inspect the prepared content. Check selected attachments and remove anything you do not want to share.',
        },
        {
          title: 'Website data',
          body: 'This staging website has no active analytics provider. Website analytics and extension privacy need separate review before a final policy is published.',
        },
      ]}
      note="This overview is not a legal privacy policy. Data retention, cookies, extension permissions, and production website practices still require an approved policy."
      links={[
        { label: 'Trust overview', href: '/trust' },
        { label: 'Security overview', href: '/security' },
        { label: 'Help centre', href: '/help' },
      ]}
    />
  )
}
