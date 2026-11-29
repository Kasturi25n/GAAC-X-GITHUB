import type { Mission } from '@/types/content'

export const euclid: Mission = {
  id: 'euclid',
  name: 'Euclid',
  agencies: ['ESA', 'NASA'],
  type: 'cosmology',
  pointIds: ['L2'],
  orbit: 'Large halo orbit around Sun–Earth L2',
  launchDate: '2023-07-01',
  status: 'active',
  summary:
    'An ESA survey telescope mapping billions of galaxies to investigate dark matter and dark energy.',
  description: [
    'Euclid is building a 3D map of the Universe by measuring the shapes and distances of galaxies out to about 10 billion years of look-back time.',
    'Tiny distortions in galaxy shapes reveal how invisible dark matter bends light, while the spread of galaxies over time traces the influence of dark energy on cosmic expansion.',
    'Euclid reached its orbit around L2 about a month after launch. Its halo orbit is very large, with controllers commanding a small correction roughly every four weeks.',
  ],
  highlights: [
    'Launched on a SpaceX Falcon 9 from Cape Canaveral.',
    'Designed to survey more than a third of the sky over six years.',
    'An ESA mission with important contributions from NASA.',
  ],
  website: 'https://www.cosmos.esa.int/web/euclid',
  image: {
    src: '/images/missions/euclid.webp',
    alt: 'Illustration of the gold-wrapped Euclid spacecraft against a starfield.',
    credit: 'ESA. Acknowledgement: Work performed by ATG under contract for ESA. CC BY-SA 3.0 IGO. Cropped and resized.',
    license: 'CC BY-SA 3.0 IGO',
    sourceUrl: 'https://www.esa.int/ESA_Multimedia/Images/2023/06/Euclid_spacecraft',
  },
  references: [
    { title: 'Euclid mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/euclid/' },
    {
      title: 'Euclid’s large halo around an indefinitely small point',
      publisher: 'ESA',
      url: 'https://www.esa.int/Enabling_Support/Operations/Euclid_s_large_halo_around_indefinitely_small_point',
    },
  ],
}
