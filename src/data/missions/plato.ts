import type { Mission } from '@/types/content'

export const plato: Mission = {
  id: 'plato',
  name: 'PLATO',
  shortName: 'PLATO',
  agencies: ['ESA'],
  type: 'space-telescope',
  pointIds: ['L2'],
  orbit: 'Planned halo orbit around Sun–Earth L2',
  launchDate: null,
  status: 'planned',
  statusNote: 'ESA targets launch on Ariane 6 in January 2027 (as of April 2026). Dates can still change.',
  summary:
    'PLAnetary Transits and Oscillations of stars: an ESA mission to find Earth-like planets around Sun-like stars.',
  description: [
    'PLATO will watch large numbers of bright stars for the tiny dips in brightness caused when a planet passes in front of its star.',
    'It will also measure starquakes — oscillations of the stars themselves — to work out their sizes and ages, and so the ages of their planets.',
    'From L2, PLATO can stare at the same patch of sky for long periods without Earth getting in the way.',
  ],
  highlights: [
    'Uses 26 cameras rather than a single large telescope.',
    'Focuses on rocky planets in orbits out to the habitable zone of Sun-like stars.',
    'Expected to be the first science mission launched on Ariane 6.',
  ],
  website: 'https://sci.esa.int/web/plato',
  image: {
    src: '/images/missions/plato.webp',
    alt: 'Artist’s impression of the PLATO spacecraft above Earth, beginning its journey to L2.',
    credit: 'ESA. Acknowledgement: ATG Europe. CC BY-SA 3.0 IGO. Cropped and resized.',
    license: 'CC BY-SA 3.0 IGO',
    sourceUrl: 'https://www.esa.int/ESA_Multimedia/Images/2026/04/Plato_begins_its_journey_towards_L2_artist_impression',
  },
  references: [
    {
      title: 'Plato aces space-like tests',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/Plato/Plato_aces_space-like_tests',
    },
    {
      title: 'Planet hunter Plato to fly on Ariane 6',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/Plato/Planet_hunter_Plato_to_fly_on_Ariane_6',
    },
  ],
}
