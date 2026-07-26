import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://enzrgairdofabvjtzjqh.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_-OASa4zHvP42VxlN4NKZBg_QdfAYf6N';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
