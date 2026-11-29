import { describe, expect, it } from 'vitest'
import { lagrangePointIds } from '@/types/content'
import { seededRng } from '../shared/random'
import { makeRounds, recognitionHints, scoreRounds } from './identificationLogic'

describe('makeRounds', () => {
  it('returns the requested number of rounds and covers all five points first', () => {
    const rounds = makeRounds(8, seededRng(3))
    expect(rounds).toHaveLength(8)
    expect(new Set(rounds.slice(0, 5))).toEqual(new Set(lagrangePointIds))
  })

  it('is deterministic for an injected rng', () => {
    expect(makeRounds(10, seededRng(9))).toEqual(makeRounds(10, seededRng(9)))
  })
})

describe('scoreRounds', () => {
  it('counts matching guesses', () => {
    expect(scoreRounds(['L1', 'L4', 'L3'], ['L1', 'L5', 'L3'])).toBe(2)
  })
})

it('has a hint for every point', () => {
  for (const id of lagrangePointIds) expect(recognitionHints[id]).toMatch(id)
})
