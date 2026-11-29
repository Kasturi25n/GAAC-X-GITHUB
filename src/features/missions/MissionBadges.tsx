import { Badge } from '@/components/ui'
import type { LagrangePointId, Mission } from '@/types/content'
import { missionStatusLabels } from './missionFilters'

const stableTone = (id: LagrangePointId) => (id === 'L4' || id === 'L5' ? 'stable' : 'unstable')

export function PointBadges({ mission }: { mission: Mission }) {
  return (
    <>
      {mission.pointIds.map((id) => (
        <Badge key={id} tone={stableTone(id)}>
          Sun–Earth {id}
        </Badge>
      ))}
    </>
  )
}

const statusTone = { active: 'sage', completed: 'neutral', planned: 'sand' } as const

export function StatusBadge({ mission }: { mission: Mission }) {
  if (!mission.status) return <Badge>Status unclear</Badge>
  return <Badge tone={statusTone[mission.status]}>{missionStatusLabels[mission.status]}</Badge>
}
