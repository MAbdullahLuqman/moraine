import { notFound } from 'next/navigation'
import { getPublicPage, getPublicPages } from '@/lib/cms/store'
import { pageMetadata } from '@/lib/seo/metadata'
import { ContentPage } from './content-page'

export async function cmsMetadata(path: string) {
  const page = await getPublicPage(path)
  if (!page) return { robots: { index: false, follow: false } }
  const metadata = pageMetadata(
    page.content.seoTitle || page.content.title,
    page.content.seoDescription || page.content.summary,
    path,
    page.baseline === 'published',
  )
  if (page.content.sharingImage) {
    metadata.openGraph = {
      ...metadata.openGraph,
      images: [{ url: page.content.sharingImage, alt: page.content.title }],
    }
    metadata.twitter = {
      ...metadata.twitter,
      images: [page.content.sharingImage],
    }
  }
  return metadata
}

export async function CmsRoute({ path }: { path: string }) {
  const [page, directory] = await Promise.all([
    getPublicPage(path),
    getPublicPages(),
  ])
  if (!page) notFound()
  return <ContentPage page={page} directory={directory} />
}
