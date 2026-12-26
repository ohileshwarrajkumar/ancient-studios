# ANCIENT STUDIOS — OTT, Comics & Interactive Entertainment Platform
**Every Frame Creates an Emotion.** Founder: **Ohileshwar Rajkumar**

Next.js (TypeScript) + Tailwind + Three.js/React Three Fiber + GSAP + Framer Motion + Lucide,
Supabase (Auth/Postgres/Realtime/private Storage), Razorpay Standard Checkout, HLS-ready player, PWA.

## Run locally
```bash
npm install
cp .env.example .env.local   # fill Supabase + Razorpay TEST keys (see SETUP.md)
npm run dev                  # http://localhost:3000  (login-first)
npm test                     # logic tests
npm run build
```
Without keys the login page honestly shows **Setup required** and offers a clearly-labelled
**Local Preview** (UI browsing only — no fake accounts, payments, views or ratings).

## What's inside
- Login-first cinematic auth (email/password, Google, register + verification, forgot password, remember me, show/hide)
- 8s 3D intro (`/videos/ancient-studios-intro.mp4`) with Enter/Sound/Skip, once per session
- OTT dashboard: hover sidebar, mobile bottom nav, hero carousel, all 18 collections in order, About Founder last
- This Week (Mon–Sun IST), Coming Soon (countdowns/status/Remind Me), Kaala Rajiyam + Superhero universes, characters
- Movies/Series + HLS player (resume, speed, PiP, subtitles, ±10s), Stories (Tamil/English, dark/sepia), Comics + 3D reader
- Quiz/games under comics (server-validated, XP, badges, leaderboards), subscription plans ₹0/₹19/₹59/₹499/₹1,499
- Secure Razorpay flow (server order → checkout → signature verify → payment re-fetch → DB transaction; webhook idempotent)
- Profile + membership badges/expiry, notifications (Realtime), `/admin` analytics + 7-step release wizard
- `supabase/migrations/` — all 34 tables, RLS, activation RPC, seed plans/projects (drafts), private storage policies

Book order is deliberate: **Book 1 THE BURIED KINGDOM** (Rudhran like a villain) → **Book 2 RUDHRAN – THE BIRTH OF A KING**.
No premium PDF is in this repo; premium files go to private Supabase Storage with signed URLs.

See **SETUP.md**, **docs/RAZORPAY.md**, **docs/ADMIN.md**, **docs/PRODUCTION_CHECKLIST.md**.
