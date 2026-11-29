import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { LagrangeDiagram } from './LagrangeDiagram'

describe('LagrangeDiagram', () => {
  it('selects points by click and keyboard', async () => {
    const onSelect = vi.fn()
    render(<LagrangeDiagram onSelect={onSelect} selected="L1" />)
    await userEvent.click(screen.getByRole('button', { name: 'L4' }))
    expect(onSelect).toHaveBeenLastCalledWith('L4')
    screen.getByRole('button', { name: 'L2' }).focus()
    await userEvent.keyboard('{Enter}')
    expect(onSelect).toHaveBeenLastCalledWith('L2')
    expect(screen.getByRole('button', { name: 'L1, selected' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('is not interactive without onSelect', () => {
    render(<LagrangeDiagram />)
    expect(screen.queryAllByRole('button')).toHaveLength(0)
  })
})
