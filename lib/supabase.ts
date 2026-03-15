import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabaseServiceKey = process.env.NEXT_PUBLIC_SUPABASE_SERVICE_KEY!
// Global Supabase client for simple non-SSR usage
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Admin client with full privileges for server-side operations
export const supabaseService = createClient(supabaseUrl, supabaseServiceKey)