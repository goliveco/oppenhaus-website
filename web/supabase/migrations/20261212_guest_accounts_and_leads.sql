-- Guest accounts (profiles) and booking-click leads for oppenhaus.com.
-- Run once on the Supabase project the website uses. Safe to re-run.

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text,
  full_name text,
  phone text,
  marketing_opt_in boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  property_slug text not null,
  property_name text,
  ownership text not null check (ownership in ('owned', 'partner', 'general')),
  destination_url text not null,
  referrer_page text,
  created_at timestamptz not null default now()
);

create index if not exists leads_user_id_idx on public.leads (user_id);
create index if not exists leads_property_idx on public.leads (property_slug, created_at desc);

alter table public.profiles enable row level security;
alter table public.leads enable row level security;

-- Guests can see and edit only their own profile.
drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles for select to authenticated using ((select auth.uid()) = id);
drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- Guests can record and see only their own leads. No updates or deletes from the browser.
drop policy if exists "leads: insert own" on public.leads;
create policy "leads: insert own" on public.leads for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "leads: read own" on public.leads;
create policy "leads: read own" on public.leads for select to authenticated using ((select auth.uid()) = user_id);

-- Create a profile row automatically when someone signs up (Google or email link).
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, email, full_name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();
