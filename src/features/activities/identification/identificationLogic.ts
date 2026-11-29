import { lagrangePointIds, type LagrangePointId } from '@/types/content'
import { shuffle, type Rng } from '../shared/random'

export const DEFAULT_ROUNDS = 8

/** Concatenates shuffles of all five points so every point appears before any repeats. */
export function makeRounds(count = DEFAULT_ROUNDS, rng?: Rng): LagrangePointId[] {
  const rounds: LagrangePointId[] = []
  while (rounds.length < count) rounds.push(...shuffle(lagrangePointIds, rng))
  return rounds.slice(0, count)
}

export function scoreRounds(rounds: readonly LagrangePointId[], guesses: readonly (LagrangePointId | undefined)[]) {
  return rounds.filter((p, i) => guesses[i] === p).length
}

/** How to recognise each point in the diagram (Sun at centre, Earth to the right, Earth moving "up"). */
export const recognitionHints: Record<LagrangePointId, string> = {
  L1: 'L1 sits on the Sun–Earth line, between the Sun and Earth.',
  L2: 'L2 sits on the Sun–Earth line, just beyond Earth on the side away from the Sun.',
  L3: 'L3 sits on the far side of the Sun, directly opposite Earth.',
  L4: 'L4 is 60° ahead of Earth along its orbit, at the tip of an equilateral triangle with the Sun and Earth.',
  L5: 'L5 is 60° behind Earth along its orbit, at the tip of an equilateral triangle with the Sun and Earth.',
}
