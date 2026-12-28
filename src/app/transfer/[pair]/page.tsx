import { CmsRoute, cmsMetadata } from '@/components/content/cms-route'

type Props = { params: Promise<{ pair: string }> }

export async function generateMetadata({ params }: Props) {
  const { pair } = await params
  return cmsMetadata(`/transfer/${pair}`)
}

export default async function Page({ params }: Props) {
  const { pair } = await params
  return <CmsRoute path={`/transfer/${pair}`} />
}
