'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { updateSupportStatus } from '@/app/help/actions'

export function SupportStatus({ id, status }: { id: string; status: string }) {
  const [value, setValue] = useState(status)
  const [error, setError] = useState('')
  const [pending, start] = useTransition()
  const router = useRouter()
  return (
    <div className="studio-inbox-status">
      <label htmlFor={`status-${id}`}>Request status</label>
      <select
        id={`status-${id}`}
        value={value}
        disabled={pending}
        onChange={(event) => {
          const next = event.target.value
          start(async () => {
            try {
              const result = await updateSupportStatus(id, next)
              if (result.error) setError(result.error)
              else {
                setValue(next)
                setError('')
                router.refresh()
              }
            } catch {
              setError('The status could not be saved. Please try again.')
            }
          })
        }}
      >
        <option value="new">New</option>
        <option value="in_progress">In progress</option>
        <option value="resolved">Resolved</option>
      </select>
      {error && <p role="alert">{error}</p>}
    </div>
  )
}
