-- Run this SQL in the Supabase SQL editor for the project used by this site.
-- No public or authenticated client policy is created intentionally: all
-- registration reads/writes happen through server routes after authorization.

create table if not exists public.registrations (
  id uuid primary key default gen_random_uuid(),
  full_name text not null check (char_length(full_name) between 2 and 120),
  phone text not null check (char_length(phone) between 8 and 30),
  email text not null check (char_length(email) between 3 and 254),
  training_id text not null,
  preferred_session text not null check (char_length(preferred_session) between 2 and 120),
  professional_status text not null check (char_length(professional_status) between 2 and 120),
  message text check (message is null or char_length(message) <= 2000),
  status text not null default 'new'
    check (status in ('new', 'contacted', 'enrolled', 'declined')),
  privacy_consent_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists registrations_created_at_idx
  on public.registrations (created_at desc);

create index if not exists registrations_training_id_idx
  on public.registrations (training_id);

alter table public.registrations enable row level security;

revoke all on table public.registrations from anon, authenticated;
grant all on table public.registrations to service_role;
