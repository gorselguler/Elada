import { createClient } from '@supabase/supabase-js';

const rawUrl = import.meta.env.VITE_SUPABASE_URL || '';
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

const cleanUrl = rawUrl.trim().replace(/^['"]|['"]$/g, '') || 'https://placeholder.supabase.co';
const cleanKey = rawKey.trim().replace(/^['"]|['"]$/g, '') || 'placeholder-anon-key';

export const supabase = createClient(cleanUrl, cleanKey);
