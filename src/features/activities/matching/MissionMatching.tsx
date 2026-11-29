import { useState } from 'react'
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { Button } from '@/components/ui'
import { progressStore } from '@/features/progress/progressStore'
import { lagrangePointIds, type LagrangePointId } from '@/types/content'
import { cn } from '@/utils/cn'
import { evaluateMatches, type Assignments, type MatchItem } from './matchingLogic'

export const MATCHING_ID = 'mission-matching'
export const MIN_MATCH_ITEMS = 4

export function MissionMatching({ items }: { items: readonly MatchItem[] }) {
  const [assignments, setAssignments] = useState<Assignments>({})
  const [checked, setChecked] = useState(false)

  if (items.length < MIN_MATCH_ITEMS) {
    return (
      <p className="rounded-md border border-line bg-paper p-6 text-lg text-muted">
        Mission matching is not available yet: it needs at least {MIN_MATCH_ITEMS} missions with a single Lagrange point, and the mission
        catalogue currently has {items.length}.
      </p>
    )
  }

  const assigned = items.filter((i) => assignments[i.id]).length
  const evaluation = evaluateMatches(items, assignments)

  const check = () => {
    progressStore.recordQuizAttempt(MATCHING_ID, evaluation.score, evaluation.total)
    setChecked(true)
  }
  const retry = () => {
    setAssignments({})
    setChecked(false)
  }

  return (
    <div>
      <p className="text-lg text-muted">Choose the Lagrange point each mission orbits (or will orbit), then check your answers.</p>
      <ul className="mt-6 grid gap-3 md:grid-cols-2">
        {evaluation.results.map(({ item, chosen, correct }) => (
          <li
            key={item.id}
            className={cn(
              'flex flex-wrap items-center justify-between gap-3 rounded-md border bg-card px-4 py-3',
              !checked ? 'border-line' : correct ? 'border-stable bg-stable/10' : 'border-unstable bg-unstable/10',
            )}
          >
            <label htmlFor={`match-${item.id}`} className="min-w-0 flex-1">
              <span className="block font-display text-xl font-semibold">{item.label}</span>
              {item.detail && <span className="block text-sm text-muted">{item.detail}</span>}
            </label>
            <select
              id={`match-${item.id}`}
              value={chosen ?? ''}
              disabled={checked}
              onChange={(e) => setAssignments((a) => ({ ...a, [item.id]: e.target.value as LagrangePointId }))}
              className="h-12 min-w-28 rounded-md border border-ink/20 bg-card px-3 text-lg disabled:opacity-100"
            >
              <option value="" disabled>
                Choose…
              </option>
              {lagrangePointIds.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
            {checked && (
              <p className="flex w-full items-center gap-2 text-base font-medium">
                {correct ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-[#3a6a51]" aria-hidden /> Correct: {item.answer}
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-[#9e4129]" aria-hidden /> Incorrect. The answer is {item.answer}.
                  </>
                )}
              </p>
            )}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p aria-live="polite" className="text-lg">
          {checked ? (
            <strong className="font-semibold">
              You matched {evaluation.score} of {evaluation.total} correctly.
            </strong>
          ) : (
            <span className="text-muted">
              {assigned} of {items.length} assigned
            </span>
          )}
        </p>
        {checked ? (
          <Button size="lg" onClick={retry}>
            <RotateCcw className="h-5 w-5" aria-hidden /> Try again
          </Button>
        ) : (
          <Button size="lg" onClick={check} disabled={assigned < items.length}>
            Check answers
          </Button>
        )}
      </div>
    </div>
  )
}
