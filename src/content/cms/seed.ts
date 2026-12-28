import { useCases } from '@/content/use-cases'
import { transfers } from '@/content/transfers'
import { contentSchema, type PageContent, type PageRecord } from './schema'

const basics = {
  language: 'en' as const,
  publicationDate: '2026-12-21',
  reviewedAt: '2026-12-21',
  readingMinutes: 3,
  sharingImage: '/brand/alpine-horizon.jpg',
  verificationDate: '',
  verificationNotes: '',
  related: [
    { label: 'Get Moraine for Chrome', href: '/download' },
    { label: 'Help centre', href: '/help' },
  ],
}

function record(
  path: string,
  baseline: PageRecord['baseline'],
  content: Partial<PageContent> &
    Pick<PageContent, 'title' | 'summary' | 'body' | 'limitations'>,
  family = path.split('/')[1] as PageRecord['family'],
): PageRecord {
  return {
    path,
    family,
    baseline,
    content: contentSchema.parse({
      ...basics,
      seoTitle: content.title,
      seoDescription: content.summary,
      ...content,
    }),
  }
}

const pairs = [
  ['chatgpt-to-claude', 'ChatGPT', 'Claude'],
  ['gemini-to-claude', 'Gemini', 'Claude'],
  ['chatgpt-to-gemini', 'ChatGPT', 'Gemini'],
  ['gemini-to-chatgpt', 'Gemini', 'ChatGPT'],
  ['claude-to-chatgpt', 'Claude', 'ChatGPT'],
  ['chatgpt-to-perplexity', 'ChatGPT', 'Perplexity'],
]

export const pageSeeds: PageRecord[] = [
  ...[
    ['/context-preservation', 'Context preservation'],
    ['/conversation-brief', 'Conversation Brief'],
    ['/attachment-transfer', 'Attachment transfer'],
    ['/token-preview', 'Token preview'],
  ].map(([path, title]) =>
    record(
      path,
      'draft',
      {
        title,
        summary: `An unpublished editorial draft for the ${title.toLowerCase()} feature page. Add reviewed copy before publishing.`,
        body: `## ${title}\n\nThis page is an unpublished draft. Add the feature description, current behavior, useful instructions, and limitations before approval.`,
        limitations:
          'Feature behavior and limitations need editorial review before publication.',
        reviewedAt: '',
        publicationDate: '2026-12-28',
      },
      'features',
    ),
  ),
  record('/transfer', 'published', {
    title: 'A new assistant. The same train of thought.',
    summary:
      'Prepare a conversation in desktop Chrome, choose Full chat or a shorter Brief, and review the draft in your next assistant before sending.',
    body: '## Take the work behind the answer\n\nA useful conversation holds more than its last response. Earlier instructions, decisions, and the files you chose can matter just as much.\n\n## From one chat to the next\n\n1. Open the source conversation in desktop Chrome.\n2. Choose Full chat or Brief in Moraine and check selected files.\n3. Review the destination draft, reattach missing files, and press Send yourself.\n\n## Choose the right amount of context\n\nFull chat carries the conversation sequence. Brief prepares a shorter, rule-based handoff. Inspect either version before sharing it with another assistant.',
    limitations:
      'Attachment support, formatting, and destination interfaces vary. Pair guides require a current manual check; a listed assistant does not guarantee every transfer pair works.',
  }),
  ...pairs.map(([slug, source, destination]) => {
    const existing = transfers.find((item) => item.slug === slug)
    return record(`/transfer/${slug}`, existing ? 'sample' : 'draft', {
      title: `${source} to ${destination}: carry the conversation forward.`,
      summary:
        existing?.description ??
        `An editorial draft for moving context from ${source} to ${destination}. Exact pair behavior must be checked before this guide is published.`,
      body: `## Before you begin\n\n${existing?.answer ?? `This ${source} to ${destination} guide is awaiting a manual compatibility check. It does not yet establish that this pair is supported.`}\n\n## Prepare the handoff\n\n${(existing?.steps ?? ['Open the source conversation in desktop Chrome.', 'Choose Full chat or Brief and inspect the prepared context.', 'Check the destination draft and any files before sending.']).map((step, i) => `${i + 1}. ${step}`).join('\n')}\n\n## Files and formatting\n\nExact attachment types and code formatting for this pair are pending verification. Some files may need manual reattachment.\n\n## Who presses Send?\n\nYou do. Moraine prepares a draft for you to review.`,
      limitations:
        'This guide is pending a current manual pair check. Assistant interfaces and file acceptance can change. Do not treat this draft as a compatibility guarantee.',
      reviewedAt: '',
    })
  }),
  record('/export', 'published', {
    title: 'Keep a copy. Keep the context.',
    summary:
      'Explore ways to keep a conversation, from a structured Moraine Thread file to readable notes. Review the saved result and keep original files separately.',
    body: '## Give your conversation a place to live\n\nA conversation can become working notes, a project reference, or context you return to later. Moraine’s product listing describes Moraine Thread, a structured JSON conversation format. Check the installed extension and inspect the resulting file.\n\n## Choose the right format\n\nKeep a structured conversation when message order and reusable context matter. For a readable PDF, use a browser or document printing workflow. For Markdown notes, preserve the conversation in a text editor with headings, speaker labels, and code fences. These alternatives should not be confused with native extension export buttons.\n\n## Review what you keep\n\nCompare the saved conversation with the original. Check message order, links, lists, and code. A reference to an attachment does not establish that the original file is embedded.',
    limitations:
      'Export behavior can vary by source website and extension version. A Markdown file should not be assumed to contain original attachment files or to be a complete account backup.',
  }),
  ...[
    'chatgpt',
    'claude-conversation',
    'gemini',
    'grok',
    'chatgpt-to-markdown',
  ].map((slug) => {
    const name =
      slug === 'chatgpt-to-markdown' || slug === 'chatgpt'
        ? 'ChatGPT'
        : slug === 'claude-conversation'
          ? 'Claude'
          : slug[0].toUpperCase() + slug.slice(1)
    return record(`/export/${slug}`, 'draft', {
      title:
        slug === 'chatgpt-to-markdown'
          ? 'From a ChatGPT conversation to Markdown.'
          : `Keep your ${name} conversation within reach.`,
      summary: `An editorial guide to preparing ${name} conversation text for your notes. Confirm the current source-specific export workflow before relying on these steps.`,
      body: `## Start with the conversation\n\nOpen the ${name} conversation you want to keep in desktop Chrome. Review which messages and files you intend to retain.\n\n## Prepare text for your notes\n\nMoraine’s product description includes copying text and saving Markdown. Confirm that the installed extension exposes the appropriate action on this source website.\n\n## Review before you keep it\n\nOpen the prepared text or Markdown in your notes editor. Compare the content, links, lists, and code with the source conversation. Keep original files separately.\n\n## Before this guide is published\n\nAn editor should verify the current ${name} workflow and replace any provisional instructions with the observed steps.`,
      limitations:
        'Source-specific export behavior needs editorial verification. Do not assume attachment files are embedded, that every format is supported, or that this replaces the assistant’s account export tools.',
      reviewedAt: '',
    })
  }),
  record('/use-cases', 'published', {
    title: 'Good work deserves a next chapter.',
    summary:
      'Keep your work moving between AI assistants. Moraine prepares an existing conversation in desktop Chrome for another supported assistant, ready for your review.',
    body: '## Find your workflow\n\nA debugging thread, a research question, a half-finished plan: each has a history worth keeping. Choose Full chat when the sequence matters or a shorter Brief when the next step needs less background.\n\n## Review the handoff\n\nCheck the destination draft, formatting, and files before pressing Send. The next assistant may respond differently to the same context.',
    limitations:
      'File support and formatting vary by destination. Some files need manual reattachment. Moving context does not verify the new assistant’s answer.',
  }),
  ...useCases.map((item) =>
    record(`/use-cases/${item.slug}`, 'published', {
      title: item.title.split(' | ')[0],
      summary: item.answer,
      seoTitle: item.title,
      seoDescription: item.description,
      body: `## Keep the work behind the answer\n\n${item.situation}\n\n## How to use Moraine\n\n${item.steps.map((step, i) => `${i + 1}. ${step}`).join('\n')}\n\n## ${item.question}\n\n${item.faqAnswer}`,
      limitations: item.limitation,
      reviewedAt: item.reviewedAt,
    }),
  ),
]

export const seedByPath = new Map(pageSeeds.map((page) => [page.path, page]))
