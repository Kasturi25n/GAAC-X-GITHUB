import type { LagrangePoint } from '@/types/content'
import { esaWhatAre, nasaWhatIs } from './references'

export const l5: LagrangePoint = {
  id: 'L5',
  name: 'Sun–Earth L5',
  tagline: 'A side view of the Sun, trailing Earth',
  summary:
    'L5 sits on Earth’s orbit, 60° behind Earth — the mirror image of L4. Like L4, it is stable, and it offers a side-on view of space weather heading towards Earth.',
  details: [
    'L5 is the trailing corner of the second equilateral triangle formed with the Sun and Earth. The combined pull of the two bodies points towards their centre of mass, letting an object there orbit in step with Earth.',
    'In the rotating frame, the Coriolis effect turns small drifts into loops around the point, so nearby objects linger.',
  ],
  position: {
    description: 'On Earth’s orbit, 60° behind Earth.',
    distanceFromEarthKm: 149_600_000,
    distanceNote: 'About 1 AU from both Earth and the Sun (the corners of an equilateral triangle).',
  },
  stability: {
    classification: 'stable',
    explanation:
      'Stable for the same reason as L4: the Sun is far more than 25 times as massive as Earth. Objects librate around L5 in tadpole or horseshoe paths instead of escaping.',
  },
  significance:
    'From L5 a spacecraft can watch the Sun and the Sun–Earth line from the side, and see solar active regions days before they rotate into view from Earth. ESA’s planned Vigil space-weather mission is designed to operate there.',
  advantages: [
    'Little or no station-keeping needed.',
    'Side view of coronal mass ejections helps judge their speed, direction and whether they will hit Earth.',
    'Early view of the part of the Sun’s surface that will soon face Earth.',
  ],
  limitations: [
    'About 150 million km away, so data links are weaker and slower than from L1.',
    'Reaching L5 takes years of cruise or a lot of propellant.',
  ],
  missionIds: ['vigil'],
  references: [
    nasaWhatIs,
    esaWhatAre,
    { title: 'Vigil mission overview', publisher: 'ESA', url: 'https://www.esa.int/Space_Safety/Vigil/Vigil_mission_overview' },
  ],
}
