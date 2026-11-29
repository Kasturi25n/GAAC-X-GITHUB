import type { ComponentType } from 'react'
import { EffectivePotentialDiagram } from './EffectivePotentialDiagram'
import { HaloOrbitDiagram } from './HaloOrbitDiagram'
import { L1EarlyWarningDiagram } from './L1EarlyWarningDiagram'
import { OverviewDiagram } from './OverviewDiagram'
import { TwoBodyDiagram } from './TwoBodyDiagram'

export type LessonDiagram = {
  Component: ComponentType<{ describedBy: string }>
  caption: string
  /** Full text alternative, shown on request and linked to the SVG. */
  description: string
  /** True when distances or sizes are distorted for clarity. */
  conceptual: boolean
}

/** Keys used by Lesson.diagram. */
export const lessonDiagrams: Record<string, LessonDiagram> = {
  'two-body': {
    Component: TwoBodyDiagram,
    caption: 'Two bodies orbit their shared centre of mass. The heavier one moves in a much smaller loop.',
    description:
      'A large body and a small body sit on opposite sides of a marked centre of mass. A small dashed loop shows the large body’s path around that point; a much larger dashed loop shows the small body’s path. An arrow shows the direction of motion. The difference in mass is far smaller than for the real Sun and Earth, whose centre of mass lies inside the Sun.',
    conceptual: true,
  },
  'lagrange-overview': {
    Component: OverviewDiagram,
    caption: 'The five Sun–Earth Lagrange points, seen from above in a frame that turns with Earth.',
    description:
      'The Sun is at the centre with Earth on a dashed circular orbit to its right. L1 lies on the Sun–Earth line just inside Earth’s orbit and L2 just outside it. L3 lies on the same line on the far side of the Sun. L4 sits 60 degrees ahead of Earth and L5 60 degrees behind, each forming an equilateral triangle with the Sun and Earth. L1, L2 and L3 are coloured as unstable, L4 and L5 as stable. L1 and L2 are drawn much farther from Earth than they really are; in reality they are about 1.5 million km away, 1% of the Sun–Earth distance.',
    conceptual: true,
  },
  'effective-potential': {
    Component: EffectivePotentialDiagram,
    caption: 'Landscape picture of stability: a valley, a hilltop held by the Coriolis effect (L4, L5), and a saddle (L1, L2, L3).',
    description:
      'Three panels. First, a ball at the bottom of a valley: nudged, it rolls back, so it is stable. Second, a ball on a hilltop with a looping arrow around it: this is L4 or L5, where the Coriolis effect turns a falling object into a loop around the point, making it stable. Third, a saddle: one curve bends down and a dashed curve across it bends up, with the ball where they meet. This is L1, L2 or L3, where an object drifts away along the Sun–Earth line, so it is unstable.',
    conceptual: true,
  },
  'halo-orbit': {
    Component: HaloOrbitDiagram,
    caption: 'A halo orbit around Sun–Earth L2, about 1.5 million km beyond Earth, with the Moon’s orbit for size.',
    description:
      'The Sun is at the far left, off the edge of the picture. Earth sits in the middle, circled by the dashed orbit of the Moon. Farther from the Sun, about four Moon-orbit radii beyond Earth, a cross marks L2. A tilted loop around L2 shows a halo orbit, similar in size to the Moon’s orbit, which a spacecraft like Webb completes in about six months. A note explains that the Sun, Earth and Moon all lie in the same direction, behind the telescope’s sunshield. The Earth–L2 distance and the Moon’s orbit are roughly in proportion; the Sun is not.',
    conceptual: true,
  },
  'l1-early-warning': {
    Component: L1EarlyWarningDiagram,
    caption: 'Spacecraft at L1 sample the solar wind before it reaches Earth, typically about an hour ahead.',
    description:
      'The Sun is on the left. Dashed arrows representing the solar wind flow to the right. They pass a small spacecraft at L1 before reaching Earth, which is shown with a curved dashed line for its magnetic field. A scale bar between the spacecraft and Earth reads about 1.5 million km, typically about one hour of warning. Sizes and the Sun’s distance are not to scale.',
    conceptual: true,
  },
}

export const getLessonDiagram = (key: string | undefined) => (key ? lessonDiagrams[key] : undefined)
