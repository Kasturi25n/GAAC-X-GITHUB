import { describe, expect, it } from 'vitest'
import { createSupabase, isSecretKey, isSupabaseConfigured, supabase } from './client'

const jwt = (payload: object) => `h.${btoa(JSON.stringify(payload))}.s`

describe('supabase client', () => {
  it('is null when env vars are not set', () => {
    expect(supabase).toBeNull()
    expect(isSupabaseConfigured).toBe(false)
    expect(createSupabase(undefined, undefined)).toBeNull()
  })

  it('rejects invalid URLs and short keys', () => {
    expect(createSupabase('not a url', 'x'.repeat(40))).toBeNull()
    expect(createSupabase('https://abc.supabase.co', 'short')).toBeNull()
  })

  it('refuses service-role and secret keys', () => {
    expect(isSecretKey(jwt({ role: 'service_role' }))).toBe(true)
    expect(isSecretKey('sb_secret_abcdefghijklmnopqrstuvwxyz')).toBe(true)
    expect(isSecretKey(jwt({ role: 'anon' }))).toBe(false)
    expect(createSupabase('https://abc.supabase.co', jwt({ role: 'service_role', pad: 'x'.repeat(20) }))).toBeNull()
  })

  it('creates a client for a valid URL and anon key', () => {
    expect(createSupabase('https://abc.supabase.co', jwt({ role: 'anon', pad: 'x'.repeat(20) }))).not.toBeNull()
  })
})
