import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routes } from '@/app/routes'
import '@/styles/index.css'

// Optional backend: progress sync only starts when Supabase is configured.
if (import.meta.env.VITE_SUPABASE_URL) void import('@/features/progress/sync/syncService').then((m) => m.initProgressSync())

const router = createBrowserRouter(routes)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
