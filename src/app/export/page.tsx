import { CmsRoute, cmsMetadata } from '@/components/content/cms-route'

export async function generateMetadata() {
  return cmsMetadata('/export')
}

export default function Page() {
  return <CmsRoute path="/export" />
}
