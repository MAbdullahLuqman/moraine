import Link from 'next/link'
import Image from 'next/image'
import { storeUrl, site } from '@/config/site'

const columns = [
  [
    'Product',
    ['How it works', '/#how-it-works'],
    ['Download', '/download'],
    ['Pricing', '/pricing'],
  ],
  [
    'Solutions',
    ['All use cases', '/use-cases'],
    ['Individuals', '/use-cases/everyday-users'],
    ['Developers', '/use-cases/developers'],
    ['Researchers', '/use-cases/researchers'],
    ['Teams', '/use-cases/organisations'],
    ['Enterprise', '/use-cases/organisations'],
  ],
  [
    'Resources',
    ['Transfer directory', '/transfer'],
    ['Sample transfer', '/transfer/chatgpt-to-claude'],
    ['Help centre', '/help'],
    ['Trust center', '/trust'],
    ['Security', '/security'],
    ['Privacy', '/privacy'],
    ['Community', '/community'],
  ],
  [
    'Company',
    ['About', '/about'],
    ['Contact', `mailto:${site.contactEmail}`],
    ['Chrome Web Store', storeUrl],
  ],
] as const

export function Footer() {
  return (
    <footer className="bg-forest py-18 text-white">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div>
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
            <p className="mt-4 max-w-56 text-sm leading-6 text-white/60">
              Carry the work forward when you change AI assistants.
            </p>
          </div>
          {columns.map(([title, ...links]) => (
            <div key={title}>
              <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-white/50">
                {title}
              </h2>
              <ul className="space-y-3">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-white/80 hover:text-white"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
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
