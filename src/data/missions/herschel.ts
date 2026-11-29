import type { Mission } from '@/types/content'

export const herschel: Mission = {
  id: 'herschel',
  name: 'Herschel Space Observatory',
  shortName: 'Herschel',
  agencies: ['ESA'],
  type: 'space-telescope',
  pointIds: ['L2'],
  orbit: 'Large Lissajous orbit around Sun–Earth L2 (until end of mission)',
  launchDate: '2009-05-14',
  status: 'completed',
  statusNote: 'Liquid helium coolant ran out on 29 April 2013; the spacecraft was switched off on 17 June 2013.',
  summary:
    'An infrared observatory with a 3.5-metre mirror that studied how stars and galaxies form in cold, dusty clouds.',
  description: [
    'Herschel observed far-infrared and submillimetre light, which comes from cold gas and dust where new stars are born.',
    'It carried the largest single mirror flown on a space telescope at the time, 3.5 metres across. Its instruments were chilled with liquid helium, which limited the mission’s lifetime.',
    'Herschel shared its Ariane 5 launch with Planck. Both travelled to L2, where they could keep cold with the Sun, Earth and Moon on one side.',
  ],
  highlights: [
    'Made more than 35,000 scientific observations.',
    'Gathered over 25,000 hours of science data before its coolant ran out.',
    'Mapped star-forming clouds across the Milky Way in unprecedented detail.',
  ],
  website: 'https://www.cosmos.esa.int/web/herschel',
  references: [
    { title: 'Herschel', publisher: 'ESA', url: 'https://sci.esa.int/web/herschel' },
    {
      title: 'Herschel closes its eyes on the Universe',
      publisher: 'ESA',
      url: 'https://www.esa.int/Science_Exploration/Space_Science/Herschel/Herschel_closes_its_eyes_on_the_Universe',
    },
    {
      title: 'Herschel ends operations as orbiting testbed',
      publisher: 'ESA',
      url: 'https://www.esa.int/Enabling_Support/Operations/Herschel_ends_operations_as_orbiting_testbed',
    },
  ],
}
