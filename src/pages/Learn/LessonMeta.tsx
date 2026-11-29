import { CheckCircle2, Clock } from 'lucide-react'
import { Badge } from '@/components/ui'
import type { Lesson } from '@/types/content'

const levelLabel = { beginner: 'Beginner', intermediate: 'Intermediate' } as const

export function LessonMeta({ lesson, done }: { lesson: Lesson; done: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
      <Badge tone={lesson.level === 'beginner' ? 'sage' : 'sand'}>{levelLabel[lesson.level]}</Badge>
      <span className="inline-flex items-center gap-1.5">
        <Clock className="h-4 w-4" aria-hidden />
        {lesson.minutes} min read
      </span>
      {done && (
        <span className="inline-flex items-center gap-1.5 font-medium text-[#3a6a51]">
          <CheckCircle2 className="h-4 w-4" aria-hidden />
          Completed
        </span>
      )}
    </div>
  )
}
