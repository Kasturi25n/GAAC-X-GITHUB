import { label, note } from './svgText'

/**
 * Earth, the Moon's orbit and a halo orbit around L2. The Earth–L2 gap (~1.5 million km)
 * and the Moon's orbit radius (~384,000 km) keep roughly their true ratio; the Sun does not.
 */
export function HaloOrbitDiagram({ describedBy }: { describedBy: string }) {
  return (
    <svg viewBox="0 0 480 260" className="h-auto w-full" role="img" aria-label="A halo orbit around L2, beyond Earth" aria-describedby={describedBy}>
      <defs>
        <marker id="ho-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--color-accent-strong)" />
        </marker>
      </defs>
      {/* Sun, far off to the left */}
      <path d="M 0 60 A 70 70 0 0 1 0 200 Z" fill="var(--color-sun)" />
      <text x="12" y="225" {...note}>Sun (far away)</text>
      <line x1="40" y1="130" x2="470" y2="130" stroke="var(--color-line)" strokeWidth="1.5" />
      <path d="M 70 112 L 120 112 M 70 148 L 120 148" stroke="var(--color-sun)" strokeWidth="2" markerEnd="url(#ho-arrow)" opacity="0.8" />

      {/* Earth and the Moon's orbit (radius 22 ≈ 384,000 km at this scale) */}
      <circle cx="210" cy="130" r="22" fill="none" stroke="var(--color-orbit)" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="210" cy="130" r="7" fill="var(--color-earth)" />
      <text x="210" y="172" textAnchor="middle" {...label}>Earth</text>
      <text x="210" y="190" textAnchor="middle" {...note}>and Moon’s orbit</text>

      {/* L2 sits 85 units out (≈1.5 million km); halo drawn tilted out of the orbital plane */}
      <ellipse cx="295" cy="130" rx="14" ry="30" fill="none" stroke="var(--color-accent-strong)" strokeWidth="2" transform="rotate(-12 295 130)" />
      <line x1="291" y1="126" x2="299" y2="134" stroke="var(--color-unstable)" strokeWidth="2" />
      <line x1="299" y1="126" x2="291" y2="134" stroke="var(--color-unstable)" strokeWidth="2" />
      <text x="295" y="88" textAnchor="middle" {...label} fontWeight="600">L2</text>
      <text x="330" y="60" {...label}>Halo orbit</text>
      <text x="330" y="78" {...note}>about 6 months per loop</text>
      <line x1="327" y1="64" x2="306" y2="110" stroke="var(--color-muted)" strokeWidth="1" />

      <text x="252" y="232" textAnchor="middle" {...note}>← about 1.5 million km →</text>
      <line x1="210" y1="215" x2="295" y2="215" stroke="var(--color-muted)" strokeWidth="1" />
      <text x="330" y="160" {...note}>Sun, Earth and Moon</text>
      <text x="330" y="176" {...note}>all lie behind the</text>
      <text x="330" y="192" {...note}>telescope’s sunshield</text>
    </svg>
  )
}
