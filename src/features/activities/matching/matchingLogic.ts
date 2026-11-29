import type { LagrangePointId, Mission } from '@/types/content'
import { shuffle, type Rng } from '../shared/random'

export type MatchItem = { id: string; label: string; detail?: string; answer: LagrangePointId }
export type Assignments = Partial<Record<string, LagrangePointId>>
export type MatchResult = { item: MatchItem; chosen?: LagrangePointId; correct: boolean }

/** Only missions tied to exactly one point have an unambiguous answer. */
export function matchItemsFromMissions(missions: readonly Mission[], rng?: Rng): MatchItem[] {
  return shuffle(
    missions
      .filter((m) => m.pointIds.length === 1)
      .map((m) => ({ id: m.id, label: m.shortName ?? m.name, detail: m.shortName ? m.name : undefined, answer: m.pointIds[0] })),
    rng,
  )
}

export function evaluateMatches(items: readonly MatchItem[], assignments: Assignments) {
  const results: MatchResult[] = items.map((item) => ({ item, chosen: assignments[item.id], correct: assignments[item.id] === item.answer }))
  return { results, score: results.filter((r) => r.correct).length, total: items.length }
}
