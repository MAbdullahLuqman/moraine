import { CmsRoute, cmsMetadata } from '@/components/content/cms-route'

type Props = { params: Promise<{ feature: string }> }

export async function generateMetadata({ params }: Props) {
  const { feature } = await params
  return cmsMetadata(`/${feature}`)
}

export default async function Page({ params }: Props) {
  const { feature } = await params
  return <CmsRoute path={`/${feature}`} />
}
