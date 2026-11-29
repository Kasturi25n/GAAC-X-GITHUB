import { Container, PageHeader, SectionHeading } from '@/components/ui'
import { SITE } from '@/constants/site'
import { lessonGroups, lessons } from '@/data/learning'
import { countCompleted, firstIncomplete } from '@/features/learning/lessonProgress'
import { useProgress } from '@/features/progress/useProgress'
import { LessonList } from './LessonList'
import { ProgressPanel } from './ProgressPanel'

const order = new Map(lessons.map((l, i) => [l.id, i + 1]))
const byId = new Map(lessons.map((l) => [l.id, l]))

export default function LearnPage() {
  const { completedLessons } = useProgress()

  return (
    <>
      <title>{`Learn · ${SITE.name}`}</title>
      <PageHeader eyebrow="Learn" title="Understand Lagrange points, one idea at a time">
        Short, illustrated lessons that start with gravity and build up to why telescopes like Webb work 1.5 million km from Earth. Read them in order, or jump to what interests you. Your progress is saved on this device.
      </PageHeader>
      <Container className="space-y-16 py-12 sm:py-16">
        <ProgressPanel done={countCompleted(lessons, completedLessons)} total={lessons.length} next={firstIncomplete(lessons, completedLessons)} />
        {lessonGroups.map((group, i) => (
          <section key={group.title} aria-labelledby={`learn-group-${i}`} className="space-y-6">
            <SectionHeading id={`learn-group-${i}`} title={group.title}>
              {group.description}
            </SectionHeading>
            <LessonList lessons={group.lessonIds.flatMap((id) => byId.get(id) ?? [])} order={order} completed={completedLessons} />
          </section>
        ))}
      </Container>
    </>
  )
}
