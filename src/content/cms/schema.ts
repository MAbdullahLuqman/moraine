import { z } from 'zod'

export const families = ['transfer', 'export', 'use-cases'] as const
export const familyLabels = {
  transfer: 'Transfers',
  export: 'Export',
  'use-cases': 'Use cases',
}
export const managedPaths = [
  '/transfer',
  '/transfer/chatgpt-to-claude',
  '/transfer/gemini-to-claude',
  '/transfer/chatgpt-to-gemini',
  '/transfer/gemini-to-chatgpt',
  '/transfer/claude-to-chatgpt',
  '/transfer/chatgpt-to-perplexity',
  '/export',
  '/export/chatgpt',
  '/export/claude-conversation',
  '/export/gemini',
  '/export/grok',
  '/export/chatgpt-to-markdown',
  '/use-cases',
  '/use-cases/developers',
  '/use-cases/researchers',
  '/use-cases/everyday-users',
  '/use-cases/organisations',
] as const

export const managedPathSchema = z.enum(managedPaths)
const date = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/)
  .refine((value) => {
    const parsed = new Date(value)
    return (
      !Number.isNaN(parsed.valueOf()) &&
      parsed.toISOString().slice(0, 10) === value
    )
  }, 'Choose a valid date')

export const imageSchema = z
  .string()
  .max(2000)
  .refine(
    (value) =>
      !value ||
      /^\/(?!\/)[a-zA-Z0-9/_.-]+$/.test(value) ||
      /^https:\/\/[^/]+\/storage\/v1\/object\/public\/site-images\/[a-zA-Z0-9/_.-]+$/.test(
        value,
      ),
    'Choose a site image or upload an image to the site library',
  )

export const contentSchema = z.object({
  sourceDocument: z.enum(['', 'phase-1-2026-12-28']).default(''),
  title: z.string().trim().min(5).max(160),
  summary: z.string().trim().min(20).max(600),
  body: z.string().trim().min(30).max(100000),
  language: z.literal('en'),
  publicationDate: date,
  readingMinutes: z.number().int().min(1).max(120),
  seoTitle: z.string().trim().max(160),
  seoDescription: z.string().trim().max(320),
  sharingImage: imageSchema,
  limitations: z.string().trim().max(4000),
  reviewedAt: z.union([date, z.literal('')]),
  verificationDate: z.union([date, z.literal('')]),
  verificationNotes: z.string().trim().max(6000),
  related: z
    .array(
      z.object({
        label: z.string().trim().min(1).max(100),
        href: z
          .string()
          .regex(/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?(?:#[a-z0-9-]+)?$/),
      }),
    )
    .max(8),
})

export type PageContent = z.infer<typeof contentSchema>
export type PageRecord = {
  path: string
  family: (typeof families)[number]
  content: PageContent
  baseline: 'published' | 'sample' | 'draft'
}
export type Revision = {
  page_path: string
  revision: number
  content: PageContent
  created_at: string
  approved_at: string | null
}
export type Publication = {
  id: number
  page_path: string
  revision: number
  status: 'queued' | 'live' | 'failed'
  error: string | null
  created_at: string
}

export function approvalProblems(path: string, content: PageContent) {
  const problems: string[] = []
  if (!content.seoTitle.trim() || !content.seoDescription.trim())
    problems.push('Add both SEO fields.')
  if (content.limitations.trim().length < 20)
    problems.push('Describe the page’s limitations.')
  if (
    !content.reviewedAt ||
    content.reviewedAt > new Date().toISOString().slice(0, 10)
  )
    problems.push('Add a content review date that is not in the future.')
  if (!content.related.length)
    problems.push('Add at least one useful related link.')
  if (
    path.startsWith('/transfer/') ||
    content.sourceDocument === 'phase-1-2026-12-28'
  ) {
    const checked = Date.parse(content.verificationDate)
    const age = Date.now() - checked
    if (
      !Number.isFinite(checked) ||
      age < 0 ||
      age > 90 * 86400000 ||
      content.verificationNotes.trim().length < 20
    ) {
      problems.push(
        'Record a manual workflow check from the last 90 days, including the transfer or exported file and its limitations.',
      )
    }
  }
  return problems
}
