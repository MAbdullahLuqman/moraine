import { z } from 'zod'

export const comparisonSchema = z.object({
  slug: z.string(),
  title: z.string(),
  description: z.string(),
  answer: z.string(),
  rows: z.array(
    z.object({
      capability: z.string(),
      moraine: z.string(),
      alternative: z.string(),
    }),
  ),
  limitations: z.array(z.string()),
  reviewedAt: z.string(),
  status: z.enum(['published', 'draft']),
})

export const comparisons: z.infer<typeof comparisonSchema>[] = []
