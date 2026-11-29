/** Legend + scale disclaimer that should accompany every LagrangeDiagram. */
export function DiagramLegend({ compact = false }: { compact?: boolean }) {
  return (
    <div className="text-sm text-muted">
      <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Diagram legend">
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-sun" aria-hidden />Sun</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-earth" aria-hidden />Earth</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-unstable" aria-hidden />Unstable point (L1–L3)</li>
        <li className="flex items-center gap-2"><span className="h-3 w-3 rounded-full bg-stable" aria-hidden />Stable point (L4, L5)</li>
      </ul>
      {!compact && (
        <p className="mt-3 leading-relaxed">
          Conceptual diagram, viewed from above in a frame that rotates with Earth. <strong className="font-medium text-ink">Not to scale:</strong>{' '}
          L1 and L2 really lie about 1.5 million km from Earth (1% of the Sun–Earth distance), drawn much farther out here so they are visible.
        </p>
      )}
    </div>
  )
}
