/**
 * Optional Supabase mirror of the local progress store. Local progress is always
 * the source of truth for the UI; every remote failure degrades to "unavailable"
 * and never throws into the app.
 */
import { useSyncExternalStore } from 'react'
import type { SupabaseClient } from '@supabase/supabase-js'
import { supabase } from '@/services/supabase/client'
import { progressStore, type ProgressEvent, type QuizAttempt } from '../progressStore'
import { attemptsMissingRemotely } from './merge'

export type SyncStatus = 'signed-out' | 'syncing' | 'synced' | 'unavailable'
export type SyncState = {
  status: SyncStatus
  email: string | null
  lastSyncedAt: string | null
}

type LessonRow = { lesson_id: string }
type AttemptRow = { quiz_id: string; score: number; total: number; attempted_at: string }

let state: SyncState = { status: 'signed-out', email: null, lastSyncedAt: null }
const listeners = new Set<() => void>()
function set(patch: Partial<SyncState>) {
  state = { ...state, ...patch }
  listeners.forEach((l) => l())
}

export const syncStore = {
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
}

export const useSyncState = () => useSyncExternalStore(syncStore.subscribe, syncStore.get, syncStore.get)

let started = false
// Set while remote lessons are written locally, so they aren't echoed back to the server.
let applyingRemote = false

async function guarded(work: () => Promise<void>) {
  try {
    await work()
    set({ status: 'synced', lastSyncedAt: new Date().toISOString() })
  } catch (err) {
    console.warn('[progress sync]', err)
    set({ status: 'unavailable' })
  }
}

function check<T>(res: { data: T | null; error: unknown }): T {
  if (res.error) throw res.error
  return res.data as T
}

const toRow = (a: QuizAttempt) => ({ quiz_id: a.quizId, score: a.score, total: a.total, attempted_at: a.at })

function upsertLessons(client: SupabaseClient, rows: { lesson_id: string; completed_at: string }[]) {
  return client.from('learning_progress').upsert(rows, { onConflict: 'user_id,lesson_id', ignoreDuplicates: true })
}

async function pullAndMerge(client: SupabaseClient) {
  set({ status: 'syncing' })
  await guarded(async () => {
    const [lessonsRes, attemptsRes] = await Promise.all([
      client.from('learning_progress').select('lesson_id'),
      client.from('quiz_attempts').select('quiz_id, score, total, attempted_at'),
    ])
    const remoteLessons = check<LessonRow[]>(lessonsRes).map((r) => r.lesson_id)
    const remoteAttempts = check<AttemptRow[]>(attemptsRes).map((r) => ({ quizId: r.quiz_id, score: r.score, total: r.total, at: r.attempted_at }))

    applyingRemote = true
    try {
      remoteLessons.forEach((id) => progressStore.setLessonComplete(id))
      progressStore.mergeQuizAttempts(remoteAttempts)
    } finally {
      applyingRemote = false
    }

    const local = progressStore.get()
    const now = new Date().toISOString()
    const lessonsToPush = local.completedLessons.filter((id) => !remoteLessons.includes(id))
    if (lessonsToPush.length) check(await upsertLessons(client, lessonsToPush.map((lesson_id) => ({ lesson_id, completed_at: now }))))
    const attemptsToPush = attemptsMissingRemotely(local.quizAttempts, remoteAttempts)
    if (attemptsToPush.length) check(await client.from('quiz_attempts').insert(attemptsToPush.map(toRow)))
  })
}

function mirror(client: SupabaseClient, e: ProgressEvent) {
  return guarded(async () => {
    if (e.kind === 'lesson-completed') check(await upsertLessons(client, [{ lesson_id: e.lessonId, completed_at: e.at }]))
    else check(await client.from('quiz_attempts').insert(toRow(e.attempt)))
  })
}

/** Idempotent. No-op when Supabase isn't configured. */
export function initProgressSync(client: SupabaseClient | null = supabase) {
  if (!client || started) return
  started = true
  client.auth.onAuthStateChange((event, session) => {
    if (!session?.user) {
      set({ status: 'signed-out', email: null })
      return
    }
    set({ email: session.user.email ?? null })
    // Deferred: awaiting Supabase calls inside this callback can deadlock the auth client.
    if (event === 'INITIAL_SESSION' || event === 'SIGNED_IN') setTimeout(() => void pullAndMerge(client), 0)
  })
  progressStore.onProgressEvent((e) => {
    if (!applyingRemote && state.email) void mirror(client, e)
  })
}

/** Returns an error message, or null on success. */
export async function sendSignInLink(email: string, client: SupabaseClient | null = supabase): Promise<string | null> {
  if (!client) return 'Sync is not configured.'
  try {
    const { error } = await client.auth.signInWithOtp({ email, options: { emailRedirectTo: `${window.location.origin}/about` } })
    return error ? error.message : null
  } catch (err) {
    return err instanceof Error ? err.message : 'Network error.'
  }
}

export async function signOut(client: SupabaseClient | null = supabase) {
  try {
    await client?.auth.signOut()
  } finally {
    set({ status: 'signed-out', email: null })
  }
}
