import type { ReactNode } from 'react'
import { Search } from 'lucide-react'
import { lagrangePointIds, missionStatuses, missionTypes } from '@/types/content'
import {
  missionStatusLabels,
  missionTypeLabels,
  type MissionFilters,
  type SortOption,
} from './missionFilters'

type Props = {
  filters: MissionFilters
  agencies: string[]
  onChange: (next: MissionFilters) => void
}

const sortLabels: Record<SortOption, string> = {
  newest: 'Launch date (newest first)',
  oldest: 'Launch date (oldest first)',
  name: 'Name (A–Z)',
}

const control =
  'h-11 w-full rounded-md border border-line bg-card px-3 text-base text-ink hover:border-ink/40'

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-muted">
        {label}
      </label>
      {children}
    </div>
  )
}

function Select<T extends string>(props: {
  id: string
  label: string
  value: T | null
  options: readonly T[]
  labelOf?: (v: T) => string
  allLabel: string
  onChange: (v: T | null) => void
}) {
  return (
    <Field id={props.id} label={props.label}>
      <select
        id={props.id}
        className={control}
        value={props.value ?? ''}
        onChange={(e) => props.onChange((e.target.value || null) as T | null)}
      >
        <option value="">{props.allLabel}</option>
        {props.options.map((o) => (
          <option key={o} value={o}>
            {props.labelOf ? props.labelOf(o) : o}
          </option>
        ))}
      </select>
    </Field>
  )
}

export function MissionFiltersPanel({ filters, agencies, onChange }: Props) {
  const set = <K extends keyof MissionFilters>(key: K, value: MissionFilters[K]) => onChange({ ...filters, [key]: value })

  return (
    <form role="search" aria-label="Filter missions" onSubmit={(e) => e.preventDefault()} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <div className="sm:col-span-2 lg:col-span-5">
        <Field id="mission-q" label="Search by name">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="mission-q"
              type="search"
              placeholder="e.g. Webb, Gaia, SOHO"
              className={`${control} pl-10`}
              value={filters.q}
              onChange={(e) => set('q', e.target.value)}
            />
          </div>
        </Field>
      </div>
      <Select id="mission-point" label="Lagrange point" value={filters.point} options={lagrangePointIds}
        labelOf={(p) => `Sun–Earth ${p}`} allLabel="All points" onChange={(v) => set('point', v)} />
      <Select id="mission-type" label="Mission type" value={filters.type} options={missionTypes}
        labelOf={(t) => missionTypeLabels[t]} allLabel="All types" onChange={(v) => set('type', v)} />
      <Select id="mission-agency" label="Agency" value={filters.agency} options={agencies}
        allLabel="All agencies" onChange={(v) => set('agency', v)} />
      <Select id="mission-status" label="Status" value={filters.status} options={missionStatuses}
        labelOf={(s) => missionStatusLabels[s]} allLabel="Any status" onChange={(v) => set('status', v)} />
      <Field id="mission-sort" label="Sort by">
        <select id="mission-sort" className={control} value={filters.sort} onChange={(e) => set('sort', e.target.value as SortOption)}>
          {(Object.keys(sortLabels) as SortOption[]).map((s) => (
            <option key={s} value={s}>
              {sortLabels[s]}
            </option>
          ))}
        </select>
      </Field>
    </form>
  )
}
