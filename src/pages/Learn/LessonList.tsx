import { Link } from 'react-router-dom'
import type { Lesson } from '@/types/content'
import { LessonMeta } from './LessonMeta'

type Props = { lessons: Lesson[]; order: Map<string, number>; completed: string[] }

export function LessonList({ lessons, order, completed }: Props) {
  return (
    <ol className="grid gap-4 md:grid-cols-2">
      {lessons.map((lesson) => {
        const done = completed.includes(lesson.id)
        return (
          <li key={lesson.id}>
            <Link
              to={`/learn/${lesson.id}`}
              className="group flex h-full flex-col rounded-card border border-line bg-card p-6 transition-colors hover:border-ink/30"
            >
              <span className="text-sm font-medium text-muted">Lesson {order.get(lesson.id)}</span>
              <h3 className="mt-1 text-xl font-semibold group-hover:text-accent-strong">{lesson.title}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{lesson.summary}</p>
              <div className="mt-4">
                <LessonMeta lesson={lesson} done={done} />
              </div>
            </Link>
          </li>
        )
      })}
    </ol>
  )
}
