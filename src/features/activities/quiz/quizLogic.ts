import type { QuizQuestion } from '@/types/content'
import { shuffle, type Rng } from '../shared/random'

/** Shuffles question order and each question's options, remapping correctIndex. */
export function prepareQuiz(questions: readonly QuizQuestion[], rng?: Rng): QuizQuestion[] {
  return shuffle(questions, rng).map((q) => {
    const order = shuffle(
      q.options.map((_, i) => i),
      rng,
    )
    return { ...q, options: order.map((i) => q.options[i]), correctIndex: order.indexOf(q.correctIndex) }
  })
}

export function scoreQuiz(questions: readonly QuizQuestion[], answers: readonly (number | undefined)[]): number {
  return questions.filter((q, i) => answers[i] === q.correctIndex).length
}
