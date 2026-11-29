import { describe, expect, it } from 'vitest'
import type { Mission } from '@/types/content'
import { featuredMissions, lessonPreviews, pointPreviews } from './homeContent'

const m = (id: string) => ({ id }) as Mission

describe('home content selection', () => {
  it('always yields five points in order, even with no data', () => {
    const points = pointPreviews([])
    expect(points.map((p) => p.id)).toEqual(['L1', 'L2', 'L3', 'L4', 'L5'])
    expect(points[3].stability).toBe('stable')
  })

  it('prefers the featured missions, then tops up to four', () => {
    expect(featuredMissions([m('ace'), m('gaia'), m('jwst'), m('wind'), m('dscovr')]).map((x) => x.id)).toEqual(['jwst', 'gaia', 'ace', 'wind'])
    expect(featuredMissions([])).toEqual([])
  })

  it('falls back to static lesson titles', () => {
    expect(lessonPreviews([])[0]).toEqual({ id: 'what-is-gravity', title: 'What is gravity?' })
  })
})
