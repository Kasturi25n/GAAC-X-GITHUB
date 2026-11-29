import { render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import HomePage from './HomePage'

const renderHome = () => render(<MemoryRouter><HomePage /></MemoryRouter>)

describe('HomePage', () => {
  it('renders the hero headline', () => {
    renderHome()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Five points.A universe of possibilities.')
  })

  it('links the hero CTAs to explorer and missions', () => {
    renderHome()
    expect(screen.getByRole('link', { name: 'Explore Lagrange points' })).toHaveAttribute('href', '/explore')
    expect(screen.getByRole('link', { name: 'Discover missions' })).toHaveAttribute('href', '/missions')
  })

  it('links each point preview to its explorer page', () => {
    renderHome()
    const section = screen.getByRole('region', { name: 'Where gravity and motion balance' })
    const hrefs = within(section).getAllByRole('link').map((a) => a.getAttribute('href'))
    expect(hrefs).toEqual(expect.arrayContaining(['/explore/L1', '/explore/L2', '/explore/L3', '/explore/L4', '/explore/L5']))
  })

  it('links activities with their query parameter', () => {
    renderHome()
    expect(screen.getByRole('link', { name: /find the point/i })).toHaveAttribute('href', '/activities?a=identification')
  })
})
