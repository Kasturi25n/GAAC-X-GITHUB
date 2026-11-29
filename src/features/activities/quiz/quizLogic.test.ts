import { describe, expect, it } from 'vitest'
import { quizQuestions } from '@/data/quizzes'
import { seededRng } from '../shared/random'
import { prepareQuiz, scoreQuiz } from './quizLogic'

describe('prepareQuiz', () => {
  it('keeps every question and keeps each correct answer text attached', () => {
    const prepared = prepareQuiz(quizQuestions, seededRng(42))
    expect(prepared).toHaveLength(quizQuestions.length)
    for (const q of prepared) {
      const original = quizQuestions.find((o) => o.id === q.id)!
      expect([...q.options].sort()).toEqual([...original.options].sort())
      expect(q.options[q.correctIndex]).toBe(original.options[original.correctIndex])
    }
  })

  it('actually changes the order for some seed', () => {
    const ids = (s: number) => prepareQuiz(quizQuestions, seededRng(s)).map((q) => q.id)
    expect(ids(1)).not.toEqual(quizQuestions.map((q) => q.id))
  })
})

describe('scoreQuiz', () => {
  it('counts only correct answers', () => {
    const qs = quizQuestions.slice(0, 3)
    expect(scoreQuiz(qs, [qs[0].correctIndex, undefined, qs[2].correctIndex])).toBe(2)
    expect(scoreQuiz(qs, [])).toBe(0)
  })
})
