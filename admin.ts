import "server-only";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/types/database";

/**
 * ⚠️ SERVER-ONLY ADMIN CLIENT ⚠️
 * Uses SUPABASE_SERVICE_ROLE_KEY which bypasses Row Level Security entirely.
 *
 * The `server-only` import above will throw a build error if this file
 * is ever accidentally imported into a client component — that's intentional.
 *
 * Only use this inside:
 *   - app/api/** route handlers that have already verified the caller is an admin
 *   - server actions that have already verified admin status
 *
 * Never call this without first checking profiles.is_admin === true
 * for the requesting user's session.
 */
export function createAdminClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}
