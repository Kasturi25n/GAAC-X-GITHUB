import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { MissionSchema } from '@/types/content'
import { getMission, missions } from '.'

const canonicalIds = [
  'jwst', 'soho', 'ace', 'dscovr', 'gaia', 'euclid', 'planck', 'herschel',
  'wmap', 'lisa-pathfinder', 'aditya-l1', 'imap', 'swfo-l1', 'roman', 'plato', 'vigil',
]

describe('missions data', () => {
  it.each(missions.map((m) => [m.id, m]))('%s matches MissionSchema', (_, m) => {
    expect(() => MissionSchema.parse(m)).not.toThrow()
  })

  it('has unique ids covering every canonical slug', () => {
    const ids = missions.map((m) => m.id)
    expect(new Set(ids).size).toBe(ids.length)
    expect([...ids].sort()).toEqual([...canonicalIds].sort())
  })

  it('only gives launch dates to missions that are not planned', () => {
    for (const m of missions) {
      if (m.status === 'planned') expect(m.launchDate, m.id).toBeNull()
      else expect(m.launchDate, m.id).not.toBeNull()
    }
  })

  it('points every local image at a file that exists in public/', () => {
    for (const m of missions) {
      if (m.image?.src.startsWith('/')) expect(existsSync(join(process.cwd(), 'public', m.image.src)), m.id).toBe(true)
    }
  })

  it('getMission finds by id and returns undefined otherwise', () => {
    expect(getMission('jwst')?.shortName).toBe('Webb')
    expect(getMission('nope')).toBeUndefined()
  })
})
