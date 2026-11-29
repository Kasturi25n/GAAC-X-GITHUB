import type { ReactNode } from 'react'

export function SectionHeading({ eyebrow, title, children, id }: { eyebrow?: string; title: string; children?: ReactNode; id?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="text-sm font-medium uppercase tracking-[0.14em] text-accent-strong">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-3xl font-semibold sm:text-4xl">{title}</h2>
      {children && <div className="mt-3 text-lg leading-relaxed text-muted">{children}</div>}
    </div>
  )
}
