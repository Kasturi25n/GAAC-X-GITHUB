import { Link } from 'react-router-dom'
import { lagrangePoints } from '@/data/lagrange-points'
import { cn } from '@/utils/cn'
import { pointPreviews } from './homeContent'
import { Section } from './Section'

export function PointIndex() {
  return (
    <Section
      id="points-heading"
      title="Where gravity and motion balance"
      intro="Three points sit on the line through the Sun and Earth and need small corrections to stay put. Two form equilateral triangles with them and are naturally stable."
      more={{ to: '/explore', label: 'Open the explorer' }}
    >
      <ul className="grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-5">
        {pointPreviews(lagrangePoints).map((p) => (
          <li key={p.id} className="border-b border-line lg:border-b-0 lg:border-r lg:last:border-r-0">
            <Link to={`/explore/${p.id}`} className="group flex h-full flex-col gap-3 py-6 sm:pr-6 lg:px-5 lg:py-8 lg:first:pl-0">
              <span className="flex items-baseline justify-between gap-3">
                <span className="font-display text-5xl font-semibold tracking-tight transition-colors group-hover:text-accent-strong 2xl:text-6xl">
                  {p.id}
                </span>
                <span className="flex items-center gap-1.5 text-sm text-muted">
                  <span aria-hidden className={cn('h-2 w-2 rounded-full', p.stability === 'stable' ? 'bg-stable' : 'bg-unstable')} />
                  {p.stability === 'stable' ? 'Stable' : 'Unstable'}
                </span>
              </span>
              <span className="font-medium">{p.position}</span>
              {p.tagline && <span className="text-sm leading-relaxed text-muted">{p.tagline}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
