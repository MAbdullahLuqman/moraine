'use client'

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from 'react'
import Image from 'next/image'
import { GripVertical } from 'lucide-react'
import { track } from '@/lib/analytics'

const chats = [
  { title: 'Launch plan', assistant: 'Gemini', logo: '/assistants/gemini.svg', messages: 12 },
  { title: 'Research notes', assistant: 'Claude', logo: '/assistants/claude.svg', messages: 8 },
  { title: 'Trip ideas', assistant: 'ChatGPT', logo: '/assistants/chatgpt.svg', messages: 6 },
  { title: 'Bug fix', assistant: 'Grok', logo: '/assistants/grok.svg', messages: 10 },
] as const

type ChatTitle = (typeof chats)[number]['title']
type Position = { x: number; y: number }

export function HeroFlow({ id }: { id?: string }) {
  const [active, setActive] = useState<ChatTitle>('Launch plan')
  const [selected, setSelected] = useState<ChatTitle | null>(null)
  const [mode, setMode] = useState<'Full chat' | 'Brief'>('Full chat')
  const [includeFile, setIncludeFile] = useState(false)
  const [action, setAction] = useState<'ai' | 'file' | null>(null)
  const [dragging, setDragging] = useState<ChatTitle | null>(null)
  const [overPanel, setOverPanel] = useState(false)
  const [offsets, setOffsets] = useState<Partial<Record<ChatTitle, Position>>>(
    {},
  )
  const [connectors, setConnectors] = useState({
    width: 1,
    height: 1,
    paths: {} as Partial<Record<ChatTitle, string>>,
  })
  const dragStart = useRef<{ x: number; y: number; offset: Position } | null>(
    null,
  )
  const moved = useRef(false)
  const stage = useRef<HTMLDivElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const drop = useRef<HTMLDivElement>(null)
  const cards = useRef<Partial<Record<ChatTitle, HTMLButtonElement | null>>>({})

  const measureConnector = useCallback(() => {
    const bounds = stage.current?.getBoundingClientRect()
    const target = drop.current?.getBoundingClientRect()
    if (!bounds || !target) return
    const vertical = window.matchMedia('(max-width: 767px)').matches
    const paths: Partial<Record<ChatTitle, string>> = {}
    for (const { title } of chats) {
      const card = cards.current[title]?.getBoundingClientRect()
      if (!card) continue
      const right = card.left + card.width / 2 < target.left + target.width / 2
      const x1 =
        (vertical
          ? card.left + card.width / 2
          : right
            ? card.right
            : card.left) - bounds.left
      const y1 =
        (vertical ? card.bottom : card.top + card.height / 2) - bounds.top
      const x2 =
        (vertical
          ? target.left + target.width / 2
          : right
            ? target.left
            : target.right) - bounds.left
      const y2 =
        (vertical ? target.top : target.top + target.height / 2) - bounds.top
      paths[title] = vertical
        ? `M ${x1} ${y1} C ${x1} ${y1 + (y2 - y1) * 0.55}, ${x2} ${y2 - (y2 - y1) * 0.55}, ${x2} ${y2}`
        : `M ${x1} ${y1} C ${x1 + (x2 - x1) * 0.55} ${y1}, ${x2 - (x2 - x1) * 0.55} ${y2}, ${x2} ${y2}`
    }
    setConnectors({ width: bounds.width, height: bounds.height, paths })
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(measureConnector)
    const observer = new ResizeObserver(measureConnector)
    if (stage.current) observer.observe(stage.current)
    if (drop.current) observer.observe(drop.current)
    for (const { title } of chats) {
      if (cards.current[title]) observer.observe(cards.current[title]!)
    }
    return () => {
      window.cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [measureConnector])

  useEffect(() => {
    if (!dragging) {
      const frame = window.requestAnimationFrame(measureConnector)
      return () => window.cancelAnimationFrame(frame)
    }
    let frame: number
    const update = () => {
      measureConnector()
      frame = window.requestAnimationFrame(update)
    }
    frame = window.requestAnimationFrame(update)
    return () => window.cancelAnimationFrame(frame)
  }, [offsets, dragging, measureConnector])

  function insidePanel(event: PointerEvent<HTMLButtonElement>) {
    const bounds = panel.current?.getBoundingClientRect()
    return (
      !!bounds &&
      event.clientX >= bounds.left &&
      event.clientX <= bounds.right &&
      event.clientY >= bounds.top &&
      event.clientY <= bounds.bottom
    )
  }

  function endDrag(
    title: ChatTitle,
    event: PointerEvent<HTMLButtonElement>,
    cancelled = false,
  ) {
    if (!cancelled && moved.current) {
      if (insidePanel(event)) {
        setSelected(title)
      } else {
        setSelected(null)
      }
      setAction(null)
    }
    dragStart.current = null
    setDragging(null)
    setOverPanel(false)
  }

  return (
    <div
      ref={stage}
      className="hero-flow"
      id={id}
      aria-label="Example Moraine handoff"
    >
      <svg
        className="hero-flow-route"
        viewBox={`0 0 ${connectors.width} ${connectors.height}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {selected !== active && <path d={connectors.paths[active] ?? ''} />}
      </svg>
      <div className="hero-flow-source-area">
        {chats.map(({ title, assistant, logo, messages }) => (
          <button
            key={title}
            ref={(element) => {
              cards.current[title] = element
            }}
            className={`hero-flow-chat hero-flow-chat-${assistant.toLowerCase()} ${active === title ? 'is-active' : ''} ${dragging === title ? 'is-dragging' : ''} ${selected === title ? 'is-transferred' : ''}`}
            style={{
              transform: `translate3d(${offsets[title]?.x ?? 0}px, ${offsets[title]?.y ?? 0}px, 0)`,
            }}
            type="button"
            aria-label={`${assistant} ${title} — drag into Moraine or press Enter to select`}
            aria-pressed={selected === title}
            onPointerEnter={() => {
              if (!dragging) setActive(title)
            }}
            onFocus={() => setActive(title)}
            onPointerDown={(event) => {
              if (event.button !== 0) return
              setActive(title)
              const transform = new DOMMatrixReadOnly(
                window.getComputedStyle(event.currentTarget).transform,
              )
              const offset = { x: transform.m41, y: transform.m42 }
              setOffsets((current) => ({ ...current, [title]: offset }))
              dragStart.current = { x: event.clientX, y: event.clientY, offset }
              moved.current = false
              event.currentTarget.setPointerCapture(event.pointerId)
              setDragging(title)
            }}
            onPointerMove={(event) => {
              const start = dragStart.current
              if (!start || dragging !== title) return
              const x = event.clientX - start.x
              const y = event.clientY - start.y
              if (Math.hypot(x, y) > 5) moved.current = true
              setOffsets((current) => ({
                ...current,
                [title]: {
                  x: start.offset.x + x,
                  y: start.offset.y + y,
                },
              }))
              setOverPanel(insidePanel(event))
            }}
            onPointerUp={(event) => endDrag(title, event)}
            onPointerCancel={(event) => endDrag(title, event, true)}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return
              event.preventDefault()
              setActive(title)
              setSelected(title)
              setAction(null)
            }}
          >
            <span className="hero-flow-chat-icon">
              <Image src={logo} alt="" width={22} height={22} unoptimized />
            </span>
            <span>
              <strong>{title}</strong>
              <small>Example chat · {messages} messages</small>
            </span>
            <GripVertical size={18} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div
        ref={panel}
        className={`hero-flow-panel ${overPanel ? 'is-over' : ''}`}
      >
        <div className="hero-flow-panel-header">
          <span className="hero-flow-brand">
            <Image
              src="/brand/moraine-logo.jpg"
              alt=""
              width={24}
              height={24}
            />
            Moraine
          </span>
          <span className="hero-flow-example">EXAMPLE</span>
        </div>
        <div
          className="hero-flow-tabs"
          role="group"
          aria-label="Example transfer mode"
        >
          {(['Full chat', 'Brief'] as const).map((option) => (
            <button
              type="button"
              key={option}
              aria-pressed={mode === option}
              onClick={() => {
                setMode(option)
                setAction(null)
              }}
            >
              <strong>{option}</strong>
              <small>
                {option === 'Full chat' ? 'Conversation' : 'Shorter handoff'}
              </small>
            </button>
          ))}
        </div>
        <p className="hero-flow-arrival">
          On arrival: <strong>continue the chat</strong>
        </p>
        <label className="hero-flow-checkbox">
          <input
            type="checkbox"
            checked={includeFile}
            onChange={(event) => {
              setIncludeFile(event.target.checked)
              setAction(null)
            }}
          />
          Include an example file
        </label>
        <div
          ref={drop}
          className={`hero-flow-drop ${selected ? 'is-loaded' : ''}`}
        >
          <span className="hero-flow-label">02 / MORAINE SIDEBOX</span>
          <strong>
            {selected
              ? `${selected} selected`
              : overPanel
                ? 'Release to select'
                : 'Drop a chat here'}
          </strong>
          <p>
            {selected
              ? 'Choose the context, then an option below.'
              : 'Or select an example chat on the left.'}
          </p>
        </div>
        <div className="hero-flow-actions">
          <button
            className="hero-flow-action"
            type="button"
            disabled={!selected}
            aria-pressed={action === 'ai'}
            onClick={() => {
              setAction('ai')
              track('demo_use')
            }}
          >
            <GripVertical size={17} aria-hidden="true" /> Drag to another AI
          </button>
          <button
            className="hero-flow-action hero-flow-action-secondary"
            type="button"
            disabled={!selected}
            aria-pressed={action === 'file'}
            onClick={() => {
              setAction('file')
              track('demo_use')
            }}
          >
            <GripVertical size={17} aria-hidden="true" /> Drag out as a file
          </button>
        </div>
        <p className="hero-flow-panel-note" aria-live="polite">
          {action === 'ai'
            ? `${mode} handoff selected${includeFile ? ' with an example file' : ''}. Review before sending.`
            : action === 'file'
              ? 'File option selected. No file is created in this example.'
              : 'Choose an option for the example chat.'}
        </p>
      </div>
      <p className="hero-flow-disclaimer">
        Interactive example · no real conversation is read or sent
      </p>
    </div>
  )
}
