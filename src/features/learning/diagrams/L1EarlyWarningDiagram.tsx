import { label, note } from './svgText'

/** Solar wind passes an L1 monitor before reaching Earth. */
export function L1EarlyWarningDiagram({ describedBy }: { describedBy: string }) {
  const wind = [80, 110, 150, 180]
  return (
    <svg viewBox="0 0 480 260" className="h-auto w-full" role="img" aria-label="Solar wind passing an L1 spacecraft before it reaches Earth" aria-describedby={describedBy}>
      <defs>
        <marker id="l1-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--color-sun)" />
        </marker>
      </defs>
      <circle cx="10" cy="130" r="70" fill="var(--color-sun)" />
      <text x="20" y="225" {...label}>Sun</text>

      {wind.map((y) => (
        <line key={y} x1="95" y1={y} x2="380" y2={y} stroke="var(--color-sun)" strokeWidth="1.5" strokeDasharray="10 8" markerEnd="url(#l1-arrow)" opacity="0.75" />
      ))}
      <text x="140" y="60" {...note}>Solar wind and storms flow outward</text>

      {/* L1 monitor */}
      <rect x="300" y="122" width="16" height="16" rx="2" fill="var(--color-card)" stroke="var(--color-ink)" strokeWidth="2" />
      <text x="308" y="105" textAnchor="middle" {...label} fontWeight="600">L1 monitor</text>

      {/* Earth with a magnetic-field bow */}
      <path d="M 410 70 Q 380 130 410 190" fill="none" stroke="var(--color-earth)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="430" cy="130" r="12" fill="var(--color-earth)" />
      <text x="430" y="165" textAnchor="middle" {...label}>Earth</text>

      <line x1="308" y1="215" x2="430" y2="215" stroke="var(--color-muted)" strokeWidth="1" />
      <text x="369" y="235" textAnchor="middle" {...note}>~1.5 million km</text>
      <text x="369" y="251" textAnchor="middle" {...note}>typically ~1 hour of warning</text>
    </svg>
  )
}
