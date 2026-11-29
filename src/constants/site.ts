export const SITE = {
  name: 'Lagrange Point Explorer',
  initiative: 'OpenOrbit',
  tagline: 'Explore the invisible balance points of space.',
  repoUrl: 'https://github.com/g-aeroastro-c/GAAC-X-GITHUB',
} as const

export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/explore', label: 'Explore' },
  { to: '/missions', label: 'Missions' },
  { to: '/learn', label: 'Learn' },
  { to: '/activities', label: 'Activities' },
  { to: '/about', label: 'About' },
] as const
