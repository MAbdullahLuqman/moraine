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
