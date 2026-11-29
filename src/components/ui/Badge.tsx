import type { ReactNode } from 'react'
import { cn } from '@/utils/cn'

type Tone = 'neutral' | 'sage' | 'sand' | 'accent' | 'stable' | 'unstable'

const tones: Record<Tone, string> = {
  neutral: 'bg-paper text-ink border-line',
  sage: 'bg-sage text-ink border-transparent',
  sand: 'bg-sand text-ink border-transparent',
  accent: 'bg-accent/10 text-accent-strong border-accent/25',
  stable: 'bg-stable/10 text-[#3a6a51] border-stable/25',
  unstable: 'bg-unstable/10 text-[#9e4129] border-unstable/25',
}

export function Badge({ tone = 'neutral', children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-medium', tones[tone], className)}>
      {children}
    </span>
  )
}
