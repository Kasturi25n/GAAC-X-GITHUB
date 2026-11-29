import type { LagrangePoint } from '@/types/content'
import { esaWhatAre, nasaWhatIs } from './references'

export const l3: LagrangePoint = {
  id: 'L3',
  name: 'Sun–Earth L3',
  tagline: 'Hidden forever behind the Sun',
  summary:
    'L3 lies on the Sun–Earth line on the opposite side of the Sun, slightly farther from the Sun than Earth. It is permanently hidden from Earth behind the Sun.',
  details: [
    'At L3 the Sun and Earth pull in the same direction. That extra tug from Earth lets an object just outside Earth’s orbit circle the Sun in exactly one year.',
    'Because Earth is so distant and its pull so weak there, the balance at L3 is very delicate.',
  ],
  position: {
    description: 'On the far side of the Sun, directly opposite Earth.',
    distanceFromEarthKm: 299_000_000,
    distanceNote: 'About 2 AU from Earth (twice the Sun–Earth distance), and about 1 AU from the Sun.',
  },
  stability: {
    classification: 'unstable',
    explanation:
      'L3 is a saddle point. Pulls from the other planets easily disturb anything near it, so an object would not stay long without correction.',
  },
  significance:
    'Mostly of theoretical and educational interest. No spacecraft has been sent there, and NASA notes it is unlikely to find a use for it.',
  advantages: ['In principle, a view of the side of the Sun facing away from Earth.'],
  limitations: [
    'The Sun blocks any direct line of sight or radio link with Earth.',
    'Very far away and unstable, making it costly to reach and to stay.',
  ],
  missionIds: [],
  references: [nasaWhatIs, esaWhatAre],
}
