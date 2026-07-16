<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Architecture rules — Global Engineer OS

Single-user app. No Supabase Auth, ever — no `profiles` table, no `user_id`
column, no `auth.uid()` policies. Access is one application password gated
at the Next.js layer. Full design/setup is in `README.md`; the operational
rules that matter when touching this code:

- **Every mutation re-verifies auth itself.** `proxy.ts` only does an
  optimistic redirect for `/dashboard`, `/weeks`, `/week/*`, `/settings`,
  `/api/*` — it is not the security boundary. Any new Server Action
  (`app/actions/*`) or Route Handler (`app/api/*/route.ts`) must call
  `requireSession()` from `lib/auth/dal.ts` before touching data. Any new
  protected page/layout calls `verifySession()` (redirects instead of
  throwing).
- **All DB access goes through `lib/data/*`.** Never import
  `lib/supabase/server.ts` from a page, Server Action, or Route Handler
  directly — add a function to the relevant `lib/data/*.ts` module instead
  (each one calls `requireSession()` internally). Supabase connects with the
  secret/service-role key, which bypasses RLS, so the DAL is the only
  authorization boundary — there are no meaningful RLS policies to lean on.
- **All UI is built from shadcn primitives** in `components/ui` (config:
  `components.json`, style `base-nova`, base color `olive`). Add new
  components with `npx shadcn@latest add <name>` rather than hand-rolling
  markup that duplicates one.
- Schema (`supabase/migrations/0001_init.sql`): `app_settings` (single row,
  `id = 1`), `weekly_progress` (PK `week_number`, 1–52), `outcome_progress`
  (PK `(week_number, outcome_index)`, `outcome_index` 0–2). Keep migrations
  additive (new numbered files), don't edit `0001_init.sql` after it's been
  applied anywhere.
- The 52-week program content in `lib/weeks-content.ts` was extracted once
  from `docs/global_engineer_os_52_weeks_complete.html` — treat the HTML
  file as historical source material, not something read at runtime.
