import { CmsRoute, cmsMetadata } from '@/components/content/cms-route'

export async function generateMetadata() {
  return cmsMetadata('/use-cases')
}

export default function Page() {
  return <CmsRoute path="/use-cases" />
}
