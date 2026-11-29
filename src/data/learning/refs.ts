import type { Reference } from '@/types/content'

// Every URL here was opened and checked against the claims it supports (Nov 2026).
export const refs = {
  nasaWhatIsLagrange: {
    title: 'What is a Lagrange Point?',
    publisher: 'NASA Science',
    url: 'https://science.nasa.gov/resource/what-is-a-lagrange-point/',
  },
  esaWhatAreLagrange: {
    title: 'What are Lagrange points?',
    publisher: 'ESA',
    url: 'https://www.esa.int/articles/about-us/directorates/operations/what-are-lagrange-points',
  },
  esaL2: {
    title: 'L2, the second Lagrangian Point',
    publisher: 'ESA',
    url: 'https://www.esa.int/articles/about-us/directorates/science/l2-the-second-lagrangian-point',
  },
  nasaBasicsOrbits: {
    title: 'Basics of Space Flight, Chapter 5: Planetary Orbits',
    publisher: 'NASA Science',
    url: 'https://science.nasa.gov/learn/basics-of-space-flight/chapter5-1/',
  },
  nasaGravity: {
    title: 'What Is Gravity?',
    publisher: 'NASA Space Place',
    url: 'https://spaceplace.nasa.gov/what-is-gravity/en/',
  },
  nasaKepler: {
    title: 'Orbits and Kepler’s Laws',
    publisher: 'NASA Science',
    url: 'https://science.nasa.gov/resource/orbits-and-keplers-laws/',
  },
  wikiTwoBody: {
    title: 'Two-body problem',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Two-body_problem',
  },
  wikiThreeBody: {
    title: 'Three-body problem',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Three-body_problem',
  },
  wikiLagrangePoint: {
    title: 'Lagrange point',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Lagrange_point',
  },
  wikiLibration: {
    title: 'Libration',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Libration',
  },
  wikiHalo: {
    title: 'Halo orbit',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Halo_orbit',
  },
  wikiLissajous: {
    title: 'Lissajous orbit',
    publisher: 'Wikipedia',
    url: 'https://en.wikipedia.org/wiki/Lissajous_orbit',
  },
  ntrsIsee3: {
    title: 'The first libration-point satellite: Mission overview and flight history (Farquhar et al., 1979)',
    publisher: 'NASA Technical Reports Server',
    url: 'https://ntrs.nasa.gov/citations/19790063203',
  },
  nasaWebbOrbit: {
    title: 'Webb’s Orbit',
    publisher: 'NASA Science',
    url: 'https://science.nasa.gov/mission/webb/orbit/',
  },
  esaWebbFaq: {
    title: 'Webb Frequently Asked Questions',
    publisher: 'ESA/Webb',
    url: 'https://esawebb.org/about/faq/',
  },
  esaGaiaFarewell: {
    title: 'Farewell Gaia! Spacecraft operations come to an end',
    publisher: 'ESA',
    url: 'https://www.esa.int/articles/about-us/directorates/operations/farewell-gaia-spacecraft-operations-come-to-an-end',
  },
  esaEuclidL2: {
    title: 'Webb and Gaia welcome Euclid to L2',
    publisher: 'ESA',
    url: 'https://www.esa.int/media-collection-pro/webb-and-gaia-welcome-euclid-to-l2',
  },
  sohoOrbit: {
    title: 'SOHO’s Orbit: An Uninterrupted View of the Sun',
    publisher: 'ESA/NASA SOHO',
    url: 'https://soho.nascom.nasa.gov/about/orbit.html',
  },
  nasaAce: {
    title: 'ACE (Advanced Composition Explorer)',
    publisher: 'NASA Science',
    url: 'https://science.nasa.gov/mission/ace/',
  },
  noaaDscovr: {
    title: 'DSCOVR: Deep Space Climate Observatory',
    publisher: 'NOAA NESDIS',
    url: 'https://www.nesdis.noaa.gov/our-satellites/currently-flying/dscovr-deep-space-climate-observatory',
  },
  swpcSolarWind: {
    title: 'Real Time Solar Wind',
    publisher: 'NOAA Space Weather Prediction Center',
    url: 'https://www.spaceweather.gov/products/real-time-solar-wind',
  },
  isroAditya: {
    title: 'Aditya-L1',
    publisher: 'ISRO',
    url: 'https://www.isro.gov.in/Aditya_L1.html',
  },
  esaRadiation: {
    title: 'Newly-launched missions extend ESA’s radiation map of space',
    publisher: 'ESA',
    url: 'https://www.esa.int/articles/newly-launched-missions-extend-esa-s-radiation-map-of-space',
  },
  herschelRadiation: {
    title: 'Impacts of the radiation environment at L2 on bolometers onboard the Herschel Space Observatory (Horeau et al.)',
    publisher: 'arXiv',
    url: 'https://arxiv.org/abs/1207.5597',
  },
} satisfies Record<string, Reference>
