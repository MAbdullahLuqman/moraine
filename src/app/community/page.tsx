import type { Metadata } from 'next'
import { InfoPage } from '@/components/marketing/info-page'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'Moraine community | Share feedback and questions',
  'Find a way to share feedback, ask for help, and explore Moraine use cases.',
  '/community',
)

export default function Page() {
  return (
    <InfoPage
      label="Community"
      title="Share what you are trying to move."
      answer="Use the help centre to find answers or contact Moraine with a question or example workflow. A public community forum has not been announced."
      sections={[
        {
          title: 'Ask for help',
          body: 'Describe the source and destination assistants, what you expected to move, and what happened. Avoid sending private conversation content unless you choose to share it.',
        },
        {
          title: 'Explore workflows',
          body: 'See how developers, researchers, everyday users, and organisations can use a reviewed handoff in desktop Chrome.',
        },
      ]}
      note="There is no public forum or community account flow on this site today. Contact and support are handled through the help centre."
      links={[
        { label: 'Help and contact', href: '/help' },
        { label: 'Browse use cases', href: '/use-cases' },
        { label: 'About Moraine', href: '/about' },
      ]}
    />
  )
}
