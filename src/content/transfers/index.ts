import { z } from 'zod'

const transferSchema = z.object({
  slug: z.string(),
  source: z.string(),
  destination: z.string(),
  intent: z.string(),
  title: z.string(),
  description: z.string(),
  answer: z.string(),
  steps: z.array(z.string()),
  attachments: z.string(),
  codeFormatting: z.string(),
  modes: z.string(),
  limitations: z.array(z.string()),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })),
  related: z.array(z.string()),
  productVerification: z.enum(['pending', 'verified']),
  reviewedAt: z.string().nullable(),
  status: z.enum(['sample', 'published', 'draft']),
})

export const transfers = transferSchema.array().parse([
  {
    slug: 'chatgpt-to-claude',
    source: 'ChatGPT',
    destination: 'Claude',
    intent: 'How to move a ChatGPT conversation to Claude',
    title: 'ChatGPT to Claude transfer | Moraine sample',
    description:
      'A labelled sample showing how a ChatGPT to Claude transfer guide will work.',
    answer:
      'Moraine can prepare a ChatGPT conversation for a new Claude chat in your browser. Review the draft and any supported attachments before you send it.',
    steps: [
      'Open the source conversation and Claude in desktop Chrome.',
      'Choose Full chat or Brief in Moraine.',
      'Drag the prepared transfer to Claude, review the draft, then press Send yourself.',
    ],
    attachments:
      'Exact attachment types for this pair are pending verification. Some files may need manual reattachment.',
    codeFormatting:
      'Code formatting behavior is pending pair specific verification.',
    modes:
      'Full chat carries the transcript; Brief is a shorter, rule based version. Review either before sending.',
    limitations: [
      'This is a sample page, not a compatibility guarantee.',
      'Assistant interfaces and file acceptance can change.',
    ],
    faqs: [
      {
        question: 'Does Moraine send the message automatically?',
        answer: 'No. You review the draft and press Send.',
      },
    ],
    related: [],
    productVerification: 'pending',
    reviewedAt: null,
    status: 'sample',
  },
])
