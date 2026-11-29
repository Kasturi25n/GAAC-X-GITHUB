import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { progressStore } from '@/features/progress/progressStore'
import type { QuizQuestion } from '@/types/content'
import { Quiz, QUIZ_ID } from './Quiz'

const questions: QuizQuestion[] = [
  { id: 'q1', topic: 'T', prompt: 'First?', options: ['Right one', 'Wrong one'], correctIndex: 0, explanation: 'Because one.' },
  { id: 'q2', topic: 'T', prompt: 'Second?', options: ['Nope', 'Yes indeed'], correctIndex: 1, explanation: 'Because two.' },
]
// rng 0.9999 keeps Fisher–Yates order unchanged, so the test knows the layout.
const fixed = () => 0.9999

describe('Quiz', () => {
  beforeEach(() => progressStore.reset())

  it('runs answer → feedback → next → results → restart and records the attempt', async () => {
    const user = userEvent.setup()
    render(<Quiz questions={questions} rng={fixed} />)

    expect(screen.getByText('Question', { exact: false })).toHaveTextContent('Question 1 of 2')
    const check = screen.getByRole('button', { name: 'Check answer' })
    expect(check).toBeDisabled()

    await user.click(screen.getByRole('radio', { name: 'Right one' }))
    await user.click(check)
    expect(screen.getByRole('status')).toHaveTextContent('Correct. Because one.')
    expect(screen.getByRole('radio', { name: /Right one/ })).toBeDisabled()

    await user.click(screen.getByRole('button', { name: 'Next question' }))
    expect(screen.getByText('Question', { exact: false })).toHaveTextContent('Question 2 of 2')
    await user.click(screen.getByRole('radio', { name: 'Nope' }))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(screen.getByRole('status')).toHaveTextContent('Not quite. Because two.')
    expect(screen.getByText('Correct answer')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'See results' }))
    expect(screen.getByText('1 / 2')).toBeInTheDocument()
    expect(screen.getByText('Your answer: Nope')).toBeInTheDocument()
    expect(progressStore.bestScore(QUIZ_ID)).toMatchObject({ score: 1, total: 2 })

    await user.click(screen.getByRole('button', { name: 'Restart quiz' }))
    expect(screen.getByText('Question', { exact: false })).toHaveTextContent('Question 1 of 2')
    expect(screen.getByRole('radio', { name: 'Right one' })).not.toBeChecked()
  })

  it('is keyboard operable', async () => {
    const user = userEvent.setup()
    render(<Quiz questions={questions} rng={fixed} />)
    await user.tab()
    expect(screen.getByRole('radio', { name: 'Right one' })).toHaveFocus()
    await user.keyboard(' ')
    await user.tab()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('status')).toHaveTextContent('Correct.')
  })
})
