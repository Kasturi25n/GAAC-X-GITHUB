import type { Mission } from '@/types/content'

export const ace: Mission = {
  id: 'ace',
  name: 'Advanced Composition Explorer',
  shortName: 'ACE',
  agencies: ['NASA'],
  type: 'space-weather',
  pointIds: ['L1'],
  orbit: 'Lissajous orbit around Sun–Earth L1, about 1.4 million km from Earth',
  launchDate: '1997-08-25',
  status: 'active',
  statusNote: 'Planned for five years; still operating nearly three decades after launch.',
  summary:
    'A NASA explorer that samples particles from the Sun, the galaxy and interstellar space, and gives forecasters early warning of incoming solar storms.',
  description: [
    'ACE measures the make-up of the charged particles that stream past it — from the solar wind, from interplanetary space and from beyond the Solar System — to learn what the Sun and the galaxy are made of.',
    'Because L1 lies upstream of Earth in the solar wind, ACE sees gusts and magnetic disturbances before they arrive. Its real-time data feed is used for geomagnetic storm warnings.',
    'It became operational in January 1998 and has far outlived its five-year design life.',
  ],
  highlights: [
    'Carries nine instruments; all but one are still returning data.',
    'Provides near-real-time solar wind data to space weather forecasters.',
    'Took over as NOAA’s primary real-time solar wind source in 2025 while DSCOVR was offline.',
  ],
  website: 'https://science.nasa.gov/mission/ace/',
  image: {
    src: '/images/missions/ace.webp',
    alt: 'Illustration of the ACE spacecraft with four solar panels, between the Sun and Earth.',
    credit: 'NASA',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/ace/',
  },
  references: [
    { title: 'ACE mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/ace/' },
    {
      title: 'DSCOVR processor reset notice (July 2025)',
      publisher: 'NOAA',
      url: 'https://ospo.noaa.gov/data/messages/2025/07/MSG_20250716_1707.html',
    },
  ],
}
