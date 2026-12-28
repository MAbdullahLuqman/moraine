-- Safe to rerun; existing content, support messages and accounts are preserved.

begin;

create table if not exists public.cms_admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.cms_admins enable row level security;
revoke all on public.cms_admins from anon, authenticated;
grant select on public.cms_admins to authenticated;
drop policy if exists "Admins see their own membership" on public.cms_admins;
create policy "Admins see their own membership" on public.cms_admins
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.cms_is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists(select 1 from public.cms_admins where user_id = auth.uid());
$$;
revoke all on function public.cms_is_admin() from public;
grant execute on function public.cms_is_admin() to authenticated;

create table if not exists public.cms_pages (
  path text primary key,
  family text not null check (family in ('transfer', 'export', 'use-cases')),
  baseline text not null default 'draft' check (baseline in ('published', 'sample', 'draft')),
  live_revision integer,
  archived boolean not null default false,
  published_at timestamptz
);

insert into public.cms_pages(path, family, baseline) values
  ('/transfer', 'transfer', 'published'),
  ('/transfer/chatgpt-to-claude', 'transfer', 'sample'),
  ('/transfer/gemini-to-claude', 'transfer', 'draft'),
  ('/transfer/chatgpt-to-gemini', 'transfer', 'draft'),
  ('/transfer/gemini-to-chatgpt', 'transfer', 'draft'),
  ('/transfer/claude-to-chatgpt', 'transfer', 'draft'),
  ('/transfer/chatgpt-to-perplexity', 'transfer', 'draft'),
  ('/export', 'export', 'published'),
  ('/export/chatgpt', 'export', 'draft'),
  ('/export/claude-conversation', 'export', 'draft'),
  ('/export/gemini', 'export', 'draft'),
  ('/export/grok', 'export', 'draft'),
  ('/export/chatgpt-to-markdown', 'export', 'draft'),
  ('/use-cases', 'use-cases', 'published'),
  ('/use-cases/developers', 'use-cases', 'published'),
  ('/use-cases/researchers', 'use-cases', 'published'),
  ('/use-cases/everyday-users', 'use-cases', 'published'),
  ('/use-cases/organisations', 'use-cases', 'published')
on conflict (path) do nothing;

create table if not exists public.cms_revisions (
  page_path text not null references public.cms_pages(path),
  revision integer not null check (revision > 0),
  content jsonb not null check (jsonb_typeof(content) = 'object' and octet_length(content::text) < 150000),
  created_at timestamptz not null default now(),
  created_by uuid not null references auth.users(id),
  approved_at timestamptz,
  approved_by uuid references auth.users(id),
  primary key (page_path, revision)
);
do $$ begin
  if not exists(select 1 from pg_constraint where conrelid = 'public.cms_pages'::regclass and confrelid = 'public.cms_revisions'::regclass and contype = 'f') then
    alter table public.cms_pages add foreign key(path, live_revision) references public.cms_revisions(page_path, revision);
  end if;
end $$;

create table if not exists public.cms_publications (
  id bigint generated always as identity primary key,
  page_path text not null,
  revision integer not null,
  status text not null default 'queued' check (status in ('queued', 'live', 'failed')),
  error text,
  created_at timestamptz not null default now(),
  finished_at timestamptz,
  requested_by uuid not null references auth.users(id),
  foreign key(page_path, revision) references public.cms_revisions(page_path, revision)
);

alter table public.cms_pages enable row level security;
alter table public.cms_revisions enable row level security;
alter table public.cms_publications enable row level security;
revoke all on public.cms_pages, public.cms_revisions, public.cms_publications from anon, authenticated;
grant select on public.cms_pages, public.cms_revisions, public.cms_publications to authenticated;
drop policy if exists "Admins read pages" on public.cms_pages;
create policy "Admins read pages" on public.cms_pages for select to authenticated using ((select public.cms_is_admin()));
drop policy if exists "Admins read revisions" on public.cms_revisions;
create policy "Admins read revisions" on public.cms_revisions for select to authenticated using ((select public.cms_is_admin()));
drop policy if exists "Admins read publications" on public.cms_publications;
create policy "Admins read publications" on public.cms_publications for select to authenticated using ((select public.cms_is_admin()));

create or replace function public.cms_require_admin() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not public.cms_is_admin() then raise exception 'CMS_FORBIDDEN'; end if;
end;
$$;
revoke all on function public.cms_require_admin() from public;

create or replace function public.cms_save_revision(p_path text, p_expected integer, p_content jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare latest integer;
begin
  perform public.cms_require_admin();
  perform 1 from public.cms_pages where path = p_path for update;
  if not found then raise exception 'CMS_NOT_FOUND'; end if;
  select coalesce(max(revision), 0) into latest from public.cms_revisions where page_path = p_path;
  if latest <> p_expected then raise exception 'CMS_CONFLICT'; end if;
  if jsonb_typeof(p_content) <> 'object'
    or coalesce(length(trim(p_content->>'title')), 0) not between 5 and 160
    or coalesce(length(trim(p_content->>'summary')), 0) not between 20 and 600
    or coalesce(length(trim(p_content->>'body')), 0) not between 30 and 100000
    or p_content->>'language' is distinct from 'en'
    or coalesce((p_content->>'readingMinutes')::integer, 0) not between 1 and 120
    or coalesce(p_content->>'publicationDate', '') !~ '^\d{4}-\d{2}-\d{2}$'
  then raise exception 'CMS_INVALID_CONTENT'; end if;
  perform (p_content->>'publicationDate')::date;
  if latest > 0 and (select content->>'publicationDate' from public.cms_revisions where page_path = p_path and revision = 1) is distinct from p_content->>'publicationDate'
    then raise exception 'CMS_FIXED_DATE'; end if;
  insert into public.cms_revisions(page_path, revision, content, created_by)
    values(p_path, latest + 1, p_content, auth.uid());
  return latest + 1;
end;
$$;

create or replace function public.cms_check_approval(p_path text, p_content jsonb) returns void
language plpgsql set search_path = '' as $$
begin
  if coalesce(length(trim(p_content->>'seoTitle')), 0) = 0
    or coalesce(length(trim(p_content->>'seoDescription')), 0) = 0
    or coalesce(length(trim(p_content->>'limitations')), 0) < 20
    or coalesce(p_content->>'reviewedAt', '') !~ '^\d{4}-\d{2}-\d{2}$'
    or (p_content->>'reviewedAt')::date > current_date
    or jsonb_typeof(p_content->'related') is distinct from 'array'
    or jsonb_array_length(p_content->'related') = 0
  then raise exception 'CMS_REVIEW_REQUIRED'; end if;

end;
$$;
revoke all on function public.cms_check_approval(text, jsonb) from public;

create or replace function public.cms_approve_revision(p_path text, p_revision integer) returns void
language plpgsql security definer set search_path = '' as $$
declare selected jsonb;
begin
  perform public.cms_require_admin();
  perform 1 from public.cms_pages where path = p_path and not archived for update;
  if not found then raise exception 'CMS_ARCHIVED'; end if;
  select content into selected from public.cms_revisions where page_path = p_path and revision = p_revision;
  if selected is null then raise exception 'CMS_NOT_FOUND'; end if;
  perform public.cms_check_approval(p_path, selected);
  update public.cms_revisions set approved_at = coalesce(approved_at, now()), approved_by = coalesce(approved_by, auth.uid())
    where page_path = p_path and revision = p_revision;
end;
$$;

create or replace function public.cms_queue_publication(p_path text, p_revision integer) returns bigint
language plpgsql security definer set search_path = '' as $$
declare result bigint; selected jsonb;
begin
  perform public.cms_require_admin();
  perform 1 from public.cms_pages where path = p_path and not archived for update;
  if not found then raise exception 'CMS_ARCHIVED'; end if;
  select content into selected from public.cms_revisions where page_path = p_path and revision = p_revision and approved_at is not null;
  if selected is null then raise exception 'CMS_APPROVAL_REQUIRED'; end if;
  perform public.cms_check_approval(p_path, selected);
  insert into public.cms_publications(page_path, revision, requested_by) values(p_path, p_revision, auth.uid()) returning id into result;
  return result;
end;
$$;

create or replace function public.cms_process_publication(p_id bigint) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare job public.cms_publications; selected jsonb;
begin
  perform public.cms_require_admin();
  select * into job from public.cms_publications where id = p_id;
  if job.id is null then raise exception 'CMS_NOT_FOUND'; end if;
  perform 1 from public.cms_pages where path = job.page_path for update;
  select * into job from public.cms_publications where id = p_id for update;
  if job.status <> 'queued' then return to_jsonb(job); end if;
  begin
    if exists(select 1 from public.cms_pages where path = job.page_path and archived) then raise exception 'CMS_ARCHIVED'; end if;
    if exists(select 1 from public.cms_publications where page_path = job.page_path and id > p_id and status = 'live') then raise exception 'CMS_SUPERSEDED'; end if;
    select content into selected from public.cms_revisions where page_path = job.page_path and revision = job.revision and approved_at is not null;
    if selected is null then raise exception 'CMS_APPROVAL_REQUIRED'; end if;
    perform public.cms_check_approval(job.page_path, selected);
    update public.cms_pages set live_revision = job.revision, published_at = now(), baseline = 'published' where path = job.page_path;
    update public.cms_publications set status = 'live', finished_at = now() where id = p_id returning * into job;
  exception when others then
    update public.cms_publications set status = 'failed', error = case when sqlerrm like 'CMS_%' then sqlerrm else 'CMS_PUBLICATION_FAILED' end, finished_at = now() where id = p_id returning * into job;
  end;
  return to_jsonb(job);
end;
$$;

create or replace function public.cms_archive_page(p_path text, p_archived boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.cms_require_admin();
  update public.cms_pages set archived = p_archived, live_revision = case when p_archived then null else live_revision end where path = p_path;
  if not found then raise exception 'CMS_NOT_FOUND'; end if;
end;
$$;

create or replace function public.cms_initialize(p_pages jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare item jsonb; page public.cms_pages;
begin
  perform public.cms_require_admin();
  for item in select value from jsonb_array_elements(p_pages) loop
    select * into page from public.cms_pages where path = item->>'path' for update;
    if page.path is null then raise exception 'CMS_NOT_FOUND'; end if;
    if not exists(select 1 from public.cms_revisions where page_path = page.path) then
      perform public.cms_save_revision(page.path, 0, item->'content');
      if page.baseline = 'published' then
        perform public.cms_approve_revision(page.path, 1);
      end if;
      if page.baseline in ('published', 'sample') then
        update public.cms_pages set live_revision = 1, published_at = now() where path = page.path;
      end if;
    end if;
  end loop;
end;
$$;

-- Public reads return only the live snapshot, never drafts or internal check notes.
create or replace function public.cms_public_page(p_path text) returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce((select jsonb_build_object(
    'exists', p.archived or exists(select 1 from public.cms_revisions where page_path = p.path), 'path', p.path, 'family', p.family,
    'baseline', p.baseline, 'revision', p.live_revision, 'published_at', p.published_at,
    'content', case when p.archived then null else r.content || '{"verificationNotes":""}'::jsonb end
  ) from public.cms_pages p left join public.cms_revisions r on r.page_path = p.path and r.revision = p.live_revision
  where p.path = p_path), '{"exists":false}'::jsonb);
$$;

create or replace function public.cms_public_pages() returns jsonb
language sql stable security definer set search_path = '' as $$
  select coalesce(jsonb_agg(public.cms_public_page(path) order by path), '[]'::jsonb)
  from public.cms_pages;
$$;

revoke all on function public.cms_save_revision(text, integer, jsonb),
  public.cms_approve_revision(text, integer), public.cms_queue_publication(text, integer),
  public.cms_process_publication(bigint), public.cms_archive_page(text, boolean), public.cms_initialize(jsonb) from public;
grant execute on function public.cms_save_revision(text, integer, jsonb),
  public.cms_approve_revision(text, integer), public.cms_queue_publication(text, integer),
  public.cms_process_publication(bigint), public.cms_archive_page(text, boolean), public.cms_initialize(jsonb) to authenticated;
revoke all on function public.cms_public_page(text), public.cms_public_pages() from public;
grant execute on function public.cms_public_page(text), public.cms_public_pages() to anon, authenticated;

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('site-images', 'site-images', true, 4194304, array['image/png', 'image/jpeg', 'image/webp', 'image/gif'])
on conflict (id) do nothing;
drop policy if exists "Admins upload site images" on storage.objects;
create policy "Admins upload site images" on storage.objects for insert to authenticated
  with check (bucket_id = 'site-images' and (select public.cms_is_admin()));
drop policy if exists "Admins list site images" on storage.objects;
create policy "Admins list site images" on storage.objects for select to authenticated
  using (bucket_id = 'site-images' and (select public.cms_is_admin()));

-- Initial account approved by the site owner; other memberships require a DB owner.
insert into public.cms_admins(user_id)
  select id from auth.users where lower(email) = 'abdullah@klarai.uk' and email_confirmed_at is not null
on conflict (user_id) do nothing;

commit;

begin;

create table if not exists public.cms_support_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(name) between 2 and 80),
  email text not null check (length(email) <= 254),
  topic text not null check (topic in ('installation', 'transfer', 'export', 'account', 'other')),
  message text not null check (length(message) between 20 and 5000),
  status text not null default 'new' check (status in ('new', 'in_progress', 'resolved')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  updated_by uuid references auth.users(id)
);
create index if not exists cms_support_email_created on public.cms_support_messages(email, created_at desc);
alter table public.cms_support_messages enable row level security;
revoke all on public.cms_support_messages from anon, authenticated;
grant select on public.cms_support_messages to authenticated;
drop policy if exists "Admins read support messages" on public.cms_support_messages;
create policy "Admins read support messages" on public.cms_support_messages
  for select to authenticated using ((select public.cms_is_admin()));

create or replace function public.cms_submit_support(p_name text, p_email text, p_topic text, p_message text) returns uuid
language plpgsql security definer set search_path = '' as $$
declare result uuid; normalized_email text := lower(trim(p_email));
begin
  if p_name is null or length(trim(p_name)) not between 2 and 80
    or p_email is null or length(normalized_email) > 254 or normalized_email !~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
    or p_topic is null or p_topic not in ('installation', 'transfer', 'export', 'account', 'other')
    or p_message is null or length(trim(p_message)) not between 20 and 5000
  then raise exception 'SUPPORT_INVALID'; end if;
  perform pg_advisory_xact_lock(hashtextextended(normalized_email, 0));
  if (select count(*) from public.cms_support_messages where email = normalized_email and created_at > now() - interval '1 hour') >= 3
    then raise exception 'SUPPORT_RATE_LIMIT'; end if;
  insert into public.cms_support_messages(name, email, topic, message)
    values(trim(p_name), normalized_email, p_topic, trim(p_message)) returning id into result;
  return result;
end;
$$;

create or replace function public.cms_update_support(p_id uuid, p_status text) returns void
language plpgsql security definer set search_path = '' as $$
begin
  perform public.cms_require_admin();
  if p_status is null or p_status not in ('new', 'in_progress', 'resolved') then raise exception 'SUPPORT_INVALID'; end if;
  update public.cms_support_messages set status = p_status, updated_at = now(), updated_by = auth.uid() where id = p_id;
  if not found then raise exception 'CMS_NOT_FOUND'; end if;
end;
$$;
revoke all on function public.cms_submit_support(text, text, text, text), public.cms_update_support(uuid, text) from public;
grant execute on function public.cms_submit_support(text, text, text, text) to anon, authenticated;
grant execute on function public.cms_update_support(uuid, text) to authenticated;

update public.cms_pages set baseline = 'published' where path = '/export'
  and not exists(select 1 from public.cms_revisions where page_path = '/export');

commit;

-- Remove the mandatory workflow check; preserve revision approval and content checks.
begin;

create or replace function public.cms_check_approval(p_path text, p_content jsonb) returns void
language plpgsql set search_path = '' as $$
begin
  if coalesce(length(trim(p_content->>'seoTitle')), 0) = 0
    or coalesce(length(trim(p_content->>'seoDescription')), 0) = 0
    or coalesce(length(trim(p_content->>'limitations')), 0) < 20
    or coalesce(p_content->>'reviewedAt', '') !~ '^\d{4}-\d{2}-\d{2}$'
    or (p_content->>'reviewedAt')::date > current_date
    or jsonb_typeof(p_content->'related') is distinct from 'array'
    or jsonb_array_length(p_content->'related') = 0
  then raise exception 'CMS_REVIEW_REQUIRED'; end if;

end;
$$;
revoke all on function public.cms_check_approval(text, jsonb) from public;

commit;


-- Feature pages remain unpublished until an editor approves and publishes them.
begin;

alter table public.cms_pages drop constraint if exists cms_pages_family_check;
alter table public.cms_pages add constraint cms_pages_family_check
  check (family in ('transfer', 'export', 'use-cases', 'features'));

insert into public.cms_pages(path, family, baseline) values
  ('/context-preservation', 'features', 'draft'),
  ('/conversation-brief', 'features', 'draft'),
  ('/attachment-transfer', 'features', 'draft'),
  ('/token-preview', 'features', 'draft')
on conflict (path) do nothing;

commit;
