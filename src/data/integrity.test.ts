// Cross-module checks: data owned by different features must agree with each other.
import { describe, expect, it } from 'vitest'
import { lagrangePoints } from '@/data/lagrange-points'
import { lessons } from '@/data/learning'
import { missions } from '@/data/missions'
import { LagrangePointSchema, LessonSchema, MissionSchema } from '@/types/content'

describe('content integrity', () => {
  it('all content validates against its schema', () => {
    lagrangePoints.forEach((p) => LagrangePointSchema.parse(p))
    missions.forEach((m) => MissionSchema.parse(m))
    lessons.forEach((l) => LessonSchema.parse(l))
  })

  it('every mission referenced by a Lagrange point exists', () => {
    const ids = new Set(missions.map((m) => m.id))
    const missing = lagrangePoints.flatMap((p) => p.missionIds.filter((id) => !ids.has(id)).map((id) => `${p.id}→${id}`))
    expect(missing).toEqual([])
  })

  it('point→mission and mission→point links agree', () => {
    const mismatched = missions.flatMap((m) =>
      m.pointIds.filter((pid) => !lagrangePoints.find((p) => p.id === pid)?.missionIds.includes(m.id)).map((pid) => `${m.id}→${pid}`),
    )
    expect(mismatched).toEqual([])
  })

  it('local images referenced by missions exist in /public', async () => {
    const { existsSync } = await import('node:fs')
    const missing = missions
      .map((m) => m.image?.src)
      .filter((src): src is string => !!src && src.startsWith('/'))
      .filter((src) => !existsSync(`public${src}`))
    expect(missing).toEqual([])
  })
})
