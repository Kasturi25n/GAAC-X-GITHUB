import { Link, useLocation } from 'react-router-dom'
import type { Mission } from '@/types/content'
import { MissionImage } from './MissionImage'
import { PointBadges, StatusBadge } from './MissionBadges'
import { launchYear, missionTypeLabels } from './missionFilters'

export function MissionCard({ mission }: { mission: Mission }) {
  const { search } = useLocation()
  const year = launchYear(mission)
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-card border border-line bg-card transition-colors hover:border-ink/30">
      <MissionImage mission={mission} className="aspect-[16/10] w-full" />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex flex-wrap gap-2">
          <PointBadges mission={mission} />
          <StatusBadge mission={mission} />
        </div>
        <h3 className="text-xl font-semibold leading-snug">
          {/* The stretched link makes the whole card clickable while keeping one link per card. */}
          <Link
            to={`/missions/${mission.id}`}
            state={{ fromSearch: search }}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {mission.name}
          </Link>
        </h3>
        <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
          <dt className="text-muted">Type</dt>
          <dd>{missionTypeLabels[mission.type]}</dd>
          <dt className="text-muted">Agencies</dt>
          <dd>{mission.agencies.join(', ')}</dd>
          <dt className="text-muted">Launch</dt>
          <dd>{year ?? 'Not yet launched'}</dd>
        </dl>
      </div>
    </article>
  )
}
