import { describe, expect, it } from 'vitest'
import type { Mission } from '@/types/content'
import { evaluateMatches, matchItemsFromMissions, type MatchItem } from './matchingLogic'

const mission = (id: string, pointIds: Mission['pointIds'], shortName?: string) =>
  ({ id, name: `${id} full name`, shortName, pointIds }) as Mission

describe('matchItemsFromMissions', () => {
  it('keeps only single-point missions and prefers the short name', () => {
    const items = matchItemsFromMissions([mission('jwst', ['L2'], 'Webb'), mission('multi', ['L1', 'L2']), mission('soho', ['L1'])], () => 0.9999)
    expect(items).toEqual([
      { id: 'jwst', label: 'Webb', detail: 'jwst full name', answer: 'L2' },
      { id: 'soho', label: 'soho full name', detail: undefined, answer: 'L1' },
    ])
  })
})

describe('evaluateMatches', () => {
  const items: MatchItem[] = [
    { id: 'a', label: 'A', answer: 'L1' },
    { id: 'b', label: 'B', answer: 'L2' },
    { id: 'c', label: 'C', answer: 'L5' },
  ]

  it('scores each item and reports the chosen point', () => {
    const { results, score, total } = evaluateMatches(items, { a: 'L1', b: 'L1' })
    expect(score).toBe(1)
    expect(total).toBe(3)
    expect(results.map((r) => [r.item.id, r.chosen, r.correct])).toEqual([
      ['a', 'L1', true],
      ['b', 'L1', false],
      ['c', undefined, false],
    ])
  })
})
