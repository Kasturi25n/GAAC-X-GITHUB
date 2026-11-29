import { describe, expect, it } from 'vitest'
import type { Mission } from '@/types/content'
import {
  agencyOptions,
  applyFilters,
  defaultFilters,
  filtersToParams,
  hasActiveFilters,
  launchYear,
  matchesFilters,
  parseFilters,
  relatedMissions,
  sortMissions,
} from './missionFilters'

const make = (over: Partial<Mission>): Mission => ({
  id: 'x', name: 'X', agencies: ['NASA'], type: 'space-telescope', pointIds: ['L2'], orbit: '',
  launchDate: null, status: 'active', summary: '', description: ['d'], highlights: [],
  website: 'https://example.org', references: [], ...over,
})

const webb = make({ id: 'jwst', name: 'James Webb Space Telescope', shortName: 'Webb', agencies: ['NASA', 'ESA', 'CSA'], launchDate: '2021-12-25' })
const soho = make({ id: 'soho', name: 'Solar and Heliospheric Observatory', shortName: 'SOHO', agencies: ['ESA', 'NASA'], type: 'solar-observatory', pointIds: ['L1'], launchDate: '1995-12-02' })
const gaia = make({ id: 'gaia', name: 'Gaia', agencies: ['ESA'], type: 'astrometry', launchDate: '2013-12-19', status: 'completed' })
const vigil = make({ id: 'vigil', name: 'Vigil', agencies: ['ESA'], type: 'space-weather', pointIds: ['L5'], status: 'planned' })
const plato = make({ id: 'plato', name: 'PLATO', agencies: ['ESA'], status: 'planned' })
const all = [webb, soho, gaia, vigil, plato]
const f = (over: Partial<typeof defaultFilters>) => ({ ...defaultFilters, ...over })

describe('parseFilters / filtersToParams', () => {
  it('reads valid values from the URL', () => {
    const p = parseFilters(new URLSearchParams('point=L2&type=space-telescope&agency=ESA&status=active&q=%20webb%20&sort=name'))
    expect(p).toEqual({ q: 'webb', point: 'L2', type: 'space-telescope', agency: 'ESA', status: 'active', sort: 'name' })
  })

  it('ignores invalid values and falls back to defaults', () => {
    expect(parseFilters(new URLSearchParams('point=L9&type=rocket&status=lost&sort=random&agency='))).toEqual(defaultFilters)
  })

  it('round-trips and omits defaults', () => {
    expect(filtersToParams(defaultFilters).toString()).toBe('')
    const filters = f({ q: 'webb', point: 'L2', sort: 'oldest' })
    expect(filtersToParams(filters).toString()).toBe('q=webb&point=L2&sort=oldest')
    expect(parseFilters(filtersToParams(filters))).toEqual(filters)
  })

  it('hasActiveFilters ignores sort', () => {
    expect(hasActiveFilters(f({ sort: 'name' }))).toBe(false)
    expect(hasActiveFilters(f({ agency: 'ESA' }))).toBe(true)
  })
})

describe('matchesFilters', () => {
  it('filters by point, type, agency and status', () => {
    expect(all.filter((m) => matchesFilters(m, f({ point: 'L1' })))).toEqual([soho])
    expect(all.filter((m) => matchesFilters(m, f({ type: 'astrometry' })))).toEqual([gaia])
    expect(all.filter((m) => matchesFilters(m, f({ agency: 'CSA' })))).toEqual([webb])
    expect(all.filter((m) => matchesFilters(m, f({ status: 'planned' })))).toEqual([vigil, plato])
  })

  it('combines filters with AND', () => {
    expect(all.filter((m) => matchesFilters(m, f({ agency: 'ESA', point: 'L2', status: 'planned' })))).toEqual([plato])
  })

  it('searches name, short name and id case-insensitively', () => {
    expect(matchesFilters(webb, f({ q: 'WEBB' }))).toBe(true)
    expect(matchesFilters(webb, f({ q: 'james' }))).toBe(true)
    expect(matchesFilters(soho, f({ q: 'heliospheric' }))).toBe(true)
    expect(matchesFilters(gaia, f({ q: 'webb' }))).toBe(false)
  })
})

describe('sortMissions', () => {
  it('sorts newest first with unlaunched missions at the top, ties by name', () => {
    expect(sortMissions(all, 'newest').map((m) => m.id)).toEqual(['plato', 'vigil', 'jwst', 'gaia', 'soho'])
  })

  it('sorts oldest first with unlaunched missions last', () => {
    expect(sortMissions(all, 'oldest').map((m) => m.id)).toEqual(['soho', 'gaia', 'jwst', 'plato', 'vigil'])
  })

  it('sorts by name and does not mutate the input', () => {
    const copy = [...all]
    expect(sortMissions(all, 'name').map((m) => m.id)).toEqual(['gaia', 'jwst', 'plato', 'soho', 'vigil'])
    expect(all).toEqual(copy)
  })
})

describe('helpers', () => {
  it('applyFilters filters then sorts', () => {
    expect(applyFilters(all, f({ agency: 'ESA', sort: 'oldest' })).map((m) => m.id)).toEqual(['soho', 'gaia', 'jwst', 'plato', 'vigil'])
  })

  it('agencyOptions is unique and sorted', () => {
    expect(agencyOptions(all)).toEqual(['CSA', 'ESA', 'NASA'])
  })

  it('launchYear handles missing dates', () => {
    expect(launchYear(webb)).toBe('2021')
    expect(launchYear(vigil)).toBeNull()
  })

  it('relatedMissions shares a point and excludes itself', () => {
    expect(relatedMissions(all, webb).map((m) => m.id)).toEqual(['gaia', 'plato'])
    expect(relatedMissions([], webb)).toEqual([])
  })
})
