import type { LagrangePoint } from '@/types/content'
import { esaWhatAre, nasaWhatIs } from './references'

export const l1: LagrangePoint = {
  id: 'L1',
  name: 'Sun–Earth L1',
  tagline: 'An uninterrupted view of the Sun',
  summary:
    'L1 sits on the line between the Sun and Earth, about 1.5 million km sunward of Earth. A spacecraft there keeps pace with Earth and always has the Sun in view.',
  details: [
    'Anything orbiting closer to the Sun than Earth would normally go around faster than Earth does. At L1, Earth’s gravity pulls outward, partly cancelling the Sun’s pull, so an object there needs exactly one year to complete an orbit — the same as Earth.',
    'In the rotating frame that turns with Earth, this balance of the two gravitational pulls and the centrifugal effect makes L1 appear stationary.',
  ],
  position: {
    description: 'Between the Sun and Earth, on the line joining them.',
    distanceFromEarthKm: 1_500_000,
    distanceNote: 'About 1% of the Sun–Earth distance, or roughly four times farther than the Moon.',
  },
  stability: {
    classification: 'unstable',
    explanation:
      'L1 is a saddle point: a small nudge along the Sun–Earth line grows over time. Spacecraft fly halo or Lissajous orbits around L1 and fire thrusters regularly (station-keeping) to stay there.',
  },
  significance:
    'The best place to watch the Sun continuously and to sample the solar wind before it reaches Earth, which makes L1 the home of solar observatories and space-weather monitors.',
  advantages: [
    'The Sun is never blocked by Earth or the Moon.',
    'Solar wind passes the spacecraft up to about an hour before it reaches Earth, giving early warning of geomagnetic storms.',
    'Looking back, a spacecraft sees the fully sunlit side of Earth.',
  ],
  limitations: [
    'Unstable: without regular station-keeping a spacecraft drifts away.',
    'The Sun sits directly behind the spacecraft as seen from Earth, so orbits must avoid crossing the solar disc, where radio noise would swamp communications.',
  ],
  missionIds: ['soho', 'ace', 'dscovr', 'lisa-pathfinder', 'aditya-l1', 'imap', 'swfo-l1'],
  references: [nasaWhatIs, esaWhatAre],
}
