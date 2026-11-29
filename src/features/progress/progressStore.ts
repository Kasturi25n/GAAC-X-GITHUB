/**
 * Learning progress, stored in localStorage. No account needed.
 * Subscribers (see useProgress) re-render when progress changes.
 * Optional Supabase sync hooks in via `onProgressEvent`.
 */
import { z } from 'zod'
import { readJSON, writeJSON } from '@/services/storage/localStore'
import { mergeAttempts } from './sync/merge'

const STORAGE_KEY = 'lpe.progress.v1'

const QuizAttemptSchema = z.object({
  quizId: z.string(),
  score: z.number().int().nonnegative(),
  total: z.number().int().positive(),
  at: z.string(), // ISO timestamp
})
export type QuizAttempt = z.infer<typeof QuizAttemptSchema>

const ProgressSchema = z.object({
  completedLessons: z.array(z.string()),
  quizAttempts: z.array(QuizAttemptSchema),
})
export type Progress = z.infer<typeof ProgressSchema>

export type ProgressEvent =
  | { kind: 'lesson-completed'; lessonId: string; at: string }
  | { kind: 'quiz-attempt'; attempt: QuizAttempt }

const EMPTY: Progress = { completedLessons: [], quizAttempts: [] }
const MAX_ATTEMPTS = 50

function load(): Progress {
  const parsed = ProgressSchema.safeParse(readJSON(STORAGE_KEY, EMPTY))
  return parsed.success ? parsed.data : EMPTY
}

let state: Progress = load()
const listeners = new Set<() => void>()
const eventListeners = new Set<(e: ProgressEvent) => void>()

function commit(next: Progress, event?: ProgressEvent) {
  state = next
  writeJSON(STORAGE_KEY, state)
  listeners.forEach((l) => l())
  if (event) eventListeners.forEach((l) => l(event))
}

export const progressStore = {
  get: () => state,
  subscribe(listener: () => void) {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
  /** Used by optional backends (e.g. Supabase) to mirror progress events. */
  onProgressEvent(listener: (e: ProgressEvent) => void) {
    eventListeners.add(listener)
    return () => eventListeners.delete(listener)
  },
  setLessonComplete(lessonId: string, done = true) {
    const has = state.completedLessons.includes(lessonId)
    if (done === has) return
    const completedLessons = done
      ? [...state.completedLessons, lessonId]
      : state.completedLessons.filter((id) => id !== lessonId)
    commit(
      { ...state, completedLessons },
      done ? { kind: 'lesson-completed', lessonId, at: new Date().toISOString() } : undefined,
    )
  },
  recordQuizAttempt(quizId: string, score: number, total: number) {
    const attempt: QuizAttempt = { quizId, score, total, at: new Date().toISOString() }
    commit(
      { ...state, quizAttempts: [...state.quizAttempts, attempt].slice(-MAX_ATTEMPTS) },
      { kind: 'quiz-attempt', attempt },
    )
  },
  /** Import attempts from another source (e.g. Supabase). Emits no event, so nothing is echoed back. */
  mergeQuizAttempts(attempts: QuizAttempt[]) {
    commit({ ...state, quizAttempts: mergeAttempts(state.quizAttempts, attempts).slice(-MAX_ATTEMPTS) })
  },
  bestScore(quizId: string): QuizAttempt | undefined {
    return state.quizAttempts
      .filter((a) => a.quizId === quizId)
      .reduce<QuizAttempt | undefined>((best, a) => (!best || a.score / a.total > best.score / best.total ? a : best), undefined)
  },
  reset() {
    commit(EMPTY)
  },
  /** Test helper: re-read from localStorage. */
  _reload() {
    state = load()
  },
}
