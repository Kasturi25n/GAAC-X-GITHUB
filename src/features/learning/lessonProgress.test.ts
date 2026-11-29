import { describe, expect, it } from 'vitest'
import { lessons } from '@/data/learning'
import { countCompleted, firstIncomplete, lessonNeighbors } from './lessonProgress'

describe('lesson progress helpers', () => {
  it('counts only known lessons', () => {
    expect(countCompleted(lessons, [lessons[0].id, 'not-a-lesson'])).toBe(1)
  })

  it('continues at the first incomplete lesson in reading order', () => {
    expect(firstIncomplete(lessons, [])).toBe(lessons[0])
    expect(firstIncomplete(lessons, [lessons[0].id, lessons[2].id])).toBe(lessons[1])
    expect(firstIncomplete(lessons, lessons.map((l) => l.id))).toBeUndefined()
  })

  it('finds previous and next lessons', () => {
    expect(lessonNeighbors(lessons, lessons[0].id)).toEqual({ prev: undefined, next: lessons[1] })
    const last = lessons.length - 1
    expect(lessonNeighbors(lessons, lessons[last].id)).toEqual({ prev: lessons[last - 1], next: undefined })
    expect(lessonNeighbors(lessons, 'nope')).toEqual({ prev: undefined, next: undefined })
  })
})
