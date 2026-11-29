export const SCENE_SCALE = 4

/** 2D rotating-frame coordinates (see diagramGeometry.ts) → ecliptic plane (y-up in three.js). */
export const toScene = (p: { x: number; y: number }): [number, number, number] => [p.x * SCENE_SCALE, 0, -p.y * SCENE_SCALE]
