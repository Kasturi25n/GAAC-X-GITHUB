import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { progressStore } from '../progressStore'
import { ProgressSyncPanel } from './ProgressSyncPanel'

describe('ProgressSyncPanel without Supabase', () => {
  beforeEach(() => progressStore.reset())

  it('explains local-only storage and shows counts', () => {
    progressStore.setLessonComplete('halo-orbits')
    progressStore.recordQuizAttempt('basics', 3, 5)
    render(<ProgressSyncPanel />)
    expect(screen.getByRole('heading', { name: 'Your progress' })).toBeInTheDocument()
    expect(screen.getByText(/stored only in this browser/i)).toBeInTheDocument()
    expect(screen.queryByLabelText(/email/i)).not.toBeInTheDocument()
    expect(screen.getByText('Lessons completed').nextElementSibling).toHaveTextContent('1')
    expect(screen.getByText('Quiz attempts').nextElementSibling).toHaveTextContent('1')
  })

  it('resets local progress after confirmation', async () => {
    progressStore.setLessonComplete('halo-orbits')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    render(<ProgressSyncPanel />)
    await userEvent.click(screen.getByRole('button', { name: /reset progress/i }))
    expect(progressStore.get().completedLessons).toEqual([])
    expect(screen.getByRole('button', { name: /reset progress/i })).toBeDisabled()
  })
})
