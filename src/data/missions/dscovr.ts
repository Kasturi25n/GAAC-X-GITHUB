import type { Mission } from '@/types/content'

export const dscovr: Mission = {
  id: 'dscovr',
  name: 'Deep Space Climate Observatory',
  shortName: 'DSCOVR',
  agencies: ['NOAA', 'NASA', 'U.S. Air Force'],
  type: 'space-weather',
  pointIds: ['L1'],
  orbit: 'Orbit around Sun–Earth L1, about 1.5 million km from Earth',
  launchDate: '2015-02-11',
  status: 'active',
  statusNote:
    'Went offline in July 2025 after a processor anomaly put it into safe hold. NASA’s EPIC archive shows new Earth images through November 2026.',
  summary:
    'NOAA’s solar wind monitor at L1, which also photographs the whole sunlit face of Earth from a million miles away.',
  description: [
    'DSCOVR’s main job is to measure the solar wind before it reaches Earth, giving forecasters roughly 15 to 60 minutes of warning of a geomagnetic storm.',
    'Because it sits between the Sun and Earth, it always sees Earth fully lit. Its EPIC camera takes full-disc images of the planet several times a day, used to study clouds, ozone, aerosols and vegetation.',
    'The mission began as the Triana concept, was shelved, and was later refurbished from storage for launch. NASA handed control to NOAA in October 2015.',
  ],
  highlights: [
    'Reached L1 on 8 June 2015.',
    'EPIC returns full-Earth colour images, available publicly online.',
    'NISTAR measures how much sunlight Earth reflects and how much heat it emits.',
  ],
  website: 'https://www.nesdis.noaa.gov/our-satellites/currently-flying/dscovr-deep-space-climate-observatory',
  image: {
    src: '/images/missions/dscovr.webp',
    alt: 'Illustration of the DSCOVR spacecraft with its solar panels against a starfield.',
    credit: 'NASA',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/dscovr/',
  },
  references: [
    { title: 'DSCOVR mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/dscovr/' },
    {
      title: 'DSCOVR: Deep Space Climate Observatory',
      publisher: 'NOAA NESDIS',
      url: 'https://www.nesdis.noaa.gov/our-satellites/currently-flying/dscovr-deep-space-climate-observatory',
    },
    {
      title: 'DSCOVR processor reset notice (July 2025)',
      publisher: 'NOAA',
      url: 'https://ospo.noaa.gov/data/messages/2025/07/MSG_20250716_1707.html',
    },
    { title: 'EPIC daily Earth images', publisher: 'NASA', url: 'https://epic.gsfc.nasa.gov/' },
  ],
}
