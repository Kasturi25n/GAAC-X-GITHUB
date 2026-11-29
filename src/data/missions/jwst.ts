import type { Mission } from '@/types/content'

export const jwst: Mission = {
  id: 'jwst',
  name: 'James Webb Space Telescope',
  shortName: 'Webb',
  agencies: ['NASA', 'ESA', 'CSA'],
  type: 'space-telescope',
  pointIds: ['L2'],
  orbit: 'Halo orbit around Sun–Earth L2, about 1.5 million km from Earth',
  launchDate: '2021-12-25',
  status: 'active',
  summary:
    'The largest infrared space telescope ever flown, studying the first galaxies, the birth of stars and the atmospheres of exoplanets.',
  description: [
    'Webb observes mainly in infrared light, which lets it see through dust clouds and detect light from galaxies so distant that their light has been stretched into the infrared by the expansion of the Universe.',
    'Infrared telescopes must be kept extremely cold. At L2 the Sun, Earth and Moon all sit on the same side of the spacecraft, so a single five-layer sunshield can block their heat and light at once.',
    'Webb does not sit exactly at L2: it loops around the point in a large halo orbit, taking about six months per circuit, and uses small thruster burns to stay there because L2 is unstable.',
  ],
  highlights: [
    'Reached its orbit around L2 on 24 January 2022, about a month after launch.',
    'Its tennis-court-sized sunshield folded up for launch and unfolded in space.',
    'Can detect light from galaxies that formed within a few hundred million years of the Big Bang.',
  ],
  website: 'https://science.nasa.gov/mission/webb/',
  image: {
    src: '/images/missions/jwst.webp',
    alt: 'Illustration of the James Webb Space Telescope with its gold mirror and layered sunshield.',
    credit: 'NASA',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/webb/',
  },
  references: [
    { title: 'James Webb Space Telescope', publisher: 'NASA', url: 'https://science.nasa.gov/mission/webb/' },
    { title: "Webb's orbit", publisher: 'NASA', url: 'https://science.nasa.gov/asset/webb/webbs-orbit/' },
    {
      title: 'Webb has arrived at L2',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_has_arrived_at_L2',
    },
  ],
}
