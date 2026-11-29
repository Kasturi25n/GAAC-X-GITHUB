import type { Mission } from '@/types/content'

export const adityaL1: Mission = {
  id: 'aditya-l1',
  name: 'Aditya-L1',
  agencies: ['ISRO'],
  type: 'solar-observatory',
  pointIds: ['L1'],
  orbit: 'Halo orbit around Sun–Earth L1, period about 178 days',
  launchDate: '2023-09-02',
  status: 'active',
  statusNote: 'Entered its halo orbit on 6 January 2024; designed for a five-year mission.',
  summary:
    'India’s first space-based solar observatory, studying the Sun’s upper atmosphere and the drivers of space weather from L1.',
  description: [
    'Aditya-L1 watches the Sun continuously from L1, where it is never blocked by Earth or the Moon.',
    'Four remote-sensing instruments image the Sun’s chromosphere and corona, including in ultraviolet and X-rays. Three in-situ instruments sample the particles and magnetic field flowing past the spacecraft.',
    'Together they help scientists study why the corona is so much hotter than the surface, and how flares and coronal mass ejections develop.',
  ],
  highlights: [
    'Launched on ISRO’s PSLV-C57 from Sriharikota.',
    'Carries seven science payloads.',
    'Completed its first full halo orbit around L1 in July 2024.',
  ],
  website: 'https://www.isro.gov.in/Aditya_L1.html',
  references: [
    { title: 'Aditya-L1', publisher: 'ISRO', url: 'https://www.isro.gov.in/Aditya_L1.html' },
    {
      title: 'Halo-orbit insertion of Aditya-L1',
      publisher: 'ISRO',
      url: 'https://www.isro.gov.in/ISRO_EN/halo-orbit-insertion-adtya-l1.html',
    },
    {
      title: 'Aditya-L1 Mission: Completion of first halo orbit',
      publisher: 'ISRO',
      url: 'https://www.isro.gov.in/ISRO_EN/Aditya_L1_Mission_Completion_of_First_Halo_Orbit.html',
    },
  ],
}
