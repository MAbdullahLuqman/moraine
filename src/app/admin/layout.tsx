import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Site studio | Moraine',
  robots: { index: false, follow: false },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
