import { Link } from 'react-router-dom'

/** Code-drawn mark: Sun at centre, Earth on its orbit, L4/L5 at ±60°. */
export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="4.2" fill="var(--color-accent)" />
      <circle cx="28" cy="16" r="2.4" fill="currentColor" />
      <circle cx="10" cy="5.6" r="1.5" fill="currentColor" />
      <circle cx="10" cy="26.4" r="1.5" fill="currentColor" />
    </svg>
  )
}

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 text-ink" aria-label="Lagrange Point Explorer, home">
      <LogoMark />
      <span className="font-display text-lg font-semibold leading-none tracking-tight">
        Lagrange <span className="text-muted">Point Explorer</span>
      </span>
    </Link>
  )
}
