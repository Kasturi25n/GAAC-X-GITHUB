import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const haloOrbits: Lesson = {
  id: 'halo-orbits',
  title: 'Halo and Lissajous orbits',
  summary: 'Spacecraft don’t park on a Lagrange point; they loop around it. Here is how, and why.',
  level: 'intermediate',
  minutes: 3,
  diagram: 'halo-orbit',
  sections: [
    {
      heading: 'Orbiting an empty point',
      body: [
        'There is nothing at a Lagrange point: no planet, no mass pulling on the spacecraft. Yet spacecraft travel in big loops around these points. The loop is produced by the combined gravity of the Sun and Earth together with the spacecraft’s own motion. Strictly speaking, a spacecraft near Sun–Earth L2 is orbiting the Sun, once a year, alongside Earth.',
      ],
    },
    {
      heading: 'Halo orbits',
      body: [
        'A halo orbit is a three-dimensional loop around L1, L2 or L3 that repeats itself. Seen from Earth, it can look like a ring, or halo, around the point. The engineer Robert Farquhar coined the name in the 1960s, and in November 1978 the ISEE-3 spacecraft became the first to enter a halo orbit, around Sun–Earth L1.',
        'The James Webb Space Telescope travels in a halo orbit around L2. One loop takes it about six months, and the orbit is similar in size to the Moon’s orbit around Earth.',
      ],
    },
    {
      heading: 'Lissajous orbits',
      body: [
        'A Lissajous orbit is a close cousin. It also weaves above, below and around the point, but it does not exactly repeat, so over time it traces a tangled, woven pattern. ESA’s Gaia used a Lissajous orbit around L2 for its whole science mission.',
        'Halo orbits are an idealised, perfectly periodic case. In the real Solar System, with its extra tugs from the Moon and planets, mission designers work with orbits that are halo-like or Lissajous-like, and keep them in shape with small corrections.',
      ],
    },
    {
      heading: 'Why loop instead of sitting still?',
      body: [
        'A wide loop keeps a spacecraft out of the shadows of Earth and the Moon, so its solar panels stay in sunlight. For L1, there is another reason: a spacecraft sitting exactly at L1 would appear, from Earth, right in front of the Sun, and the Sun’s radio noise would drown out its signal. A large loop keeps it off to one side.',
      ],
    },
    {
      heading: 'Station-keeping',
      body: [
        'Because L1 and L2 are unstable, these orbits need small, regular thruster burns to stay on track. NASA notes that most of these manoeuvres happen near the edges of the orbit. Each one uses a little fuel, and when the fuel runs out, the spacecraft can no longer hold its orbit.',
      ],
    },
  ],
  references: [refs.nasaBasicsOrbits, refs.wikiHalo, refs.wikiLissajous, refs.ntrsIsee3, refs.nasaWebbOrbit, refs.esaWebbFaq],
}
