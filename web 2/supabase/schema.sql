-- Oppenhaus MVP schema
-- Run this once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

-- ============ PROFILES (one row per auth user) ============
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Users can view own profile"
  on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Auto-create a profile whenever a user signs up.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''), new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============ SUBSCRIPTIONS ============
create table if not exists public.subscriptions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  plan text not null check (plan in ('seeker', 'expert')),
  status text not null default 'active' check (status in ('active', 'cancelled', 'past_due')),
  paystack_customer_code text,
  paystack_subscription_code text,
  paystack_reference text,
  current_period_end timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists subscriptions_user_plan_idx on public.subscriptions (user_id, plan);

alter table public.subscriptions enable row level security;

create policy "Users can view own subscriptions"
  on public.subscriptions for select using (auth.uid() = user_id);
-- Writes happen only via the service-role key (webhook), which bypasses RLS.

-- ============ EXPERT APPLICATIONS ============
create table if not exists public.expert_applications (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  firm text,
  category text not null,
  location text,
  years_experience text,
  contact text not null,
  specializations text,
  status text not null default 'submitted' check (status in ('submitted', 'in_review', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.expert_applications enable row level security;

create policy "Users can view own applications"
  on public.expert_applications for select using (auth.uid() = user_id);
create policy "Anyone signed-in or anonymous may apply"
  on public.expert_applications for insert with check (true);

-- ============ INTRODUCTION REQUESTS ============
create table if not exists public.introduction_requests (
  id bigint generated always as identity primary key,
  user_id uuid references auth.users(id) on delete set null,
  need text not null,
  category text,
  location text,
  property_type text,
  budget_stage text,
  vetting_level text,
  name text,
  contact text not null,
  status text not null default 'submitted' check (status in ('submitted', 'reviewing', 'matched', 'closed')),
  created_at timestamptz not null default now()
);

alter table public.introduction_requests enable row level security;

create policy "Users can view own requests"
  on public.introduction_requests for select using (auth.uid() = user_id);
create policy "Anyone may submit a request"
  on public.introduction_requests for insert with check (true);
