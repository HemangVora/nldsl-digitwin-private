import type * as THREE from 'three'
import type { State } from '@/lib/twin/store'
import type { StopId } from '@/lib/twin/sites'
import type { Now } from '@/lib/twin/derive'
import type { Ground, Point, Road } from '../ground'
import type { Building, Load } from '../site'
import { people } from './people'
import { traffic } from './traffic'
import { yardLife } from './yard'

export type LifeContext = {
  scene: THREE.Scene; load: Load; still: boolean
  ground: Ground; level: (p: Point) => number
  lanes: Road[]; roads: Point[][]; houses: Building[]
}
export type Frame = { state: State; now: Record<StopId, Now>; camera: THREE.Camera; time: number }

export async function createLife(c: LifeContext): Promise<{
  update(dt: number, s: Frame): void
  dispose(): void
}> {
  const [staff, cars, yard] = await Promise.all([people(c),traffic(c),yardLife(c)])
  return {
    update(dt, s) {
      const seconds = c.still ? 0 : dt
      staff?.update(seconds,s)
      cars?.update(seconds,s)
      yard.update(seconds,s)
    },
    dispose() { staff?.dispose(); cars?.dispose(); yard.dispose() },
  }
}
