import type { Mission } from '@/types/content'

export const roman: Mission = {
  id: 'roman',
  name: 'Nancy Grace Roman Space Telescope',
  shortName: 'Roman',
  agencies: ['NASA'],
  type: 'space-telescope',
  pointIds: ['L2'],
  orbit: 'Quasi-halo orbit around Sun–Earth L2',
  launchDate: '2026-08-30',
  status: 'active',
  statusNote: 'Launched 30 August 2026 on a three-month journey to L2; in commissioning as of November 2026.',
  summary:
    'A wide-field infrared telescope with a Hubble-sized mirror, built to study dark energy and take a census of exoplanets.',
  description: [
    'Roman’s 2.4-metre primary mirror is the same size as Hubble’s, but its field of view is at least 100 times larger, so it can survey huge areas of sky quickly.',
    'It will measure light from vast numbers of galaxies to test how dark energy has shaped the Universe, and use microlensing to find planets across the Milky Way.',
    'Its Coronagraph Instrument is a technology demonstration for blocking starlight to image planets and dusty discs around nearby stars directly.',
  ],
  highlights: [
    'Launched on a SpaceX Falcon Heavy from Kennedy Space Center.',
    'Two instruments: the Wide Field Instrument and the Coronagraph Instrument.',
    'Shares the L2 region with Webb.',
  ],
  website: 'https://science.nasa.gov/mission/roman-space-telescope/',
  image: {
    src: '/images/missions/roman.webp',
    alt: 'Illustration of the Roman Space Telescope against a purple field of galaxies.',
    credit: 'NASA',
    license: 'Public domain (NASA media guidelines)',
    sourceUrl: 'https://science.nasa.gov/mission/roman-space-telescope/',
  },
  references: [
    {
      title: 'Nancy Grace Roman Space Telescope',
      publisher: 'NASA',
      url: 'https://science.nasa.gov/mission/roman-space-telescope/',
    },
    {
      title: 'Roman launch blog',
      publisher: 'NASA',
      url: 'https://science.nasa.gov/mission/roman-space-telescope/roman-launch/',
    },
    {
      title: 'Roman frequently asked questions',
      publisher: 'NASA',
      url: 'https://science.nasa.gov/mission/roman-space-telescope/frequently-asked-questions/',
    },
  ],
}
