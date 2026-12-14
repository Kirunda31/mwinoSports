-- MWINO Sport 4 Development Uganda
-- Run this file in the Supabase SQL editor for a new project.

create extension if not exists pgcrypto;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  body text not null default '',
  cover_url text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  caption text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  location text not null default '',
  event_date timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.stats (
  id uuid primary key default gen_random_uuid(),
  key text not null unique,
  label text not null,
  value integer not null default 0 check (value >= 0)
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  type text not null default '',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;
alter table public.gallery enable row level security;
alter table public.events enable row level security;
alter table public.stats enable row level security;
alter table public.inquiries enable row level security;

-- Public visitors can read published posts and public content.
drop policy if exists "Public can read published posts" on public.posts;
create policy "Public can read published posts"
  on public.posts for select to anon
  using (published = true);

drop policy if exists "Staff have full access to posts" on public.posts;
create policy "Staff have full access to posts"
  on public.posts for all to authenticated
  using (true) with check (true);

drop policy if exists "Public can read gallery" on public.gallery;
create policy "Public can read gallery"
  on public.gallery for select to anon using (true);

drop policy if exists "Staff have full access to gallery" on public.gallery;
create policy "Staff have full access to gallery"
  on public.gallery for all to authenticated
  using (true) with check (true);

drop policy if exists "Public can read events" on public.events;
create policy "Public can read events"
  on public.events for select to anon using (true);

drop policy if exists "Staff have full access to events" on public.events;
create policy "Staff have full access to events"
  on public.events for all to authenticated
  using (true) with check (true);

drop policy if exists "Public can read stats" on public.stats;
create policy "Public can read stats"
  on public.stats for select to anon using (true);

drop policy if exists "Staff have full access to stats" on public.stats;
create policy "Staff have full access to stats"
  on public.stats for all to authenticated
  using (true) with check (true);

-- Visitors can submit inquiries but cannot read or change them.
drop policy if exists "Public can submit inquiries" on public.inquiries;
create policy "Public can submit inquiries"
  on public.inquiries for insert to anon
  with check (true);

drop policy if exists "Staff have full access to inquiries" on public.inquiries;
create policy "Staff have full access to inquiries"
  on public.inquiries for all to authenticated
  using (true) with check (true);

-- Table grants complement RLS. Anon receives no inquiry read or write grants
-- other than insert, and authenticated staff can manage all rows.
revoke all on public.posts, public.gallery, public.events, public.stats, public.inquiries from anon;
grant select on public.posts, public.gallery, public.events, public.stats to anon;
grant insert on public.inquiries to anon;
grant select, insert, update, delete on public.posts, public.gallery, public.events, public.stats, public.inquiries to authenticated;

insert into public.stats (key, label, value) values
  ('children_reached', 'Children reached', 1450),
  ('sessions_held', 'Sessions held', 320),
  ('coaches_trained', 'Coaches trained', 48),
  ('communities', 'Communities', 14)
on conflict (key) do nothing;

-- Public reads the photo bucket; signed-in staff can list, upload, update,
-- and delete files in the bucket.
insert into storage.buckets (id, name, public)
values ('photos', 'photos', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public can read photos" on storage.objects;
create policy "Public can read photos"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'photos');

drop policy if exists "Staff can upload photos" on storage.objects;
create policy "Staff can upload photos"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'photos');

drop policy if exists "Staff can update photos" on storage.objects;
create policy "Staff can update photos"
  on storage.objects for update to authenticated
  using (bucket_id = 'photos') with check (bucket_id = 'photos');

drop policy if exists "Staff can delete photos" on storage.objects;
create policy "Staff can delete photos"
  on storage.objects for delete to authenticated
  using (bucket_id = 'photos');
