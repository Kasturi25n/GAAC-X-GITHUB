import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const orbitalStability: Lesson = {
  id: 'orbital-stability',
  title: 'Stable and unstable points',
  summary: 'Why spacecraft at L1, L2 and L3 slowly drift away, while L4 and L5 can hold objects for a very long time.',
  level: 'intermediate',
  minutes: 3,
  diagram: 'effective-potential',
  sections: [
    {
      heading: 'Valleys, hilltops and saddles',
      body: [
        'A helpful picture is a landscape. Place a ball in a valley and nudge it: it rolls back. That is stable. Place it on a hilltop and nudge it: it rolls away. That is unstable. A saddle, like a mountain pass, is in between: the ground curves up in one direction and down in another.',
        'In the rotating frame, gravity and the centrifugal effect can be drawn as exactly this kind of landscape, called the effective potential. The Lagrange points are the flat spots in it.',
      ],
    },
    {
      heading: 'L1, L2 and L3 are saddles',
      body: [
        'The three points on the Sun–Earth line sit on saddles. A spacecraft nudged along the Sun–Earth line drifts away, and the drift grows over time. NASA describes L1 and L2 as unstable on a timescale of roughly 23 days.',
        'That is why every spacecraft near L1 or L2 makes small, regular course corrections, called station-keeping. The upside of instability is that only small pushes are needed, as long as they are made on time.',
      ],
    },
    {
      heading: 'L4 and L5: hilltops that hold',
      body: [
        'Here is the surprise: L4 and L5 sit at the tops of hills in the landscape. You would expect them to be the most unstable of all. Yet they are stable.',
        'The reason is the Coriolis effect. In the rotating frame, an object that starts to slide down the hill is turned sideways, and keeps being turned, so it ends up looping around the point instead of falling away. This is why Trojan asteroids can stay near the L4 and L5 points of planets for very long times.',
        'There is a condition. The trick only works if the larger body is much heavier than the smaller one: more than about 24.96 times heavier. The Sun is about 333,000 times heavier than Earth, and Earth is about 81 times heavier than the Moon, so both systems qualify.',
      ],
      advanced: [
        'Formally, stability is found by linearising the equations of motion around each point and checking the eigenvalues. The collinear points L1–L3 always have a pair of real eigenvalues, one positive, for any mass ratio, so they are always unstable.',
        'For L4 and L5 the motion stays bounded (to first order) when 27μ(1 − μ) < 1, which gives μ < about 0.0385, or a mass ratio m₁/m₂ greater than about 24.96. This is often called Routh’s criterion.',
        'In the real Solar System, other planets and the Moon add small extra tugs. They change the details, and they are one reason L3, which is only very weakly unstable, is still not a quiet place to park.',
      ],
    },
  ],
  references: [refs.nasaWhatIsLagrange, refs.wikiLagrangePoint, refs.wikiLissajous],
}
