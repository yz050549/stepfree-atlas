-- StepFree Atlas schema for Amplify Gen 3 managed Postgres.
create table public.venues(
  id uuid primary key default gen_random_uuid(), name text not null, type text not null, area text not null,
  features jsonb not null default '{}', note text default '', owner_id uuid, created_at timestamptz default now());
create table public.audits(
  id uuid primary key default gen_random_uuid(), venue_id uuid references public.venues(id) on delete cascade,
  auditor_id uuid, features jsonb not null, note text default '', created_at timestamptz default now());
create table public.votes(
  venue_id uuid references public.venues(id) on delete cascade, voter_id uuid not null,
  kind text check(kind in ('confirm','dispute')), created_at timestamptz default now(),
  primary key(venue_id, voter_id));
alter table public.venues enable row level security;
alter table public.audits enable row level security;
alter table public.votes enable row level security;
grant select on public.venues, public.audits, public.votes to anon, authenticated;
grant insert, update on public.venues, public.audits to authenticated;
grant insert, update, delete on public.votes to authenticated;
create policy "venues are public to read" on public.venues for select using (true);
create policy "signed-in users add venues" on public.venues for insert to authenticated with check ((select auth.uid()) = owner_id);
create policy "owners update venues" on public.venues for update to authenticated using ((select auth.uid()) = owner_id);
create policy "audits are public to read" on public.audits for select using (true);
create policy "signed-in users audit" on public.audits for insert to authenticated with check ((select auth.uid()) = auditor_id);
create policy "votes are public to read" on public.votes for select using (true);
create policy "users vote as themselves" on public.votes for all to authenticated
  using ((select auth.uid()) = voter_id) with check ((select auth.uid()) = voter_id);
