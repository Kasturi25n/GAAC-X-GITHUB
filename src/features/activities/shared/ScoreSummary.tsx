import { RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui'

export function ScoreSummary({ score, total, onRestart, restartLabel = 'Try again' }: { score: number; total: number; onRestart: () => void; restartLabel?: string }) {
  const pct = Math.round((score / total) * 100)
  const message = pct === 100 ? 'Perfect score!' : pct >= 70 ? 'Great work.' : pct >= 40 ? 'Good start. Review the answers and try again.' : 'Keep exploring and give it another go.'
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent-strong">Your result</p>
        <p className="mt-2 font-display text-5xl font-semibold" aria-live="polite">
          {score} / {total}
        </p>
        <p className="mt-2 text-lg text-muted">{message}</p>
      </div>
      <Button size="lg" onClick={onRestart}>
        <RotateCcw className="h-5 w-5" aria-hidden />
        {restartLabel}
      </Button>
    </div>
  )
}
