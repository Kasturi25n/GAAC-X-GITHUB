import { Link } from 'react-router-dom'
import { NAV_LINKS, SITE } from '@/constants/site'
import { Container } from '@/components/ui'
import { LogoMark } from './Logo'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-card">
      <Container className="grid gap-10 py-12 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <LogoMark />
            <span className="font-display text-lg font-semibold">{SITE.name}</span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            An open-source educational project from the {SITE.initiative} initiative, a student collaboration between
            GITAM Aero Astro and the GitHub community.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Explore</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {NAV_LINKS.slice(1).map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-ink">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Open source</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><a className="hover:text-ink" href={SITE.repoUrl} target="_blank" rel="noreferrer">GitHub repository</a></li>
            <li><a className="hover:text-ink" href={`${SITE.repoUrl}/blob/main/CONTRIBUTING.md`} target="_blank" rel="noreferrer">Contributing guide</a></li>
            <li><a className="hover:text-ink" href={`${SITE.repoUrl}/blob/main/LICENSE`} target="_blank" rel="noreferrer">MIT License</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold">Sources</h2>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li><a className="hover:text-ink" href="https://science.nasa.gov/resource/what-is-a-lagrange-point/" target="_blank" rel="noreferrer">NASA: What is a Lagrange point?</a></li>
            <li><a className="hover:text-ink" href="https://www.esa.int/Science_Exploration/Space_Science/Lagrange_points" target="_blank" rel="noreferrer">ESA: Lagrange points</a></li>
            <li><a className="hover:text-ink" href={`${SITE.repoUrl}/blob/main/docs/SCIENTIFIC_REFERENCES.md`} target="_blank" rel="noreferrer">All references</a></li>
          </ul>
        </div>
      </Container>
      <Container className="border-t border-line py-5 text-xs text-muted">
        Diagrams are conceptual and not to scale unless stated. Mission images are credited to their owners.
      </Container>
    </footer>
  )
}
