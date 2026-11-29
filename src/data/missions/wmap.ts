import type { Mission } from '@/types/content'

export const wmap: Mission = {
  id: 'wmap',
  name: 'Wilkinson Microwave Anisotropy Probe',
  shortName: 'WMAP',
  agencies: ['NASA'],
  type: 'cosmology',
  pointIds: ['L2'],
  orbit: 'Orbit around Sun–Earth L2 (until 2010)',
  launchDate: '2001-06-30',
  status: 'completed',
  statusNote: 'Science data collection ended 19 August 2010; the spacecraft then left L2 for a retirement orbit around the Sun.',
  summary:
    'NASA’s probe that mapped the cosmic microwave background and pinned down the age and make-up of the Universe.',
  description: [
    'WMAP measured slight temperature differences across the whole sky in the cosmic microwave background, the radiation left over from the early Universe.',
    'It was one of the first missions to use L2 as a long-term observing post, taking about three months to get there after launch.',
    'Its nine years of data turned cosmology into a precision science and paved the way for ESA’s Planck.',
  ],
  highlights: [
    'Measured the age of the Universe as 13.77 billion years, to within about half a percent.',
    'Found that ordinary atoms make up only about 5% of the Universe, with dark matter about 25% and dark energy about 70%.',
    'Showed that space is very close to geometrically flat.',
  ],
  website: 'https://science.nasa.gov/mission/wmap/',
  image: {
    src: '/images/missions/wmap.webp',
    alt: 'Illustration of the WMAP spacecraft far beyond the Moon, with the Sun and Earth in the distance.',
    credit: 'NASA/WMAP Science Team',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/wmap/',
  },
  references: [
    { title: 'WMAP mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/wmap/' },
    { title: 'WMAP overview', publisher: 'NASA', url: 'https://science.nasa.gov/mission/wmap/wmap-overview/' },
  ],
}
