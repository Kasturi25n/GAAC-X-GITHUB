import { label, note } from './svgText'

const Ball = ({ x, y }: { x: number; y: number }) => <circle cx={x} cy={y} r="8" fill="var(--color-accent)" />

/** Three landscape shapes: valley, hilltop held by Coriolis (L4/L5), saddle (L1–L3). */
export function EffectivePotentialDiagram({ describedBy }: { describedBy: string }) {
  return (
    <svg viewBox="0 0 480 220" className="h-auto w-full" role="img" aria-label="Valley, hilltop and saddle shapes compared" aria-describedby={describedBy}>
      <defs>
        <marker id="ep-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--color-stable)" />
        </marker>
      </defs>

      {/* Valley */}
      <path d="M 15 60 Q 80 170 145 60" fill="none" stroke="var(--color-ink)" strokeWidth="2" />
      <Ball x={80} y={107} />
      <text x="80" y="160" textAnchor="middle" {...label} fontWeight="600">Valley</text>
      <text x="80" y="180" textAnchor="middle" {...note}>Nudge it: rolls back</text>
      <text x="80" y="196" textAnchor="middle" {...note}>(stable)</text>

      {/* Hilltop with Coriolis loop */}
      <path d="M 175 150 Q 240 30 305 150" fill="none" stroke="var(--color-ink)" strokeWidth="2" />
      <Ball x={240} y={82} />
      <ellipse cx="240" cy="82" rx="26" ry="11" fill="none" stroke="var(--color-stable)" strokeWidth="2" strokeDasharray="4 3" markerEnd="url(#ep-arrow)" />
      <text x="240" y="160" textAnchor="middle" {...label} fontWeight="600">Hilltop: L4, L5</text>
      <text x="240" y="180" textAnchor="middle" {...note}>Coriolis turns it into</text>
      <text x="240" y="196" textAnchor="middle" {...note}>a loop (stable)</text>

      {/* Saddle: down along one direction, up across it */}
      <path d="M 335 125 Q 400 45 465 125" fill="none" stroke="var(--color-unstable)" strokeWidth="2" />
      <path d="M 345 50 Q 400 125 455 50" fill="none" stroke="var(--color-ink)" strokeWidth="2" strokeDasharray="5 4" />
      <Ball x={400} y={86} />
      <text x="400" y="160" textAnchor="middle" {...label} fontWeight="600">Saddle: L1, L2, L3</text>
      <text x="400" y="180" textAnchor="middle" {...note}>Drifts away along the</text>
      <text x="400" y="196" textAnchor="middle" {...note}>Sun–Earth line (unstable)</text>
    </svg>
  )
}
