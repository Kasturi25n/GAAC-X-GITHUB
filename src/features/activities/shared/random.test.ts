import { describe, expect, it } from 'vitest'
import { seededRng, shuffle } from './random'

describe('shuffle', () => {
  it('keeps every item and does not mutate the input', () => {
    const input = [1, 2, 3, 4, 5, 6]
    const out = shuffle(input, seededRng(1))
    expect(input).toEqual([1, 2, 3, 4, 5, 6])
    expect([...out].sort()).toEqual(input)
  })

  it('is deterministic for a given seed', () => {
    expect(shuffle([1, 2, 3, 4, 5, 6], seededRng(7))).toEqual(shuffle([1, 2, 3, 4, 5, 6], seededRng(7)))
  })

  it('keeps order when rng always returns the top of the range', () => {
    expect(shuffle([1, 2, 3], () => 0.9999)).toEqual([1, 2, 3])
  })
})
