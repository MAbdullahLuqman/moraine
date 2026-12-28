import Link from 'next/link'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  FileText,
  Check,
  Layers3,
} from 'lucide-react'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { ButtonLink } from '@/components/ui/button-link'
import { Markdown } from './markdown'
import {
  familyLabels,
  managedPaths,
  type PageRecord,
} from '@/content/cms/schema'
import { routes } from '@/config/routes'

function pageLabel(path: string) {
  const name = path.split('/').at(-1)!
  return name
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .replaceAll('Chatgpt', 'ChatGPT')
}

export function ContentPage({
  page,
  directory = [],
  preview = false,
}: {
  page: PageRecord
  directory?: PageRecord[]
  preview?: boolean
}) {
  const { content, family, path } = page
  const exact = content.sourceDocument === 'phase-1-2026-12-28'
  const landing = path === `/${family}`
  const children = directory.filter(
    (item) =>
      item.family === family &&
      item.path !== `/${family}` &&
      item.path !== path,
  )
  const parentLive = directory.some((item) => item.path === `/${family}`)
  const available = new Set([
    ...directory.map((item) => item.path),
    ...routes
      .filter(
        (route) =>
          route.status !== 'draft' &&
          !(managedPaths as readonly string[]).includes(route.path),
      )
      .map((route) => route.path),
  ])
  const headings = content.body
    .split('\n')
    .flatMap((line, index) =>
      line.startsWith('## ')
        ? [{ title: line.slice(3), id: `section-${index + 1}` }]
        : [],
    )
  const crumbs = landing
    ? [{ name: familyLabels[family], path }]
    : [
        ...(parentLive
          ? [{ name: familyLabels[family], path: `/${family}` }]
          : []),
        { name: pageLabel(path), path },
      ]

  return (
    <div className={`editorial-page${exact ? ' editorial-source' : ''}`}>
      <section className="editorial-hero">
        <div className="container-page">
          {!preview && <Breadcrumbs items={crumbs} />}
          <div className="editorial-hero-grid">
            <div>
              <p className="eyebrow">
                Moraine / {familyLabels[family]}
                {preview ? ' / Preview' : ''}
              </p>
              <h1>{content.title}</h1>
              <p className="editorial-summary">{content.summary}</p>
              {!exact && (
                <>
                  <div className="editorial-actions">
                    <ButtonLink href="/download">
                      Get Moraine for Chrome
                    </ButtonLink>
                    <a href="#read" className="editorial-text-link">
                      Explore the guide <ArrowDown size={16} />
                    </a>
                  </div>
                  <p className="editorial-meta">
                    {content.readingMinutes} min read ·{' '}
                    {content.reviewedAt
                      ? `Reviewed ${content.reviewedAt}`
                      : 'Editorial review pending'}
                  </p>
                </>
              )}
            </div>
            {!exact && (
              <div
                className={`editorial-art editorial-art-${family}`}
                aria-label="Illustration of a conversation prepared for review"
              >
                <span className="editorial-art-kicker">YOUR NEXT CHAPTER</span>
                <div className="editorial-note">
                  <Layers3 size={20} />
                  <strong>The conversation</strong>
                  <span>Questions. Context. Decisions.</span>
                  <div className="editorial-note-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div className="editorial-art-arrow">
                  <ArrowDown size={21} />
                </div>
                <div className="editorial-prepared">
                  <FileText size={20} />
                  <span>
                    {family === 'export'
                      ? 'A copy to keep'
                      : 'A draft to carry forward'}
                    <small>Ready for your review</small>
                  </span>
                  <Check size={18} />
                </div>
                <span className="editorial-art-footnote">
                  PREPARE → REVIEW → YOUR NEXT STEP
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {page.baseline === 'sample' && (
        <div className="editorial-sample container-page">
          <strong>Sample page:</strong> compatibility details are still under
          review. This is not a pair-specific guarantee.
        </div>
      )}

      {landing && children.length > 0 && (
        <section className="editorial-directory container-page">
          <div className="editorial-section-heading">
            <div>
              <p className="eyebrow">Choose your next step</p>
              <h2>
                {family === 'use-cases'
                  ? 'Find your workflow.'
                  : 'Explore the guides.'}
              </h2>
            </div>
            <span>{String(children.length).padStart(2, '0')} GUIDES</span>
          </div>
          <div className="editorial-card-grid">
            {children.map((child, index) => (
              <article className="editorial-card" key={child.path}>
                <span className="editorial-card-number">
                  {String(index + 1).padStart(2, '0')} / {familyLabels[family]}
                </span>
                <h3>
                  {family === 'use-cases'
                    ? pageLabel(child.path)
                    : child.content.title}
                </h3>
                <p>{child.content.summary}</p>
                <Link href={child.path}>
                  {family === 'use-cases'
                    ? `Explore ${pageLabel(child.path).toLowerCase()}`
                    : child.baseline === 'sample'
                      ? 'View sample guide'
                      : 'Read the guide'}{' '}
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}

      <section id="read" className="editorial-reader container-page">
        <aside className="editorial-toc" aria-label="On this page">
          <p className="eyebrow">On this page</p>
          {headings.map((heading) => (
            <a href={`#${heading.id}`} key={heading.id}>
              {heading.title}
            </a>
          ))}
          {!exact && <a href="#limitations">What to check</a>}
        </aside>
        <article className="editorial-article">
          <Markdown
            source={content.body}
            availablePaths={preview ? undefined : [...available]}
          />
          {!exact && (
            <>
              <section id="limitations" className="editorial-limitations">
                <span className="eyebrow">Before you take the next step</span>
                <h2>What to check</h2>
                <p>{content.limitations}</p>
              </section>
              <div className="editorial-related">
                <p className="eyebrow">Useful next steps</p>
                {content.related
                  .filter((link) =>
                    available.has(link.href.split('#')[0] || '/'),
                  )
                  .map((link) => (
                    <Link href={link.href} key={link.href}>
                      {link.label}
                      <ArrowRight size={17} />
                    </Link>
                  ))}
              </div>
            </>
          )}
        </article>
      </section>

      {!exact && !landing && children.length > 0 && (
        <section className="editorial-next container-page">
          <p className="eyebrow">Keep exploring</p>
          <h2>Another way forward.</h2>
          <div>
            {children.slice(0, 3).map((child) => (
              <Link key={child.path} href={child.path}>
                {pageLabel(child.path)}
                <ArrowUpRight size={19} />
              </Link>
            ))}
          </div>
        </section>
      )}
      {!exact && (
        <section className="editorial-close">
          <div className="container-page">
            <p className="eyebrow">Take the context with you</p>
            <h2>
              Your work has
              <br />
              <em>more places to go.</em>
            </h2>
            <p>
              Prepare the handoff. Review the draft. Make the next move yours.
            </p>
            <ButtonLink href="/download">Get Moraine for Chrome</ButtonLink>
          </div>
        </section>
      )}
    </div>
  )
}
