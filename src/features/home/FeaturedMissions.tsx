import { Link } from 'react-router-dom'
import { missions } from '@/data/missions'
import type { Mission } from '@/types/content'
import { featuredMissions } from './homeContent'
import { Section } from './Section'

const typeLabel = (t: Mission['type']) => t.replaceAll('-', ' ').replace(/^./, (c) => c.toUpperCase())

export function FeaturedMissions() {
  const list = featuredMissions(missions)
  if (list.length === 0) return null

  return (
    <Section
      id="missions-heading"
      title="Observatories at the points"
      intro="Spacecraft that have used Sun–Earth Lagrange points to watch the Sun, map the stars and look back to the early universe."
      more={{ to: '/missions', label: 'All missions' }}
      className="border-t border-line"
    >
      <ul className="grid gap-x-10 gap-y-12 md:grid-cols-2">
        {list.map((m) => (
          <li key={m.id}>
            <Link to={`/missions/${m.id}`} className="group block">
              {m.image && (
                <img src={m.image.src} alt={m.image.alt} loading="lazy" className="mb-5 aspect-[16/9] w-full rounded-card border border-line bg-sand object-cover" />
              )}
              <div className="flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                <h3 className="text-2xl font-semibold transition-colors group-hover:text-accent-strong">{m.shortName ?? m.name}</h3>
                <span className="shrink-0 font-display text-lg font-semibold text-muted">{m.pointIds.join(', ')}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {typeLabel(m.type)}, {m.agencies.join(' / ')}
                {m.launchDate && `, launched ${m.launchDate.slice(0, 4)}`}
              </p>
              <p className="mt-3 max-w-prose leading-relaxed">{m.summary}</p>
            </Link>
            {m.image && <p className="mt-2 text-xs text-muted">Image: {m.image.credit}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
