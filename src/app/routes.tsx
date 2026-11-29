import { lazy } from 'react'
import type { RouteObject } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'

// Every page is lazy-loaded so Three.js etc. only download where needed.
const HomePage = lazy(() => import('@/pages/Home/HomePage'))
const ExplorerPage = lazy(() => import('@/pages/Explorer/ExplorerPage'))
const MissionsPage = lazy(() => import('@/pages/Missions/MissionsPage'))
const MissionDetailPage = lazy(() => import('@/pages/Missions/MissionDetailPage'))
const LearnPage = lazy(() => import('@/pages/Learn/LearnPage'))
const LessonPage = lazy(() => import('@/pages/Learn/LessonPage'))
const ActivitiesPage = lazy(() => import('@/pages/Activities/ActivitiesPage'))
const AboutPage = lazy(() => import('@/pages/About/AboutPage'))
const NotFoundPage = lazy(() => import('@/pages/NotFound/NotFoundPage'))

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'explore', element: <ExplorerPage /> },
      { path: 'explore/:pointId', element: <ExplorerPage /> },
      { path: 'missions', element: <MissionsPage /> },
      { path: 'missions/:missionId', element: <MissionDetailPage /> },
      { path: 'learn', element: <LearnPage /> },
      { path: 'learn/:lessonId', element: <LessonPage /> },
      { path: 'activities', element: <ActivitiesPage /> },
      { path: 'about', element: <AboutPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
