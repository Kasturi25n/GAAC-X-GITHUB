import { useState } from 'react'
import type { Mission } from '@/types/content'
import { cn } from '@/utils/cn'

/** Mission image with a typographic placeholder when there is no image or it fails to load. */
export function MissionImage({ mission, className, eager = false }: { mission: Mission; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  const image = mission.image

  if (!image || failed) {
    return (
      <div
        role="img"
        aria-label={`${mission.name} (no image available)`}
        className={cn('relative flex items-center justify-center overflow-hidden bg-sage', className)}
      >
        <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <ellipse cx="80" cy="50" rx="62" ry="26" fill="none" stroke="var(--color-orbit)" strokeWidth="0.6" />
          <circle cx="80" cy="50" r="7" fill="var(--color-sun)" opacity="0.8" />
          <circle cx="142" cy="50" r="2.5" fill="var(--color-earth)" />
        </svg>
        <span className="relative font-display text-2xl font-semibold text-ink/80">{mission.shortName ?? mission.name}</span>
      </div>
    )
  }

  return (
    <img
      src={image.src}
      alt={image.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={cn('bg-sage object-cover', className)}
    />
  )
}
