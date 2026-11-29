import type { Mission } from '@/types/content'

export const lisaPathfinder: Mission = {
  id: 'lisa-pathfinder',
  name: 'LISA Pathfinder',
  agencies: ['ESA', 'NASA'],
  type: 'technology-demonstration',
  pointIds: ['L1'],
  orbit: 'Orbit around Sun–Earth L1 (until end of mission)',
  launchDate: '2015-12-03',
  status: 'completed',
  statusNote: 'Operations ended 30 June 2017; the spacecraft was switched off on 18 July 2017.',
  summary:
    'A technology demonstrator that proved the ultra-precise measurements needed for a future space observatory of gravitational waves.',
  description: [
    'LISA Pathfinder was not a telescope in the usual sense. It tested whether two small test masses could float freely inside a spacecraft, shielded from every force except gravity.',
    'It tracked the distance between the masses with a laser to an accuracy of about 10 picometres — far smaller than an atom.',
    'Its success cleared the way for LISA, a planned ESA observatory that will detect gravitational waves in space. NASA contributed a thruster experiment to the mission.',
  ],
  highlights: [
    'Showed that free-fall in space can be controlled precisely enough for a gravitational-wave observatory.',
    'Operated from around L1, far from Earth’s disturbances.',
  ],
  website: 'https://www.esa.int/Science_Exploration/Space_Science/LISA_Pathfinder_overview',
  references: [
    {
      title: 'LISA Pathfinder overview',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/LISA_Pathfinder_overview',
    },
    {
      title: 'LISA Pathfinder factsheet',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/LISA_Pathfinder_factsheet',
    },
    { title: 'LISA Pathfinder', publisher: 'NASA', url: 'https://science.nasa.gov/mission/lisa-pathfinder/' },
  ],
}
