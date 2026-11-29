import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const restrictedThreeBodyProblem: Lesson = {
  id: 'restricted-three-body-problem',
  title: 'The restricted three-body problem',
  summary: 'Why three bodies are hard, and the clever simplification that reveals the five Lagrange points.',
  level: 'intermediate',
  minutes: 3,
  diagram: 'lagrange-overview',
  sections: [
    {
      heading: 'Three is a crowd',
      body: [
        'With two bodies, gravity gives a neat, exact answer. With three bodies, each pulling on the other two, there is no general formula that predicts where they will be. For most starting conditions the motion is chaotic: tiny differences grow into completely different futures. Scientists study such systems with computer simulations, step by step.',
      ],
    },
    {
      heading: 'The “restricted” version',
      body: [
        'Fortunately, many real situations have a special shape. Two large bodies, like the Sun and Earth, circle their shared centre of mass. A third body, like a spacecraft, is so small that its pull on the other two is negligible. It is pushed around by them, but it does not push back in any way that matters.',
        'This is the restricted three-body problem. It still has no general exact solution, but it does have a handful of special solutions, and those are the Lagrange points.',
      ],
    },
    {
      heading: 'Riding along: the rotating frame',
      body: [
        'The key trick is to watch from a viewpoint that turns with Earth, once a year. From this rotating frame, the Sun and Earth appear to stand still. The diagram above is drawn this way.',
        'In a rotating frame, two extra effects appear: an outward centrifugal effect and a sideways Coriolis effect. They are not new forces from anywhere; they are the price of describing motion from a turning viewpoint. The Lagrange points are the five places where gravity from the Sun and Earth and the centrifugal effect exactly balance, so a small object placed there with the right motion stays put in this frame.',
      ],
      advanced: [
        'Write μ = m₂ / (m₁ + m₂) for the smaller body’s share of the total mass; for the Sun–Earth system μ is about 3 × 10⁻⁶. In the rotating frame, gravity and the centrifugal effect can be combined into a single effective potential, Ω = −Gm₁/r₁ − Gm₂/r₂ − ½ω²r², where ω is the system’s rotation rate. The Lagrange points are where the slope of Ω is zero in every direction.',
        'The Coriolis term does not appear in Ω because it depends on velocity, not position. It does not change where the points are, but it matters a great deal for whether they are stable.',
      ],
    },
    {
      heading: 'Who found them',
      body: [
        'In the 1700s, Leonhard Euler found the three solutions that lie on the line through the two large bodies. In 1772 Joseph-Louis Lagrange published the two solutions where the three bodies form an equilateral triangle. Together they give the five points we now label L1 to L5.',
      ],
    },
  ],
  references: [refs.wikiThreeBody, refs.nasaWhatIsLagrange, refs.wikiLagrangePoint],
}
