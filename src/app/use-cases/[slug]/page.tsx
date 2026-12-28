import { CmsRoute, cmsMetadata } from '@/components/content/cms-route'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return cmsMetadata(`/use-cases/${slug}`)
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  return <CmsRoute path={`/use-cases/${slug}`} />
}
