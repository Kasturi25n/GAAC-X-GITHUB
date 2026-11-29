/** Selection + fallbacks so the home page reads well even while data files are empty. */
import type { LagrangePoint, LagrangePointId, Lesson, Mission } from '@/types/content'
import { lagrangePointIds } from '@/types/content'
import { POINT_STABILITY } from '@/components/visualization/diagramGeometry'

export type PointPreview = { id: LagrangePointId; position: string; tagline?: string; stability: 'stable' | 'unstable' }

const POSITIONS: Record<LagrangePointId, string> = {
  L1: 'Between the Sun and Earth',
  L2: 'Beyond Earth, facing away from the Sun',
  L3: 'Behind the Sun, opposite Earth',
  L4: '60° ahead of Earth in its orbit',
  L5: '60° behind Earth in its orbit',
}

export function pointPreviews(points: LagrangePoint[]): PointPreview[] {
  return lagrangePointIds.map((id) => {
    const p = points.find((x) => x.id === id)
    return { id, position: POSITIONS[id], tagline: p?.tagline, stability: p?.stability.classification ?? POINT_STABILITY[id] }
  })
}

const FEATURED_MISSIONS = ['jwst', 'soho', 'gaia', 'euclid']

/** Preferred missions first, topped up from the rest of the catalogue, max 4. */
export function featuredMissions(missions: Mission[]): Mission[] {
  const preferred = FEATURED_MISSIONS.flatMap((id) => missions.filter((m) => m.id === id))
  const rest = missions.filter((m) => !FEATURED_MISSIONS.includes(m.id))
  return [...preferred, ...rest].slice(0, 4)
}

export type LessonPreview = { id: string; title: string; summary?: string; minutes?: number }

const FEATURED_LESSONS: LessonPreview[] = [
  { id: 'what-is-gravity', title: 'What is gravity?' },
  { id: 'restricted-three-body-problem', title: 'Orbital motion and the three-body problem' },
  { id: 'what-are-lagrange-points', title: 'What are Lagrange points?' },
  { id: 'why-l2', title: 'Why space observatories go to L2' },
]

export function lessonPreviews(lessons: Lesson[]): LessonPreview[] {
  return FEATURED_LESSONS.map((f) => {
    const l = lessons.find((x) => x.id === f.id)
    return l ? { id: l.id, title: l.title, summary: l.summary, minutes: l.minutes } : f
  })
}
