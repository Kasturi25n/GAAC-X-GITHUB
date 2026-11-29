import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const limitations: Lesson = {
  id: 'limitations',
  title: 'Limitations and challenges',
  summary: 'Instability, fuel, distance, radiation and no repair calls: the trade-offs of working at a Lagrange point.',
  level: 'beginner',
  minutes: 3,
  sections: [
    {
      heading: 'A balance that does not last',
      body: [
        'L1, L2 and L3 are unstable. Left alone, a spacecraft drifts away within weeks to months. Every mission there needs regular station-keeping burns, and someone on the ground to plan them.',
      ],
    },
    {
      heading: 'Fuel sets the lifetime',
      body: [
        'Each correction uses a little propellant. When it runs out, the mission ends: for Webb, running out of fuel means it can no longer hold its orbit. Gaia’s science mission ended in 2025 when the cold gas it used to control its pointing ran out, and ESA then steered it away from L2 into a retirement orbit around the Sun.',
      ],
    },
    {
      heading: 'Far from home',
      body: [
        'L1 and L2 are about 1.5 million km away, roughly four times the distance to the Moon. Radio signals take around five seconds each way, and large dish antennas are needed to send and receive data.',
      ],
    },
    {
      heading: 'No repair calls',
      body: [
        'Astronauts visited and repaired the Hubble Space Telescope several times because it orbits close to Earth. Webb is beyond the reach of any crewed spacecraft operating or planned, so it had to work correctly the first time.',
      ],
    },
    {
      heading: 'A harsher radiation environment',
      body: [
        'Satellites in low Earth orbit are partly shielded by Earth’s magnetic field. Near L1 and L2, spacecraft get little of that protection and are more exposed to cosmic rays from beyond the Solar System and to bursts of particles from solar storms. High levels of particle radiation can disrupt electronics and slowly degrade materials such as solar cells and lenses.',
      ],
    },
    {
      heading: 'L3: hidden behind the Sun',
      body: [
        'L3 sits on the far side of the Sun, so it can never be seen from Earth, and a direct radio link would have to pass close to the Sun. It is also only weakly unstable, and other planets tug on it. No mission has used it so far.',
      ],
    },
  ],
  references: [refs.nasaWhatIsLagrange, refs.esaWebbFaq, refs.esaGaiaFarewell, refs.esaRadiation, refs.herschelRadiation, refs.esaWhatAreLagrange],
}
