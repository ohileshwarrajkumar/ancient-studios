# SETUP — Okash, intha steps mattum panna podhum 👇

## 1) Supabase (login + database) — FREE
1. https://supabase.com → New project (name: ancient-studios, region: Mumbai/Singapore)
2. SQL Editor → paste & run `supabase/migrations/0001_ancient_studios_schema.sql`, then `0002_seed_and_storage.sql`
3. Project Settings → API → copy: Project URL, anon key, service_role key
4. Authentication → Providers → enable Email + Google (Google needs OAuth client in Google Cloud)
5. Authentication → URL Configuration → Site URL = your deployed URL; add redirect `/intro`

## 2) Razorpay (payment) — TEST mode first
1. https://dashboard.razorpay.com → Settings → API Keys → Generate **Test** keys
2. Settings → Webhooks → Add: `https://YOUR-DOMAIN/api/webhooks/razorpay`
   events: `payment.captured`, `payment.failed`, `refund.created`, `refund.processed` → copy webhook secret
3. Live keys only after one full test payment + webhook success. See docs/RAZORPAY.md

## 3) Env vars (.env.local locally / Vercel settings in production)
Copy `.env.example` and fill every value. `ADMIN_EMAILS=` unga email.
NEVER commit real secrets. Service-role + Razorpay secret = server only.

## 4) Deploy (Vercel recommended — Next.js native; GitHub Pages cannot run server APIs)
1. https://vercel.com → Import GitHub repo `ohileshwarrajkumar/ancient-studios`, branch `ott-platform`
2. Add all env vars → Deploy
3. Cron: Vercel Cron (or cron-job.org) → GET `/api/cron/publish-scheduled` every 5 min,
   header `Authorization: Bearer <CRON_SECRET>` (scheduled releases + expiry)
4. Custom domain connect pannunga; HTTPS automatic.

## 5) Make yourself admin
Sign up once in the app, then in Supabase SQL:
```sql
insert into user_roles(user_id,role)
select id,'admin' from profiles where email='YOUR-EMAIL';
```
Enable MFA: Supabase Auth → Multi-Factor. Then /admin open pannunga.

## 6) Upload content
/admin/release wizard — movie/comic/story/trailer/game, poster, file (private storage for premium),
Free/Premium, optional quiz, Publish Now / Schedule / Draft. Dashboard auto-updates (Realtime).
Premium comic PDF/pages: upload to `premium-media` bucket ONLY — never commit to GitHub.
