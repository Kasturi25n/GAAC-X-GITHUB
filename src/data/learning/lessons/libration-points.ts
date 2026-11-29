import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const librationPoints: Lesson = {
  id: 'libration-points',
  title: 'Libration points: what’s in a name?',
  summary: 'Lagrange points, Lagrangian points, libration points and L-points all mean the same thing. Here is why.',
  level: 'beginner',
  minutes: 2,
  sections: [
    {
      heading: 'Many names, one idea',
      body: [
        'You will see these places called Lagrange points, Lagrangian points, libration points or simply L-points. They all refer to the same five positions. Mission engineers often prefer “libration point”, and you will meet it in technical papers, such as NASA’s 1979 report on ISEE-3, “the first libration-point satellite”.',
      ],
    },
    {
      heading: 'Why “libration”?',
      body: [
        'In astronomy, libration means a slow oscillation, a gentle rocking back and forth. The most familiar example is the Moon’s libration: seen from Earth, it seems to nod and wobble slightly, letting us glimpse a little more than half its surface over time.',
        'Objects near these points behave the same way. They rarely sit exactly on the point; instead they swing or loop around it. Trojan asteroids wander in long paths around L4 and L5, and spacecraft trace large loops around L1 and L2. That rocking motion gives the points, and the orbits around them, their name.',
      ],
    },
    {
      heading: 'Reading the labels',
      body: [
        'L1, L2 and L3 lie on the straight line through the two large bodies, so they are called the collinear points. L4 and L5 form equilateral triangles with the two bodies, so they are called the triangular or equilateral points. L4 leads Earth in its orbit and L5 trails behind.',
      ],
    },
    {
      heading: 'Every pair has its own set',
      body: [
        'Any two orbiting bodies have five of these points. That is why careful writers say “Sun–Earth L2” rather than just “L2”. The Earth–Moon system has its own L2, where China’s Queqiao relay satellite was sent in 2018 to link the Moon’s far side with Earth. And the Sun–Jupiter L4 and L5 points host thousands of Trojan asteroids.',
      ],
    },
  ],
  references: [refs.wikiLagrangePoint, refs.wikiLibration, refs.ntrsIsee3, refs.wikiLissajous],
}
