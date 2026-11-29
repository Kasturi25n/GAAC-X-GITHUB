import {
  lagrangePointIds,
  missionStatuses,
  missionTypes,
  type LagrangePointId,
  type Mission,
} from '@/types/content'

export type MissionType = Mission['type']
export type MissionStatus = NonNullable<Mission['status']>
export const sortOptions = ['newest', 'oldest', 'name'] as const
export type SortOption = (typeof sortOptions)[number]

export type MissionFilters = {
  q: string
  point: LagrangePointId | null
  type: MissionType | null
  agency: string | null
  status: MissionStatus | null
  sort: SortOption
}

export const defaultFilters: MissionFilters = { q: '', point: null, type: null, agency: null, status: null, sort: 'newest' }

export const missionTypeLabels: Record<MissionType, string> = {
  'space-telescope': 'Space telescope',
  'solar-observatory': 'Solar observatory',
  'earth-observation': 'Earth observation',
  'space-weather': 'Space weather',
  astrometry: 'Astrometry',
  cosmology: 'Cosmology',
  'technology-demonstration': 'Technology demonstration',
}

export const missionStatusLabels: Record<MissionStatus, string> = {
  active: 'Active',
  completed: 'Completed',
  planned: 'Planned',
}

const oneOf = <T extends string>(options: readonly T[], value: string | null): T | null =>
  value !== null && (options as readonly string[]).includes(value) ? (value as T) : null

/** Reads filters from the URL, silently dropping values that aren't valid. */
export function parseFilters(params: URLSearchParams): MissionFilters {
  return {
    q: params.get('q')?.trim() ?? '',
    point: oneOf(lagrangePointIds, params.get('point')),
    type: oneOf(missionTypes, params.get('type')),
    agency: params.get('agency') || null,
    status: oneOf(missionStatuses, params.get('status')),
    sort: oneOf(sortOptions, params.get('sort')) ?? defaultFilters.sort,
  }
}

/** Inverse of parseFilters; defaults are omitted so shared URLs stay short. */
export function filtersToParams(filters: MissionFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.q) params.set('q', filters.q)
  if (filters.point) params.set('point', filters.point)
  if (filters.type) params.set('type', filters.type)
  if (filters.agency) params.set('agency', filters.agency)
  if (filters.status) params.set('status', filters.status)
  if (filters.sort !== defaultFilters.sort) params.set('sort', filters.sort)
  return params
}

export const hasActiveFilters = (f: MissionFilters) => Boolean(f.q || f.point || f.type || f.agency || f.status)

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function matchesFilters(mission: Mission, f: MissionFilters): boolean {
  if (f.point && !mission.pointIds.includes(f.point)) return false
  if (f.type && mission.type !== f.type) return false
  if (f.agency && !mission.agencies.includes(f.agency)) return false
  if (f.status && mission.status !== f.status) return false
  if (f.q) {
    const q = normalize(f.q)
    return [mission.name, mission.shortName ?? '', mission.id].some((s) => normalize(s).includes(q))
  }
  return true
}

// Missions without a launch date are still in the future, so they sort as the newest.
const launchTime = (m: Mission) => (m.launchDate ? Date.parse(m.launchDate) : Number.POSITIVE_INFINITY)

export function sortMissions(list: Mission[], sort: SortOption): Mission[] {
  const byName = (a: Mission, b: Mission) => a.name.localeCompare(b.name)
  return [...list].sort((a, b) => {
    if (sort === 'name') return byName(a, b)
    const diff = sort === 'newest' ? launchTime(b) - launchTime(a) : launchTime(a) - launchTime(b)
    return diff || byName(a, b) // Infinity - Infinity is NaN, which is falsy
  })
}

export const applyFilters = (list: Mission[], f: MissionFilters) => sortMissions(list.filter((m) => matchesFilters(m, f)), f.sort)

export const agencyOptions = (list: Mission[]) => [...new Set(list.flatMap((m) => m.agencies))].sort()

export const launchYear = (m: Mission) => (m.launchDate ? m.launchDate.slice(0, 4) : null)

/** Missions sharing at least one Lagrange point, excluding the mission itself. */
export const relatedMissions = (list: Mission[], mission: Mission) =>
  list.filter((m) => m.id !== mission.id && m.pointIds.some((p) => mission.pointIds.includes(p)))
