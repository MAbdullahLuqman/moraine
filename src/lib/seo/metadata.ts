import type { Metadata } from 'next'
import { site } from '@/config/site'

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  index = true,
): Metadata {
  const url = new URL(path, site.url).toString()
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: {
      index: site.environment === 'production' && index,
      follow: site.environment === 'production' && index,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Moraine',
      type: 'website',
      images: [
        {
          url: new URL('/opengraph-image', site.url).toString(),
          width: 1200,
          height: 630,
          alt: 'Moraine — move your AI conversations',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [new URL('/opengraph-image', site.url).toString()],
    },
  }
}
