-- Prompted platform foundation.
-- All application reads/writes go through authenticated Next.js route handlers.
-- Browser roles receive no table privileges; RLS remains enabled as a second boundary.

create table if not exists public.profiles (
  id uuid primary key default gen_random_uuid(),
  hack_club_id text not null unique,
  display_name text not null,
  email text,
  role text not null default 'participant' check (role in ('participant', 'reviewer', 'admin')),
  ysws_eligible boolean,
  verification_status text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete restrict,
  title text not null check (char_length(title) between 2 and 100),
  description text not null default '' check (char_length(description) <= 3000),
  repo_url text,
  demo_url text,
  hackatime_project_name text,
  status text not null default 'draft' check (status in ('draft','submitted','in_review','changes_requested','approved','rejected')),
  shipped_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_user_updated_idx on public.projects(user_id, updated_at desc);
create index if not exists projects_review_queue_idx on public.projects(status, shipped_at asc) where status in ('submitted','in_review');

create table if not exists public.devlogs (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete restrict,
  title text not null check (char_length(title) between 3 and 120),
  body text not null check (char_length(body) between 10 and 4000),
  created_at timestamptz not null default now()
);
create index if not exists devlogs_project_created_idx on public.devlogs(project_id, created_at desc);

create table if not exists public.project_events (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  kind text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists project_events_project_created_idx on public.project_events(project_id, created_at desc);

create table if not exists public.review_assignments (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reviewer_id uuid not null references public.profiles(id) on delete restrict,
  assigned_by uuid not null references public.profiles(id) on delete restrict,
  created_at timestamptz not null default now(),
  unique(project_id, reviewer_id)
);

create table if not exists public.review_decisions (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reviewer_id uuid not null references public.profiles(id) on delete restrict,
  verdict text not null check (verdict in ('approved','changes_requested','rejected')),
  note text not null check (char_length(note) between 8 and 3000),
  created_at timestamptz not null default now()
);
create index if not exists review_decisions_project_created_idx on public.review_decisions(project_id, created_at desc);

create or replace function public.prompted_review_submission(
  p_actor_id uuid, p_project_id uuid, p_verdict text, p_note text
) returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_role text;
  current_status text;
begin
  select role into actor_role from public.profiles where id = p_actor_id;
  if actor_role is null or actor_role not in ('admin','reviewer') then
    raise exception 'not authorized';
  end if;
  if p_verdict not in ('approved','changes_requested','rejected') or char_length(trim(p_note)) < 8 then
    raise exception 'invalid decision';
  end if;
  select status into current_status from public.projects where id = p_project_id for update;
  if current_status is null or current_status not in ('submitted','in_review','changes_requested') then
    raise exception 'not reviewable';
  end if;
  if exists (select 1 from public.projects where id = p_project_id and user_id = p_actor_id) then
    raise exception 'cannot review own project';
  end if;
  update public.projects
    set status = p_verdict, updated_at = now()
    where id = p_project_id;
  insert into public.review_decisions(project_id, reviewer_id, verdict, note)
    values (p_project_id, p_actor_id, p_verdict, trim(p_note));
  insert into public.project_events(project_id, actor_id, kind, details)
    values (p_project_id, p_actor_id, 'review_decision',
      jsonb_build_object('verdict', p_verdict, 'note', trim(p_note)));
  return jsonb_build_object('project_id', p_project_id, 'status', p_verdict);
end;
$$;

create or replace function public.prompted_assign_reviewer(
  p_actor_id uuid, p_project_id uuid, p_reviewer_id uuid
) returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_role text;
  target_role text;
begin
  select role into actor_role from public.profiles where id = p_actor_id;
  if actor_role is distinct from 'admin' then raise exception 'not authorized'; end if;
  if not exists (select 1 from public.projects where id = p_project_id) then raise exception 'project missing'; end if;
  delete from public.review_assignments where project_id = p_project_id;
  if p_reviewer_id is not null then
    select role into target_role from public.profiles where id = p_reviewer_id;
    if target_role is null or target_role not in ('admin','reviewer') then raise exception 'reviewer missing'; end if;
    insert into public.review_assignments(project_id, reviewer_id, assigned_by)
      values (p_project_id, p_reviewer_id, p_actor_id);
  end if;
  if p_reviewer_id is not null then
    update public.projects set status = 'in_review', updated_at = now()
      where id = p_project_id and status = 'submitted';
  else
    update public.projects set status = 'submitted', updated_at = now()
      where id = p_project_id and status = 'in_review';
  end if;
  insert into public.project_events(project_id, actor_id, kind, details)
    values (p_project_id, p_actor_id, 'review_assignment',
      jsonb_build_object('reviewer_id', p_reviewer_id));
end;
$$;

-- The server uses the service role after checking the signed Hack Club session and database role.
-- No browser key can read or mutate these records directly.
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.devlogs enable row level security;
alter table public.project_events enable row level security;
alter table public.review_assignments enable row level security;
alter table public.review_decisions enable row level security;

revoke all on public.profiles, public.projects, public.devlogs, public.project_events,
  public.review_assignments, public.review_decisions from anon, authenticated;
grant all on public.profiles, public.projects, public.devlogs, public.project_events,
  public.review_assignments, public.review_decisions to service_role;

revoke all on function public.prompted_review_submission(uuid,uuid,text,text) from public, anon, authenticated;
revoke all on function public.prompted_assign_reviewer(uuid,uuid,uuid) from public, anon, authenticated;
grant execute on function public.prompted_review_submission(uuid,uuid,text,text) to service_role;
grant execute on function public.prompted_assign_reviewer(uuid,uuid,uuid) to service_role;

create or replace function public.prompted_ship_project(p_owner_id uuid, p_project_id uuid)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  current_status text;
  project_owner uuid;
begin
  select user_id, status into project_owner, current_status
    from public.projects where id = p_project_id for update;
  if project_owner is null or project_owner is distinct from p_owner_id then raise exception 'not project owner'; end if;
  if current_status not in ('draft','changes_requested') then raise exception 'project not shippable'; end if;
  if not exists (select 1 from public.projects where id = p_project_id and repo_url is not null and length(trim(repo_url)) > 0) then
    raise exception 'repository required';
  end if;
  update public.projects set status = 'submitted', shipped_at = now(), updated_at = now() where id = p_project_id;
  insert into public.project_events(project_id, actor_id, kind, details)
    values (p_project_id, p_owner_id, 'shipped', jsonb_build_object('submitted_at', now()));
  return jsonb_build_object('project_id', p_project_id, 'status', 'submitted');
end;
$$;
revoke all on function public.prompted_ship_project(uuid,uuid) from public, anon, authenticated;
grant execute on function public.prompted_ship_project(uuid,uuid) to service_role;
