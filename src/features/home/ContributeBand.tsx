import { ButtonLink, Container, GithubIcon } from '@/components/ui'
import { buttonClasses } from '@/components/ui/Button'
import { SITE } from '@/constants/site'

export function ContributeBand() {
  return (
    <section aria-labelledby="contribute-heading" className="bg-sage">
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-2xl">
          <h2 id="contribute-heading" className="text-3xl font-semibold sm:text-4xl 2xl:text-5xl">Built in the open</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/80">
            {SITE.name} is an open-source project of the {SITE.initiative} initiative. Students in aerospace, astronomy,
            software and design improve it together: content, visualisations, accessibility and code.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/about" size="lg">How to contribute</ButtonLink>
          <a href={SITE.repoUrl} target="_blank" rel="noreferrer" className={buttonClasses('secondary', 'lg')}>
            <GithubIcon />
            View on GitHub
            <span className="sr-only">(opens in new tab)</span>
          </a>
        </div>
      </Container>
    </section>
  )
}
