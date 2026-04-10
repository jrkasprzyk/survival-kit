/**
 * supabase.js
 *
 * Singleton Supabase client used by both the Bingo Builder
 * (bingo_cards table) and the Survival Kit save/load
 * (survival_kits table).
 *
 * Uses the project's anon (publishable) key — safe to expose
 * in client-side code since Row Level Security controls access.
 */

import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://oakfqxbekvjucmotajci.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_3rZQei5HafP-_hzMFxJ0Kw_ct7UkmKc";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
