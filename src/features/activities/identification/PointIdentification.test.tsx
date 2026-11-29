import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { progressStore } from '@/features/progress/progressStore'
import { IDENTIFICATION_ID, PointIdentification } from './PointIdentification'

// With rng 0.9999 the shuffle keeps order, so rounds are L1, L2, L3.
const fixed = () => 0.9999

describe('PointIdentification', () => {
  beforeEach(() => progressStore.reset())

  it('marks the mystery point, gives feedback with a hint, scores and restarts', async () => {
    const user = userEvent.setup()
    const { container } = render(<PointIdentification rounds={3} rng={fixed} />)
    expect(container.querySelector('[data-point="L1"]')).toHaveTextContent('?')

    await user.click(screen.getByRole('radio', { name: 'L1' }))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(screen.getByRole('status')).toHaveTextContent('Correct. L1 sits on the Sun–Earth line, between the Sun and Earth.')

    await user.click(screen.getByRole('button', { name: 'Next round' }))
    expect(container.querySelector('[data-point="L2"]')).toHaveTextContent('?')
    await user.click(screen.getByRole('radio', { name: 'L4' }))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    expect(screen.getByRole('status')).toHaveTextContent('Not quite. It is L2.')

    await user.click(screen.getByRole('button', { name: 'Next round' }))
    await user.click(screen.getByRole('radio', { name: 'L3' }))
    await user.click(screen.getByRole('button', { name: 'Check answer' }))
    await user.click(screen.getByRole('button', { name: 'See results' }))

    expect(screen.getByText('2 / 3')).toBeInTheDocument()
    expect(progressStore.bestScore(IDENTIFICATION_ID)).toMatchObject({ score: 2, total: 3 })

    await user.click(screen.getByRole('button', { name: 'Play again' }))
    expect(screen.getByText('Round', { exact: false })).toHaveTextContent('Round 1 of 3')
  })
})
