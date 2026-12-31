-- Cover the foreign keys used by maker and reviewer lookups.
-- These indexes keep joins and deletes predictable as the program grows.
create index if not exists devlogs_user_id_idx
  on public.devlogs(user_id);
create index if not exists project_events_actor_id_idx
  on public.project_events(actor_id);
create index if not exists review_assignments_reviewer_id_idx
  on public.review_assignments(reviewer_id);
create index if not exists review_assignments_assigned_by_idx
  on public.review_assignments(assigned_by);
create index if not exists review_decisions_reviewer_id_idx
  on public.review_decisions(reviewer_id);
