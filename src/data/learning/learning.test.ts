import { describe, expect, it } from 'vitest'
import { lessonDiagrams } from '@/features/learning/diagrams'
import { LessonSchema } from '@/types/content'
import { getLesson, lessonGroups, lessonRelatedPoints, lessons } from './index'

const words = (l: (typeof lessons)[number]) =>
  [l.summary, ...l.sections.flatMap((s) => [s.heading, ...s.body, ...(s.advanced ?? [])])].join(' ').split(/\s+/).length

describe('learning data', () => {
  it.each(lessons.map((l) => [l.id, l]))('%s matches LessonSchema', (_, lesson) => {
    expect(() => LessonSchema.parse(lesson)).not.toThrow()
  })

  it('has unique ids', () => {
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length)
  })

  it('includes the slugs other modules link to', () => {
    for (const id of ['what-are-lagrange-points', 'restricted-three-body-problem', 'orbital-stability', 'halo-orbits']) {
      expect(getLesson(id)?.id).toBe(id)
    }
  })

  it('resolves every diagram key', () => {
    for (const l of lessons) if (l.diagram) expect(lessonDiagrams[l.diagram], l.id).toBeDefined()
  })

  it('puts every lesson in exactly one group', () => {
    const grouped = lessonGroups.flatMap((g) => g.lessonIds)
    expect([...grouped].sort()).toEqual(lessons.map((l) => l.id).sort())
  })

  it('only relates lessons that exist', () => {
    for (const id of Object.keys(lessonRelatedPoints)) expect(getLesson(id)).toBeDefined()
  })

  it('gives reading times close to a learner’s ~150 words per minute', () => {
    for (const l of lessons) expect(Math.abs(l.minutes - words(l) / 150), l.id).toBeLessThanOrEqual(1)
  })

  it('cites https references without duplicates per lesson', () => {
    for (const l of lessons) {
      expect(l.references.every((r) => r.url.startsWith('https://')), l.id).toBe(true)
      expect(new Set(l.references.map((r) => r.url)).size, l.id).toBe(l.references.length)
    }
  })
})
