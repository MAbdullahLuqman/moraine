'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  Check,
  ChevronDown,
  FileText,
  MessageSquareText,
  Paperclip,
} from 'lucide-react'

const features = [
  {
    label: 'Conversation context',
    title: 'Carry the conversation, not just the last answer.',
    body: 'Prepare the Full chat or a shorter Brief made by fixed rules on your device.',
    visual: 'context',
  },
  {
    label: 'Supported files',
    title: 'Keep relevant files in view.',
    body: 'Review attachment selection for the handoff. Some files need to be reattached manually.',
    visual: 'files',
  },
  {
    label: 'Export options',
    title: 'Take a copy of your work.',
    body: 'Copy a conversation as text or save it as Markdown when you need a portable record.',
    visual: 'export',
  },
  {
    label: 'Review before send',
    title: 'You decide what the next assistant sees.',
    body: 'Moraine prepares a draft in Chrome. Inspect it in the destination assistant before you press Send.',
    visual: 'review',
  },
] as const

function FeatureVisual({
  visual,
}: {
  visual: (typeof features)[number]['visual']
}) {
  if (visual === 'context')
    return (
      <div className="feature-art-stack">
        <div className="feature-art-window">
          <div className="feature-art-top">
            <MessageSquareText size={16} /> SOURCE CHAT <span>12 MESSAGES</span>
          </div>
          <p>Let’s plan the launch around the audience, timeline, and brief.</p>
          <p className="feature-art-reply">
            We agreed to start with the product story...
          </p>
        </div>
        <div className="feature-art-transfer">
          FULL CHAT <span>→</span> BRIEF
        </div>
      </div>
    )
  if (visual === 'files')
    return (
      <div className="feature-art-stack">
        <div className="feature-art-window">
          <div className="feature-art-top">
            <Paperclip size={16} /> ATTACHMENTS <span>REVIEW</span>
          </div>
          <div className="feature-art-file">
            <FileText size={18} /> launch-brief.pdf <Check size={16} />
          </div>
          <div className="feature-art-file feature-art-file-muted">
            <FileText size={18} /> reference-notes.txt{' '}
            <span>Check site support</span>
          </div>
        </div>
        <p className="feature-art-note">
          Some files may need manual reattachment.
        </p>
      </div>
    )
  if (visual === 'export')
    return (
      <div className="feature-art-stack">
        <div className="feature-art-window">
          <div className="feature-art-top">
            <FileText size={16} /> CONVERSATION.MD <span>MARKDOWN</span>
          </div>
          <pre>{`# Q3 launch plan\n\n## User\nHelp me outline a launch plan.\n\n## Assistant\nStart with audience and timeline...`}</pre>
        </div>
        <div className="feature-art-transfer">
          COPY TEXT <span>·</span> SAVE MARKDOWN
        </div>
      </div>
    )
  return (
    <div className="feature-art-stack">
      <div className="feature-art-window">
        <div className="feature-art-top">
          <MessageSquareText size={16} /> DESTINATION DRAFT{' '}
          <span>READY FOR REVIEW</span>
        </div>
        <p>
          Here is the context from my previous conversation, including the
          launch decisions...
        </p>
        <div className="feature-art-file">
          <FileText size={18} /> launch-brief.pdf <Check size={16} />
        </div>
      </div>
      <div className="feature-art-transfer">
        REVIEW DRAFT <span>→</span> YOU PRESS SEND
      </div>
    </div>
  )
}

export function FeatureExplorer() {
  const [active, setActive] = useState(0)
  const [autoplay, setAutoplay] = useState(true)
  const reducedMotion = useReducedMotion()
  useEffect(() => {
    if (!autoplay || reducedMotion) return
    const timer = window.setInterval(
      () => setActive((index) => (index + 1) % features.length),
      4500,
    )
    return () => window.clearInterval(timer)
  }, [autoplay, reducedMotion])

  return (
    <section className="feature-section" id="features">
      <div className="container-page">
        <div className="feature-heading">
          <p className="eyebrow">[ Built for switching ]</p>
          <h2>Keep the useful parts together.</h2>
          <p>Explore how Moraine prepares a handoff you can inspect.</p>
        </div>
        <div className="feature-explorer">
          <div className="feature-list">
            {features.map((feature, index) => (
              <div className="feature-item" key={feature.label}>
                <button
                  type="button"
                  className="feature-trigger"
                  aria-expanded={active === index}
                  aria-controls={`feature-description-${index}`}
                  onClick={() => {
                    setAutoplay(false)
                    setActive(index)
                  }}
                >
                  <span className="feature-index">
                    [ 0{index + 1} / {feature.label} ]
                  </span>
                  <ChevronDown
                    size={17}
                    className={active === index ? 'rotate-180' : ''}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={`feature-description-${index}`}
                  hidden={active !== index}
                  className="feature-description"
                >
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
                {active === index && (
                  <span
                    className={`feature-active-line ${autoplay && !reducedMotion ? 'is-playing' : ''}`}
                    aria-hidden="true"
                  />
                )}
              </div>
            ))}
          </div>
          <div
            className="feature-canvas"
            role="img"
            aria-label={`${features[active].label}: ${features[active].body}`}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="feature-canvas-content"
                initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.25 }}
                aria-hidden="true"
              >
                <FeatureVisual visual={features[active].visual} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
