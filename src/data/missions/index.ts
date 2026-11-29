import type { Mission } from '@/types/content'
import { ace } from './ace'
import { adityaL1 } from './aditya-l1'
import { dscovr } from './dscovr'
import { euclid } from './euclid'
import { gaia } from './gaia'
import { herschel } from './herschel'
import { imap } from './imap'
import { jwst } from './jwst'
import { lisaPathfinder } from './lisa-pathfinder'
import { planck } from './planck'
import { plato } from './plato'
import { roman } from './roman'
import { soho } from './soho'
import { swfoL1 } from './swfo-l1'
import { vigil } from './vigil'
import { wmap } from './wmap'

export const missions: Mission[] = [
  jwst, soho, ace, dscovr, gaia, euclid, planck, herschel,
  wmap, lisaPathfinder, adityaL1, imap, swfoL1, roman, plato, vigil,
]

export const getMission = (id: string) => missions.find((m) => m.id === id)
