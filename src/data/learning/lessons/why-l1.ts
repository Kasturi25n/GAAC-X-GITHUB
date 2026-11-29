import type { Lesson } from '@/types/content'
import { refs } from '../refs'

export const whyL1: Lesson = {
  id: 'why-l1',
  title: 'Why go to L1?',
  summary: 'An uninterrupted view of the Sun, and an early-warning post for space weather heading toward Earth.',
  level: 'beginner',
  minutes: 3,
  diagram: 'l1-early-warning',
  sections: [
    {
      heading: 'The Sun, all day, every day',
      body: [
        'From a low orbit around Earth, the Sun disappears behind our planet every orbit. From L1, about 1.5 million km toward the Sun, nothing ever gets in the way. A spacecraft there can watch the Sun continuously, without eclipses. That is why solar observatories such as ESA and NASA’s SOHO and India’s Aditya-L1 work there.',
      ],
    },
    {
      heading: 'An early-warning station',
      body: [
        'The Sun constantly blows out a stream of charged particles called the solar wind, and sometimes it hurls huge clouds of material called coronal mass ejections. When these hit Earth’s magnetic field they can cause geomagnetic storms, which can disrupt satellites, radio communications and power grids.',
        'Spacecraft at L1 sit upstream, in the path of the solar wind. They measure it before it reaches Earth, typically about an hour ahead. NOAA says its DSCOVR spacecraft gives 15 to 60 minutes of warning before a coronal mass ejection arrives. That is short, but enough for operators to prepare, and NOAA’s Space Weather Prediction Center uses this real-time L1 data in its forecasts.',
      ],
      advanced: [
        'The warning time depends on how fast the material is moving. Covering 1.5 million km at a typical solar wind speed of about 400 km/s takes roughly an hour; a fast coronal mass ejection at 1,500 km/s covers the same distance in under 20 minutes. Hence a range rather than a single number.',
      ],
    },
    {
      heading: 'Who is (or was) there',
      body: [
        'SOHO (ESA and NASA) has studied the Sun from a halo orbit around L1 since the 1990s. NASA’s ACE, launched in 1997, samples the particles streaming past. NOAA and NASA’s DSCOVR measures the solar wind for space-weather forecasts. ISRO’s Aditya-L1, India’s first space-based solar mission, entered its halo orbit around L1 on 6 January 2024.',
      ],
    },
  ],
  references: [refs.esaWhatAreLagrange, refs.sohoOrbit, refs.nasaAce, refs.noaaDscovr, refs.swpcSolarWind, refs.isroAditya, refs.nasaBasicsOrbits],
}
