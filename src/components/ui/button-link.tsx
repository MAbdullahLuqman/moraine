import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string
  children: React.ReactNode
  secondary?: boolean
}) {
  const className = `button ${secondary ? 'button-outline' : 'button-primary'}`
  return href.startsWith('http') ? (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  ) : (
    <Link className={className} href={href}>
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  )
}
