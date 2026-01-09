
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.7';

// These should be set in your .env.local
const supabaseUrl = process.env.SUPABASE_URL || 'https://your-project-url.supabase.co';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
