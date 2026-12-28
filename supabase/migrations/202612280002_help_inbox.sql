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
