import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { PGlite } from '@electric-sql/pglite'

const db = new PGlite()
await db.exec(`
  create role anon; create role authenticated;
  create schema auth; create schema storage;
  create table auth.users(id uuid primary key, email text, email_confirmed_at timestamptz);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid $$;
  grant usage on schema auth to anon, authenticated;
  grant execute on function auth.uid() to anon, authenticated;
  create table storage.buckets(id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
  create table storage.objects(id uuid, bucket_id text, name text);
  alter table storage.objects enable row level security;
  grant usage on schema storage to authenticated;
  grant select, insert on storage.objects to authenticated;
  insert into auth.users values
    ('11111111-1111-4111-8111-111111111111', 'abdullah@klarai.uk', now()),
    ('22222222-2222-4222-8222-222222222222', 'reader@example.test', now());
`)
await db.exec(
  readFileSync('supabase/migrations/202612280001_content_studio.sql', 'utf8'),
)
await db.exec(
  readFileSync('supabase/migrations/202612280002_help_inbox.sql', 'utf8'),
)
await db.exec(
  readFileSync('supabase/migrations/202612280004_feature_pages.sql', 'utf8'),
)
const today = new Date().toISOString().slice(0, 10)
const content = {
  title: 'Carry your work forward',
  summary: 'Prepare and review a conversation before sending.',
  body: '## Review your next handoff\n\nKeep the decisions behind the answer.',
  language: 'en',
  publicationDate: '2026-12-21',
  readingMinutes: 3,
  seoTitle: 'Carry your work forward | Moraine',
  seoDescription: 'Prepare and review a conversation before sending.',
  sharingImage: '',
  limitations:
    'File handling varies. Review the prepared draft and reattach missing files.',
  reviewedAt: today,
  verificationDate: '',
  verificationNotes: '',
  related: [{ label: 'Help', href: '/help' }],
}
const paths = (await db.query('select path from public.cms_pages')).rows.map(
  (row) => row.path,
)
const call = async (name, parameters = []) =>
  (
    await db.query(
      `select public.${name}(${parameters.map((_, i) => `$${i + 1}`).join(',')}) as result`,
      parameters,
    )
  ).rows[0].result
const identity = async (id, role = 'authenticated') => {
  await db.exec('reset role')
  await db.query("select set_config('request.jwt.claim.sub', $1, false)", [id])
  await db.exec(`set role ${role}`)
}
const admin = '11111111-1111-4111-8111-111111111111'
await identity(admin)
await call('cms_initialize', [
  JSON.stringify(paths.map((path) => ({ path, content }))),
])
await call('cms_initialize', [
  JSON.stringify(paths.map((path) => ({ path, content }))),
])
assert.equal(
  (await db.query('select count(*)::int as n from public.cms_revisions'))
    .rows[0].n,
  22,
  'initialization is idempotent',
)
for (const path of [
  '/context-preservation',
  '/conversation-brief',
  '/attachment-transfer',
  '/token-preview',
]) {
  const row = (
    await db.query('select * from public.cms_pages where path = $1', [path])
  ).rows[0]
  assert.equal(row.family, 'features')
  assert.equal(row.baseline, 'draft')
  assert.equal(row.live_revision, null)
  assert.equal(
    (await call('cms_public_page', [path])).content,
    null,
    'feature drafts stay private',
  )
}
await assert.rejects(
  () => db.query('update public.cms_pages set archived = true'),
  /permission denied/,
)
await assert.rejects(
  () => call('cms_queue_publication', ['/export/chatgpt', 1]),
  /CMS_APPROVAL_REQUIRED/,
)
await call('cms_approve_revision', ['/export/chatgpt', 1])
const firstJob = await call('cms_queue_publication', ['/export/chatgpt', 1])
assert.equal(
  (await call('cms_public_page', ['/export/chatgpt'])).content,
  null,
  'queue does not publish',
)
assert.equal((await call('cms_process_publication', [firstJob])).status, 'live')
assert.equal(
  (await call('cms_process_publication', [firstJob])).status,
  'live',
  'retry is idempotent',
)
const revisionTwo = { ...content, title: 'A new saved draft' }
assert.equal(
  await call('cms_save_revision', [
    '/export/chatgpt',
    1,
    JSON.stringify(revisionTwo),
  ]),
  2,
)
assert.equal(
  (await call('cms_public_page', ['/export/chatgpt'])).content.title,
  content.title,
  'draft cannot change live content',
)
await assert.rejects(
  () =>
    call('cms_save_revision', ['/export/chatgpt', 1, JSON.stringify(content)]),
  /CMS_CONFLICT/,
)
await assert.rejects(
  () =>
    call('cms_save_revision', [
      '/export/chatgpt',
      2,
      JSON.stringify({ ...content, publicationDate: today }),
    ]),
  /CMS_FIXED_DATE/,
)
await call('cms_approve_revision', ['/transfer/gemini-to-claude', 1])
assert.ok(
  (
    await db.query(
      "select approved_at from public.cms_revisions where page_path = '/transfer/gemini-to-claude' and revision = 1",
    )
  ).rows[0].approved_at,
  'workflow notes are optional',
)
await call('cms_save_revision', [
  '/transfer/gemini-to-claude',
  1,
  JSON.stringify({
    ...content,
    verificationDate: today,
    verificationNotes:
      'Manually checked text, code, and missing attachments in desktop Chrome.',
  }),
])
await call('cms_approve_revision', ['/transfer/gemini-to-claude', 2])
await call('cms_approve_revision', ['/export/chatgpt', 2])
const oldJob = await call('cms_queue_publication', ['/export/chatgpt', 1])
const newJob = await call('cms_queue_publication', ['/export/chatgpt', 2])
assert.equal((await call('cms_process_publication', [newJob])).status, 'live')
assert.equal(
  (await call('cms_process_publication', [oldJob])).status,
  'failed',
  'old queued work cannot overwrite a later publication',
)
assert.equal(
  (await call('cms_public_page', ['/export/chatgpt'])).content.title,
  revisionTwo.title,
)
const pending = await call('cms_queue_publication', ['/export/chatgpt', 2])
await call('cms_archive_page', ['/export/chatgpt', true])
assert.equal(
  (await call('cms_process_publication', [pending])).status,
  'failed',
)
assert.equal(
  (await call('cms_public_page', ['/export/chatgpt'])).content,
  null,
  'archive removes public content',
)
await call('cms_archive_page', ['/export/chatgpt', false])
assert.equal(
  (await call('cms_public_page', ['/export/chatgpt'])).content,
  null,
  'restoring a draft does not silently republish',
)

await identity('22222222-2222-4222-8222-222222222222')
assert.equal(
  (await db.query('select * from public.cms_revisions')).rows.length,
  0,
  'non-admin cannot read drafts',
)
await assert.rejects(
  () =>
    call('cms_save_revision', ['/export/chatgpt', 2, JSON.stringify(content)]),
  /CMS_FORBIDDEN/,
)
await assert.rejects(
  () => call('cms_approve_revision', ['/export/chatgpt', 2]),
  /CMS_FORBIDDEN/,
)
await assert.rejects(
  () => call('cms_process_publication', [newJob]),
  /CMS_FORBIDDEN/,
)
await assert.rejects(
  () =>
    db.query(
      "insert into storage.objects values(gen_random_uuid(), 'site-images', 'forged.png')",
    ),
  /row-level security/,
)
await identity('', 'anon')
await assert.rejects(
  () => db.query('select * from public.cms_revisions'),
  /permission denied/,
)
await assert.rejects(
  () => call('cms_queue_publication', ['/export/chatgpt', 2]),
  /permission denied/,
)
const publicPage = await call('cms_public_page', [
  '/transfer/chatgpt-to-claude',
])
assert.equal(
  publicPage.content.verificationNotes,
  '',
  'public output excludes internal verification notes',
)
assert.equal(
  (await call('cms_public_pages')).some(
    (page) => page.path === '/export/chatgpt' && page.content,
  ),
  false,
)
const supportId = await call('cms_submit_support', [
  'Test visitor',
  'Visitor@example.test',
  'transfer',
  'The prepared draft is missing a file. How should I reattach it?',
])
await assert.rejects(
  () => db.query('select * from public.cms_support_messages'),
  /permission denied/,
)
await call('cms_submit_support', [
  'Test visitor',
  'visitor@example.test',
  'transfer',
  'A second support message with sufficient detail.',
])
await call('cms_submit_support', [
  'Test visitor',
  'visitor@example.test',
  'export',
  'A third support message with sufficient detail.',
])
await assert.rejects(
  () =>
    call('cms_submit_support', [
      'Test visitor',
      'VISITOR@example.test',
      'export',
      'A fourth support message with sufficient detail.',
    ]),
  /SUPPORT_RATE_LIMIT/,
)
await assert.rejects(
  () =>
    call('cms_submit_support', [
      'Test visitor',
      'invalid',
      'export',
      'A support message with sufficient detail.',
    ]),
  /SUPPORT_INVALID/,
)
await identity('22222222-2222-4222-8222-222222222222')
assert.equal(
  (await db.query('select * from public.cms_support_messages')).rows.length,
  0,
)
await assert.rejects(
  () => call('cms_update_support', [supportId, 'resolved']),
  /CMS_FORBIDDEN/,
)
await identity(admin)
await call('cms_update_support', [supportId, 'resolved'])
assert.equal(
  (
    await db.query(
      'select status from public.cms_support_messages where id = $1',
      [supportId],
    )
  ).rows[0].status,
  'resolved',
)
const revisionsBeforeSetup = (
  await db.query('select count(*)::int as n from public.cms_revisions')
).rows[0].n
await db.exec('reset role')
await db.exec(readFileSync('supabase/setup.sql', 'utf8'))
await db.exec(readFileSync('supabase/setup.sql', 'utf8'))
assert.equal(
  (await db.query('select count(*)::int as n from public.cms_revisions'))
    .rows[0].n,
  revisionsBeforeSetup,
  'rerunning setup preserves saved revisions',
)
assert.equal(
  (await db.query('select count(*)::int as n from public.cms_support_messages'))
    .rows[0].n,
  3,
  'rerunning setup preserves support messages',
)
await db.close()
console.log(
  'CMS database: immutable drafts, review gates, publication ordering, archive, RLS, and storage permissions passed',
)
