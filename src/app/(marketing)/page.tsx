import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Layers3,
  LockKeyhole,
  Paperclip,
} from 'lucide-react'
import { ButtonLink } from '@/components/ui/button-link'
import { HeroFlow } from '@/components/marketing/hero-flow'
import { AssistantShowcase } from '@/components/marketing/assistant-showcase'
import { FeatureExplorer } from '@/components/marketing/feature-explorer'
import { pageMetadata } from '@/lib/seo/metadata'
import { storeUrl } from '@/config/site'
import { getPublicPages } from '@/lib/cms/store'

export const metadata: Metadata = pageMetadata(
  'Moraine | Carry your work to any AI',
  'Carry conversations and supported attachments between AI assistants from your browser. Review the draft before you send.',
  '/',
)

export default async function Home() {
  const available = new Set((await getPublicPages()).map((page) => page.path))
  return (
    <>
      <section className="cinematic-hero">
        <div className="container-page hero-layout">
          <div className="hero-copy">
            <p className="cinematic-kicker mb-7">Desktop Chrome extension</p>
            <h1 className="cinematic-title">
              Carry your work <span>to any AI.</span>{' '}
              <em>
                Your context. <span>Your choice.</span>
              </em>
            </h1>
            <p className="hero-intro">
              Bring the conversation, decisions, and files you choose into your
              next AI chat. Review the draft before you send.
            </p>
            <div className="hero-actions flex flex-wrap gap-3">
              <ButtonLink href={storeUrl}>Add to Chrome</ButtonLink>
              <Link
                className="button cinematic-secondary"
                href="/#how-it-works"
              >
                Try the example <ArrowRight size={16} />
              </Link>
            </div>
            <p className="hero-note text-xs">
              Works in desktop Chrome. Independent of the AI assistants shown.
            </p>
          </div>
          <div className="hero-art">
            <HeroFlow id="how-it-works" />
          </div>
        </div>
      </section>
      <AssistantShowcase />
      <FeatureExplorer />
      <section className="hero-reveal" aria-labelledby="try-heading">
        <div className="container-page">
          <ul className="hero-facts" aria-label="Moraine at a glance">
            <li>25 assistants</li>
            <li>No account</li>
            <li>Runs in your browser</li>
          </ul>
          <div className="hero-reveal-content">
            <p className="eyebrow">See the handoff · no install</p>
            <h2 id="try-heading" className="section-title mt-5">
              Move a chat in 30 seconds.
            </h2>
            <p className="body-lg mt-5 max-w-xl">
              See how a Claude conversation becomes a ChatGPT draft for you to
              review before sending.
            </p>
            <a
              href="https://www.youtube.com/watch?v=3hFUuGlZpwQ"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-video-link mt-6"
            >
              Moraine in 82 seconds, with sound <ArrowUpRight size={17} />
            </a>
          </div>
          <div
            className="transfer-preview"
            aria-label="Example Claude to ChatGPT handoff"
          >
            <div className="transfer-preview-card">
              <span>
                <Image
                  src="/assistants/claude.svg"
                  width={20}
                  height={20}
                  alt=""
                />{' '}
                CLAUDE · SOURCE
              </span>
              <strong>Launch plan</strong>
              <p>Audience, positioning, timeline, and earlier decisions.</p>
              <small>
                <FileText size={14} aria-hidden="true" /> launch-brief.pdf
                selected
              </small>
            </div>
            <div className="transfer-preview-connector" aria-hidden="true">
              <ArrowRight size={25} />
            </div>
            <div className="transfer-preview-card">
              <span>
                <Image
                  src="/assistants/chatgpt.svg"
                  width={20}
                  height={20}
                  alt=""
                />{' '}
                CHATGPT · DESTINATION
              </span>
              <strong>Draft ready for review</strong>
              <p>Context from your previous conversation is prepared.</p>
              <small>You inspect it before pressing Send.</small>
            </div>
          </div>
        </div>
      </section>
      <section className="story-section section bg-white">
        <div className="container-page">
          <p className="eyebrow text-center">The problem with copy and paste</p>
          <h2 className="story-title mx-auto mt-5 max-w-4xl text-center">
            The answer is only <em>the beginning.</em>
          </h2>
          <p className="body-lg mx-auto mt-6 max-w-2xl text-center">
            A launch plan can take a dozen messages to shape. Copy the last
            answer and the decisions, instructions, and files behind it stay in
            the old chat.
          </p>
          <div
            className="story-comparison mt-16"
            aria-label="Example comparison of manual copying and a Moraine handoff"
          >
            <div className="story-lost">
              <div className="story-panel-heading">
                <span className="story-panel-number">01 / MANUAL COPY</span>
                <span className="story-panel-status">One excerpt</span>
              </div>
              <h3>Only the last answer makes it across.</h3>
              <div className="story-lost-answer">
                <span className="story-message-label">Copied text</span>
                <p>
                  “Start with your audience, channels, and a two week
                  timeline...”
                </p>
              </div>
              <p className="story-list-label">The new chat is missing</p>
              <ul className="story-missing-list">
                <li>
                  <span>01</span> Earlier audience decisions
                </li>
                <li>
                  <span>02</span> Positioning instructions
                </li>
                <li>
                  <span>03</span> The launch brief file
                </li>
              </ul>
            </div>
            <div className="story-kept">
              <div className="story-panel-heading">
                <span className="story-panel-number">02 / MORAINE HANDOFF</span>
                <span className="story-panel-status">Prepared for review</span>
              </div>
              <h3>Carry the context into a draft.</h3>
              <div className="story-kept-content">
                {[
                  {
                    icon: Layers3,
                    title: 'Conversation history',
                    body: 'Earlier questions and decisions stay in view',
                  },
                  {
                    icon: Paperclip,
                    title: 'Selected attachments',
                    body: 'Supported files can be included in the handoff',
                  },
                  {
                    icon: FileText,
                    title: 'Full chat or Brief',
                    body: 'Choose the amount of context to prepare',
                  },
                ].map(({ icon: Icon, title, body }) => (
                  <div className="story-kept-row" key={title}>
                    <span className="story-kept-icon">
                      <Icon size={19} />
                    </span>
                    <span>
                      <strong>{title}</strong>
                      <small>{body}</small>
                    </span>
                    <Check
                      className="story-kept-check"
                      size={18}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
              <p className="story-review-note">
                You review the draft before pressing Send. Attachment and
                formatting support can vary by site.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="workflow section">
        <div className="container-page">
          <h2 className="section-title">From one chat to the next.</h2>
          <ol>
            {[
              [
                'Choose a conversation',
                'Open the source chat in desktop Chrome.',
              ],
              [
                'Prepare your handoff',
                'Choose Full chat or a shorter Brief, then check any selected files.',
              ],
              [
                'Review the draft',
                'Drop the handoff into the next assistant. Check the draft and reattach missing files before sending.',
              ],
            ].map(([title, body], i) => (
              <li key={title}>
                <small>Step {i + 1}</small>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="cinematic-use-cases section" id="use-cases">
        <div className="container-page">
          <p className="eyebrow text-center">Where it helps</p>
          <h2 className="section-title mx-auto mt-5 max-w-3xl text-center">
            Find your next use for Moraine.
          </h2>
          <Link
            href="/use-cases"
            className="mx-auto mt-6 flex w-fit items-center gap-2 font-bold text-[#8bf0b7] hover:text-white"
          >
            Explore all use cases <ArrowRight size={17} />
          </Link>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {[
              {
                name: 'Developers',
                visual: (
                  <pre className="case-diff">
                    <del>− return cached</del>
                    <ins>+ return fresh</ins>
                  </pre>
                ),
                body: 'Carry debugging context and code to another assistant.',
                href: '/use-cases/developers',
              },
              {
                name: 'Researchers',
                visual: (
                  <div className="case-source">
                    <small>Field notes</small>
                    <blockquote>
                      “The strongest signal is <mark>repeat use</mark>.”
                    </blockquote>
                  </div>
                ),
                body: 'Keep earlier questions and sources in view.',
                href: '/use-cases/researchers',
              },
              {
                name: 'Everyday users',
                visual: (
                  <div className="case-thread">
                    <span>Weekend in the hills?</span>
                    <span>Let’s keep the trail shortlist.</span>
                  </div>
                ),
                body: 'Continue a useful chat without rebuilding the prompt.',
                href: '/use-cases/everyday-users',
              },
              {
                name: 'Organisations',
                visual: (
                  <ul className="case-list">
                    <li>✓ Project brief</li>
                    <li>✓ Decisions so far</li>
                    <li>○ Next steps</li>
                  </ul>
                ),
                body: 'Explore a repeatable workflow for teams.',
                href: '/use-cases/organisations',
              },
            ]
              .filter((item) => available.has(item.href))
              .map(({ name, body, href, visual }) => (
                <div className="use-case-card" key={name}>
                  <div className="case-visual" aria-hidden="true">
                    {visual}
                  </div>
                  <h3>{name}</h3>
                  <p>{body}</p>
                  <Link href={href} className="use-case-link">
                    Explore {name.toLowerCase()} <ArrowUpRight size={17} />
                  </Link>
                </div>
              ))}
          </div>
        </div>
      </section>
      <section className="home-privacy section bg-forest">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#9bdfbb]">
              Privacy by design
            </p>
            <h2 className="section-title mt-5">
              Your conversation stays out of Moraine servers.
            </h2>
          </div>
          <div>
            <LockKeyhole className="mb-6 text-[#9bdfbb]" size={36} />
            <p className="privacy-copy text-lg leading-8">
              Moraine prepares transfers in your browser. The destination
              assistant receives only what you choose to share, and Moraine does
              not send the draft for you. Review attachment behavior for each
              destination.
            </p>
            <Link
              href="/trust"
              className="mt-7 inline-flex items-center gap-2 font-bold text-[#b8e5cf]"
            >
              Read the trust overview <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section className="home-faq section grid gap-12 lg:grid-cols-2" id="faq">
        <div>
          <p className="eyebrow">Pricing & questions</p>
          <h2 className="section-title mt-5">Start with the extension.</h2>
          <p className="body-lg mt-6">
            Free access is described in the current Chrome Web Store listing.
            Proposed paid plan terms are still being confirmed.
          </p>
          <ButtonLink href="/pricing" secondary>
            View pricing status
          </ButtonLink>
          <Link
            href="/help"
            className="ml-5 font-bold text-green hover:underline"
          >
            Visit the help centre
          </Link>
        </div>
        <div className="space-y-4">
          {[
            [
              'Does Moraine send a message for me?',
              'No. You review the prepared draft and press Send yourself.',
            ],
            [
              'Does every file transfer?',
              'No. Attachment handling varies by assistant. Some files require manual reattachment.',
            ],
            [
              'Which assistants have been checked?',
              'The current Chrome Web Store listing names ChatGPT, Claude, Gemini, and Grok for checked drag and drop. Other integrations are experimental.',
            ],
          ].map(([q, a]) => (
            <details className="surface p-5" key={q}>
              <summary className="cursor-pointer font-bold">{q}</summary>
              <p className="mt-4 text-sm leading-6 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="mountain-close" id="about">
        <div className="closing-card container-page">
          <div>
            <p className="eyebrow">Make the next move</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Your next chat can start further ahead.
            </h2>
          </div>
          <ButtonLink href={storeUrl}>Add to Chrome</ButtonLink>
        </div>
      </section>
    </>
  )
}
