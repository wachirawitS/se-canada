import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client. Supabase here is used purely as Postgres
 * storage — there is no Supabase Auth, no browser client, and this module
 * must never be imported from a Client Component or `app/actions/*` /
 * `app/api/*` directly. Route mutations through `lib/data/*`, which call
 * `requireSession()` before touching this client.
 *
 * Uses the Supabase *secret* key (full database access, bypasses Row Level
 * Security), so authorization is entirely the responsibility of the
 * application-password session — never rely on RLS/policies here.
 */

let cachedClient: SupabaseClient | null = null;

export function getSupabaseServerClient(): SupabaseClient {
  if (cachedClient) return cachedClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secretKey = process.env.SUPABASE_SECRET_KEY;

  if (!url || !secretKey) {
    throw new Error(
      "Missing Supabase configuration. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY in your environment."
    );
  }

  cachedClient = createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return cachedClient;
}
