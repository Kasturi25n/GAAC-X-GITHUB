/**
 * Optional Supabase client. Returns null unless both public env vars are set and
 * look valid, so the whole app runs on localStorage alone by default.
 */
import { createClient, type SupabaseClient } from '@supabase/supabase-js'

function isUrl(value: string) {
  try {
    const u = new URL(value)
    return u.protocol === 'https:' || u.hostname === 'localhost' || u.hostname === '127.0.0.1'
  } catch {
    return false
  }
}

/** True for keys that must never ship to a browser (service-role JWTs, sb_secret_ keys). */
export function isSecretKey(key: string) {
  if (key.startsWith('sb_secret_')) return true
  try {
    const payload = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')))
    return payload?.role === 'service_role'
  } catch {
    return false
  }
}

export function createSupabase(url: string | undefined, key: string | undefined): SupabaseClient | null {
  if (!url || !key || !isUrl(url) || key.length < 20) return null
  if (isSecretKey(key)) {
    console.error('[supabase] Refusing a secret/service-role key in frontend code. Use the anon/publishable key.')
    return null
  }
  return createClient(url, key)
}

export const supabase = createSupabase(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY)
export const isSupabaseConfigured = supabase !== null
