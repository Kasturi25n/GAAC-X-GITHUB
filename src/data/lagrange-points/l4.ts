import type { LagrangePoint } from '@/types/content'
import { esaWhatAre, nasaWhatIs } from './references'

export const l4: LagrangePoint = {
  id: 'L4',
  name: 'Sun–Earth L4',
  tagline: 'The stable point leading Earth',
  summary:
    'L4 sits on Earth’s orbit, 60° ahead of Earth, forming an equilateral triangle with the Sun and Earth. Objects near it tend to stay nearby rather than drift away.',
  details: [
    'At the apex of the equilateral triangle, the combined pull of the Sun and Earth points towards the system’s centre of mass, which is exactly what an object needs to orbit in step with Earth.',
    'In the rotating frame, a slightly displaced object does not fall away. The Coriolis effect turns its drift sideways, so it loops around the point instead.',
  ],
  position: {
    description: 'On Earth’s orbit, 60° ahead of Earth in the direction it travels.',
    distanceFromEarthKm: 149_600_000,
    distanceNote: 'About 1 AU from both Earth and the Sun (the corners of an equilateral triangle).',
  },
  stability: {
    classification: 'stable',
    explanation:
      'L4 is stable when the larger body is more than about 25 times (24.96) as massive as the smaller one — the Sun is over 300,000 times Earth’s mass. Objects librate around it in tadpole-shaped paths; larger excursions can become horseshoe orbits.',
  },
  significance:
    'A natural trap for dust and asteroids. Earth’s first known Trojan asteroid, 2010 TK7, was found near L4 by NASA’s WISE mission, and 2020 XL5 was confirmed as a second L4 Trojan in 2022.',
  advantages: [
    'Little or no station-keeping is needed to stay nearby.',
    'A side-on view of the Sun–Earth line, useful for observing the Sun from a different angle.',
  ],
  limitations: [
    'About 150 million km away, so communication is slower and weaker than from L1 or L2.',
    'Getting there takes far more time or propellant than reaching L1 or L2.',
  ],
  missionIds: [],
  references: [
    nasaWhatIs,
    esaWhatAre,
    {
      title: 'NASA’s WISE Finds Earth’s First Trojan Asteroid',
      publisher: 'NASA JPL',
      url: 'https://www.jpl.nasa.gov/news/nasas-wise-finds-earths-first-trojan-asteroid/',
    },
    {
      title: 'Data from NSF NOIRLab Show Earth Trojan Asteroid Is the Largest Found',
      publisher: 'NSF NOIRLab',
      url: 'https://noirlab.edu/public/news/noirlab2205/',
    },
  ],
}
