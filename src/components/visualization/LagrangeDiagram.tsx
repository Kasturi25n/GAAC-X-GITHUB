import type { KeyboardEvent } from 'react'
import { lagrangePointIds, type LagrangePointId } from '@/types/content'
import { cn } from '@/utils/cn'
import { EARTH_POS, POINT_POSITIONS, POINT_STABILITY } from './diagramGeometry'

type Props = {
  /** Currently selected point (gets a highlight ring). */
  selected?: LagrangePointId | null
  /** Makes markers focusable buttons. Omit for a purely decorative diagram. */
  onSelect?: (id: LagrangePointId) => void
  /** Hide point labels (used by the identification activity). */
  hideLabels?: boolean
  /** Point drawn with a pulsing "?" marker (identification activity). */
  mystery?: LagrangePointId | null
  className?: string
  /** Accessible title. */
  title?: string
}

// SVG y grows downward; flip so +y (direction of Earth's motion) is up.
const sx = (x: number) => x
const sy = (y: number) => -y

/**
 * Conceptual top-down view of the Sun–Earth system in the rotating frame.
 * Pure SVG: works without WebGL, scales to any screen, and is keyboard-accessible.
 * See diagramGeometry.ts for the (deliberate) scale distortions.
 */
export function LagrangeDiagram({ selected, onSelect, hideLabels, mystery, className, title = 'Diagram of the Sun, Earth and the five Lagrange points' }: Props) {
  const interactive = !!onSelect

  const onKey = (id: LagrangePointId) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect?.(id)
    }
  }

  return (
    <svg viewBox="-1.42 -1.2 2.84 2.4" className={cn('h-auto w-full select-none', className)} role="group" aria-label={title}>
      <title>{title}</title>
      <defs>
        <radialGradient id="lpe-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f6c56a" />
          <stop offset="100%" stopColor="var(--color-sun)" />
        </radialGradient>
        <marker id="lpe-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--color-orbit)" />
        </marker>
      </defs>

      {/* Earth's orbit and direction of motion */}
      <circle cx="0" cy="0" r="1" fill="none" stroke="var(--color-orbit)" strokeWidth="0.006" strokeDasharray="0.02 0.02" />
      <path d="M 0.966 -0.259 A 1 1 0 0 0 0.866 -0.5" fill="none" stroke="var(--color-orbit)" strokeWidth="0.008" markerEnd="url(#lpe-arrow)" />

      {/* Reference geometry: Sun–Earth axis and the two equilateral triangles */}
      <g stroke="var(--color-line)" strokeWidth="0.006" fill="none">
        <line x1="-1.15" y1="0" x2="1.3" y2="0" />
        <polyline points={`0,0 ${sx(POINT_POSITIONS.L4.x)},${sy(POINT_POSITIONS.L4.y)} ${EARTH_POS.x},0`} strokeDasharray="0.015 0.015" />
        <polyline points={`0,0 ${sx(POINT_POSITIONS.L5.x)},${sy(POINT_POSITIONS.L5.y)} ${EARTH_POS.x},0`} strokeDasharray="0.015 0.015" />
      </g>

      {/* Sun and Earth */}
      <circle cx="0" cy="0" r="0.13" fill="url(#lpe-sun)" />
      {!hideLabels && (
        <text x="0" y="0.22" textAnchor="middle" fontSize="0.07" fill="var(--color-muted)" fontFamily="var(--font-sans)">Sun</text>
      )}
      <circle cx={EARTH_POS.x} cy="0" r="0.045" fill="var(--color-earth)" />
      {!hideLabels && (
        <text x={EARTH_POS.x} y="0.13" textAnchor="middle" fontSize="0.07" fill="var(--color-muted)" fontFamily="var(--font-sans)">Earth</text>
      )}

      {/* Lagrange points */}
      {lagrangePointIds.map((id) => {
        const p = POINT_POSITIONS[id]
        const x = sx(p.x)
        const y = sy(p.y)
        const isSelected = selected === id
        const isMystery = mystery === id
        const color = POINT_STABILITY[id] === 'stable' ? 'var(--color-stable)' : 'var(--color-unstable)'
        const labelBelow = id === 'L5' || id === 'L1' || id === 'L2' || id === 'L3'
        return (
          <g
            key={id}
            data-point={id}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={interactive ? `${id}${isSelected ? ', selected' : ''}` : undefined}
            aria-pressed={interactive ? isSelected : undefined}
            onClick={interactive ? () => onSelect(id) : undefined}
            onKeyDown={interactive ? onKey(id) : undefined}
            className={cn('outline-none', interactive && 'cursor-pointer [&:focus-visible>.ring]:opacity-100')}
          >
            {/* Large invisible hit target for touch */}
            {interactive && <circle cx={x} cy={y} r="0.11" fill="transparent" />}
            <circle className="ring" cx={x} cy={y} r="0.075" fill="none" stroke="var(--color-accent)" strokeWidth="0.01" opacity={isSelected ? 1 : 0} />
            {isMystery ? (
              <>
                <circle cx={x} cy={y} r="0.05" fill="var(--color-accent)" className="motion-safe:animate-pulse" />
                <text x={x} y={y + 0.022} textAnchor="middle" fontSize="0.06" fontWeight="700" fill="#fff" fontFamily="var(--font-sans)">?</text>
              </>
            ) : (
              <circle cx={x} cy={y} r={isSelected ? 0.04 : 0.032} fill={color} stroke="#fff" strokeWidth="0.01" />
            )}
            {!hideLabels && (
              <text
                x={x}
                y={labelBelow ? y + 0.13 : y - 0.085}
                textAnchor="middle"
                fontSize="0.08"
                fontWeight="600"
                fill={isSelected ? 'var(--color-accent-strong)' : 'var(--color-ink)'}
                fontFamily="var(--font-display)"
              >
                {id}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}
