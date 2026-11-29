import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { SITE } from '@/constants/site'
import AboutPage from './AboutPage'

describe('AboutPage', () => {
  it('links to the contributing guide on GitHub', () => {
    render(<MemoryRouter><AboutPage /></MemoryRouter>)
    expect(screen.getByRole('link', { name: /read the contributing guide/i })).toHaveAttribute('href', `${SITE.repoUrl}/blob/main/CONTRIBUTING.md`)
  })

  it('describes the OpenOrbit initiative and shows the progress panel', () => {
    render(<MemoryRouter><AboutPage /></MemoryRouter>)
    expect(screen.getByText(/collaborative initiative between GITAM Aero Astro and GitHub/)).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Your progress' })).toBeInTheDocument()
  })
})
