'use client'

import { useState, useTransition } from 'react'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { submitSupport } from '@/app/help/actions'

const empty = { name: '', email: '', topic: 'transfer', message: '' }

export function SupportForm() {
  const [draft, setDraft] = useState(empty)
  const [pending, start] = useTransition()
  const [error, setError] = useState('')
  const [receipt, setReceipt] = useState('')
  return (
    <form
      className="support-form"
      aria-label="Send a support request"
      onSubmit={(event) => {
        event.preventDefault()
        const form = new FormData(event.currentTarget)
        setError('')
        setReceipt('')
        start(async () => {
          try {
            const result = await submitSupport(form)
            if (result.error) setError(result.error)
            else if (result.receipt) {
              setReceipt(result.receipt)
              setDraft(empty)
            }
          } catch {
            setError(
              'The request could not be sent. Your message is still here. Please try again.',
            )
          }
        })
      }}
    >
      <div className="support-form-heading">
        <p className="eyebrow">A conversation with us</p>
        <h3>Tell us what happened.</h3>
      </div>
      {receipt && (
        <div className="support-confirmation" role="status">
          <CheckCircle2 size={22} />
          <p>
            Your request has been received.
            <span>
              Reference: {receipt.slice(0, 8)}. Keep this reference if you need
              to follow up.
            </span>
          </p>
        </div>
      )}
      {error && (
        <p className="support-error" role="alert">
          {error}
        </p>
      )}
      <fieldset disabled={pending}>
        <div className="support-field-grid">
          <div>
            <label htmlFor="support-name">Your name</label>
            <input
              id="support-name"
              name="name"
              autoComplete="name"
              required
              minLength={2}
              maxLength={80}
              value={draft.name}
              onChange={(event) =>
                setDraft({ ...draft, name: event.target.value })
              }
            />
          </div>
          <div>
            <label htmlFor="support-email">Email address</label>
            <input
              id="support-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              value={draft.email}
              onChange={(event) =>
                setDraft({ ...draft, email: event.target.value })
              }
            />
          </div>
        </div>
        <label htmlFor="support-topic">What can we help with?</label>
        <select
          id="support-topic"
          name="topic"
          value={draft.topic}
          onChange={(event) =>
            setDraft({ ...draft, topic: event.target.value })
          }
        >
          <option value="installation">Installing Moraine</option>
          <option value="transfer">Transferring a conversation</option>
          <option value="export">Saving or exporting a chat</option>
          <option value="account">Account or plan question</option>
          <option value="other">Something else</option>
        </select>
        <label htmlFor="support-message">Your message</label>
        <textarea
          id="support-message"
          name="message"
          rows={6}
          required
          minLength={20}
          maxLength={5000}
          value={draft.message}
          onChange={(event) =>
            setDraft({ ...draft, message: event.target.value })
          }
          placeholder="Which assistants were you using? What did you expect, and what happened instead?"
        />
        <div className="support-honeypot" aria-hidden="true">
          <label htmlFor="support-website">Website</label>
          <input
            id="support-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <p className="support-storage-note">
          Your message and contact details are stored for Moraine support. Do
          not include passwords, API keys, or private conversation content.
        </p>
        <button className="button button-primary" type="submit">
          {pending ? 'Sending request…' : 'Send help request'}
          <ArrowUpRight size={17} />
        </button>
      </fieldset>
    </form>
  )
}
