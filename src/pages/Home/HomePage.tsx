import { ActivitiesPreview, ContributeBand, FeaturedMissions, HomeHero, LearningPath, PointIndex } from '@/features/home'

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <PointIndex />
      <FeaturedMissions />
      <LearningPath />
      <ActivitiesPreview />
      <ContributeBand />
    </>
  )
}
