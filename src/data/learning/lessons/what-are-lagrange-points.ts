import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const whatAreLagrangePoints: Lesson = {
  id: 'what-are-lagrange-points',
  title: 'What are Lagrange points?',
  summary: 'Five places where a spacecraft can keep the same position relative to the Sun and Earth.',
  level: 'beginner',
  minutes: 3,
  diagram: 'lagrange-overview',
  sections: [
    {
      heading: 'Five balance points',
      body: [
        'In any system where a small object moves under the pull of two large ones, there are five special positions where the small object can keep the same place relative to the large ones. For the Sun and Earth, a spacecraft at one of these points goes around the Sun once a year, in step with Earth.',
        'They are named after the mathematician Joseph-Louis Lagrange and labelled L1 to L5.',
      ],
    },
    {
      heading: 'Where they are',
      body: [
        'L1 lies between the Sun and Earth, about 1.5 million km from Earth, roughly four times farther than the Moon.',
        'L2 lies on the far side of Earth, away from the Sun, also about 1.5 million km away.',
        'L3 lies on the opposite side of the Sun, just beyond Earth’s orbit, where we can never see it from Earth.',
        'L4 and L5 lie on Earth’s orbit, 60 degrees ahead of and 60 degrees behind Earth. Each forms an equilateral triangle with the Sun and Earth.',
      ],
    },
    {
      heading: 'Not where the pulls cancel',
      body: [
        'A common mistake is to think L1 is simply where the Sun’s pull and Earth’s pull cancel out. It is not. An object closer to the Sun than Earth would normally orbit faster than Earth. At L1, Earth’s pull partly offsets the Sun’s, so the object orbits a little slower than it otherwise would: exactly slow enough to keep pace with Earth.',
        'L2 works the other way. An object farther out would normally fall behind Earth, but there the Sun and Earth pull in the same direction, and the extra pull lets it keep up.',
      ],
    },
    {
      heading: 'Natural visitors',
      body: [
        'Dust and asteroids tend to collect around the L4 and L5 points of many planets. In 2010 NASA’s WISE telescope helped confirm the first known Earth Trojan asteroid, 2010 TK7, near Earth’s leading point.',
      ],
    },
  ],
  references: [refs.nasaWhatIsLagrange, refs.esaWhatAreLagrange, refs.nasaBasicsOrbits],
}
