import { useNavigate } from 'react-router-dom'
import { DiagramLegend } from '@/components/visualization/DiagramLegend'
import { LagrangeDiagram } from '@/components/visualization/LagrangeDiagram'

// CSS-only so the home page needs no animation library; hidden entirely for reduced motion.
const TRACE_CSS = `
@keyframes lpe-trace { from { stroke-dashoffset: 1; opacity: 1 } 80% { stroke-dashoffset: 0; opacity: 1 } to { stroke-dashoffset: 0; opacity: .45 } }
.lpe-trace { animation: lpe-trace 4.2s cubic-bezier(.45,0,.2,1) .3s both }
@media (prefers-reduced-motion: reduce) { .lpe-trace { display: none } }
`

/** Hero figure: the shared diagram with Earth's orbit traced once on load. */
export function OrbitFigure() {
  const navigate = useNavigate()

  return (
    <figure className="w-full">
      <div className="relative">
        <LagrangeDiagram onSelect={(id) => navigate(`/explore/${id}`)} title="Sun–Earth system with the five Lagrange points. Select a point to explore it." />
        <svg viewBox="-1.42 -1.2 2.84 2.4" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          <style>{TRACE_CSS}</style>
          {/* Mirrored in y so the trace runs counter-clockwise from Earth, the way Earth actually moves. */}
          <circle
            className="lpe-trace"
            r="1"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="0.008"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            transform="scale(1,-1)"
          />
        </svg>
      </div>
      <figcaption className="mt-4 border-t border-line pt-4">
        <p className="mb-3 text-sm leading-relaxed text-ink">
          <span className="font-semibold">Figure 1.</span> The Sun–Earth system from above, in a frame that turns with Earth.
          Not to scale.
        </p>
        <DiagramLegend compact />
      </figcaption>
    </figure>
  )
}
