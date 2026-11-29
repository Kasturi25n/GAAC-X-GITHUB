# Scientific references

Every reference URL that appears in the app's content (`src/data/**`), grouped by topic. In the app, each Lagrange point, mission and lesson shows its own reference list. This page collects them in one place.

> This list is generated from the code. When you add or change a reference in `src/data/`, update this file in the same pull request. Do not add sources here that the content does not use.

## Modelling assumptions

The explanations and visualisations are deliberately simplified. The app states this on the page ("Conceptual illustration — not to scale" and "What's simplified?").

- **Restricted three-body problem.** Only the Sun and Earth are modelled. The Moon and other planets are ignored, and the spacecraft's mass is negligible.
- **Circular orbit.** Earth's orbit is treated as a perfect circle (it is slightly elliptical).
- **Rotating frame.** The 2D diagram and the 3D "Rotating frame" view turn with Earth, so the points appear fixed.
- **Not to scale.** L1 and L2 are drawn 0.18 AU from Earth instead of the real ~0.01 AU (~1.5 million km). The Sun and Earth are hugely enlarged. L3, L4 and L5 are placed at their idealised angular positions (L4/L5 at ±60°). See `src/components/visualization/diagramGeometry.ts`.
- **Points, not orbits.** Each point is drawn as a dot. Real spacecraft fly large halo or Lissajous orbits around L1/L2, and Trojan asteroids loop around L4/L5.
- **Kinematic inertial view.** The 3D "Inertial view" rigidly rotates Earth and the points around the Sun (one year ≈ 24 seconds). It is an animation, not a gravity simulation.
- **Approximate values.** Distances and timescales (e.g. "about 1.5 million km", "about 23 days" for L1/L2 instability growth) are approximate figures taken from the cited sources.

Quiz questions (`src/data/quizzes/index.ts`) carry no URLs. A comment in that file notes they were checked against NASA's "What is a Lagrange Point?", NASA Webb orbit pages, ESA Vigil/Gaia pages and ISRO Aditya-L1 pages, all listed below.

## Lagrange points (general)

Used by all five point pages (`src/data/lagrange-points/references.ts`) and by several lessons.

- NASA: [What is a Lagrange Point?](https://science.nasa.gov/resource/what-is-a-lagrange-point/)
- ESA: [What are Lagrange points?](https://www.esa.int/Enabling_Support/Operations/What_are_Lagrange_points) (Explorer point pages)
- ESA: [What are Lagrange points?](https://www.esa.int/articles/about-us/directorates/operations/what-are-lagrange-points) (lessons, via `src/data/learning/refs.ts`)
- Wikipedia: [Lagrange point](https://en.wikipedia.org/wiki/Lagrange_point)

## Individual points

- **L2.** ESA: [L2, the second Lagrangian Point](https://www.esa.int/Science_Exploration/Space_Science/Herschel/L2_the_second_Lagrangian_Point) (point page) and [L2, the second Lagrangian Point](https://www.esa.int/articles/about-us/directorates/science/l2-the-second-lagrangian-point) (lessons)
- **L4 (Earth Trojans).** NASA JPL: [NASA's WISE Finds Earth's First Trojan Asteroid](https://www.jpl.nasa.gov/news/nasas-wise-finds-earths-first-trojan-asteroid/); NSF NOIRLab: [Data from NSF NOIRLab Show Earth Trojan Asteroid Is the Largest Found](https://noirlab.edu/public/news/noirlab2205/)
- **L5.** ESA: [Vigil mission overview](https://www.esa.int/Space_Safety/Vigil/Vigil_mission_overview)

## Lessons (`src/data/learning/refs.ts`)

### Gravity and orbits

- NASA Space Place: [What Is Gravity?](https://spaceplace.nasa.gov/what-is-gravity/en/)
- NASA Science: [Orbits and Kepler's Laws](https://science.nasa.gov/resource/orbits-and-keplers-laws/)
- NASA Science: [Basics of Space Flight, Chapter 5: Planetary Orbits](https://science.nasa.gov/learn/basics-of-space-flight/chapter5-1/)
- Wikipedia: [Two-body problem](https://en.wikipedia.org/wiki/Two-body_problem)
- Wikipedia: [Three-body problem](https://en.wikipedia.org/wiki/Three-body_problem)

### Libration points, stability and halo orbits

- Wikipedia: [Libration](https://en.wikipedia.org/wiki/Libration)
- Wikipedia: [Halo orbit](https://en.wikipedia.org/wiki/Halo_orbit)
- Wikipedia: [Lissajous orbit](https://en.wikipedia.org/wiki/Lissajous_orbit)
- NASA Technical Reports Server: [The first libration-point satellite: Mission overview and flight history (Farquhar et al., 1979)](https://ntrs.nasa.gov/citations/19790063203)
- NASA Science: [Webb's Orbit](https://science.nasa.gov/mission/webb/orbit/)
- ESA/Webb: [Webb Frequently Asked Questions](https://esawebb.org/about/faq/)

### Why L1 (solar observation and space weather)

- ESA/NASA SOHO: [SOHO's Orbit: An Uninterrupted View of the Sun](https://soho.nascom.nasa.gov/about/orbit.html)
- NASA Science: [ACE (Advanced Composition Explorer)](https://science.nasa.gov/mission/ace/)
- NOAA NESDIS: [DSCOVR: Deep Space Climate Observatory](https://www.nesdis.noaa.gov/our-satellites/currently-flying/dscovr-deep-space-climate-observatory)
- NOAA Space Weather Prediction Center: [Real Time Solar Wind](https://www.spaceweather.gov/products/real-time-solar-wind)
- ISRO: [Aditya-L1](https://www.isro.gov.in/Aditya_L1.html)

### Why L2 (observatories)

- ESA: [Farewell Gaia! Spacecraft operations come to an end](https://www.esa.int/articles/about-us/directorates/operations/farewell-gaia-spacecraft-operations-come-to-an-end)
- ESA: [Webb and Gaia welcome Euclid to L2](https://www.esa.int/media-collection-pro/webb-and-gaia-welcome-euclid-to-l2)

### Limitations (radiation environment)

- ESA: [Newly-launched missions extend ESA's radiation map of space](https://www.esa.int/articles/newly-launched-missions-extend-esa-s-radiation-map-of-space)
- arXiv: [Impacts of the radiation environment at L2 on bolometers onboard the Herschel Space Observatory (Horeau et al.)](https://arxiv.org/abs/1207.5597)

## Missions (`src/data/missions/*.ts`)

Each entry lists the mission's `website` field followed by its `references`.

### James Webb Space Telescope (L2)

- Website: <https://science.nasa.gov/mission/webb/>
- NASA: [James Webb Space Telescope](https://science.nasa.gov/mission/webb/)
- NASA: [Webb's orbit](https://science.nasa.gov/asset/webb/webbs-orbit/)
- ESA: [Webb has arrived at L2](https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_has_arrived_at_L2)

### Solar and Heliospheric Observatory (L1)

- Website: <https://soho.nascom.nasa.gov/>
- NASA: [SOHO mission page](https://science.nasa.gov/mission/soho/)
- ESA: [SOHO fact sheet](https://sci.esa.int/web/soho/-/47368-fact-sheet)

### Advanced Composition Explorer (L1)

- Website: <https://science.nasa.gov/mission/ace/>
- NASA: [ACE mission page](https://science.nasa.gov/mission/ace/)
- NOAA: [DSCOVR processor reset notice (July 2025)](https://ospo.noaa.gov/data/messages/2025/07/MSG_20250716_1707.html)

### Deep Space Climate Observatory (L1)

- Website: <https://www.nesdis.noaa.gov/our-satellites/currently-flying/dscovr-deep-space-climate-observatory>
- NASA: [DSCOVR mission page](https://science.nasa.gov/mission/dscovr/)
- NOAA NESDIS: [DSCOVR: Deep Space Climate Observatory](https://www.nesdis.noaa.gov/our-satellites/currently-flying/dscovr-deep-space-climate-observatory)
- NOAA: [DSCOVR processor reset notice (July 2025)](https://ospo.noaa.gov/data/messages/2025/07/MSG_20250716_1707.html)
- NASA: [EPIC daily Earth images](https://epic.gsfc.nasa.gov/)

### Gaia (L2)

- Website: <https://www.cosmos.esa.int/web/gaia>
- ESA: [Gaia factsheet](https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_factsheet)
- ESA: [Farewell Gaia! Spacecraft operations come to an end](https://www.esa.int/Enabling_Support/Operations/Farewell_Gaia!_Spacecraft_operations_come_to_an_end)
- ESA: [Spacecraft passivation](https://www.cosmos.esa.int/web/gaia/spacecraft-passivation)

### Euclid (L2)

- Website: <https://www.cosmos.esa.int/web/euclid>
- NASA: [Euclid mission page](https://science.nasa.gov/mission/euclid/)
- ESA: [Euclid’s large halo around an indefinitely small point](https://www.esa.int/Enabling_Support/Operations/Euclid_s_large_halo_around_indefinitely_small_point)

### Planck (L2)

- Website: <https://www.cosmos.esa.int/web/planck>
- NASA: [Planck mission page](https://science.nasa.gov/mission/planck/)
- ESA: [Planck](https://sci.esa.int/web/planck)
- ESA: [Last command sent to ESA’s Planck space telescope](https://www.esa.int/Newsroom/Press_Releases/Last_command_sent_to_ESA_s_Planck_space_telescope)
- ESA: [Herschel and Planck flight dynamics](https://www.esa.int/Enabling_Support/Operations/Herschel_and_Planck_flight_dynamics_It_really_is_rocket_science)

### Herschel Space Observatory (L2)

- Website: <https://www.cosmos.esa.int/web/herschel>
- ESA: [Herschel](https://sci.esa.int/web/herschel)
- ESA: [Herschel closes its eyes on the Universe](https://www.esa.int/Science_Exploration/Space_Science/Herschel/Herschel_closes_its_eyes_on_the_Universe)
- ESA: [Herschel ends operations as orbiting testbed](https://www.esa.int/Enabling_Support/Operations/Herschel_ends_operations_as_orbiting_testbed)

### Wilkinson Microwave Anisotropy Probe (L2)

- Website: <https://science.nasa.gov/mission/wmap/>
- NASA: [WMAP mission page](https://science.nasa.gov/mission/wmap/)
- NASA: [WMAP overview](https://science.nasa.gov/mission/wmap/wmap-overview/)

### LISA Pathfinder (L1)

- Website: <https://www.esa.int/Science_Exploration/Space_Science/LISA_Pathfinder_overview>
- ESA: [LISA Pathfinder overview](https://www.esa.int/Science_Exploration/Space_Science/LISA_Pathfinder_overview)
- ESA: [LISA Pathfinder factsheet](https://www.esa.int/Science_Exploration/Space_Science/LISA_Pathfinder_factsheet)
- NASA: [LISA Pathfinder](https://science.nasa.gov/mission/lisa-pathfinder/)

### Aditya-L1 (L1)

- Website: <https://www.isro.gov.in/Aditya_L1.html>
- ISRO: [Aditya-L1](https://www.isro.gov.in/Aditya_L1.html)
- ISRO: [Halo-orbit insertion of Aditya-L1](https://www.isro.gov.in/ISRO_EN/halo-orbit-insertion-adtya-l1.html)
- ISRO: [Aditya-L1 Mission: Completion of first halo orbit](https://www.isro.gov.in/ISRO_EN/Aditya_L1_Mission_Completion_of_First_Halo_Orbit.html)

### Interstellar Mapping and Acceleration Probe (L1)

- Website: <https://science.nasa.gov/mission/imap/>
- NASA: [IMAP mission page](https://science.nasa.gov/mission/imap/)
- NASA: [Liftoff! Three new space weather spacecraft soar into Florida sky](https://science.nasa.gov/blogs/imap/2025/09/24/liftoff-three-new-space-weather-spacecraft-soar-into-florida-sky/)
- NASA: [NASA’s IMAP mission reaches its destination](https://science.nasa.gov/blogs/imap/2026/01/12/nasas-imap-mission-reaches-its-destination/)

### SOLAR-1 (formerly SWFO-L1) (L1)

- Website: <https://www.nesdis.noaa.gov/news/swfo-l1-renamed-solar-1-reaches-final-destination-one-million-miles-earth>
- NOAA NESDIS: [SWFO-L1 renamed SOLAR-1, reaches final destination](https://www.nesdis.noaa.gov/news/swfo-l1-renamed-solar-1-reaches-final-destination-one-million-miles-earth)
- NOAA NESDIS: [SWFO-L1 press kit](https://www.nesdis.noaa.gov/our-satellites/future-programs/swfo/swfo-l1-press-kit)
- NOAA SWPC: [SOLAR-1 now operational and data available](https://www.spaceweather.gov/news/solar-1-now-operational-and-data-available)

### Nancy Grace Roman Space Telescope (L2)

- Website: <https://science.nasa.gov/mission/roman-space-telescope/>
- NASA: [Nancy Grace Roman Space Telescope](https://science.nasa.gov/mission/roman-space-telescope/)
- NASA: [Roman launch blog](https://science.nasa.gov/mission/roman-space-telescope/roman-launch/)
- NASA: [Roman frequently asked questions](https://science.nasa.gov/mission/roman-space-telescope/frequently-asked-questions/)

### PLATO (L2)

- Website: <https://sci.esa.int/web/plato>
- ESA: [Plato aces space-like tests](https://www.esa.int/Science_Exploration/Space_Science/Plato/Plato_aces_space-like_tests)
- ESA: [Planet hunter Plato to fly on Ariane 6](https://www.esa.int/Science_Exploration/Space_Science/Plato/Planet_hunter_Plato_to_fly_on_Ariane_6)

### Vigil (L5)

- Website: <https://www.esa.int/Space_Safety/Vigil/Vigil_mission_overview>
- ESA: [Vigil mission overview](https://www.esa.int/Space_Safety/Vigil/Vigil_mission_overview)
- ESA: [Airbus to build ESA’s Vigil space weather forecasting mission](https://www.esa.int/Space_Safety/Vigil/Airbus_to_build_ESA_s_Vigil_space_weather_forecasting_mission)

## Image sources

The source page, credit and licence for each mission image are listed in [assets/mission-images.md](assets/mission-images.md).
