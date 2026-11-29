import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { NAV_LINKS, SITE } from '@/constants/site'
import { cn } from '@/utils/cn'
import { Container, GithubIcon } from '@/components/ui'
import { Logo } from './Logo'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  cn(
    'rounded-md px-3 py-2 text-sm font-medium transition-colors',
    isActive ? 'text-ink bg-ink/5' : 'text-muted hover:text-ink',
  )

export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <a
            href={SITE.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="ml-2 rounded-md p-2 text-muted hover:text-ink"
            aria-label="GitHub repository (opens in new tab)"
          >
            <GithubIcon />
          </a>
        </nav>
        <button
          type="button"
          className="rounded-md p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-line bg-paper md:hidden">
          <Container className="flex flex-col py-3">
            {NAV_LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={(s) => cn(linkClass(s), 'py-3 text-base')}>
                {l.label}
              </NavLink>
            ))}
            <a href={SITE.repoUrl} target="_blank" rel="noreferrer" className="px-3 py-3 text-base text-muted">
              GitHub repository
            </a>
          </Container>
        </nav>
      )}
    </header>
  )
}
