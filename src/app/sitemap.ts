import type { MetadataRoute } from 'next'
import { getSiteRoutes } from '@/lib/cms/routes'
import { site } from '@/config/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return site.environment === 'production'
    ? (await getSiteRoutes())
        .filter((route) => route.status === 'published')
        .map((route) => ({
          url: new URL(route.path, site.url).toString(),
        }))
    : []
}
