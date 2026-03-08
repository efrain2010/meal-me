import { createBrowserClient } from "@supabase/ssr";

/**
 * Supabase browser client — use in Client Components.
 * Reads credentials from NEXT_PUBLIC_* env vars which are bundled at build time.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY!,
  );
}
