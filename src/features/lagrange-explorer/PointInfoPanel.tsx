import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui'
import { getMission } from '@/data/missions'
import { getLesson } from '@/data/learning'
import type { LagrangePoint, Mission } from '@/types/content'
import { furtherLearningFor } from './furtherLearning'

const km = new Intl.NumberFormat('en-GB')

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line pt-6">
      <h3 className="font-display text-xl font-semibold">{title}</h3>
      <div className="mt-3 space-y-3 text-base leading-relaxed text-ink sm:text-lg">{children}</div>
    </section>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-muted">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function Missions({ point }: { point: LagrangePoint }) {
  if (point.missionIds.length === 0) {
    return <p className="text-muted">No spacecraft currently operate at, or are planned for, {point.name}.</p>
  }
  const found = point.missionIds.map(getMission).filter((m): m is Mission => !!m)
  if (found.length === 0) {
    return (
      <p className="text-muted">
        Mission details are on their way. <Link to="/missions" className="font-medium text-accent-strong underline underline-offset-4">Browse all missions</Link>.
      </p>
    )
  }
  return (
    <ul className="grid gap-2 sm:grid-cols-2">
      {found.map((m) => (
        <li key={m.id}>
          <Link to={`/missions/${m.id}`} className="flex items-center justify-between gap-3 rounded-md border border-line bg-paper px-4 py-3 font-medium hover:border-ink/40">
            <span>{m.shortName ?? m.name}</span>
            {m.status === 'planned' && <Badge tone="sand">Planned</Badge>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function PointInfoPanel({ point }: { point: LagrangePoint }) {
  const stable = point.stability.classification === 'stable'
  return (
    <article aria-labelledby="point-heading" className="space-y-6">
      <header>
        <div className="flex flex-wrap items-center gap-3">
          <h2 id="point-heading" className="text-3xl font-semibold sm:text-4xl">{point.name}</h2>
          <Badge tone={stable ? 'stable' : 'unstable'} className="text-sm">{stable ? 'Stable' : 'Unstable'}</Badge>
        </div>
        <p className="mt-2 text-lg text-muted">{point.tagline}</p>
        <p className="mt-4 text-lg leading-relaxed">{point.summary}</p>
      </header>

      <Section title="Position">
        <p>{point.position.description}</p>
        <p className="text-muted">
          {point.position.distanceFromEarthKm !== null && (
            <strong className="font-semibold text-ink">≈ {km.format(point.position.distanceFromEarthKm)} km from Earth. </strong>
          )}
          {point.position.distanceNote}
        </p>
      </Section>

      <Section title="Why it works">
        {point.details.map((p) => (
          <p key={p}>{p}</p>
        ))}
        <p className="text-muted">
          All five points turn with Earth around the Sun once a year. They only look fixed in the rotating frame; seen from the stars, they move.
        </p>
      </Section>

      <Section title="Stability">
        <p>{point.stability.explanation}</p>
      </Section>

      <Section title="Why it matters">
        <p>{point.significance}</p>
      </Section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Advantages">
          <List items={point.advantages} />
        </Section>
        <Section title="Limitations">
          <List items={point.limitations} />
        </Section>
      </div>

      <Section title="Missions">
        <Missions point={point} />
      </Section>

      <Section title="Further learning">
        <ul className="space-y-2">
          {furtherLearningFor(point.id).map(({ slug, fallbackTitle }) => {
            const lesson = getLesson(slug)
            return (
              <li key={slug}>
                <Link to={lesson ? `/learn/${slug}` : '/learn'} className="inline-flex items-center gap-2 font-medium text-accent-strong underline underline-offset-4">
                  {lesson?.title ?? fallbackTitle}
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </li>
            )
          })}
        </ul>
      </Section>

      <Section title="References">
        <ul className="space-y-2">
          {point.references.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noreferrer" className="inline-flex items-start gap-2 underline underline-offset-4 hover:text-accent-strong">
                <span>
                  {r.title} <span className="text-muted">— {r.publisher}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <ExternalLink className="mt-1 h-4 w-4 shrink-0" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </Section>
    </article>
  )
}
