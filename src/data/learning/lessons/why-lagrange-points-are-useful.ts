import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const whyLagrangePointsAreUseful: Lesson = {
  id: 'why-lagrange-points-are-useful',
  title: 'Why Lagrange points are useful',
  summary: 'A fixed place in a moving system: steady views, simple geometry and low fuel needs.',
  level: 'beginner',
  minutes: 2,
  diagram: 'lagrange-overview',
  sections: [
    {
      heading: 'A fixed spot in a moving system',
      body: [
        'A spacecraft near a Lagrange point keeps roughly the same arrangement with the Sun and Earth all year. That makes life simpler. Antennas on Earth know where to point, and instruments can keep the Sun, or the dark sky, in the same direction.',
      ],
    },
    {
      heading: 'Little fuel needed',
      body: [
        'Because gravity does most of the work, staying near L1 or L2 takes relatively little rocket thrust. That helps missions last for many years on the fuel they carry.',
      ],
    },
    {
      heading: 'Away from Earth’s heat and shadow',
      body: [
        'Satellites in low orbits pass in and out of Earth’s shadow many times a day, heating and cooling each time. Far from Earth, near L1 or L2, a spacecraft avoids that cycle and much of the heat Earth gives off, which gives sensitive instruments a much more stable environment.',
      ],
    },
    {
      heading: 'Different points, different jobs',
      body: [
        'L1, between the Sun and Earth, is ideal for watching the Sun and sampling the solar wind before it reaches us. L2, beyond Earth, is ideal for telescopes that need cold, dark, steady conditions. L4 and L5 naturally collect dust and asteroids that scientists want to study. L3, hidden behind the Sun, has no mission so far. The next lessons look at L1 and L2 in detail.',
      ],
    },
  ],
  references: [refs.nasaWhatIsLagrange, refs.esaWhatAreLagrange, refs.nasaWebbOrbit, refs.esaL2],
}
