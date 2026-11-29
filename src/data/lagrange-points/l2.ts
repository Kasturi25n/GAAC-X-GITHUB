import type { LagrangePoint } from '@/types/content'
import { esaWhatAre, nasaWhatIs } from './references'

export const l2: LagrangePoint = {
  id: 'L2',
  name: 'Sun–Earth L2',
  tagline: 'A cold, steady viewpoint on the Universe',
  summary:
    'L2 lies on the Sun–Earth line about 1.5 million km beyond Earth, on the night side. The Sun, Earth and Moon all stay in roughly the same direction, so a telescope can shield itself from all three at once.',
  details: [
    'An object orbiting farther from the Sun than Earth would normally take longer than a year to go around. At L2 the combined pull of the Sun and Earth is just strong enough to make it keep pace with Earth.',
    'In the rotating frame, the two gravitational pulls balance the centrifugal effect, so L2 appears fixed just behind Earth.',
  ],
  position: {
    description: 'On the far side of Earth from the Sun, along the Sun–Earth line.',
    distanceFromEarthKm: 1_500_000,
    distanceNote: 'About 1% of the Sun–Earth distance, or roughly four times farther than the Moon.',
  },
  stability: {
    classification: 'unstable',
    explanation:
      'Like L1, L2 is a saddle point. Spacecraft use large halo or Lissajous orbits around it and make small, regular thruster burns to avoid drifting away.',
  },
  significance:
    'The favourite destination for space telescopes, especially infrared and microwave observatories that must stay very cold and thermally stable.',
  advantages: [
    'One sunshield can block heat and light from the Sun, Earth and Moon together.',
    'Spacecraft avoid the repeated heating and cooling of passing in and out of Earth’s shadow.',
    'Most of the sky becomes observable over the course of a year as the spacecraft travels around the Sun with Earth.',
  ],
  limitations: [
    'Unstable: station-keeping propellant limits mission lifetime.',
    'Far beyond the reach of crewed servicing missions.',
    'The orbit must be chosen to avoid Earth’s shadow, which would cut off solar power.',
  ],
  missionIds: ['jwst', 'gaia', 'euclid', 'planck', 'herschel', 'wmap', 'roman', 'plato'],
  references: [
    nasaWhatIs,
    esaWhatAre,
    {
      title: 'L2, the second Lagrangian Point',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/Herschel/L2_the_second_Lagrangian_Point',
    },
  ],
}
