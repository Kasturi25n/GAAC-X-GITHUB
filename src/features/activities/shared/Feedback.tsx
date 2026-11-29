import type { ReactNode } from 'react'
import { CheckCircle2, XCircle } from 'lucide-react'
import { cn } from '@/utils/cn'

/**
 * Always-mounted live region: screen readers only announce changes inside a region
 * that already existed, so the wrapper stays and only its content toggles.
 */
export function Feedback({ correct, children }: { correct?: boolean; children?: ReactNode }) {
  return (
    <div aria-live="polite" role="status">
      {correct !== undefined && (
        <div
          className={cn(
            'mt-6 flex gap-3 rounded-md border p-4 text-lg leading-relaxed',
            correct ? 'border-stable/30 bg-stable/10' : 'border-unstable/30 bg-unstable/10',
          )}
        >
          {correct ? (
            <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-[#3a6a51]" aria-hidden />
          ) : (
            <XCircle className="mt-1 h-6 w-6 shrink-0 text-[#9e4129]" aria-hidden />
          )}
          <p>
            <strong className="font-semibold">{correct ? 'Correct.' : 'Not quite.'}</strong> {children}
          </p>
        </div>
      )}
    </div>
  )
}
