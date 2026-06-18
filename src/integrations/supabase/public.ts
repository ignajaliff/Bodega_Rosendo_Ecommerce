import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import { type Database } from "./types";

/**
 * Cliente de solo lectura, sin cookies, para datos PÚBLICOS (catálogo).
 * Al no tocar cookies, permite prerenderizar/ISR las páginas del catálogo.
 * El RLS lo respalda igual (SELECT público de productos activos).
 * Para datos sensibles o por usuario, usar el server client (con getUser()).
 */
export function createPublicClient() {
  return createSupabaseClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
  );
}
