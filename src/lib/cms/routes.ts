import 'server-only'

import { managedPaths } from '@/content/cms/schema'
import { routes } from '@/config/routes'
import { getPublicPages } from './store'

export async function getSiteRoutes() {
  const pages = await getPublicPages()
  return [
    ...routes.filter(
      (route) =>
        route.status !== 'draft' &&
        !(managedPaths as readonly string[]).includes(route.path),
    ),
    ...pages.map((page) => ({
      path: page.path,
      status: page.baseline,
      title: page.content.seoTitle || page.content.title,
    })),
  ]
}
