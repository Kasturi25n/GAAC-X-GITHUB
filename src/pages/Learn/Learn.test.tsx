import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { routes } from '@/app/routes'
import { lessons } from '@/data/learning'
import { progressStore } from '@/features/progress/progressStore'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe('Learn page', () => {
  beforeEach(() => progressStore.reset())

  it('shows overall progress and continues at the first incomplete lesson', async () => {
    progressStore.setLessonComplete(lessons[0].id)
    progressStore.setLessonComplete(lessons[2].id)
    renderAt('/learn')
    expect(await screen.findByText(`2 of ${lessons.length} lessons completed`)).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')
    expect(screen.getByRole('link', { name: new RegExp(`Continue: ${lessons[1].title}`) })).toHaveAttribute('href', `/learn/${lessons[1].id}`)
  })

  it('lists every lesson, grouped', async () => {
    renderAt('/learn')
    await screen.findByRole('heading', { level: 1 })
    for (const l of lessons) expect(screen.getByRole('heading', { level: 3, name: l.title })).toBeInTheDocument()
  })

  it('resets progress only after confirmation', async () => {
    progressStore.setLessonComplete(lessons[0].id)
    renderAt('/learn')
    const confirm = vi.spyOn(window, 'confirm').mockReturnValueOnce(false).mockReturnValueOnce(true)
    await userEvent.click(await screen.findByRole('button', { name: /reset progress/i }))
    expect(progressStore.get().completedLessons).toHaveLength(1)
    await userEvent.click(screen.getByRole('button', { name: /reset progress/i }))
    expect(progressStore.get().completedLessons).toHaveLength(0)
    expect(await screen.findByText(`0 of ${lessons.length} lessons completed`)).toBeInTheDocument()
    confirm.mockRestore()
  })
})

describe('Lesson page', () => {
  beforeEach(() => progressStore.reset())

  it('renders a lesson with sections, go-deeper, diagram and references', async () => {
    renderAt('/learn/orbital-stability')
    expect(await screen.findByRole('heading', { level: 1, name: 'Stable and unstable points' })).toBeInTheDocument()
    expect(screen.getByText('Go deeper')).toBeInTheDocument()
    expect(screen.getByRole('figure')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'References' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Explore L4' })).toHaveAttribute('href', '/explore/L4')
  })

  it('marks a lesson complete and the Learn page count updates', async () => {
    const router = renderAt(`/learn/${lessons[0].id}`)
    await userEvent.click(await screen.findByRole('button', { name: 'Mark as complete' }))
    expect(progressStore.get().completedLessons).toEqual([lessons[0].id])
    expect(screen.getByRole('button', { name: 'Mark as not complete' })).toBeInTheDocument()
    await router.navigate('/learn')
    expect(await screen.findByText(`1 of ${lessons.length} lessons completed`)).toBeInTheDocument()
  })

  it('links to previous and next lessons', async () => {
    renderAt(`/learn/${lessons[1].id}`)
    const nav = await screen.findByRole('navigation', { name: 'Lesson navigation' })
    expect(within(nav).getByRole('link', { name: new RegExp(lessons[0].title) })).toHaveAttribute('href', `/learn/${lessons[0].id}`)
    expect(within(nav).getByRole('link', { name: new RegExp(lessons[2].title) })).toHaveAttribute('href', `/learn/${lessons[2].id}`)
  })

  it('shows a friendly not-found for unknown lessons', async () => {
    renderAt('/learn/not-a-lesson')
    expect(await screen.findByText(/couldn’t find that lesson/i)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse all lessons' })).toHaveAttribute('href', '/learn')
  })
})
