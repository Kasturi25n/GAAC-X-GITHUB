import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const whyL2: Lesson = {
  id: 'why-l2',
  title: 'Why go to L2?',
  summary: 'Cold, steady and always in touch: why so many space telescopes work beyond Earth at L2.',
  level: 'beginner',
  minutes: 2,
  diagram: 'halo-orbit',
  sections: [
    {
      heading: 'Sun, Earth and Moon on one side',
      body: [
        'From L2, about 1.5 million km beyond Earth, the Sun, Earth and Moon all lie in roughly the same direction. That means a single sunshield can block the light and heat from all three at once, leaving the telescope in permanent cold shade. The James Webb Space Telescope’s tennis-court-sized sunshield depends on exactly this geometry.',
      ],
    },
    {
      heading: 'Steady temperatures',
      body: [
        'Infrared telescopes detect heat, so they must be very cold and very stable. Near L2, a spacecraft does not pass in and out of Earth’s shadow, and it is far from the heat Earth radiates. Its temperature stays steady, which keeps its view sharp.',
      ],
    },
    {
      heading: 'Always in contact',
      body: [
        'Because L2 keeps the same position relative to Earth, a spacecraft there stays within reach of ground antennas. Webb, for example, can stay in continuous contact through NASA’s Deep Space Network.',
      ],
    },
    {
      heading: 'A view of the deep sky',
      body: [
        'With the Sun, Earth and Moon behind it, a telescope at L2 has a wide, dark view of space. As Earth and L2 travel around the Sun over a year, that view sweeps across the whole sky.',
        'That is why L2 has become a busy neighbourhood for astronomy. Webb arrived in 2022. ESA’s Gaia measured nearly two billion stars from a Lissajous orbit around L2 between 2014 and 2025. ESA’s Euclid, which maps the dark Universe, arrived in July 2023.',
      ],
    },
  ],
  references: [refs.nasaWebbOrbit, refs.esaL2, refs.esaWebbFaq, refs.esaGaiaFarewell, refs.esaEuclidL2],
}
