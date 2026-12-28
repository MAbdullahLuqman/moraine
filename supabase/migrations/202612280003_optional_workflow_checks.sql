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
