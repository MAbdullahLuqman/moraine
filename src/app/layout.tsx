import type { Metadata } from 'next'
import { Navigation } from '@/components/layout/navigation'
import { Footer } from '@/components/layout/footer'
import { JsonLd, organization, website, software } from '@/lib/seo/schema'
import { site } from '@/config/site'
import { getSiteRoutes } from '@/lib/cms/routes'
import '@/styles/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots:
    site.environment === 'production'
      ? undefined
      : { index: false, follow: false },
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const siteRoutes = await getSiteRoutes()
  const availablePaths = siteRoutes.map((route) => route.path)
  const publishedPaths = siteRoutes
    .filter((route) => route.status === 'published')
    .map((route) => route.path)
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-3"
        >
          Skip to content
        </a>
        <Navigation availablePaths={availablePaths} />
        <main id="main">{children}</main>
        <Footer
          availablePaths={availablePaths}
          publishedPaths={publishedPaths}
        />
        <JsonLd data={organization} />
        <JsonLd data={website} />
        <JsonLd data={software} />
      </body>
    </html>
  )
}
