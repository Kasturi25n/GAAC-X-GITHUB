import { CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

type Props = {
  name: string
  legend: string
  options: readonly string[]
  value: number | null
  onChange: (index: number) => void
  /** Once set, the group is locked and the correct option / wrong pick are marked with icon + text. */
  correctIndex?: number
  columns?: boolean
}

/** Native radio group: arrow keys, screen-reader semantics and form labelling for free. */
export function ChoiceGroup({ name, legend, options, value, onChange, correctIndex, columns }: Props) {
  const revealed = correctIndex !== undefined
  return (
    <fieldset disabled={revealed}>
      <legend className="font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">{legend}</legend>
      <div className={cn('mt-6 grid gap-3', columns ? 'grid-cols-2 sm:grid-cols-5' : 'grid-cols-1')}>
        {options.map((option, i) => {
          const isCorrect = revealed && i === correctIndex
          const isWrongPick = revealed && i === value && i !== correctIndex
          return (
            <label
              key={i}
              className={cn(
                'flex min-h-14 cursor-pointer flex-wrap items-center gap-3 rounded-md border bg-card px-4 py-3 text-lg leading-snug transition-colors',
                'has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent',
                revealed ? 'cursor-default' : 'hover:border-ink/40',
                isCorrect ? 'border-stable bg-stable/10' : isWrongPick ? 'border-unstable bg-unstable/10' : value === i ? 'border-ink' : 'border-line',
              )}
            >
              <input
                type="radio"
                name={name}
                checked={value === i}
                onChange={() => onChange(i)}
                className="h-5 w-5 shrink-0 accent-ink"
              />
              <span className="flex-1">{option}</span>
              {isCorrect && (
                <span className="flex items-center gap-1 text-sm font-medium text-[#3a6a51]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden />
                  Correct answer
                </span>
              )}
              {isWrongPick && (
                <span className="flex items-center gap-1 text-sm font-medium text-[#9e4129]">
                  <XCircle className="h-5 w-5" aria-hidden />
                  Your answer
                </span>
              )}
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}
