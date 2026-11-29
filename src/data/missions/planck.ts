import type { Mission } from '@/types/content'

export const planck: Mission = {
  id: 'planck',
  name: 'Planck',
  agencies: ['ESA'],
  type: 'cosmology',
  pointIds: ['L2'],
  orbit: 'Lissajous orbit around Sun–Earth L2 (until end of mission)',
  launchDate: '2009-05-14',
  status: 'completed',
  statusNote: 'Science operations ended 3 October 2013; the final command was sent on 23 October 2013.',
  summary:
    'ESA’s mission that mapped the cosmic microwave background — the oldest light in the Universe — with unprecedented precision.',
  description: [
    'Planck measured tiny temperature and polarisation differences in the cosmic microwave background, the afterglow of the hot early Universe.',
    'Its detectors had to be cooled to a fraction of a degree above absolute zero. From L2, with the Sun, Earth and Moon always behind it, Planck could stay cold and scan the whole sky.',
    'Planck launched on the same Ariane 5 as the Herschel space observatory. At the end of the mission it was moved away from L2 and its transmitter switched off so it could not interfere with future missions.',
  ],
  highlights: [
    'Its 2018 final data release supported the standard model of cosmology to high precision.',
    'Suggested the first stars formed later than previously thought.',
    'Its science team won the 2018 Gruber Cosmology Prize.',
  ],
  website: 'https://www.cosmos.esa.int/web/planck',
  references: [
    { title: 'Planck mission page', publisher: 'NASA', url: 'https://science.nasa.gov/mission/planck/' },
    { title: 'Planck', publisher: 'ESA', url: 'https://sci.esa.int/web/planck' },
    {
      title: 'Last command sent to ESA’s Planck space telescope',
      publisher: 'ESA',
      url: 'https://www.esa.int/Newsroom/Press_Releases/Last_command_sent_to_ESA_s_Planck_space_telescope',
    },
    {
      title: 'Herschel and Planck flight dynamics',
      publisher: 'ESA',
      url: 'https://www.esa.int/Enabling_Support/Operations/Herschel_and_Planck_flight_dynamics_It_really_is_rocket_science',
    },
  ],
}
