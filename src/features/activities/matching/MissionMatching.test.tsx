import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { progressStore } from '@/features/progress/progressStore'
import type { MatchItem } from './matchingLogic'
import { MATCHING_ID, MissionMatching } from './MissionMatching'

const items: MatchItem[] = [
  { id: 'jwst', label: 'Webb', answer: 'L2' },
  { id: 'soho', label: 'SOHO', answer: 'L1' },
  { id: 'gaia', label: 'Gaia', answer: 'L2' },
  { id: 'vigil', label: 'Vigil', answer: 'L5' },
]

describe('MissionMatching', () => {
  beforeEach(() => progressStore.reset())

  it('shows an unavailable state with too few missions', () => {
    render(<MissionMatching items={items.slice(0, 2)} />)
    expect(screen.getByText(/not available yet/i)).toBeInTheDocument()
  })

  it('checks answers, reveals the correct point, records the attempt and retries', async () => {
    const user = userEvent.setup()
    render(<MissionMatching items={items} />)
    const check = screen.getByRole('button', { name: 'Check answers' })
    expect(check).toBeDisabled()

    await user.selectOptions(screen.getByLabelText('Webb'), 'L2')
    await user.selectOptions(screen.getByLabelText('SOHO'), 'L1')
    await user.selectOptions(screen.getByLabelText('Gaia'), 'L1')
    await user.selectOptions(screen.getByLabelText('Vigil'), 'L5')
    await user.click(check)

    expect(screen.getByText('You matched 3 of 4 correctly.')).toBeInTheDocument()
    expect(screen.getByText(/Incorrect\. The answer is L2/)).toBeInTheDocument()
    expect(screen.getAllByText(/Correct:/)).toHaveLength(3)
    expect(progressStore.bestScore(MATCHING_ID)).toMatchObject({ score: 3, total: 4 })

    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(screen.getByLabelText('Webb')).toHaveValue('')
    expect(screen.getByText('0 of 4 assigned')).toBeInTheDocument()
  })
})
