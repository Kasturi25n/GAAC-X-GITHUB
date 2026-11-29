import { ButtonLink, Container } from '@/components/ui'
import { OrbitFigure } from './OrbitFigure'

export function HomeHero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line">
      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16 lg:py-24 2xl:py-32">
        <div>
          <h1 id="hero-heading" className="text-[clamp(2.75rem,6.4vw,7.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
            <span className="block">Five points.</span>
            <span className="block text-ink/75">A universe of possibilities.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
            Around every pair of orbiting bodies there are five places where gravity and orbital motion balance. A spacecraft
            placed there keeps pace with Earth as it circles the Sun. That is why some of our most important telescopes and
            solar observatories are parked at them.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink to="/explore" size="lg">Explore Lagrange points</ButtonLink>
            <ButtonLink to="/missions" size="lg" variant="secondary">Discover missions</ButtonLink>
          </div>
        </div>
        <OrbitFigure />
      </Container>
    </section>
  )
}
