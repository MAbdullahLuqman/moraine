import type { Metadata } from 'next'
import { InfoPage } from '@/components/marketing/info-page'
import { pageMetadata } from '@/lib/seo/metadata'

export const metadata: Metadata = pageMetadata(
  'About Moraine | Move AI conversations forward',
  'Learn what Moraine does, how its browser handoff works, and where to find help.',
  '/about',
)

export default function Page() {
  return (
    <InfoPage
      label="About"
      title="Make your next AI conversation a continuation."
      answer="Moraine is a desktop Chrome extension that prepares an existing AI conversation for another assistant. You can choose a Full chat or a shorter rule based Brief, review the draft, and press Send yourself."
      sections={[
        {
          title: 'What Moraine does',
          body: 'It helps you carry useful context forward, with options to copy text or save Markdown. The Chrome Web Store listing reports checked drag and drop on ChatGPT, Claude, Gemini, and Grok.',
        },
        {
          title: 'Independent by design',
          body: 'Moraine is independent of the AI assistants it works with. It does not send the destination message automatically.',
        },
      ]}
      note="Other integrations are experimental. Attachment handling varies by site, and some files need manual reattachment."
      links={[
        { label: 'How it works', href: '/#how-it-works' },
        { label: 'Get Moraine', href: '/download' },
        { label: 'Help centre', href: '/help' },
      ]}
    />
  )
}
