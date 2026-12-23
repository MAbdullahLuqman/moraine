import { site } from '@/config/site'

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          ...data,
        }).replace(/</g, '\\u003c'),
      }}
    />
  )
}

export const organization = {
  '@type': 'Organization',
  name: 'Moraine Systems',
  url: site.url,
}
export const website = { '@type': 'WebSite', name: 'Moraine', url: site.url }
export const software = {
  '@type': 'SoftwareApplication',
  name: 'Moraine',
  applicationCategory: 'ProductivityApplication',
  operatingSystem: 'Chrome',
  url: site.url,
  description:
    'Browser extension for preparing AI conversation transfers between supported assistants.',
}
export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: new URL(item.path, site.url).toString(),
  })),
})
export const article = (
  title: string,
  path: string,
  datePublished: string,
) => ({
  '@type': 'Article',
  headline: title,
  mainEntityOfPage: new URL(path, site.url).toString(),
  datePublished,
  author: organization,
  publisher: organization,
})
export const blogPosting = (
  title: string,
  path: string,
  datePublished: string,
) => ({ ...article(title, path, datePublished), '@type': 'BlogPosting' })
