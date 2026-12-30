-- Portfolio database schema.
-- Run this once in the Supabase dashboard: SQL Editor > New query > paste > Run.
-- It is safe to run again; existing tables and policies are left in place.

-- ─────────────────────────────────────────────────────────────
-- Enquiries: one row per contact-form submission.
-- Visitors can add rows. Nobody can read them through the public key;
-- you read them in the Supabase dashboard (Table Editor > enquiries).
-- ─────────────────────────────────────────────────────────────
create table if not exists public.enquiries (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 120),
  company     text check (company is null or char_length(company) <= 160),
  contact     text not null check (char_length(contact) between 3 and 200),
  need        text not null check (char_length(need) between 1 and 80),
  details     text not null check (char_length(details) between 1 and 4000),
  handled     boolean not null default false
);

alter table public.enquiries enable row level security;

revoke all on public.enquiries from anon, authenticated;
grant insert (name, company, contact, need, details) on public.enquiries to anon, authenticated;

drop policy if exists "Anyone can submit an enquiry" on public.enquiries;
create policy "Anyone can submit an enquiry"
  on public.enquiries
  for insert
  to anon, authenticated
  with check (true);

-- ─────────────────────────────────────────────────────────────
-- Testimonials: shown on the site only when approved = true.
-- Add and edit rows in the dashboard (Table Editor > testimonials).
-- ─────────────────────────────────────────────────────────────
create table if not exists public.testimonials (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  quote       text not null check (char_length(quote) between 1 and 1000),
  name        text not null,
  role        text,
  company     text,
  sort_order  integer not null default 0,
  approved    boolean not null default false
);

alter table public.testimonials enable row level security;

revoke all on public.testimonials from anon, authenticated;
grant select on public.testimonials to anon, authenticated;

drop policy if exists "Approved testimonials are public" on public.testimonials;
create policy "Approved testimonials are public"
  on public.testimonials
  for select
  to anon, authenticated
  using (approved = true);
