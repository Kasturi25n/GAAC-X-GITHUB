import type { ReactNode } from 'react'
import { Container } from './Container'

/** Standard top-of-page header used by every inner page. */
export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return (
    <header className="border-b border-line">
      <Container className="py-12 sm:py-16">
        <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent-strong">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold sm:text-5xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{children}</div>}
      </Container>
    </header>
  )
}
