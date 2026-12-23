import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { JsonLd, breadcrumbs } from '@/lib/seo/schema'

export function Breadcrumbs({
  items,
}: {
  items: { name: string; path: string }[]
}) {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-10 flex flex-wrap items-center gap-2 text-xs text-muted"
      >
        <Link href="/">Home</Link>
        {items.map((item) => (
          <span className="flex items-center gap-2" key={item.path}>
            <ChevronRight size={13} aria-hidden="true" />
            <Link href={item.path}>{item.name}</Link>
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbs([{ name: 'Home', path: '/' }, ...items])} />
    </>
  )
}
