import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button, Container, PageHeader } from '@/components/ui'
import { missions } from '@/data/missions'
import { MissionCard } from '@/features/missions/MissionCard'
import { MissionFiltersPanel } from '@/features/missions/MissionFiltersPanel'
import {
  agencyOptions,
  applyFilters,
  defaultFilters,
  filtersToParams,
  hasActiveFilters,
  parseFilters,
  type MissionFilters,
} from '@/features/missions/missionFilters'

export default function MissionsPage() {
  const [params, setParams] = useSearchParams()
  const filters = parseFilters(params)
  const agencies = useMemo(() => agencyOptions(missions), [])
  const results = applyFilters(missions, filters)
  const active = hasActiveFilters(filters)

  // replace: typing in the search box shouldn't add a history entry per keystroke
  const update = (next: MissionFilters) => setParams(filtersToParams(next), { replace: true })
  const clear = () => update({ ...defaultFilters, sort: filters.sort })

  return (
    <>
      <PageHeader eyebrow="Missions" title="Spacecraft at the Lagrange points">
        Past, present and planned missions that use the Sun–Earth Lagrange points as vantage points for watching the
        Sun, mapping the sky and guarding Earth against space weather.
      </PageHeader>
      <Container className="py-10 sm:py-14">
        <MissionFiltersPanel filters={filters} agencies={agencies} onChange={update} />

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <p role="status" className="text-base text-muted">
            Showing <strong className="font-semibold text-ink">{results.length}</strong> of {missions.length} missions
          </p>
          {active && (
            <Button variant="ghost" onClick={clear}>
              Clear filters
            </Button>
          )}
        </div>

        {results.length > 0 ? (
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {results.map((m) => (
              <li key={m.id}>
                <MissionCard mission={m} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 rounded-card border border-dashed border-line px-6 py-16 text-center">
            <h2 className="text-2xl font-semibold">
              {missions.length === 0 ? 'Mission data is on its way' : 'No missions match these filters'}
            </h2>
            {missions.length > 0 && (
              <>
                <p className="mt-2 text-muted">Try a different search term or remove a filter.</p>
                <Button variant="secondary" className="mt-6" onClick={clear}>
                  Clear filters
                </Button>
              </>
            )}
          </div>
        )}
      </Container>
    </>
  )
}
