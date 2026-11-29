import { ArrowLeft, ArrowRight, Check, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Button, ButtonLink, Container, PageHeader } from '@/components/ui'
import { SITE } from '@/constants/site'
import { getLesson, lessonRelatedPoints, lessons } from '@/data/learning'
import { LessonDiagramFigure } from '@/features/learning/diagrams/LessonDiagramFigure'
import { lessonNeighbors } from '@/features/learning/lessonProgress'
import { progressStore } from '@/features/progress/progressStore'
import { useProgress } from '@/features/progress/useProgress'
import type { Lesson } from '@/types/content'
import { LessonMeta } from './LessonMeta'

export default function LessonPage() {
  const { lessonId = '' } = useParams()
  const lesson = getLesson(lessonId)
  return lesson ? <LessonView key={lesson.id} lesson={lesson} /> : <LessonNotFound />
}

function LessonNotFound() {
  return (
    <>
      <PageHeader eyebrow="Learn" title="We couldn’t find that lesson.">
        It may have been renamed or removed. All lessons are listed on the Learn page.
      </PageHeader>
      <Container className="py-10">
        <ButtonLink to="/learn">Browse all lessons</ButtonLink>
      </Container>
    </>
  )
}

function LessonView({ lesson }: { lesson: Lesson }) {
  const { completedLessons } = useProgress()
  const done = completedLessons.includes(lesson.id)
  const { prev, next } = lessonNeighbors(lessons, lesson.id)
  const index = lessons.indexOf(lesson) + 1
  const points = lessonRelatedPoints[lesson.id] ?? []

  return (
    <>
      <title>{`${lesson.title} · ${SITE.name}`}</title>
      <PageHeader eyebrow={`Lesson ${index} of ${lessons.length}`} title={lesson.title}>
        <p>{lesson.summary}</p>
        <div className="mt-5">
          <LessonMeta lesson={lesson} done={done} />
        </div>
      </PageHeader>

      <Container className="py-12 sm:py-16">
        <article className="mx-auto max-w-3xl">
          {lesson.diagram && (
            <div className="mb-12">
              <LessonDiagramFigure diagramKey={lesson.diagram} />
            </div>
          )}

          <div className="max-w-[65ch] space-y-12">
            {lesson.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold sm:text-3xl">{section.heading}</h2>
                <div className="mt-4 space-y-4 text-lg leading-relaxed">
                  {section.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                {section.advanced && (
                  <details className="mt-6 rounded-card border border-line bg-card p-5">
                    <summary className="cursor-pointer font-display text-lg font-semibold">Go deeper</summary>
                    <div className="mt-3 space-y-3 leading-relaxed text-muted">
                      {section.advanced.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </details>
                )}
              </section>
            ))}

            {points.length > 0 && (
              <section aria-labelledby="explore-heading" className="border-t border-line pt-8">
                <h2 id="explore-heading" className="text-xl font-semibold">See it in the Explorer</h2>
                <div className="mt-4 flex flex-wrap gap-3">
                  {points.map((id) => (
                    <ButtonLink key={id} to={`/explore/${id}`} variant="secondary">
                      Explore {id}
                    </ButtonLink>
                  ))}
                </div>
              </section>
            )}

            <section aria-labelledby="complete-heading" className="rounded-card border border-line bg-card p-6">
              <h2 id="complete-heading" className="text-xl font-semibold">{done ? 'Lesson completed' : 'Finished reading?'}</h2>
              <p className="mt-2 text-muted">{done ? 'This lesson counts toward your progress on the Learn page.' : 'Mark this lesson complete to track your progress.'}</p>
              <Button className="mt-4" variant={done ? 'secondary' : 'primary'} onClick={() => progressStore.setLessonComplete(lesson.id, !done)}>
                {done ? 'Mark as not complete' : (<><Check className="h-4 w-4" aria-hidden />Mark as complete</>)}
              </Button>
            </section>

            <section aria-labelledby="refs-heading">
              <h2 id="refs-heading" className="text-xl font-semibold">References</h2>
              <ol className="mt-4 list-decimal space-y-2 pl-5 text-muted">
                {lesson.references.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-line underline-offset-4 hover:decoration-accent">
                      {r.title}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                    <ExternalLink className="ml-1 inline h-3.5 w-3.5" aria-hidden />
                    <span>, {r.publisher}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <nav aria-label="Lesson navigation" className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
            {prev ? (
              <Link to={`/learn/${prev.id}`} className="rounded-card border border-line bg-card p-5 hover:border-ink/30">
                <span className="flex items-center gap-1 text-sm text-muted"><ArrowLeft className="h-4 w-4" aria-hidden />Previous lesson</span>
                <span className="mt-1 block font-display text-lg font-semibold">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/learn/${next.id}`} className="rounded-card border border-line bg-card p-5 text-right hover:border-ink/30">
                <span className="flex items-center justify-end gap-1 text-sm text-muted">Next lesson<ArrowRight className="h-4 w-4" aria-hidden /></span>
                <span className="mt-1 block font-display text-lg font-semibold">{next.title}</span>
              </Link>
            ) : (
              <Link to="/learn" className="rounded-card border border-line bg-card p-5 text-right hover:border-ink/30">
                <span className="block text-sm text-muted">All done here</span>
                <span className="mt-1 block font-display text-lg font-semibold">Back to all lessons</span>
              </Link>
            )}
          </nav>
        </article>
      </Container>
    </>
  )
}
