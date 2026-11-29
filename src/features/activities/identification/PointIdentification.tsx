import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui'
import { DiagramLegend } from '@/components/visualization/DiagramLegend'
import { LagrangeDiagram } from '@/components/visualization/LagrangeDiagram'
import { progressStore } from '@/features/progress/progressStore'
import { lagrangePointIds, type LagrangePointId } from '@/types/content'
import { ChoiceGroup } from '../shared/ChoiceGroup'
import { Feedback } from '../shared/Feedback'
import { ProgressBar } from '../shared/ProgressBar'
import type { Rng } from '../shared/random'
import { ScoreSummary } from '../shared/ScoreSummary'
import { DEFAULT_ROUNDS, makeRounds, recognitionHints, scoreRounds } from './identificationLogic'

export const IDENTIFICATION_ID = 'point-identification'

export function PointIdentification({ rounds: count = DEFAULT_ROUNDS, rng }: { rounds?: number; rng?: Rng }) {
  const [rounds, setRounds] = useState(() => makeRounds(count, rng))
  const [index, setIndex] = useState(0)
  const [guesses, setGuesses] = useState<LagrangePointId[]>([])
  const [selected, setSelected] = useState<number | null>(null)
  const [done, setDone] = useState(false)

  const target = rounds[index]
  const guess = guesses[index]
  const score = scoreRounds(rounds, guesses)

  const check = () => {
    if (selected !== null) setGuesses((g) => [...g, lagrangePointIds[selected]])
  }
  const next = () => {
    if (index === rounds.length - 1) {
      progressStore.recordQuizAttempt(IDENTIFICATION_ID, score, rounds.length)
      setDone(true)
    } else {
      setIndex(index + 1)
      setSelected(null)
    }
  }
  const restart = () => {
    setRounds(makeRounds(count, rng))
    setIndex(0)
    setGuesses([])
    setSelected(null)
    setDone(false)
  }

  if (done) return <ScoreSummary score={score} total={rounds.length} onRestart={restart} restartLabel="Play again" />

  return (
    <div>
      <ProgressBar label="Round" current={index + 1} total={rounds.length} score={score} />
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <figure className="rounded-card border border-line bg-paper p-4">
          <LagrangeDiagram hideLabels mystery={target} title="Sun–Earth diagram with one Lagrange point marked by a question mark" />
          <figcaption className="mt-3">
            <DiagramLegend compact />
          </figcaption>
        </figure>
        <div>
          <ChoiceGroup
            key={index}
            name={`identify-${index}`}
            legend="Which Lagrange point is marked with “?”"
            options={lagrangePointIds}
            value={guess ? lagrangePointIds.indexOf(guess) : selected}
            onChange={setSelected}
            correctIndex={guess ? lagrangePointIds.indexOf(target) : undefined}
            columns
          />
          <Feedback correct={guess ? guess === target : undefined}>
            {guess && guess !== target && <>It is {target}. </>}
            {recognitionHints[target]}
          </Feedback>
          <div className="mt-6 flex justify-end">
            {guess ? (
              <Button size="lg" onClick={next}>
                {index === rounds.length - 1 ? 'See results' : 'Next round'}
                <ArrowRight className="h-5 w-5" aria-hidden />
              </Button>
            ) : (
              <Button size="lg" onClick={check} disabled={selected === null}>
                Check answer
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
