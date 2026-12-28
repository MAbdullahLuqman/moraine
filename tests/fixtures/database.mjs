import { PGlite } from '@electric-sql/pglite'
import { readFileSync } from 'node:fs'

export async function createTestDatabase() {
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
  return db
}
