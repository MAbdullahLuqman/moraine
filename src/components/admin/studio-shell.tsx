import Link from 'next/link'
import {
  ArrowLeft,
  ArrowUpRight,
  FileOutput,
  FolderOpen,
  Layers3,
  LayoutDashboard,
  Repeat2,
  Inbox,
} from 'lucide-react'
import { signOut } from '@/app/admin/actions'
import { families, familyLabels } from '@/content/cms/schema'
import { pageSeeds } from '@/content/cms/seed'

const icons = {
  transfer: Repeat2,
  export: FileOutput,
  'use-cases': FolderOpen,
  features: Layers3,
}

export function StudioShell({
  email,
  active,
  children,
}: {
  email?: string
  active?: string
  children: React.ReactNode
}) {
  return (
    <div className="studio-shell">
      <aside className="studio-sidebar" aria-label="Site studio sections">
        <Link className="studio-brand" href="/admin">
          <span>M</span> SITE STUDIO
        </Link>
        <p className="studio-sidebar-label">Workspace</p>
        <nav aria-label="Admin">
          <Link href="/admin" aria-current={!active ? 'page' : undefined}>
            <LayoutDashboard size={18} />
            Overview
          </Link>
          <p className="studio-sidebar-label">Page collections</p>
          {families.map((family) => {
            const Icon = icons[family]
            return (
              <Link
                href={`/admin/${family}`}
                key={family}
                aria-current={active === family ? 'page' : undefined}
              >
                <Icon size={18} />
                {familyLabels[family]}
                <span>
                  {String(
                    pageSeeds.filter((page) => page.family === family).length,
                  ).padStart(2, '0')}
                </span>
              </Link>
            )
          })}
          <p className="studio-sidebar-label">Publishing</p>
          <Link href="/admin?view=review">
            <Layers3 size={18} />
            Review queue
          </Link>
          <Link
            href="/admin/inbox"
            aria-current={active === 'inbox' ? 'page' : undefined}
          >
            <Inbox size={18} />
            Help inbox
          </Link>
          <Link href="/" target="_blank" rel="noopener noreferrer">
            <ArrowUpRight size={18} />
            View website
          </Link>
        </nav>
        <div className="studio-account">
          <span>{email}</span>
          <form action={signOut}>
            <button type="submit">
              <ArrowLeft size={15} />
              Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="studio-main">
        <div className="studio-topbar">
          <span>MORAINE / CONTENT WORKSPACE</span>
          <span>
            <i />
            Authenticated admin
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}
