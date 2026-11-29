import { beforeEach, describe, expect, it } from 'vitest'
import { progressStore } from './progressStore'

describe('progressStore', () => {
  beforeEach(() => progressStore.reset())

  it('marks lessons complete once and persists them', () => {
    progressStore.setLessonComplete('gravity')
    progressStore.setLessonComplete('gravity')
    expect(progressStore.get().completedLessons).toEqual(['gravity'])
    progressStore._reload()
    expect(progressStore.get().completedLessons).toEqual(['gravity'])
  })

  it('can un-complete a lesson', () => {
    progressStore.setLessonComplete('gravity')
    progressStore.setLessonComplete('gravity', false)
    expect(progressStore.get().completedLessons).toEqual([])
  })

  it('tracks the best quiz score by ratio', () => {
    progressStore.recordQuizAttempt('basics', 3, 10)
    progressStore.recordQuizAttempt('basics', 8, 10)
    progressStore.recordQuizAttempt('basics', 5, 10)
    expect(progressStore.bestScore('basics')?.score).toBe(8)
    expect(progressStore.bestScore('other')).toBeUndefined()
  })

  it('emits events for optional backend sync', () => {
    const events: string[] = []
    const off = progressStore.onProgressEvent((e) => events.push(e.kind))
    progressStore.setLessonComplete('a')
    progressStore.recordQuizAttempt('q', 1, 2)
    off()
    expect(events).toEqual(['lesson-completed', 'quiz-attempt'])
  })

  it('falls back to empty progress when storage is corrupt', () => {
    localStorage.setItem('lpe.progress.v1', '{not json')
    progressStore._reload()
    expect(progressStore.get()).toEqual({ completedLessons: [], quizAttempts: [] })
  })

  it('merges imported attempts without duplicates or events', () => {
    const events: string[] = []
    const off = progressStore.onProgressEvent((e) => events.push(e.kind))
    progressStore.recordQuizAttempt('q', 1, 2)
    const local = progressStore.get().quizAttempts[0]
    progressStore.mergeQuizAttempts([local, { quizId: 'q', score: 2, total: 2, at: '2020-01-01T00:00:00.000Z' }])
    off()
    expect(progressStore.get().quizAttempts).toHaveLength(2)
    expect(events).toEqual(['quiz-attempt'])
  })
})
