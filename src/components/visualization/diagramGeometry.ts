import type { LagrangePointId } from '@/types/content'

/**
 * Conceptual 2D positions in the Sun–Earth ROTATING frame (the frame that turns
 * with Earth, so Earth and the five points appear fixed).
 * Units: 1 = Sun–Earth distance (1 AU). Sun at the origin, Earth at (1, 0).
 * y is positive in the direction Earth moves (so L4 leads, L5 trails).
 *
 * NOT TO SCALE near Earth: the real L1 and L2 are ~0.01 AU (~1.5 million km)
 * from Earth. They are pushed out to 0.18 AU here so they can be seen.
 * L3, L4 and L5 are placed at their true (idealised) angular positions.
 */
export const EARTH_POS = { x: 1, y: 0 } as const
export const SUN_POS = { x: 0, y: 0 } as const
export const L1_L2_EXAGGERATED_OFFSET = 0.18
export const L1_L2_TRUE_OFFSET = 0.01

export const POINT_POSITIONS: Record<LagrangePointId, { x: number; y: number }> = {
  L1: { x: 1 - L1_L2_EXAGGERATED_OFFSET, y: 0 },
  L2: { x: 1 + L1_L2_EXAGGERATED_OFFSET, y: 0 },
  L3: { x: -1, y: 0 },
  L4: { x: Math.cos(Math.PI / 3), y: Math.sin(Math.PI / 3) },
  L5: { x: Math.cos(Math.PI / 3), y: -Math.sin(Math.PI / 3) },
}

export const POINT_STABILITY: Record<LagrangePointId, 'unstable' | 'stable'> = {
  L1: 'unstable',
  L2: 'unstable',
  L3: 'unstable',
  L4: 'stable',
  L5: 'stable',
}
