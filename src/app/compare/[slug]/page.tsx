import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { comparisons } from '@/content/comparisons'
import { ComparisonPage } from '@/components/comparison/comparison-page'
import { pageMetadata } from '@/lib/seo/metadata'

export function generateStaticParams() {
  return comparisons
    .filter((c) => c.status === 'published')
    .map((c) => ({ slug: c.slug }))
}
export const dynamicParams = false
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const comparison = comparisons.find(
    (c) => c.slug === slug && c.status === 'published',
  )
  return comparison
    ? pageMetadata(comparison.title, comparison.description, `/compare/${slug}`)
    : {}
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const comparison = comparisons.find(
    (c) => c.slug === slug && c.status === 'published',
  )
  if (!comparison) notFound()
  return <ComparisonPage comparison={comparison} />
}
