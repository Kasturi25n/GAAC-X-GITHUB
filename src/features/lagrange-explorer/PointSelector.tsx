import { lagrangePointIds, type LagrangePointId } from '@/types/content'
import { POINT_STABILITY } from '@/components/visualization/diagramGeometry'
import { cn } from '@/utils/cn'

/** Primary, canvas-independent way to choose a point. */
export function PointSelector({ selected, onSelect }: { selected: LagrangePointId; onSelect: (id: LagrangePointId) => void }) {
  return (
    <div role="group" aria-label="Choose a Lagrange point" className="grid grid-cols-5 gap-2 sm:gap-3">
      {lagrangePointIds.map((id) => {
        const active = id === selected
        return (
          <button
            key={id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(id)}
            className={cn(
              'flex h-14 items-center justify-center gap-2 rounded-md border font-display text-lg font-semibold transition-colors sm:h-16 sm:text-xl',
              active ? 'border-ink bg-ink text-white' : 'border-line bg-card text-ink hover:border-ink/40',
            )}
          >
            <span aria-hidden className={cn('h-2.5 w-2.5 rounded-full', POINT_STABILITY[id] === 'stable' ? 'bg-stable' : 'bg-unstable')} />
            {id}
          </button>
        )
      })}
    </div>
  )
}
