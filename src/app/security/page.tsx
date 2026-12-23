import type { Metadata } from 'next'
import { InfoPage } from '@/components/marketing/info-page'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine security overview | Current product information',
  'Current public information about Moraine conversation handoffs and security questions still under review.',
  '/security',
  false,
)

export default function Page() {
  return (
    <InfoPage
      label="Security"
      title="Review the handoff before you send."
      answer="The current Chrome Web Store listing says Moraine prepares transfers in your browser and does not route conversations through Moraine servers. You inspect the destination draft and choose when to press Send."
      sections={[
        {
          title: 'Your review step',
          body: 'Check the text and any attachments in the destination assistant. Some files require manual reattachment, and support varies by site.',
        },
        {
          title: 'Questions for an evaluation',
          body: 'Confirm which assistants and conversation types your organisation permits, then test the workflow with non-sensitive content before wider use.',
        },
      ]}
      note="This is a product overview, not an audited security statement. Security controls, certifications, and organisation policies have not been verified for publication."
      links={[
        { label: 'Trust overview', href: '/trust' },
        { label: 'Privacy overview', href: '/privacy' },
        { label: 'Help centre', href: '/help' },
      ]}
    />
  )
}
