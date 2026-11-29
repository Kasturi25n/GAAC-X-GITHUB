import { label, note } from './svgText'

/** Two bodies orbiting a shared centre of mass. Mass ratio exaggerated so the big body visibly moves. */
export function TwoBodyDiagram({ describedBy }: { describedBy: string }) {
  return (
    <svg viewBox="0 0 480 260" className="h-auto w-full" role="img" aria-label="Two bodies orbiting their shared centre of mass" aria-describedby={describedBy}>
      <defs>
        <marker id="tb-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--color-orbit)" />
        </marker>
      </defs>
      {/* Paths of the two bodies around the barycentre at (240,130) */}
      <ellipse cx="240" cy="130" rx="190" ry="95" fill="none" stroke="var(--color-orbit)" strokeWidth="1.5" strokeDasharray="5 5" />
      <ellipse cx="240" cy="130" rx="30" ry="15" fill="none" stroke="var(--color-orbit)" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M 420 100 A 190 95 0 0 0 360 57" fill="none" stroke="var(--color-orbit)" strokeWidth="2" markerEnd="url(#tb-arrow)" />

      <line x1="210" y1="130" x2="430" y2="130" stroke="var(--color-line)" strokeWidth="1.5" />
      <circle cx="210" cy="130" r="26" fill="var(--color-sun)" />
      <circle cx="430" cy="130" r="10" fill="var(--color-earth)" />

      <g stroke="var(--color-accent-strong)" strokeWidth="2">
        <line x1="234" y1="130" x2="246" y2="130" />
        <line x1="240" y1="124" x2="240" y2="136" />
      </g>
      <text x="240" y="160" textAnchor="middle" {...label}>Centre of mass</text>
      <text x="210" y="88" textAnchor="middle" {...label}>Larger body</text>
      <text x="430" y="160" textAnchor="middle" {...label}>Smaller body</text>
      <text x="240" y="250" textAnchor="middle" {...note}>Both bodies circle the same point, once per orbit.</text>
    </svg>
  )
}
