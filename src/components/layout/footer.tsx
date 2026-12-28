import Link from 'next/link'
import Image from 'next/image'
import { storeUrl, site } from '@/config/site'
import { managedPaths } from '@/content/cms/schema'

const assistantNames: Record<string, string> = {
  chatgpt: 'ChatGPT',
  claude: 'Claude',
  'claude-conversation': 'Claude conversation exporter',
  gemini: 'Gemini',
  grok: 'Grok',
  perplexity: 'Perplexity',
  markdown: 'Markdown',
}

function guideName(path: string) {
  return path
    .split('/')
    .at(-1)!
    .split('-to-')
    .map((name) => assistantNames[name] ?? name)
    .join(' to ')
}

export function Footer({
  availablePaths,
  publishedPaths,
}: {
  availablePaths: string[]
  publishedPaths: string[]
}) {
  const childLinks = (family: string): [string, string][] =>
    managedPaths
      .filter(
        (path) =>
          path.startsWith(`/${family}/`) && publishedPaths.includes(path),
      )
      .map((path) => [guideName(path), path])
  const columns: { title: string; href?: string; links: [string, string][] }[] =
    [
      {
        title: 'Product',
        links: [
          ['How it works', '/#how-it-works'],
          ['Download', '/download'],
          ['Pricing', '/pricing'],
        ],
      },
      { title: 'Transfer', href: '/transfer', links: childLinks('transfer') },
      { title: 'Export', href: '/export', links: childLinks('export') },
      {
        title: 'Use cases',
        href: '/use-cases',
        links: [
          ['Developers', '/use-cases/developers'],
          ['Researchers', '/use-cases/researchers'],
          ['Everyday users', '/use-cases/everyday-users'],
          ['Organisations', '/use-cases/organisations'],
        ],
      },
      {
        title: 'Resources',
        links: [
          ['Help centre', '/help'],
          ['Trust center', '/trust'],
          ['Security', '/security'],
          ['Privacy', '/privacy'],
          ['Community', '/community'],
        ],
      },
      {
        title: 'Company',
        links: [
          ['About', '/about'],
          ['Contact', `mailto:${site.contactEmail}`],
          ['Chrome Web Store', storeUrl],
        ],
      },
    ]
  return (
    <footer className="bg-forest py-18 text-white">
      <div className="container-page">
        <div className="footer-intro">
          <Link
            href="/"
            className="inline-flex items-center gap-3 text-xl font-bold"
          >
            <Image
              src="/brand/moraine-logo.jpg"
              width={42}
              height={42}
              alt=""
              className="rounded-lg"
            />
            Moraine systems
          </Link>
          <p>
            Carry the work forward
            <br />
            when you change AI assistants.
          </p>
        </div>
        <div className="footer-link-grid">
          {columns.map((column) => (
            <nav key={column.title} aria-label={`Footer ${column.title}`}>
              <h2>
                {column.href && publishedPaths.includes(column.href) ? (
                  <Link href={column.href}>{column.title}</Link>
                ) : (
                  column.title
                )}
              </h2>
              <ul>
                {column.links
                  .filter(
                    ([, href]) =>
                      !href.startsWith('/') ||
                      href.startsWith('/#') ||
                      availablePaths.includes(href),
                  )
                  .map(([label, href]) => (
                    <li key={href}>
                      <Link href={href}>{label}</Link>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-18 border-t border-white/15 pt-7 text-xs text-white/55">
          © {new Date().getFullYear()} Moraine Systems. Independent of the AI
          services shown.
          {site.environment === 'staging' ? ' Staging prototype.' : ''}
        </div>
        <div className="footer-wordmark" aria-hidden="true">
          Moraine
        </div>
      </div>
    </footer>
  )
}
