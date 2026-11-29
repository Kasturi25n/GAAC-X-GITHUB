import { ArrowRight, RotateCcw } from 'lucide-react'
import { Button, ButtonLink, Card } from '@/components/ui'
import { progressStore } from '@/features/progress/progressStore'
import type { Lesson } from '@/types/content'

type Props = { done: number; total: number; next?: Lesson }

export function ProgressPanel({ done, total, next }: Props) {
  const pct = total ? Math.round((done / total) * 100) : 0
  const reset = () => {
    if (window.confirm('Reset your lesson progress? This clears every completed lesson on this device.')) progressStore.reset()
  }

  return (
    <Card className="p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">Your progress</h2>
      <p className="mt-2 text-lg text-muted" id="learn-progress-label">
        {done} of {total} lessons completed
      </p>
      <div
        role="progressbar"
        aria-labelledby="learn-progress-label"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-paper ring-1 ring-line"
      >
        <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${pct}%` }} />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {next ? (
          <ButtonLink to={`/learn/${next.id}`} size="lg">
            {done === 0 ? 'Start' : 'Continue'}: {next.title}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        ) : (
          <p className="text-lg font-medium">You have completed every lesson. Well done!</p>
        )}
        {done > 0 && (
          <Button variant="ghost" onClick={reset}>
            <RotateCcw className="h-4 w-4" aria-hidden />
            Reset progress
          </Button>
        )}
      </div>
      {next && done > 0 && <p className="mt-3 text-sm text-muted">Continue where you left off: the first lesson you haven’t finished yet.</p>}
    </Card>
  )
}
