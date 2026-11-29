import { Suspense, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

export function PageLoading() {
  return (
    <div role="status" className="flex min-h-[50vh] items-center justify-center text-muted">
      Loading…
    </div>
  )
}

export function Layout() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(pathname)
  useEffect(() => {
    // Switching points inside the Explorer changes the URL but shouldn't jump the page.
    const withinExplorer = prevPath.current.startsWith('/explore') && pathname.startsWith('/explore')
    prevPath.current = pathname
    if (!hash && !withinExplorer) window.scrollTo(0, 0)
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main" className="flex-1">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
