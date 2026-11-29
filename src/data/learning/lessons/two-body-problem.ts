import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const twoBodyProblem: Lesson = {
  id: 'two-body-problem',
  title: 'The two-body problem',
  summary: 'Two objects pulling on each other follow neat, predictable orbits, a problem Newton solved exactly.',
  level: 'beginner',
  minutes: 3,
  diagram: 'two-body',
  sections: [
    {
      heading: 'Two bodies, one shared centre',
      body: [
        'Imagine a universe with only two objects in it, such as the Sun and Earth. Each pulls on the other with gravity. The result is that both of them move around a shared balance point called the centre of mass, or barycentre.',
        'Because the Sun is about 333,000 times more massive than Earth, the Sun–Earth barycentre lies deep inside the Sun. That is why we can usually say “Earth orbits the Sun” without being wrong in practice.',
      ],
    },
    {
      heading: 'Kepler’s three patterns',
      body: [
        'In the early 1600s Johannes Kepler found three patterns in the planets’ motion. Orbits are ellipses, with the Sun at one focus (a circle is just a special ellipse). A planet moves fastest when it is closest to the Sun. And planets farther out take longer to go around, in a precise mathematical way.',
        'Earth’s orbit is very close to a circle, which makes it a handy simplification in many explanations, including the diagrams on this site.',
      ],
      advanced: [
        'Kepler’s third law says the square of the orbital period is proportional to the cube of the orbit’s size (its semi-major axis). Using years and astronomical units for planets around the Sun, it reads simply p² = a³. Newton’s version includes the masses: T² = 4π²a³ / (G(M + m)).',
      ],
    },
    {
      heading: 'A problem with an exact answer',
      body: [
        'Kepler described the patterns; Isaac Newton explained them. Using his law of gravity, Newton showed that two bodies attracting each other must move along these curves. For any starting positions and speeds, you can write down exactly where both bodies will be at any time. Physicists call this a solved problem.',
        'Add a third body and that tidy answer disappears. That is the subject of the next lesson.',
      ],
    },
  ],
  references: [refs.nasaKepler, refs.wikiTwoBody],
}
