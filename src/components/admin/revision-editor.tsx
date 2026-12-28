'use client'

import { useEffect, useRef, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowLeft,
  Check,
  Eye,
  ImagePlus,
  Save,
  Undo2,
  Redo2,
  ArrowUpRight,
} from 'lucide-react'
import {
  approveContent,
  archiveContent,
  finishPublication,
  queuePublication,
  saveContent,
  uploadContentImage,
} from '@/app/admin/content-actions'
import { ContentPage } from '@/components/content/content-page'
import {
  approvalProblems,
  familyLabels,
  type PageContent,
  type PageRecord,
  type Publication,
  type Revision,
} from '@/content/cms/schema'

type Props = {
  page: {
    path: string
    family: PageRecord['family']
    baseline: PageRecord['baseline']
    live_revision: number | null
    archived: boolean
  }
  revisions: Revision[]
  initial: Revision
  images: { name: string; url: string }[]
  directory: PageRecord[]
  publication?: Publication
  setupRequired: boolean
  startEditing?: boolean
}

export function RevisionEditor({
  page,
  revisions,
  initial,
  images,
  directory,
  publication,
  setupRequired,
  startEditing,
}: Props) {
  const router = useRouter()
  const latest = revisions[0] ?? initial
  const [draft, setDraft] = useState(initial.content)
  const [editing, setEditing] = useState(
    initial.revision === 0 || Boolean(startEditing),
  )
  const [preview, setPreview] = useState(false)
  const [message, setMessage] = useState('')
  const [pending, start] = useTransition()
  const [job, setJob] = useState(publication)
  const [picker, setPicker] = useState<'body' | 'sharing' | null>(null)
  const [library, setLibrary] = useState(images)
  const [imageAlt, setImageAlt] = useState('')
  const textarea = useRef<HTMLTextAreaElement>(null)
  const [history, setHistory] = useState<{ past: string[]; future: string[] }>({
    past: [],
    future: [],
  })
  const dirty =
    editing && JSON.stringify(draft) !== JSON.stringify(initial.content)
  const problems = approvalProblems(initial.content)

  useEffect(() => {
    if (!dirty) return
    const warn = (event: BeforeUnloadEvent) => {
      event.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  useEffect(() => {
    if (job?.status !== 'queued') return
    let cancelled = false
    finishPublication(job.id)
      .then((result) => {
        if (cancelled) return
        if (result.error) {
          setMessage(result.error)
          setJob((current) =>
            current
              ? { ...current, status: 'failed', error: result.error }
              : undefined,
          )
        } else if (result.publication) {
          setJob(result.publication)
          router.refresh()
        }
      })
      .catch(() => {
        if (!cancelled)
          setMessage(
            'Publication status could not be checked. Reload this page to resume the queued publication.',
          )
      })
    return () => {
      cancelled = true
    }
  }, [job?.id, job?.status, router])

  function update<K extends keyof PageContent>(key: K, value: PageContent[K]) {
    setDraft((current) => ({ ...current, [key]: value }))
  }
  function body(value: string) {
    setHistory({ past: [...history.past, draft.body].slice(-50), future: [] })
    update('body', value)
  }
  function insert(before: string, after = '', placeholder = 'text') {
    const field = textarea.current
    const start = field?.selectionStart ?? draft.body.length
    const end = field?.selectionEnd ?? start
    const selected = draft.body.slice(start, end) || placeholder
    body(
      draft.body.slice(0, start) +
        before +
        selected +
        after +
        draft.body.slice(end),
    )
    requestAnimationFrame(() => {
      field?.focus()
      field?.setSelectionRange(
        start + before.length,
        start + before.length + selected.length,
      )
    })
  }
  function undo(redo = false) {
    const past = [...history.past]
    const future = [...history.future]
    const value = (redo ? future : past).pop()
    if (value === undefined) return
    ;(redo ? past : future).push(draft.body)
    setHistory({ past, future })
    update('body', value)
  }

  function chooseImage(url: string) {
    if (picker === 'sharing') update('sharingImage', url)
    else {
      if (!imageAlt.trim()) {
        setMessage('Add descriptive image alt text before inserting an image.')
        return
      }
      insert(`\n\n![${imageAlt.replace(/[\[\]]/g, '')}](${url})\n\n`, '', '')
    }
    setPicker(null)
  }
  function run(action: () => Promise<{ error?: string }>, success: string) {
    setMessage('')
    start(async () => {
      try {
        const result = await action()
        if (result.error) setMessage(result.error)
        else {
          setMessage(success)
          router.refresh()
        }
      } catch {
        setMessage(
          'This operation could not finish. Your text is still here. Check the connection and try again.',
        )
      }
    })
  }

  return (
    <>
      <Link className="studio-back" href={`/admin/${page.family}`}>
        <ArrowLeft size={15} />
        {familyLabels[page.family]}
      </Link>
      <header className="studio-editor-heading">
        <div>
          <p className="eyebrow">
            {page.path === `/${page.family}` ? 'Landing page' : 'Guide'} /
            English
          </p>
          <h1>{initial.content.title}</h1>
          <p>
            <code>{page.path}</code>
            <span className="studio-status">
              {page.archived
                ? 'Archived'
                : page.live_revision === initial.revision &&
                    initial.revision > 0
                  ? 'Live'
                  : initial.approved_at
                    ? 'Approved'
                    : 'Draft'}
            </span>
          </p>
        </div>
        <div className="studio-editor-actions">
          <button
            type="button"
            className="studio-button"
            onClick={() => setPreview(!preview)}
          >
            <Eye size={16} />
            {preview ? 'Back to editor' : 'Preview'}
          </button>
          {!editing && (
            <button
              type="button"
              className="studio-button studio-button-primary"
              disabled={page.archived || pending}
              onClick={() => {
                if (initial.revision !== latest.revision) {
                  router.push(`/admin/pages${page.path}?edit=1`)
                  return
                }
                setEditing(true)
              }}
            >
              Edit draft
            </button>
          )}
        </div>
      </header>

      <div className="studio-revisions">
        <label htmlFor="saved-revision">Saved revision</label>
        <select
          id="saved-revision"
          value={initial.revision}
          disabled={dirty || pending}
          onChange={(event) =>
            router.push(
              `/admin/pages${page.path}?revision=${event.target.value}`,
            )
          }
        >
          {revisions.length ? (
            revisions.map((revision) => (
              <option key={revision.revision} value={revision.revision}>
                Revision {revision.revision}
                {revision.approved_at ? ' · Approved' : ''}
                {page.live_revision === revision.revision ? ' · Live' : ''}
              </option>
            ))
          ) : (
            <option value={0}>Not saved yet</option>
          )}
        </select>
        <span>
          {dirty
            ? 'Unsaved changes'
            : initial.revision > 0
              ? `Saved revision ${initial.revision}`
              : 'Save your first revision to begin review'}
        </span>
      </div>

      {message && (
        <p className="studio-message" role="status">
          {message}
        </p>
      )}
      {setupRequired && (
        <p className="studio-message">
          The database migration is required before changes can be saved. You
          can edit and preview this page now.
        </p>
      )}

      <section
        className="studio-publication"
        aria-labelledby="publication-heading"
      >
        <div>
          <p className="eyebrow">Site publication</p>
          <h2 id="publication-heading">
            {job?.status === 'queued'
              ? `Publishing saved revision ${job.revision}`
              : job?.status === 'live' && page.live_revision === job.revision
                ? `Revision ${job.revision} is live`
                : `Publish saved revision ${initial.revision || '—'}`}
          </h2>
          <p>
            {job?.status === 'queued'
              ? 'The approved revision is queued. Keep this page open to follow its status.'
              : 'Publish the selected approved revision. Saving or previewing a draft does not change public content.'}
          </p>
        </div>
        <div>
          <span
            className={`studio-status studio-status-${job?.status ?? 'draft'}`}
          >
            {job?.status === 'queued'
              ? 'Publishing…'
              : job?.status === 'live' && page.live_revision === job.revision
                ? 'Live'
                : initial.approved_at
                  ? 'Ready'
                  : 'Approval required'}
          </span>
          <button
            type="button"
            className="studio-button studio-button-primary"
            disabled={
              pending ||
              page.archived ||
              job?.status === 'queued' ||
              setupRequired
            }
            onClick={() => {
              if (editing) {
                setMessage(
                  'Save your draft first, then approve the saved revision before publishing.',
                )
                return
              }
              if (!initial.approved_at) {
                setMessage(
                  problems.length
                    ? `Publication blocked: ${problems.join(' ')}`
                    : `Approve saved revision ${initial.revision} before publishing.`,
                )
                document.getElementById('publication-review')?.focus()
                return
              }
              setMessage('')
              start(async () => {
                try {
                  const result = await queuePublication(
                    page.path,
                    initial.revision,
                  )
                  if (result.error) setMessage(result.error)
                  else if (result.id)
                    setJob({
                      id: result.id,
                      page_path: page.path,
                      revision: initial.revision,
                      status: 'queued',
                      error: null,
                      created_at: new Date().toISOString(),
                    })
                } catch {
                  setMessage(
                    'The publication could not be queued. Please try again.',
                  )
                }
              })
            }}
          >
            Publish revision
          </button>
          {page.live_revision && !page.archived && (
            <Link href={page.path} target="_blank" rel="noopener noreferrer">
              View public page <ArrowUpRight size={14} />
            </Link>
          )}
        </div>
      </section>

      {preview ? (
        <div className="studio-preview">
          <div className="studio-preview-label">
            Unsaved preview · Nothing on this screen is published
          </div>
          <ContentPage
            preview
            page={{ ...page, content: draft }}
            directory={directory}
          />
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault()
            setMessage('')
            start(async () => {
              try {
                const result = await saveContent(
                  page.path,
                  latest.revision,
                  draft,
                )
                if (result.error) setMessage(result.error)
                else if (result.revision) {
                  setEditing(false)
                  router.replace(
                    `/admin/pages${page.path}?revision=${result.revision}`,
                  )
                  router.refresh()
                }
              } catch {
                setMessage(
                  'The draft could not be saved. Your text is still here. Please try again.',
                )
              }
            })
          }}
        >
          <section className="studio-editor-card">
            <h2>Article content and settings</h2>
            <p>
              {editing
                ? 'Select text to format it. Save draft keeps your changes; Preview does not save.'
                : 'Choose Edit draft to make changes. Public content stays unchanged until a saved revision is approved and published.'}
            </p>
            <fieldset disabled={!editing || pending || page.archived}>
              <label htmlFor="content-title">Title</label>
              <input
                id="content-title"
                value={draft.title}
                maxLength={160}
                required
                onChange={(event) => update('title', event.target.value)}
              />
              <label htmlFor="content-summary">Summary</label>
              <textarea
                id="content-summary"
                rows={3}
                value={draft.summary}
                maxLength={600}
                required
                onChange={(event) => update('summary', event.target.value)}
              />
              <div className="studio-body-heading">
                <label htmlFor="content-body">Body</label>
                <span>Markdown source</span>
              </div>
              <div
                className="studio-toolbar"
                role="toolbar"
                aria-label="Body formatting"
              >
                <select
                  aria-label="Text style"
                  defaultValue=""
                  onChange={(event) => {
                    if (event.target.value)
                      insert(`\n\n${event.target.value} `, '\n', 'Heading')
                    event.target.value = ''
                  }}
                >
                  <option value="">Paragraph</option>
                  <option value="##">Heading 2</option>
                  <option value="###">Heading 3</option>
                </select>
                <button
                  type="button"
                  aria-label="Bold"
                  onClick={() => insert('**', '**')}
                >
                  <b>B</b>
                </button>
                <button
                  type="button"
                  aria-label="Italic"
                  onClick={() => insert('*', '*')}
                >
                  <i>I</i>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const url = window.prompt('Link URL', 'https://')
                    if (url) insert('[', `](${url})`, 'Link text')
                  }}
                >
                  Link
                </button>
                <button
                  type="button"
                  onClick={() => insert('\n- ', '\n', 'List item')}
                >
                  • List
                </button>
                <button
                  type="button"
                  onClick={() => insert('\n1. ', '\n', 'List item')}
                >
                  1. List
                </button>
                <button
                  type="button"
                  onClick={() => setPicker(picker === 'body' ? null : 'body')}
                >
                  <ImagePlus size={15} /> Image
                </button>
                <button
                  type="button"
                  onClick={() =>
                    insert(
                      '\n\n| Column | Details |\n| --- | --- |\n| ',
                      ' | Description |\n\n',
                      'Item',
                    )
                  }
                >
                  Table
                </button>
                <button
                  type="button"
                  aria-label="Undo"
                  disabled={!history.past.length}
                  onClick={() => undo()}
                >
                  <Undo2 size={16} />
                </button>
                <button
                  type="button"
                  aria-label="Redo"
                  disabled={!history.future.length}
                  onClick={() => undo(true)}
                >
                  <Redo2 size={16} />
                </button>
              </div>
              <textarea
                ref={textarea}
                id="content-body"
                className="studio-markdown-input"
                rows={23}
                value={draft.body}
                maxLength={100000}
                required
                onChange={(event) => body(event.target.value)}
              />
            </fieldset>
          </section>

          {picker && (
            <section className="studio-editor-card studio-image-library">
              <h2>
                {picker === 'sharing'
                  ? 'Choose a sharing image'
                  : 'Add an image to the body'}
              </h2>
              {picker === 'body' && (
                <>
                  <label htmlFor="image-alt">Image alt text</label>
                  <input
                    id="image-alt"
                    value={imageAlt}
                    onChange={(event) => setImageAlt(event.target.value)}
                    placeholder="Describe what the image shows"
                  />
                </>
              )}
              <label className="studio-upload">
                Upload a site image (PNG, JPEG, GIF, WebP · up to 4 MB)
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/gif,image/webp"
                  disabled={pending}
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (!file) return
                    const form = new FormData()
                    form.set('image', file)
                    run(async () => {
                      const result = await uploadContentImage(form)
                      if (result.url) {
                        setLibrary((current) => [
                          { name: file.name, url: result.url! },
                          ...current,
                        ])
                        chooseImage(result.url)
                      }
                      return result
                    }, 'Image uploaded. Save the draft to keep it in this revision.')
                  }}
                />
              </label>
              <div>
                {library.map((image) => (
                  <button
                    type="button"
                    key={image.url}
                    onClick={() => chooseImage(image.url)}
                  >
                    <Image
                      unoptimized
                      src={image.url}
                      width={160}
                      height={96}
                      alt={image.name}
                    />
                    <span>{image.name}</span>
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="studio-button"
                onClick={() => setPicker(null)}
              >
                Close image library
              </button>
            </section>
          )}

          <section className="studio-editor-card">
            <h2>Article details</h2>
            <fieldset
              className="studio-field-grid"
              disabled={!editing || pending || page.archived}
            >
              <div>
                <label htmlFor="content-language">Language</label>
                <select id="content-language" disabled>
                  <option>English</option>
                </select>
              </div>
              <div>
                <label htmlFor="content-category">Category</label>
                <input
                  id="content-category"
                  value={familyLabels[page.family]}
                  readOnly
                />
              </div>
              <div>
                <label htmlFor="content-slug">Slug</label>
                <input
                  id="content-slug"
                  value={
                    page.path.split('/').slice(2).join('/') || '(landing page)'
                  }
                  readOnly
                />
              </div>
              <div>
                <label htmlFor="content-date">Publication date</label>
                <input
                  id="content-date"
                  type="date"
                  value={draft.publicationDate}
                  disabled={initial.revision > 0}
                  onChange={(event) =>
                    update('publicationDate', event.target.value)
                  }
                />
              </div>
              <div>
                <label htmlFor="reading-minutes">Reading time minutes</label>
                <input
                  id="reading-minutes"
                  type="number"
                  min={1}
                  max={120}
                  value={draft.readingMinutes}
                  onChange={(event) =>
                    update('readingMinutes', Number(event.target.value))
                  }
                />
              </div>
            </fieldset>
            <p>
              Language, route, and the original publication date stay fixed
              after the first save. The date does not schedule publication.
            </p>
          </section>

          <section className="studio-editor-card">
            <h2>Search appearance</h2>
            <div className="studio-search-preview">
              <span>Moraine</span>
              <small>moraine.systems{page.path}</small>
              <strong>{draft.seoTitle || draft.title}</strong>
              <p>{draft.seoDescription || draft.summary}</p>
            </div>
            <fieldset disabled={!editing || pending || page.archived}>
              <label htmlFor="seo-title">SEO title</label>
              <input
                id="seo-title"
                value={draft.seoTitle}
                maxLength={160}
                onChange={(event) => update('seoTitle', event.target.value)}
              />
              <label htmlFor="seo-description">SEO description</label>
              <textarea
                id="seo-description"
                rows={3}
                value={draft.seoDescription}
                maxLength={320}
                onChange={(event) =>
                  update('seoDescription', event.target.value)
                }
              />
            </fieldset>
            <p>
              Preview only. Search engines may show different text. Add both SEO
              fields before approval.
            </p>
          </section>

          <section className="studio-editor-card">
            <h2>Sharing image</h2>
            <p>
              Shown when this page is shared. Add images to the body separately.
            </p>
            {draft.sharingImage && (
              <Image
                unoptimized
                className="studio-sharing-preview"
                src={draft.sharingImage}
                width={440}
                height={230}
                alt="Sharing image preview"
              />
            )}
            <div className="studio-inline-actions">
              <button
                type="button"
                className="studio-button"
                disabled={!editing || pending}
                onClick={() => setPicker('sharing')}
              >
                Choose image
              </button>
              <button
                type="button"
                className="studio-button"
                disabled={!editing || pending || !draft.sharingImage}
                onClick={() => update('sharingImage', '')}
              >
                Remove
              </button>
            </div>
          </section>

          <section className="studio-editor-card">
            <h2>Review and useful links</h2>
            <fieldset disabled={!editing || pending || page.archived}>
              <label htmlFor="limitations">Limitations</label>
              <textarea
                id="limitations"
                rows={4}
                value={draft.limitations}
                onChange={(event) => update('limitations', event.target.value)}
              />
              <label htmlFor="content-reviewed">Content review date</label>
              <input
                id="content-reviewed"
                type="date"
                max={new Date().toISOString().slice(0, 10)}
                value={draft.reviewedAt}
                onChange={(event) => update('reviewedAt', event.target.value)}
              />
              {(page.path.startsWith('/transfer/') ||
                draft.sourceDocument === 'phase-1-2026-12-28') && (
                <>
                  <label htmlFor="verification-date">
                    Workflow check date (optional)
                  </label>
                  <input
                    id="verification-date"
                    type="date"
                    max={new Date().toISOString().slice(0, 10)}
                    value={draft.verificationDate}
                    onChange={(event) =>
                      update('verificationDate', event.target.value)
                    }
                  />
                  <label htmlFor="verification-notes">
                    Workflow notes (optional, private)
                  </label>
                  <textarea
                    id="verification-notes"
                    rows={4}
                    value={draft.verificationNotes}
                    onChange={(event) =>
                      update('verificationNotes', event.target.value)
                    }
                    placeholder="Record source and destination versions, observed text and file behavior, and limitations."
                  />
                </>
              )}
              <label>Useful links</label>
              {draft.related.map((link, index) => (
                <div className="studio-related-row" key={index}>
                  <input
                    aria-label={`Link ${index + 1} label`}
                    value={link.label}
                    placeholder="Label"
                    onChange={(event) =>
                      update(
                        'related',
                        draft.related.map((item, i) =>
                          i === index
                            ? { ...item, label: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                  <input
                    aria-label={`Link ${index + 1} path`}
                    value={link.href}
                    placeholder="/help"
                    onChange={(event) =>
                      update(
                        'related',
                        draft.related.map((item, i) =>
                          i === index
                            ? { ...item, href: event.target.value }
                            : item,
                        ),
                      )
                    }
                  />
                  <button
                    type="button"
                    aria-label={`Remove link ${index + 1}`}
                    onClick={() =>
                      update(
                        'related',
                        draft.related.filter((_, i) => i !== index),
                      )
                    }
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="studio-button"
                disabled={draft.related.length >= 8}
                onClick={() =>
                  update('related', [
                    ...draft.related,
                    { label: '', href: '/help' },
                  ])
                }
              >
                Add useful link
              </button>
            </fieldset>
          </section>

          {editing && (
            <div className="studio-save-bar">
              <span>
                {dirty ? 'Unsaved changes' : 'Draft editor'} · Public content is
                unchanged
              </span>
              <button
                type="button"
                className="studio-button"
                disabled={pending}
                onClick={() => {
                  if (
                    !dirty ||
                    window.confirm(
                      'Discard the unsaved changes in this editor?',
                    )
                  ) {
                    setDraft(initial.content)
                    setEditing(false)
                    setHistory({ past: [], future: [] })
                  }
                }}
              >
                Cancel
              </button>
              <button
                className="studio-button studio-button-primary"
                type="submit"
                disabled={pending || page.archived || setupRequired}
              >
                <Save size={16} />
                {pending ? 'Saving…' : 'Save draft'}
              </button>
            </div>
          )}
        </form>
      )}

      <section className="studio-editor-card studio-review">
        <h2 id="publication-review" tabIndex={-1}>
          Publication review
        </h2>
        <p>
          Approval records this exact saved revision. Changes made afterwards
          are a new draft and need their own approval.
        </p>
        {!initial.approved_at && problems.length > 0 && (
          <ul>
            {problems.map((problem) => (
              <li key={problem}>{problem}</li>
            ))}
          </ul>
        )}
        <div className="studio-inline-actions">
          <button
            type="button"
            className="studio-button studio-button-primary"
            disabled={
              pending ||
              editing ||
              initial.revision === 0 ||
              Boolean(initial.approved_at) ||
              page.archived ||
              setupRequired
            }
            onClick={() =>
              run(
                () => approveContent(page.path, initial.revision),
                `Revision ${initial.revision} approved.`,
              )
            }
          >
            <Check size={16} />
            {initial.approved_at
              ? 'Revision approved'
              : 'Approve saved revision'}
          </button>
          <button
            type="button"
            className="studio-button studio-button-danger"
            disabled={pending || setupRequired}
            onClick={() => {
              if (
                window.confirm(
                  page.archived
                    ? 'Restore this page as an unpublished draft?'
                    : 'Archive this page and remove it from public pages? Saved revisions will be kept.',
                )
              )
                run(
                  () => archiveContent(page.path, !page.archived),
                  page.archived
                    ? 'Page restored as a draft.'
                    : 'Page archived.',
                )
            }}
          >
            {page.archived ? 'Restore as draft' : 'Archive page'}
          </button>
        </div>
      </section>
    </>
  )
}
