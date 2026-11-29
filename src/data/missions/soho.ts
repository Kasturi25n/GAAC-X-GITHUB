import type { Mission } from '@/types/content'

export const soho: Mission = {
  id: 'soho',
  name: 'Solar and Heliospheric Observatory',
  shortName: 'SOHO',
  agencies: ['ESA', 'NASA'],
  type: 'solar-observatory',
  pointIds: ['L1'],
  orbit: 'Orbit around Sun–Earth L1 (ESA calls it a halo orbit; NASA an elliptical Lissajous orbit), about six months per loop',
  launchDate: '1995-12-02',
  status: 'active',
  statusNote:
    'Designed for two years; marked 30 years in space in December 2025. ESA had planned a move to a post-operations phase from 2026, and its exact operating status should be checked on the mission site.',
  summary:
    'A joint ESA–NASA observatory that has watched the Sun without interruption from L1 for three decades and became the most prolific comet discoverer in history.',
  description: [
    'From L1, SOHO has an unbroken view of the Sun: Earth and the Moon never pass in front of it, so it can observe solar activity continuously.',
    'Its instruments study the Sun from its deep interior, using vibrations at the surface, out through the hot corona and into the solar wind.',
    'Its LASCO coronagraph blocks the bright solar disc to reveal the faint outer atmosphere. That view has made SOHO a key tool for spotting coronal mass ejections heading for Earth, and for finding sungrazing comets.',
  ],
  highlights: [
    'Discovered more than 5,000 comets — over half of all known comets.',
    'Helped trace where the fast solar wind comes from.',
    'ESA led the mission; NASA provided the launch, flight operations support and three instruments.',
  ],
  website: 'https://soho.nascom.nasa.gov/',
  image: {
    src: '/images/missions/soho.webp',
    alt: 'Illustration of the SOHO spacecraft in front of the orange, active Sun.',
    credit: 'NASA (image as published on NASA’s SOHO mission page)',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/soho/',
  },
  references: [
    { title: 'SOHO mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/soho/' },
    { title: 'SOHO fact sheet', publisher: 'ESA', url: 'https://sci.esa.int/web/soho/-/47368-fact-sheet' },
  ],
}
