'use client'

import { useState } from 'react'
import { showcaseAssistants } from '@/content/assistants/showcase'

export function AssistantShowcase() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      className="assistant-showcase"
      aria-labelledby="assistant-showcase-title"
    >
      <div className="container-page assistant-showcase-heading">
        <p className="eyebrow">Works with 25 AI websites</p>
      </div>
      <div
        className="assistant-showcase-marquee"
        role="group"
        aria-label="AI sites in Moraine"
      >
        <div
          className={`assistant-showcase-track ${paused ? 'is-paused' : ''}`}
        >
          {[false, true].map((duplicate) => (
            <ul key={String(duplicate)} aria-hidden={duplicate}>
              {showcaseAssistants.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="container-page assistant-showcase-bottom">
        <h2 id="assistant-showcase-title">A new assistant. The same thread.</h2>
        <p className="assistant-showcase-intro">
          Moraine helps you carry the context you choose between the AI sites
          you use.
        </p>
        <p>
          Pair behavior and file support vary by site. Review the destination
          draft before sending.
        </p>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? 'Resume names' : 'Pause names'}
        </button>
      </div>
    </section>
  )
}
