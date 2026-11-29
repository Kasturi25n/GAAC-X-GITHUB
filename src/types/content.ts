/**
 * Content schemas shared by every feature. All data in src/data/** is validated
 * against these by the test suite (src/data/integrity.test.ts and per-feature tests), so a typo in a data file
 * fails loudly instead of rendering a broken page.
 */
import { z } from 'zod'

export const lagrangePointIds = ['L1', 'L2', 'L3', 'L4', 'L5'] as const
export const LagrangePointIdSchema = z.enum(lagrangePointIds)
export type LagrangePointId = z.infer<typeof LagrangePointIdSchema>

export const ReferenceSchema = z.object({
  title: z.string().min(1),
  publisher: z.string().min(1), // e.g. "NASA", "ESA"
  url: z.url(),
})
export type Reference = z.infer<typeof ReferenceSchema>

export const ImageSchema = z.object({
  src: z.string().min(1), // local path under /public or an https URL
  alt: z.string().min(1),
  credit: z.string().min(1),
  license: z.string().min(1),
  sourceUrl: z.url().optional(),
})
export type ImageAsset = z.infer<typeof ImageSchema>

export const LagrangePointSchema = z.object({
  id: LagrangePointIdSchema,
  name: z.string(), // "Sun–Earth L1"
  tagline: z.string(), // one line for cards
  summary: z.string(), // 1–2 sentences
  details: z.array(z.string()).min(1), // paragraphs
  position: z.object({
    description: z.string(), // "Between the Sun and Earth, ..."
    distanceFromEarthKm: z.number().nullable(), // approximate; null when not meaningful
    distanceNote: z.string(),
  }),
  stability: z.object({
    classification: z.enum(['unstable', 'stable']),
    explanation: z.string(),
  }),
  significance: z.string(),
  advantages: z.array(z.string()).min(1),
  limitations: z.array(z.string()).min(1),
  missionIds: z.array(z.string()), // ids from src/data/missions
  references: z.array(ReferenceSchema).min(1),
})
export type LagrangePoint = z.infer<typeof LagrangePointSchema>

export const missionTypes = [
  'space-telescope',
  'solar-observatory',
  'earth-observation',
  'space-weather',
  'astrometry',
  'cosmology',
  'technology-demonstration',
] as const
export const missionStatuses = ['active', 'completed', 'planned'] as const

export const MissionSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/), // url slug
  name: z.string(),
  shortName: z.string().optional(),
  agencies: z.array(z.string()).min(1),
  type: z.enum(missionTypes),
  pointIds: z.array(LagrangePointIdSchema).min(1),
  orbit: z.string(), // e.g. "Halo orbit around Sun–Earth L2"
  launchDate: z.iso.date().nullable(), // YYYY-MM-DD, only if verified
  status: z.enum(missionStatuses).nullable(),
  statusNote: z.string().optional(), // e.g. "Retired March 2025"
  summary: z.string(),
  description: z.array(z.string()).min(1),
  highlights: z.array(z.string()),
  website: z.url(),
  image: ImageSchema.optional(),
  references: z.array(ReferenceSchema).min(1),
})
export type Mission = z.infer<typeof MissionSchema>

export const LessonSectionSchema = z.object({
  heading: z.string(),
  body: z.array(z.string()).min(1),
  advanced: z.array(z.string()).optional(), // optional deeper dive, collapsed by default
})

export const LessonSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string(),
  summary: z.string(),
  level: z.enum(['beginner', 'intermediate']),
  minutes: z.number().int().positive(),
  sections: z.array(LessonSectionSchema).min(1),
  diagram: z.string().optional(), // key into the learning diagram registry
  references: z.array(ReferenceSchema).min(1),
})
export type Lesson = z.infer<typeof LessonSchema>

export const QuizQuestionSchema = z
  .object({
    id: z.string(),
    topic: z.string(),
    prompt: z.string(),
    options: z.array(z.string()).min(2),
    correctIndex: z.number().int().nonnegative(),
    explanation: z.string(),
  })
  .refine((q) => q.correctIndex < q.options.length, { message: 'correctIndex out of range' })
export type QuizQuestion = z.infer<typeof QuizQuestionSchema>
