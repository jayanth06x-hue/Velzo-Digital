-- VELZO DIGITAL database schema
-- Run this entire file in Supabase Dashboard -> SQL Editor -> New query.
-- This creates a public enquiry form and a private admin-only lead dashboard.

create extension if not exists pgcrypto;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text,
  phone text not null check (char_length(phone) between 5 and 30),
  business text,
  service text not null,
  budget text,
  details text not null check (char_length(details) between 10 and 3000),
  status text not null default 'New'
    check (status in ('New', 'Contacted', 'Quotation Sent', 'In Progress', 'Won', 'Lost')),
  assigned_to text,
  admin_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create index if not exists leads_created_at_idx on public.leads (created_at desc);
create index if not exists leads_status_idx on public.leads (status);

alter table public.leads enable row level security;
alter table public.admin_users enable row level security;

-- Admin membership check. SECURITY DEFINER avoids recursive RLS checks on admin_users.
create or replace function public.is_velzo_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users au
    where au.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_velzo_admin() from public;
grant execute on function public.is_velzo_admin() to authenticated;

-- Public visitors can submit enquiries but cannot read, edit or delete them.
drop policy if exists "Anyone can submit an enquiry" on public.leads;
create policy "Anyone can submit an enquiry"
on public.leads for insert
to anon, authenticated
with check (
  status = 'New'
  and assigned_to is null
  and admin_notes is null
);

-- Only approved agency admins can read and manage leads.
drop policy if exists "Admins can read leads" on public.leads;
create policy "Admins can read leads"
on public.leads for select
to authenticated
using (public.is_velzo_admin());

drop policy if exists "Admins can update leads" on public.leads;
create policy "Admins can update leads"
on public.leads for update
to authenticated
using (public.is_velzo_admin())
with check (public.is_velzo_admin());

drop policy if exists "Admins can delete leads" on public.leads;
create policy "Admins can delete leads"
on public.leads for delete
to authenticated
using (public.is_velzo_admin());

-- Only admins can see the admin membership list. Do not expose membership management publicly.
drop policy if exists "Admins can view admin users" on public.admin_users;
create policy "Admins can view admin users"
on public.admin_users for select
to authenticated
using (public.is_velzo_admin());

grant insert on public.leads to anon, authenticated;
grant select, update, delete on public.leads to authenticated;
grant select on public.admin_users to authenticated;

-- IMPORTANT:
-- Create the first user in Supabase Authentication -> Users -> Add user.
-- Then copy that user's UUID and run the separate statement below:
-- insert into public.admin_users (user_id) values ('PASTE-AUTH-USER-UUID-HERE');
--
-- Never enable public sign-ups for this private dashboard.
