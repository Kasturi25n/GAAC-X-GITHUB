import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { routes } from './routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
  return router
}

describe('navigation', () => {
  it('shows a 404 page for unknown routes', async () => {
    renderAt('/does-not-exist')
    expect(await screen.findByText(/isn’t on our map/i)).toBeInTheDocument()
  })

  it('navigates between pages from the main nav', async () => {
    const router = renderAt('/')
    const nav = (await screen.findAllByRole('navigation', { name: 'Main' }))[0]
    const missions = Array.from(nav.querySelectorAll('a')).find((a) => a.textContent === 'Missions')!
    await userEvent.click(missions)
    expect(router.state.location.pathname).toBe('/missions')
  })
})
