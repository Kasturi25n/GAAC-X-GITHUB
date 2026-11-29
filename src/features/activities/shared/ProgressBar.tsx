/** "Question 3 of 15" plus a bar. */
export function ProgressBar({ label, current, total, score }: { label: string; current: number; total: number; score: number }) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline justify-between text-base text-muted">
        <span>
          {label} <span className="font-semibold text-ink">{current}</span> of {total}
        </span>
        <span>Score: {score}</span>
      </div>
      <div
        className="mt-2 h-2 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-label={`${label} progress`}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
      >
        <div className="h-full bg-accent transition-[width] duration-300" style={{ width: `${(current / total) * 100}%` }} />
      </div>
    </div>
  )
}
