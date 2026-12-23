import type { MetadataRoute } from 'next'
import { publicRoutes } from '@/config/routes'
import { site } from '@/config/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return site.environment === 'production'
    ? publicRoutes.map((route) => ({
        url: new URL(route.path, site.url).toString(),
      }))
    : []
}
