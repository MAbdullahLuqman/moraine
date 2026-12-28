import suppliedCopy from './phase-one.json'
import { seedByPath } from './seed'
import { contentSchema, managedPathSchema } from './schema'

export const phaseOneDrafts = suppliedCopy.map((page) => {
  const path = managedPathSchema.parse(page.path)
  const seed = seedByPath.get(path)!
  const related = [
    ...new Set(
      [
        ...page.body.matchAll(/\]\(https:\/\/moraine\.systems(\/[^)#\s]*)\)/g),
      ].map((match) => match[1] || '/'),
    ),
  ]
    .filter((href) => href !== path)
    .slice(0, 8)
    .map((href) => ({
      label:
        href === '/' ? 'Moraine' : href.split('/').at(-1)!.replaceAll('-', ' '),
      href,
    }))
  return {
    path,
    content: contentSchema.parse({
      ...seed.content,
      ...page,
      reviewedAt: '2026-12-28',
      verificationDate: '',
      verificationNotes: '',
      related,
    }),
  }
})
