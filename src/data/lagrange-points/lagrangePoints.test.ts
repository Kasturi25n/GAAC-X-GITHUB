import { describe, expect, it } from 'vitest'
import { LagrangePointSchema, lagrangePointIds } from '@/types/content'
import { POINT_STABILITY } from '@/components/visualization/diagramGeometry'
import { getPoint, lagrangePoints } from '.'

describe('lagrange point data', () => {
  it('has exactly L1..L5 in order', () => {
    expect(lagrangePoints.map((p) => p.id)).toEqual([...lagrangePointIds])
  })

  it.each(lagrangePoints)('$id matches the schema and the diagram stability map', (p) => {
    expect(() => LagrangePointSchema.parse(p)).not.toThrow()
    expect(p.stability.classification).toBe(POINT_STABILITY[p.id])
  })

  it('uses only canonical mission ids', () => {
    const canonical = ['jwst', 'soho', 'ace', 'dscovr', 'gaia', 'euclid', 'planck', 'herschel', 'wmap', 'lisa-pathfinder', 'aditya-l1', 'imap', 'swfo-l1', 'roman', 'plato', 'vigil']
    for (const p of lagrangePoints) for (const m of p.missionIds) expect(canonical).toContain(m)
  })

  it('getPoint finds by id', () => {
    expect(getPoint('L4')?.name).toBe('Sun–Earth L4')
  })
})
