import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '@/components/ui'
import { cn } from '@/utils/cn'

type Props = { id: string; title: string; intro?: ReactNode; more?: { to: string; label: string }; className?: string; children: ReactNode }

/** Home-page section: heading on the left, optional "see all" link on the right, thin rule above. */
export function Section({ id, title, intro, more, className, children }: Props) {
  return (
    <section aria-labelledby={id} className={cn('py-16 sm:py-24', className)}>
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <h2 id={id} className="text-3xl font-semibold sm:text-4xl 2xl:text-5xl">{title}</h2>
            {intro && <p className="mt-3 text-lg leading-relaxed text-muted">{intro}</p>}
          </div>
          {more && (
            <Link to={more.to} className="shrink-0 font-medium text-accent-strong underline-offset-4 hover:underline">
              {more.label}
            </Link>
          )}
        </div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </Container>
    </section>
  )
}
