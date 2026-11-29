import type { LagrangePointId } from '@/types/content'

// Lesson slugs from the Learn module; titles are used if a lesson is ever removed from the data.
const lessonTitles = {
  'what-are-lagrange-points': 'What are Lagrange points?',
  'restricted-three-body-problem': 'The restricted three-body problem',
  'orbital-stability': 'Orbital stability',
  'halo-orbits': 'Halo orbits',
} as const

type LessonSlug = keyof typeof lessonTitles

const byPoint: Record<LagrangePointId, LessonSlug[]> = {
  L1: ['what-are-lagrange-points', 'halo-orbits', 'orbital-stability'],
  L2: ['what-are-lagrange-points', 'halo-orbits', 'orbital-stability'],
  L3: ['what-are-lagrange-points', 'restricted-three-body-problem', 'orbital-stability'],
  L4: ['what-are-lagrange-points', 'orbital-stability', 'restricted-three-body-problem'],
  L5: ['what-are-lagrange-points', 'orbital-stability', 'restricted-three-body-problem'],
}

export const furtherLearningFor = (id: LagrangePointId) => byPoint[id].map((slug) => ({ slug, fallbackTitle: lessonTitles[slug] }))
