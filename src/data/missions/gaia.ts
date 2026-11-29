import type { Mission } from '@/types/content'

export const gaia: Mission = {
  id: 'gaia',
  name: 'Gaia',
  agencies: ['ESA'],
  type: 'astrometry',
  pointIds: ['L2'],
  orbit: 'Lissajous-type orbit around Sun–Earth L2 (until retirement)',
  launchDate: '2013-12-19',
  status: 'completed',
  statusNote:
    'Science observations ended 15 January 2025; the spacecraft was passivated and retired on 27 March 2025. Data processing and catalogue releases continue.',
  summary:
    'ESA’s star-mapper, which measured the positions, distances and motions of nearly two billion stars to build the most precise 3D map of the Milky Way.',
  description: [
    'Gaia was an astrometry mission: it measured exactly where stars are on the sky and how those positions shift over years, which reveals their distances and motions through the galaxy.',
    'L2 gave Gaia a stable, cold environment with the Sun, Earth and Moon all behind it, so it could scan the whole sky steadily for more than a decade.',
    'After running low on the cold gas used to steer it, Gaia was moved away from L2 into a retirement orbit around the Sun and switched off, so it could not interfere with other spacecraft there.',
  ],
  highlights: [
    'Made more than three trillion observations between July 2014 and January 2025.',
    'Can pin down the positions of faint stars to about 24 micro-arcseconds.',
    'Its data showed the Milky Way’s history of collisions with smaller galaxies.',
  ],
  website: 'https://www.cosmos.esa.int/web/gaia',
  image: {
    src: '/images/missions/gaia.webp',
    alt: 'Gaia’s all-sky map of the Milky Way, a bright band of stars across an oval sky.',
    credit: 'ESA/Gaia/DPAC; CC BY-SA 3.0 IGO. Acknowledgement: A. Moitinho. Cropped and resized.',
    license: 'CC BY-SA 3.0 IGO',
    sourceUrl: 'https://www.esa.int/ESA_Multimedia/Images/2020/12/The_colour_of_the_sky_from_Gaia_s_Early_Data_Release_3',
  },
  references: [
    {
      title: 'Gaia factsheet',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_factsheet',
    },
    {
      title: 'Farewell Gaia! Spacecraft operations come to an end',
      publisher: 'ESA',
      url: 'https://www.esa.int/Enabling_Support/Operations/Farewell_Gaia!_Spacecraft_operations_come_to_an_end',
    },
    { title: 'Spacecraft passivation', publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/gaia/spacecraft-passivation' },
  ],
}
