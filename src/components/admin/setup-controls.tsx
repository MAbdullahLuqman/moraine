'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import {
  initializeContent,
  importPhaseOneContent,
} from '@/app/admin/content-actions'

export function InitializeLibrary() {
  const [pending, start] = useTransition()
  const [error, setError] = useState('')
  const router = useRouter()
  return (
    <>
      <button
        className="studio-button studio-button-primary"
        disabled={pending}
        onClick={() =>
          start(async () => {
            try {
              const result = await initializeContent()
              if (result.error) setError(result.error)
              else router.refresh()
            } catch {
              setError(
                'The import could not finish. You can retry without overwriting saved revisions.',
              )
            }
          })
        }
      >
        {pending ? 'Importing pages…' : 'Initialize page library'}
      </button>
      {error && <p role="alert">{error}</p>}
    </>
  )
}

export function ImportPhaseOne({ disabled = false }: { disabled?: boolean }) {
  const [pending, start] = useTransition()
  const [message, setMessage] = useState('')
  const router = useRouter()
  return (
    <section className="studio-source-import">
      <div>
        <h2>Phase 1 landing page copy</h2>
        <p>
          Import the five supplied pages exactly, including their SEO fields,
          links, tables, and FAQs. Existing revisions are kept. The source
          document requires real transfer and export checks before publication.
        </p>
      </div>
      <button
        className="studio-button"
        disabled={disabled || pending}
        onClick={() =>
          start(async () => {
            try {
              const result = await importPhaseOneContent()
              setMessage(
                result.error ??
                  `${result.imported} new revisions imported. Review and verify them before approval.`,
              )
              router.refresh()
            } catch {
              setMessage(
                'The import could not finish. Retry safely; identical imported revisions are not duplicated.',
              )
            }
          })
        }
      >
        {pending ? 'Importing supplied copy…' : 'Import Phase 1 copy'}
      </button>
      {message && <p role="status">{message}</p>}
    </section>
  )
}
