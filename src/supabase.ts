import { createClient } from "@supabase/supabase-js";

// Keine Session speichern: nichts im Browser, was Personen wiedererkennbar macht.
export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } },
);