import type { Mission } from '@/types/content'

export const swfoL1: Mission = {
  id: 'swfo-l1',
  name: 'SOLAR-1 (formerly SWFO-L1)',
  shortName: 'SOLAR-1',
  agencies: ['NOAA', 'NASA'],
  type: 'space-weather',
  pointIds: ['L1'],
  orbit: 'Orbit around Sun–Earth L1, about 1.5 million km from Earth',
  launchDate: '2025-09-24',
  status: 'active',
  statusNote:
    'Reached L1 on 23 January 2026 and was renamed SOLAR-1. NOAA declared it operational in June 2026.',
  summary:
    'NOAA’s first satellite built purely for operational space weather monitoring, watching for solar storms from L1.',
  description: [
    'Space Weather Follow On–Lagrange 1 (SWFO-L1) was renamed SOLAR-1 when it reached its station at L1. It continues the job of older research spacecraft such as SOHO, ACE and DSCOVR, but as a dedicated operational forecasting tool.',
    'Its CCOR-2 coronagraph blocks the Sun’s disc to watch for coronal mass ejections, while in-situ sensors measure the solar wind and magnetic field before they reach Earth.',
    'It launched as a rideshare with NASA’s IMAP mission, with NASA’s Launch Services Program managing the launch.',
  ],
  highlights: [
    'Coronagraph imagery of CMEs is delivered to forecasters within about 30 minutes.',
    'Solar wind data are available within about five minutes.',
    'Its data are public in real time through NOAA’s Space Weather Prediction Center.',
  ],
  website: 'https://www.nesdis.noaa.gov/news/swfo-l1-renamed-solar-1-reaches-final-destination-one-million-miles-earth',
  references: [
    {
      title: 'SWFO-L1 renamed SOLAR-1, reaches final destination',
      publisher: 'NOAA NESDIS',
      url: 'https://www.nesdis.noaa.gov/news/swfo-l1-renamed-solar-1-reaches-final-destination-one-million-miles-earth',
    },
    {
      title: 'SWFO-L1 press kit',
      publisher: 'NOAA NESDIS',
      url: 'https://www.nesdis.noaa.gov/our-satellites/future-programs/swfo/swfo-l1-press-kit',
    },
    {
      title: 'SOLAR-1 now operational and data available',
      publisher: 'NOAA SWPC',
      url: 'https://www.spaceweather.gov/news/solar-1-now-operational-and-data-available',
    },
  ],
}
