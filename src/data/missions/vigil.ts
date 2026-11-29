import type { Mission } from '@/types/content'

export const vigil: Mission = {
  id: 'vigil',
  name: 'Vigil',
  agencies: ['ESA'],
  type: 'space-weather',
  pointIds: ['L5'],
  orbit: 'Planned orbit around Sun–Earth L5',
  launchDate: null,
  status: 'planned',
  statusNote: 'In development; ESA plans a 2031 launch on Ariane 6.',
  summary:
    'ESA’s planned space weather mission that will watch the Sun from the side, at L5, to give earlier warning of solar storms.',
  description: [
    'From L1, spacecraft see solar storms coming head-on, which makes their speed and direction hard to judge. From L5, Vigil will see the Sun–Earth line from the side.',
    'It will also see the part of the Sun’s surface that is about to rotate into view from Earth, so forecasters get a preview of active regions days in advance.',
    'ESA plans for Vigil to be operational about 21 months after launch, with an expected five-year lifetime at L5.',
  ],
  highlights: [
    'Gives a side-on view of the Sun–Earth line that spacecraft at L1 cannot provide.',
    'Aims to forecast solar wind conditions up to five days ahead.',
    'Being built by Airbus Defence and Space UK under an ESA contract.',
  ],
  website: 'https://www.esa.int/Space_Safety/Vigil/Vigil_mission_overview',
  references: [
    { title: 'Vigil mission overview', publisher: 'ESA', url: 'https://www.esa.int/Space_Safety/Vigil/Vigil_mission_overview' },
    {
      title: 'Airbus to build ESA’s Vigil space weather forecasting mission',
      publisher: 'ESA',
      url: 'https://www.esa.int/Space_Safety/Vigil/Airbus_to_build_ESA_s_Vigil_space_weather_forecasting_mission',
    },
  ],
}
