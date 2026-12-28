'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { storeUrl } from '@/config/site'

const links = [
  ['How it works', '/#how-it-works'],
  ['Use cases', '/use-cases'],
  ['Pricing', '/pricing'],
  ['Help', '/help'],
] as const

export function Navigation({ availablePaths }: { availablePaths: string[] }) {
  const visibleLinks = links.filter(
    ([, href]) => href.startsWith('/#') || availablePaths.includes(href),
  )
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)
  useEffect(() => {
    const sync = () => setCompact(window.scrollY > 48)
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])
  const button = useRef<HTMLButtonElement>(null)

  return (
    <header className="site-header" data-compact={compact || open}>
      <div className="container-page flex h-19 items-center justify-between gap-6">
        <Link href="/" className="site-brand" onClick={() => setOpen(false)}>
          <Image
            src="/brand/moraine-logo.jpg"
            width={40}
            height={40}
            alt=""
            className="rounded-lg"
            priority
          />
          <span>Moraine</span>
        </Link>
        <nav
          aria-label="Primary"
          className="site-nav hidden items-center gap-8 lg:ml-auto lg:flex"
        >
          {visibleLinks.map(([label, href]) => (
            <Link href={href} key={label}>
              {label}
            </Link>
          ))}
        </nav>
        <a
          className="button button-primary hidden sm:inline-flex"
          href={storeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Add to Chrome
        </a>
        <button
          ref={button}
          className="mobile-toggle rounded-lg p-2 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') setOpen(false)
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="absolute inset-x-0 top-full border-t bg-paper p-5 shadow-xl lg:hidden"
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setOpen(false)
              button.current?.focus()
            }
          }}
        >
          {visibleLinks.map(([label, href]) => (
            <Link
              className="block rounded-lg p-3 text-sm font-semibold hover:bg-white"
              href={href}
              onClick={() => setOpen(false)}
              key={label}
            >
              {label}
            </Link>
          ))}
          <a
            className="button button-primary mt-3 w-full"
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Add to Chrome
          </a>
        </nav>
      )}
    </header>
  )
}
