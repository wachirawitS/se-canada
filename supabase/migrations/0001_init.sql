-- Global Engineer OS — single-user schema.
-- Supabase is used purely as Postgres storage: there is no Supabase Auth,
-- no `profiles` table, and no `user_id` column anywhere. Authorization is
-- enforced entirely by the Next.js application-password session before any
-- query reaches this database (see lib/auth/dal.ts). Row Level Security is
-- enabled below as defense in depth, with NO permissive policies — the
-- browser must never reach this database directly.

-- ---------------------------------------------------------------------
-- app_settings — exactly one row (id = 1)
-- ---------------------------------------------------------------------
create table if not exists app_settings (
  id integer primary key default 1,
  program_start_date date,
  timezone text not null default 'Asia/Bangkok',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint app_settings_single_row check (id = 1)
);

insert into app_settings (id)
values (1)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- weekly_progress — one row per program week
-- ---------------------------------------------------------------------
create table if not exists weekly_progress (
  week_number integer primary key,
  listening_minutes integer not null default 0,
  speaking_minutes integer not null default 0,
  coding_problems integer not null default 0,
  mock_sessions integer not null default 0,
  applications integer not null default 0,
  deliverables text,
  evidence_links text,
  weekly_win text,
  blocker_adjustment text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint weekly_progress_week_range check (week_number between 1 and 52)
);

-- ---------------------------------------------------------------------
-- outcome_progress — one row per (week, outcome) checklist item
-- ---------------------------------------------------------------------
create table if not exists outcome_progress (
  week_number integer not null,
  outcome_index integer not null,
  is_completed boolean not null default false,
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (week_number, outcome_index),
  constraint outcome_progress_week_range check (week_number between 1 and 52),
  constraint outcome_progress_index_range check (outcome_index between 0 and 2)
);

-- No extra indexes: the composite primary key on outcome_progress already
-- serves lookups by week_number (its leading column), and the other two
-- tables are looked up only by their primary key.

-- ---------------------------------------------------------------------
-- Reusable updated_at trigger
-- ---------------------------------------------------------------------
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists set_updated_at on app_settings;
create trigger set_updated_at
  before update on app_settings
  for each row execute function set_updated_at();

drop trigger if exists set_updated_at on weekly_progress;
create trigger set_updated_at
  before update on weekly_progress
  for each row execute function set_updated_at();

drop trigger if exists set_updated_at on outcome_progress;
create trigger set_updated_at
  before update on outcome_progress
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------------
-- Row Level Security — enabled, no policies, revoke browser-facing roles
-- ---------------------------------------------------------------------
alter table app_settings enable row level security;
alter table weekly_progress enable row level security;
alter table outcome_progress enable row level security;

-- Deliberately no `using (true)` or any other policy is created for
-- `anon`/`authenticated`. With RLS enabled and zero policies, both roles
-- are denied by default. The application connects with the Supabase
-- *secret* key (service role), which bypasses RLS — the Next.js server is
-- the only trusted database client.
revoke all on app_settings from anon, authenticated;
revoke all on weekly_progress from anon, authenticated;
revoke all on outcome_progress from anon, authenticated;
