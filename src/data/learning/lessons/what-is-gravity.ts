import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const whatIsGravity: Lesson = {
  id: 'what-is-gravity',
  title: 'What is gravity?',
  summary: 'The pull between masses that holds planets in orbit, and the starting point for understanding Lagrange points.',
  level: 'beginner',
  minutes: 2,
  diagram: 'two-body',
  sections: [
    {
      heading: 'A pull between masses',
      body: [
        'Gravity is a pulling force. Everything that has mass pulls on everything else that has mass: you, a spacecraft, the Moon, Earth and the Sun.',
        'Two simple rules describe it. More mass means a stronger pull, which is why the Sun, with far more mass than any planet, rules the Solar System. And the pull gets weaker as things get farther apart.',
        'Your weight is simply Earth’s gravity pulling on your mass. On a smaller planet with less mass, you would weigh less.',
      ],
      advanced: [
        'Isaac Newton described gravity with a single law: the force between two masses is proportional to the product of the masses and falls off with the square of the distance between them, F = G·m₁·m₂ / r². Double the distance and the pull drops to one quarter.',
      ],
    },
    {
      heading: 'An orbit is a fall that keeps missing',
      body: [
        'If gravity always pulls inward, why doesn’t the Moon crash into Earth? Because it is also moving sideways, very fast. As it falls toward Earth, Earth’s surface curves away beneath it, so it keeps falling without ever landing. That endless fall is an orbit.',
        'Earth orbits the Sun in the same way. The Sun’s gravity bends Earth’s path into a loop that takes one year to complete.',
      ],
    },
    {
      heading: 'Why this matters for Lagrange points',
      body: [
        'A spacecraft between the Sun and Earth feels two pulls at once. Usually one of them wins. But at five special places the pulls of the Sun and Earth combine with the spacecraft’s own orbital motion so neatly that it can keep pace with Earth. Those places are the Lagrange points, and the rest of these lessons explain how they work.',
      ],
    },
  ],
  references: [refs.nasaGravity, refs.nasaKepler],
}
