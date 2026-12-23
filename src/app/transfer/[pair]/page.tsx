import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { transfers } from '@/content/transfers'
import { pageMetadata } from '@/lib/seo/metadata'
import { TransferPage } from '@/components/transfer/transfer-page'

export function generateStaticParams() {
  return transfers
    .filter((t) => t.status !== 'draft')
    .map((t) => ({ pair: t.slug }))
}
export const dynamicParams = false
export async function generateMetadata({
  params,
}: {
  params: Promise<{ pair: string }>
}): Promise<Metadata> {
  const { pair } = await params
  const transfer = transfers.find(
    (t) => t.slug === pair && t.status !== 'draft',
  )
  return transfer
    ? pageMetadata(
        transfer.title,
        transfer.description,
        `/transfer/${pair}`,
        transfer.status === 'published',
      )
    : {}
}
export default async function Page({
  params,
}: {
  params: Promise<{ pair: string }>
}) {
  const { pair } = await params
  const transfer = transfers.find(
    (t) => t.slug === pair && t.status !== 'draft',
  )
  if (!transfer) notFound()
  return <TransferPage transfer={transfer} />
}
