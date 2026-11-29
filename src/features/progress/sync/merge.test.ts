import { describe, expect, it } from 'vitest'
import { attemptsMissingRemotely, mergeAttempts, mergeLessons } from './merge'

const a = (quizId: string, at: string, score = 1) => ({ quizId, score, total: 5, at })

describe('mergeLessons', () => {
  it('returns the union without duplicates, local order first', () => {
    expect(mergeLessons(['halo-orbits', 'why-l2'], ['why-l2', 'why-l1'])).toEqual(['halo-orbits', 'why-l2', 'why-l1'])
    expect(mergeLessons([], [])).toEqual([])
  })
})

describe('mergeAttempts', () => {
  it('dedupes by quizId + timestamp, treating equivalent ISO strings as equal', () => {
    const local = [a('quiz', '2026-11-01T10:00:00.000Z'), a('quiz', '2026-11-02T10:00:00.000Z')]
    const remote = [a('quiz', '2026-11-01T10:00:00+00:00'), a('other', '2026-11-01T10:00:00.000Z')]
    const merged = mergeAttempts(local, remote)
    expect(merged).toHaveLength(3)
    expect(merged.map((m) => m.quizId)).toEqual(['quiz', 'other', 'quiz'])
  })

  it('sorts oldest first', () => {
    const merged = mergeAttempts([a('q', '2026-11-03T00:00:00Z')], [a('q', '2026-11-01T00:00:00Z')])
    expect(merged.map((m) => m.at)).toEqual(['2026-11-01T00:00:00Z', '2026-11-03T00:00:00Z'])
  })
})

describe('attemptsMissingRemotely', () => {
  it('returns only local attempts the server lacks', () => {
    const local = [a('q', '2026-11-01T00:00:00.000Z'), a('q', '2026-11-02T00:00:00.000Z')]
    const remote = [a('q', '2026-11-01T00:00:00+00:00')]
    expect(attemptsMissingRemotely(local, remote)).toEqual([local[1]])
  })
})
