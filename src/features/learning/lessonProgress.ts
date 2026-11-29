import type { Lesson } from '@/types/content'

/** Only counts ids that are real lessons, so stale ids in storage don't inflate progress. */
export function countCompleted(lessons: Lesson[], completed: string[]) {
  return lessons.filter((l) => completed.includes(l.id)).length
}

/** First lesson in reading order that isn't done yet; undefined when all are complete. */
export function firstIncomplete(lessons: Lesson[], completed: string[]) {
  return lessons.find((l) => !completed.includes(l.id))
}

export function lessonNeighbors(lessons: Lesson[], id: string) {
  const i = lessons.findIndex((l) => l.id === id)
  if (i === -1) return { prev: undefined, next: undefined }
  return { prev: lessons[i - 1], next: lessons[i + 1] }
}
