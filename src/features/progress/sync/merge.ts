/** Pure merge helpers for local ↔ remote progress. No I/O, so they are easy to test. */
import type { QuizAttempt } from '../progressStore'

const key = (a: QuizAttempt) => `${a.quizId}|${new Date(a.at).getTime()}`

/** Union of lesson ids, local order first. */
export function mergeLessons(local: string[], remote: string[]): string[] {
  return [...new Set([...local, ...remote])]
}

/** Union of attempts, deduped by quizId + timestamp (ISO formats may differ), oldest first. */
export function mergeAttempts(local: QuizAttempt[], remote: QuizAttempt[]): QuizAttempt[] {
  const byKey = new Map<string, QuizAttempt>()
  for (const a of [...local, ...remote]) if (!byKey.has(key(a))) byKey.set(key(a), a)
  return [...byKey.values()].sort((a, b) => new Date(a.at).getTime() - new Date(b.at).getTime())
}

/** Local attempts the server does not have yet. */
export function attemptsMissingRemotely(local: QuizAttempt[], remote: QuizAttempt[]): QuizAttempt[] {
  const remoteKeys = new Set(remote.map(key))
  return local.filter((a) => !remoteKeys.has(key(a)))
}
