create table if not exists public.profiles (
  id               uuid primary key references auth.users (id) on delete cascade,
  full_name        text not null default '',
  email            text not null default '',
  location         text not null default '',
  interests        text[] not null default '{}',
  skills           text not null default '',
  budget           text not null default '',
  goal             text not null default '',
  currency         text not null default 'NGN',
  notify_investors boolean not null default false,
  notifications    jsonb not null default '{"weekly": true, "reminders": true, "news": false}',
  plan             text not null default 'free' check (plan in ('free', 'starter', 'pro')),
  ideas_received   integer not null default 0,
  usage_month      text not null default to_char(now(), 'YYYY-MM'),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create table if not exists public.saved_ideas (
  user_id    uuid not null references auth.users (id) on delete cascade,
  idea_key   text not null,
  idea       jsonb not null,
  status     text not null default 'saved' check (status in ('saved', 'in_progress', 'used')),
  notes      text not null default '',
  saved_at   timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (user_id, idea_key)
);

create table if not exists public.roadmap_steps (
  user_id    uuid not null references auth.users (id) on delete cascade,
  idea_key   text not null,
  step_id    text not null,
  done       boolean not null default true,
  updated_at timestamptz not null default now(),
  primary key (user_id, idea_key, step_id)
);

create table if not exists public.estimates (
  user_id    uuid not null references auth.users (id) on delete cascade,
  idea_key   text not null,
  data       jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, idea_key)
);

create table if not exists public.validations (
  user_id    uuid not null references auth.users (id) on delete cascade,
  idea_key   text not null,
  answers    jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, idea_key)
);

create table if not exists public.business_plans (
  user_id    uuid not null references auth.users (id) on delete cascade,
  idea_key   text not null,
  sections   jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, idea_key)
);

create table if not exists public.chat_messages (
  id            text primary key,
  user_id       uuid not null references auth.users (id) on delete cascade,
  role          text not null check (role in ('user', 'indigo')),
  text          text not null,
  ideas         jsonb,
  query         text,
  limit_reached boolean not null default false,
  created_at    timestamptz not null default now()
);
create index if not exists chat_messages_user_time on public.chat_messages (user_id, created_at);

create table if not exists public.activity_events (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users (id) on delete cascade,
  event      text not null,
  props      jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index if not exists activity_events_user_time on public.activity_events (user_id, created_at);
create index if not exists activity_events_event_time on public.activity_events (event, created_at);

create table if not exists public.contact_messages (
  id         bigint generated always as identity primary key,
  name       text not null check (char_length(name) between 1 and 200),
  email      text not null check (char_length(email) between 3 and 320),
  message    text not null check (char_length(message) between 10 and 5000),
  user_id    uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id                  text primary key,
  user_id             uuid not null references auth.users (id) on delete cascade,
  plan                text not null check (plan in ('starter', 'pro')),
  status              text not null,
  current_period_end  timestamptz,
  provider            text not null default 'paddle',
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name', ''),
    coalesce(new.email, '')
  )
  on conflict (id) do nothing;

  insert into public.activity_events (user_id, event, props)
  values (new.id, 'signed_up', jsonb_build_object('provider', coalesce(new.raw_app_meta_data ->> 'provider', 'email')));
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

do $$
declare t text;
begin
  foreach t in array array['profiles', 'saved_ideas', 'roadmap_steps', 'estimates', 'validations', 'business_plans', 'subscriptions']
  loop
    execute format('drop trigger if exists touch_%1$s on public.%1$I', t);
    execute format('create trigger touch_%1$s before update on public.%1$I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

alter table public.profiles         enable row level security;
alter table public.saved_ideas      enable row level security;
alter table public.roadmap_steps    enable row level security;
alter table public.estimates        enable row level security;
alter table public.validations      enable row level security;
alter table public.business_plans   enable row level security;
alter table public.chat_messages    enable row level security;
alter table public.activity_events  enable row level security;
alter table public.contact_messages enable row level security;
alter table public.subscriptions    enable row level security;

grant usage on schema public to anon, authenticated, service_role;

grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.saved_ideas, public.roadmap_steps, public.estimates,
  public.validations, public.business_plans, public.chat_messages to authenticated;
grant select, insert on public.activity_events to authenticated;
grant insert on public.contact_messages to anon, authenticated;
grant select on public.subscriptions to authenticated;

grant all on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

drop policy if exists "profiles: read own" on public.profiles;
create policy "profiles: read own" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

drop policy if exists "profiles: update own" on public.profiles;
create policy "profiles: update own" on public.profiles
  for update to authenticated using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

revoke update on public.profiles from authenticated, anon;
grant update (full_name, location, interests, skills, budget, goal, currency, notify_investors,
              notifications, ideas_received, usage_month) on public.profiles to authenticated;

do $$
declare t text;
begin
  foreach t in array array['saved_ideas', 'roadmap_steps', 'estimates', 'validations', 'business_plans', 'chat_messages']
  loop
    execute format('drop policy if exists "%1$s: own rows" on public.%1$I', t);
    execute format(
      'create policy "%1$s: own rows" on public.%1$I for all to authenticated
         using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t);
  end loop;
end $$;

drop policy if exists "activity: insert own" on public.activity_events;
create policy "activity: insert own" on public.activity_events
  for insert to authenticated with check ((select auth.uid()) = user_id);
drop policy if exists "activity: read own" on public.activity_events;
create policy "activity: read own" on public.activity_events
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "contact: anyone can send" on public.contact_messages;
create policy "contact: anyone can send" on public.contact_messages
  for insert to anon, authenticated
  with check (user_id is null or user_id = (select auth.uid()));

drop policy if exists "subscriptions: read own" on public.subscriptions;
create policy "subscriptions: read own" on public.subscriptions
  for select to authenticated using ((select auth.uid()) = user_id);

create or replace view public.admin_daily_activity
with (security_invoker = true) as
select date_trunc('day', created_at)::date as day, event, count(*) as events, count(distinct user_id) as users
from public.activity_events
group by 1, 2
order by 1 desc, 3 desc;

revoke all on public.admin_daily_activity from anon, authenticated;to