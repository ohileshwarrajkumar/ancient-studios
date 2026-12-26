-- ANCIENT STUDIOS — full schema. Run in Supabase SQL editor or `supabase db push`.
create extension if not exists pgcrypto;

create table public.profiles(
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text, email text, avatar_url text,
  xp int not null default 0, streak_days int not null default 0,
  is_suspended boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create table public.user_roles(
  user_id uuid references public.profiles(id) on delete cascade,
  role text not null check(role in ('admin','editor','member')),
  primary key(user_id,role));
create table public.subscription_plans(
  id text primary key, name text not null, tier text not null,
  price_paise int not null check(price_paise>=0), validity_days int,
  calendar_months int, calendar_years int, benefits jsonb not null default '[]',
  is_active boolean not null default true, created_at timestamptz not null default now());
create table public.subscriptions(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  plan_id text not null references public.subscription_plans(id),
  status text not null default 'active' check(status in ('active','expired','cancelled','refunded')),
  starts_at timestamptz not null default now(), expires_at timestamptz,
  created_at timestamptz not null default now());
create unique index one_active_lifetime on public.subscriptions(user_id)
  where plan_id='lifetime' and status='active';
create table public.payment_orders(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  plan_id text not null references public.subscription_plans(id),
  razorpay_order_id text unique not null, amount_paise int not null,
  currency text not null default 'INR',
  status text not null default 'created' check(status in ('created','paid','failed','cancelled')),
  created_at timestamptz not null default now());
create table public.payments(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id),
  plan_id text references public.subscription_plans(id),
  razorpay_order_id text, razorpay_payment_id text unique not null,
  amount_paise int not null, currency text not null default 'INR',
  status text not null, method text, created_at timestamptz not null default now());
create table public.webhook_events(
  id uuid primary key default gen_random_uuid(), provider text not null,
  event_id text not null, event_type text not null, payload jsonb not null,
  processed_at timestamptz not null default now(), unique(provider,event_id));
create table public.refunds(
  id uuid primary key default gen_random_uuid(),
  razorpay_refund_id text unique, razorpay_payment_id text,
  amount_paise int not null, status text, created_at timestamptz not null default now());
create table public.invoices(
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id), payment_id uuid references public.payments(id),
  invoice_number text unique not null, amount_paise int not null,
  pdf_url text, created_at timestamptz not null default now());
create table public.content(
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title text not null, type text not null check(type in ('movie','series','comic','story','trailer','game')),
  universe text, description text, genre text, language text default 'Tamil',
  access text not null default 'free' check(access in ('free','premium')),
  status text not null default 'draft' check(status in ('draft','released','coming-soon','in-development',
    'pre-production','in-production','post-production','scheduled','delayed','archived')),
  poster_url text, backdrop_url text, director text, creator text,
  duration text, chapters int, age_rating text, release_date timestamptz, released_at timestamptz,
  engagement bigint, -- real counters only; null = no data yet
  created_at timestamptz not null default now(), updated_at timestamptz not null default now());
create index content_status_released_idx on public.content(status,released_at desc);
create table public.movies(
  content_id uuid primary key references public.content(id) on delete cascade,
  video_path text, hls_path text, trailer_path text, cast_members jsonb default '[]');
create table public.series(
  content_id uuid primary key references public.content(id) on delete cascade);
create table public.seasons(
  id uuid primary key default gen_random_uuid(),
  series_id uuid references public.content(id) on delete cascade,
  season_number int not null, unique(series_id,season_number));
create table public.episodes(
  id uuid primary key default gen_random_uuid(),
  season_id uuid references public.seasons(id) on delete cascade,
  episode_number int not null, title text, description text,
  thumbnail_url text, video_path text, hls_path text,
  access text not null default 'premium', released_at timestamptz,
  unique(season_id,episode_number));
create table public.comics(
  content_id uuid primary key references public.content(id) on delete cascade,
  issue_number text, pdf_path text);
create table public.comic_chapters(
  id uuid primary key default gen_random_uuid(),
  comic_id uuid references public.content(id) on delete cascade,
  chapter_number int not null, title text,
  access text not null default 'free', released_at timestamptz,
  unique(comic_id,chapter_number));
create table public.comic_pages(
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid references public.comic_chapters(id) on delete cascade,
  page_number int not null, image_path text not null,
  unique(chapter_id,page_number));
create table public.stories(
  content_id uuid primary key references public.content(id) on delete cascade, author text);
create table public.story_chapters(
  id uuid primary key default gen_random_uuid(),
  story_id uuid references public.content(id) on delete cascade,
  chapter_number int not null, title text, body_en text, body_ta text,
  access text not null default 'free', released_at timestamptz,
  unique(story_id,chapter_number));
create table public.trailers(
  content_id uuid primary key references public.content(id) on delete cascade, video_path text);
create table public.characters(
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  name text not null, role text, universe text, description text, image_url text,
  connections jsonb default '[]', created_at timestamptz not null default now());
create table public.media_assets(
  id uuid primary key default gen_random_uuid(), bucket text not null, path text not null,
  kind text, is_private boolean not null default true,
  uploaded_by uuid references public.profiles(id), created_at timestamptz not null default now(),
  unique(bucket,path));
create table public.release_schedules(
  id uuid primary key default gen_random_uuid(),
  content_id uuid references public.content(id) on delete cascade,
  publish_at timestamptz not null, published boolean not null default false);
create table public.watchlists(
  user_id uuid references public.profiles(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  created_at timestamptz not null default now(), primary key(user_id,content_id));
create table public.reading_progress(
  user_id uuid references public.profiles(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  chapter int default 1, page int default 0, percent numeric default 0,
  updated_at timestamptz not null default now(), primary key(user_id,content_id));
create table public.watch_progress(
  user_id uuid references public.profiles(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  position_seconds numeric default 0, duration_seconds numeric,
  updated_at timestamptz not null default now(), primary key(user_id,content_id));
create table public.bookmarks(
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  chapter int, page int, created_at timestamptz not null default now());
create table public.quizzes(
  id uuid primary key default gen_random_uuid(), quiz_key text unique not null,
  content_id uuid references public.content(id) on delete cascade,
  title text not null, is_active boolean not null default true);
create table public.quiz_questions(
  id uuid primary key default gen_random_uuid(),
  quiz_id uuid references public.quizzes(id) on delete cascade,
  question text not null, options jsonb not null, correct_index int not null,
  explanation text, xp int not null default 10);
create table public.quiz_attempts(
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  quiz_key text not null, score_pct int not null, xp_earned int not null default 0,
  badge text, created_at timestamptz not null default now());
create unique index quiz_once_per_day on public.quiz_attempts(user_id,quiz_key,(created_at::date));
create table public.games(
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  title text not null, kind text not null, content_id uuid references public.content(id),
  config jsonb default '{}', is_active boolean not null default true);
create table public.achievements(
  id uuid primary key default gen_random_uuid(), code text unique not null,
  title text not null, description text, xp int default 0);
create table public.user_rewards(
  user_id uuid references public.profiles(id) on delete cascade,
  achievement_id uuid references public.achievements(id) on delete cascade,
  earned_at timestamptz not null default now(), primary key(user_id,achievement_id));
create table public.notifications(
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  title text not null, body text, kind text, is_read boolean not null default false,
  created_at timestamptz not null default now());
create index notifications_user_idx on public.notifications(user_id,created_at desc);
create table public.reminders(
  user_id uuid references public.profiles(id) on delete cascade,
  content_id uuid references public.content(id) on delete cascade,
  created_at timestamptz not null default now(), primary key(user_id,content_id));
create table public.homepage_banners(
  id uuid primary key default gen_random_uuid(),
  content_id uuid references public.content(id) on delete cascade,
  sort_order int default 0, is_active boolean not null default true);
create table public.coupons(
  id uuid primary key default gen_random_uuid(), code text unique not null,
  discount_pct int check(discount_pct between 1 and 90),
  max_uses int, used_count int not null default 0, expires_at timestamptz,
  is_active boolean not null default true);
create table public.admin_audit_logs(
  id uuid primary key default gen_random_uuid(),
  admin_id uuid references public.profiles(id), action text not null,
  target text, details jsonb default '{}', created_at timestamptz not null default now());
create table public.studio_settings(
  key text primary key, value jsonb not null, updated_at timestamptz not null default now());

-- ---------- Row Level Security ----------
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.subscription_plans enable row level security;
alter table public.subscriptions enable row level security;
alter table public.payment_orders enable row level security;
alter table public.payments enable row level security;
alter table public.webhook_events enable row level security;
alter table public.refunds enable row level security;
alter table public.invoices enable row level security;
alter table public.content enable row level security;
alter table public.movies enable row level security;
alter table public.series enable row level security;
alter table public.seasons enable row level security;
alter table public.episodes enable row level security;
alter table public.comics enable row level security;
alter table public.comic_chapters enable row level security;
alter table public.comic_pages enable row level security;
alter table public.stories enable row level security;
alter table public.story_chapters enable row level security;
alter table public.trailers enable row level security;
alter table public.characters enable row level security;
alter table public.media_assets enable row level security;
alter table public.release_schedules enable row level security;
alter table public.watchlists enable row level security;
alter table public.reading_progress enable row level security;
alter table public.watch_progress enable row level security;
alter table public.bookmarks enable row level security;
alter table public.quizzes enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.quiz_attempts enable row level security;
alter table public.games enable row level security;
alter table public.achievements enable row level security;
alter table public.user_rewards enable row level security;
alter table public.notifications enable row level security;
alter table public.reminders enable row level security;
alter table public.homepage_banners enable row level security;
alter table public.coupons enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.studio_settings enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path=public as $$
  select exists(select 1 from user_roles where user_id=auth.uid() and role='admin') $$;
create or replace function public.has_active_membership() returns boolean
language sql stable security definer set search_path=public as $$
  select exists(select 1 from subscriptions where user_id=auth.uid() and status='active'
    and (expires_at is null or expires_at>now())) $$;

-- Public/read policies: only released content metadata; premium bodies gated below.
create policy plans_read on public.subscription_plans for select using(true);
create policy content_read on public.content for select
  using(status in ('released','coming-soon','in-development','pre-production',
                   'in-production','post-production','scheduled','delayed') or public.is_admin());
create policy characters_read on public.characters for select using(true);
create policy banners_read on public.homepage_banners for select using(true);
create policy games_read on public.games for select using(is_active);
create policy achievements_read on public.achievements for select using(true);
-- Premium chapter bodies/pages: free OR active member OR admin. Never trust frontend locks.
create policy story_chapters_read on public.story_chapters for select
  using(access='free' or public.has_active_membership() or public.is_admin());
create policy comic_chapters_read on public.comic_chapters for select
  using(access='free' or public.has_active_membership() or public.is_admin());
create policy comic_pages_read on public.comic_pages for select using(
  exists(select 1 from public.comic_chapters c where c.id=chapter_id
    and (c.access='free' or public.has_active_membership() or public.is_admin())));
create policy episodes_read on public.episodes for select
  using(access='free' or public.has_active_membership() or public.is_admin());
-- Own-row policies. Users can NEVER write subscriptions/payments/roles/rewards directly.
create policy profile_own on public.profiles for select using(id=auth.uid() or public.is_admin());
create policy profile_update_own on public.profiles for update using(id=auth.uid())
  with check(id=auth.uid());
create policy roles_read_own on public.user_roles for select using(user_id=auth.uid() or public.is_admin());
create policy subs_read_own on public.subscriptions for select using(user_id=auth.uid() or public.is_admin());
create policy orders_read_own on public.payment_orders for select using(user_id=auth.uid() or public.is_admin());
create policy payments_read_own on public.payments for select using(user_id=auth.uid() or public.is_admin());
create policy invoices_read_own on public.invoices for select using(user_id=auth.uid() or public.is_admin());
create policy watchlist_own on public.watchlists for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy reading_own on public.reading_progress for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy watch_own on public.watch_progress for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy bookmarks_own on public.bookmarks for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy reminders_own on public.reminders for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy notif_own on public.notifications for select using(user_id=auth.uid());
create policy notif_update_own on public.notifications for update using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy quiz_attempts_own on public.quiz_attempts for select using(user_id=auth.uid() or public.is_admin());
create policy quiz_attempts_insert_own on public.quiz_attempts for insert with check(user_id=auth.uid());
create policy rewards_read_own on public.user_rewards for select using(user_id=auth.uid() or public.is_admin());
-- quiz_questions has NO public policy: correct answers stay server-side only.
-- Admin full access on management tables:
create policy admin_all_content on public.content for all using(public.is_admin()) with check(public.is_admin());
create policy admin_all_plans on public.subscription_plans for all using(public.is_admin()) with check(public.is_admin());
create policy admin_all_coupons on public.coupons for all using(public.is_admin()) with check(public.is_admin());
create policy admin_audit_read on public.admin_audit_logs for select using(public.is_admin());
create policy settings_read on public.studio_settings for select using(true);
create policy settings_admin on public.studio_settings for all using(public.is_admin()) with check(public.is_admin());

-- ---------- Membership activation (transactional, idempotent) ----------
create or replace function public.activate_membership(
  p_user_id uuid,p_plan_id text,p_order_id text,p_payment_id text,p_amount_paise int)
returns public.subscriptions language plpgsql security definer set search_path=public as $$
declare v_plan public.subscription_plans; v_sub public.subscriptions; v_base timestamptz; v_exp timestamptz;
begin
  -- Idempotency: same payment never activates twice.
  if exists(select 1 from payments where razorpay_payment_id=p_payment_id and status='captured') then
    select * into v_sub from subscriptions where user_id=p_user_id and status='active'
      order by created_at desc limit 1; return v_sub; end if;
  select * into v_plan from subscription_plans where id=p_plan_id;
  if v_plan is null or v_plan.price_paise<>p_amount_paise then
    raise exception 'amount/plan mismatch'; end if;
  insert into payments(user_id,plan_id,razorpay_order_id,razorpay_payment_id,amount_paise,status)
    values(p_user_id,p_plan_id,p_order_id,p_payment_id,p_amount_paise,'captured')
    on conflict(razorpay_payment_id) do nothing;
  update payment_orders set status='paid' where razorpay_order_id=p_order_id;
  -- Early renewal: extend from current expiry, keep remaining days.
  select greatest(now(),coalesce(max(expires_at),now())) into v_base
    from subscriptions where user_id=p_user_id and status='active';
  if p_plan_id='lifetime' then v_exp:=null;
  elsif v_plan.calendar_years is not null then v_exp:=v_base+(v_plan.calendar_years||' years')::interval;
  elsif v_plan.calendar_months is not null then v_exp:=v_base+(v_plan.calendar_months||' months')::interval;
  else v_exp:=v_base+(v_plan.validity_days||' days')::interval; end if;
  update subscriptions set status='expired' where user_id=p_user_id and status='active'
    and plan_id<>'lifetime';
  insert into subscriptions(user_id,plan_id,status,starts_at,expires_at)
    values(p_user_id,p_plan_id,'active',now(),v_exp) returning * into v_sub;
  insert into invoices(user_id,invoice_number,amount_paise)
    values(p_user_id,'AS-'||to_char(now(),'YYYYMMDD')||'-'||substr(p_payment_id,5,8),p_amount_paise)
    on conflict(invoice_number) do nothing;
  insert into notifications(user_id,title,body,kind) values(p_user_id,
    'Membership Activated 🎉',v_plan.name||' is active. Enjoy premium content!','subscription');
  return v_sub;
end $$;

create or replace function public.notify_all_users(p_title text,p_body text)
returns void language sql security definer set search_path=public as $$
  insert into notifications(user_id,title,body,kind)
  select id,p_title,p_body,'release' from profiles where not is_suspended $$;

create or replace function public.notify_expiry_reminders()
returns void language plpgsql security definer set search_path=public as $$
begin
  insert into notifications(user_id,title,body,kind)
  select user_id,'Membership expiring soon',
    'Your membership expires in '||ceil(extract(epoch from(expires_at-now()))/86400)||' day(s). Renew to keep premium access.','expiry'
  from subscriptions where status='active' and expires_at is not null
    and ceil(extract(epoch from(expires_at-now()))/86400) in (7,3,1,0);
end $$;

-- New user -> profile
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,email,full_name)
  values(new.id,new.email,new.raw_user_meta_data->>'full_name')
  on conflict(id) do nothing; return new; end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Realtime for live dashboard + notifications
alter publication supabase_realtime add table public.content;
alter publication supabase_realtime add table public.notifications;
