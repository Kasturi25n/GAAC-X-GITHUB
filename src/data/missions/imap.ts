import type { Mission } from '@/types/content'

export const imap: Mission = {
  id: 'imap',
  name: 'Interstellar Mapping and Acceleration Probe',
  shortName: 'IMAP',
  agencies: ['NASA'],
  type: 'space-weather',
  pointIds: ['L1'],
  orbit: 'Lissajous orbit around Sun–Earth L1',
  launchDate: '2025-09-24',
  status: 'active',
  statusNote: 'Reached L1 on 10 January 2026 and began its primary science mission in February 2026.',
  summary:
    'A NASA heliophysics mission mapping the boundary of the Sun’s bubble of influence and sampling the solar wind upstream of Earth.',
  description: [
    'IMAP studies the heliosphere — the vast region of space shaped by the solar wind — and the boundary where it meets interstellar space.',
    'It also investigates how particles from the Sun are accelerated to high energies, and streams real-time solar wind data that supports space weather forecasting.',
    'IMAP launched on the same Falcon 9 as NOAA’s SWFO-L1 (now SOLAR-1) and NASA’s Carruthers Geocorona Observatory.',
  ],
  highlights: [
    'Carries 10 science instruments.',
    'Released its first data from seven instruments in 2026.',
    'Mission design and management by NASA Goddard; science led by Princeton University; spacecraft built and operated by Johns Hopkins APL.',
  ],
  website: 'https://science.nasa.gov/mission/imap/',
  image: {
    src: '/images/missions/imap.webp',
    alt: 'Illustration of the IMAP spacecraft in front of a coloured map of the heliosphere boundary.',
    credit: 'NASA (image as published on NASA’s IMAP mission page)',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/imap/',
  },
  references: [
    { title: 'IMAP mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/imap/' },
    {
      title: 'Liftoff! Three new space weather spacecraft soar into Florida sky',
      publisher: 'NASA',
      url: 'https://science.nasa.gov/blogs/imap/2025/09/24/liftoff-three-new-space-weather-spacecraft-soar-into-florida-sky/',
    },
    {
      title: 'NASA’s IMAP mission reaches its destination',
      publisher: 'NASA',
      url: 'https://science.nasa.gov/blogs/imap/2026/01/12/nasas-imap-mission-reaches-its-destination/',
    },
  ],
}
