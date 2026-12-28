import { CmsRoute, cmsMetadata } from '@/components/content/cms-route'

export async function generateMetadata() {
  return cmsMetadata('/transfer')
}

export default function Page() {
  return <CmsRoute path="/transfer" />
}
