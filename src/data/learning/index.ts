import type { LagrangePointId, Lesson } from '@/types/content'
import { haloOrbits } from './lessons/halo-orbits'
import { librationPoints } from './lessons/libration-points'
import { limitations } from './lessons/limitations'
import { orbitalStability } from './lessons/orbital-stability'
import { restrictedThreeBodyProblem } from './lessons/restricted-three-body-problem'
import { twoBodyProblem } from './lessons/two-body-problem'
import { whatAreLagrangePoints } from './lessons/what-are-lagrange-points'
import { whatIsGravity } from './lessons/what-is-gravity'
import { whyL1 } from './lessons/why-l1'
import { whyL2 } from './lessons/why-l2'
import { whyLagrangePointsAreUseful } from './lessons/why-lagrange-points-are-useful'

/** All lessons, in recommended reading order. */
export const lessons: Lesson[] = [
  whatIsGravity,
  twoBodyProblem,
  restrictedThreeBodyProblem,
  whatAreLagrangePoints,
  librationPoints,
  orbitalStability,
  haloOrbits,
  whyLagrangePointsAreUseful,
  whyL1,
  whyL2,
  limitations,
]

export const getLesson = (id: string) => lessons.find((l) => l.id === id)

/** Themes for the Learn page. Each lesson appears in exactly one group (checked in tests). */
export const lessonGroups: { title: string; description: string; lessonIds: string[] }[] = [
  {
    title: 'Foundations',
    description: 'Gravity, orbits and the problem that leads to Lagrange points.',
    lessonIds: ['what-is-gravity', 'two-body-problem', 'restricted-three-body-problem'],
  },
  {
    title: 'The five points',
    description: 'Where the points are, what they are called, and how spacecraft move around them.',
    lessonIds: ['what-are-lagrange-points', 'libration-points', 'orbital-stability', 'halo-orbits'],
  },
  {
    title: 'Putting them to work',
    description: 'Why missions go to L1 and L2, and what makes it hard.',
    lessonIds: ['why-lagrange-points-are-useful', 'why-l1', 'why-l2', 'limitations'],
  },
]

/** Explorer points a lesson is mostly about, for "See it in the Explorer" links. */
export const lessonRelatedPoints: Record<string, LagrangePointId[]> = {
  'what-are-lagrange-points': ['L1', 'L2', 'L3', 'L4', 'L5'],
  'orbital-stability': ['L1', 'L4'],
  'halo-orbits': ['L2'],
  'why-l1': ['L1'],
  'why-l2': ['L2'],
  limitations: ['L3'],
}
