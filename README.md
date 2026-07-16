# Global Engineer OS

A private, single-user 52-week engineering-career tracker. Next.js App Router
frontend, Supabase-hosted Postgres for storage, shadcn/ui components.

## Security model

There is no Supabase Auth, no `profiles` table, and no `user_id` column
anywhere — this app has exactly one user. Access is gated by a single
application password at the Next.js layer:

- `/unlock` validates `APP_PASSWORD` and, on success, sets a signed,
  `httpOnly` session cookie (see `lib/session.ts` / `lib/session-core.ts`).
- `proxy.ts` optimistically redirects unauthenticated requests to `/unlock`
  for `/dashboard`, `/weeks`, `/week/*`, `/settings`, and `/api/*`.
- **The proxy redirect is not the security boundary.** Every Server Action
  (`app/actions/*`) and Route Handler (`app/api/*/route.ts`) independently
  calls `requireSession()` from `lib/auth/dal.ts` before touching data —
  proxy matchers can silently drift, so mutations re-verify themselves.
- Supabase is used purely as Postgres storage. The app connects with the
  Supabase **secret** key (service role), which bypasses Row Level Security.
  **The Next.js server is the only trusted database client** — RLS is
  enabled on every table as defense in depth, but with zero permissive
  policies, and `anon`/`authenticated` are explicitly revoked. The browser
  never talks to Supabase directly.
- All database access goes through `lib/data/*` (the Data Access Layer),
  never through `lib/supabase/server.ts` directly from a page/action/route.

## Setup

1. **Create a Supabase project** and run `supabase/migrations/0001_init.sql`
   against it (via the SQL editor or the Supabase CLI).
2. **Copy the env file** and fill it in:

   ```bash
   cp .env.example .env.local
   ```

   - `NEXT_PUBLIC_SUPABASE_URL` / `SUPABASE_SECRET_KEY` — from your Supabase
     project's API settings (use the **secret**/service-role key, not the
     anon/publishable key).
   - `APP_PASSWORD` — whatever password you want to unlock the app with.
   - `SESSION_SECRET` — generate with:

     ```bash
     openssl rand -base64 48
     ```

3. **Install and run:**

   ```bash
   npm install
   npm run dev
   ```

   Visiting any page redirects to `/unlock`; enter `APP_PASSWORD` to get a
   30-day session cookie and reach `/dashboard`. Open the same URL on
   another device (phone, laptop) and unlock it once there too — both see
   the same Supabase-backed data.

## Scripts

- `npm run dev` / `npm run build` / `npm run start`
- `npm run lint`
- `npm run test` — Vitest (session signing + DAL auth enforcement)
- `npx tsc --noEmit` — typecheck

## Architecture

- `app/unlock/` — public password form + `unlock` Server Action.
- `app/(protected)/` — `dashboard`, `weeks`, `week/[weekNumber]`, `settings`,
  wrapped in a layout that calls `verifySession()`.
- `app/actions/` — Server Actions for progress/settings mutations.
- `app/api/export`, `app/api/import` — JSON backup/restore of progress.
- `lib/session-core.ts` — pure HMAC-SHA256 sign/verify (no Next.js
  dependency; shared by `proxy.ts` and `lib/session.ts`).
- `lib/session.ts` — server-only cookie I/O (`server-only` + `next/headers`).
- `lib/auth/dal.ts` — `verifySession()` (redirects, for pages) and
  `requireSession()` (throws, for actions/routes).
- `lib/rate-limit.ts` — best-effort in-memory backoff on `/unlock` (resets on
  cold start; not a substitute for the signed session itself).
- `lib/supabase/server.ts` — the only place the Supabase client is created.
- `lib/data/*.ts` — the Data Access Layer: one module per table, each
  function calls `requireSession()` before querying.
- `lib/weeks-content.ts` — static 52-week program content (title, outcomes,
  modes, etc.), extracted once from
  `docs/global_engineer_os_52_weeks_complete.html`.

## PWA

`app/manifest.ts` + `public/sw.js` provide an installable app shell with
basic offline caching (network-first, falls back to cache when offline). No
push notifications.

## Deploying to Vercel

Set `NEXT_PUBLIC_SUPABASE_URL`, `SUPABASE_SECRET_KEY`, `APP_PASSWORD`, and
`SESSION_SECRET` as environment variables in the Vercel project settings
(not committed — `.env*` is gitignored). Redeploy after changing any of
them, since `SESSION_SECRET` rotation invalidates existing sessions.
