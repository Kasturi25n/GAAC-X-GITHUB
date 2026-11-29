import { describe, expect, it } from 'vitest'
import { POINT_POSITIONS } from '../diagramGeometry'
import { toScene } from './sceneGeometry'

describe('toScene', () => {
  it('maps the 2D rotating frame onto the ecliptic plane', () => {
    const [x, y, z] = toScene(POINT_POSITIONS.L4)
    expect(y).toBe(0)
    expect(x).toBeCloseTo(2)
    expect(z).toBeLessThan(0) // L4 leads Earth, which moves towards -z
    expect(toScene(POINT_POSITIONS.L5)[2]).toBeCloseTo(-z)
  })
})
