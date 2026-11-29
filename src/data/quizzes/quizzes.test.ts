import { describe, expect, it } from 'vitest'
import { QuizQuestionSchema } from '@/types/content'
import { quizQuestions } from '.'

describe('quizQuestions', () => {
  it('has at least 15 questions with unique ids', () => {
    expect(quizQuestions.length).toBeGreaterThanOrEqual(15)
    expect(new Set(quizQuestions.map((q) => q.id)).size).toBe(quizQuestions.length)
  })

  it.each(quizQuestions.map((q) => [q.id, q] as const))('%s is valid', (_, q) => {
    expect(QuizQuestionSchema.safeParse(q).success).toBe(true)
    expect(q.correctIndex).toBeLessThan(q.options.length)
    expect(new Set(q.options).size).toBe(q.options.length)
    expect(q.explanation.length).toBeGreaterThan(20)
  })

  it('covers every topic area', () => {
    const topics = new Set(quizQuestions.map((q) => q.topic))
    for (const t of ['Gravity basics', 'L1', 'L2', 'L3', 'L4 & L5', 'Stability', 'Missions']) expect(topics).toContain(t)
  })
})
