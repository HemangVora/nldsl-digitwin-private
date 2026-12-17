'use client'
import { temp } from '@/lib/twin/copy'
import { nowAt } from '@/lib/twin/derive'
import { roomOf, type Sensor, type StopId } from '@/lib/twin/sites'
import { useTwin } from '@/lib/twin/store'
import { isPast } from './data/figures'
import { clockOf, useOutdoors } from './data/weather'
import { Mark, useNav } from './parts'

const sensorsIn = (list: Sensor[], room: string) => {
  const here = list.filter((x) => x.room === room), air = here.some((x) => x.kind === 'air'), stock = here.some((x) => x.kind === 'stock')
  return air && stock ? 'Air sensor and stock probe' : air ? 'Air sensor' : stock ? 'Stock probe' : 'No sensor'
}

/** Every storage room of the building. Only the room of the incident is simulated, so only it has a temperature. */
export default function Rooms({ id }: { id: StopId }) {
  const s = useTwin((x) => x), nav = useNav(id), n = nowAt(s, id), w = useOutdoors()[id]
  const rooms = id === 'truck' ? [{ id: '1', name: 'Load space' }] : nav?.rooms.filter((r) => nav.stock.some((q) => q.room === r.id)) ?? []
  const busy = roomOf(id, n.leg.kind), level = isPast(n) ? 'act' : n.level
  return (
    <section className="rooms" aria-labelledby="rooms-title">
      <header className="side-head"><h2 id="rooms-title">Rooms</h2><small>Stock temperature, simulated</small></header>
      <ul className="scroll">
        {rooms.map((r) => (
          <li key={r.id} data-busy={r.id === busy || undefined}>
            {r.id === busy ? <Mark level={level} /> : <span className="mark" data-level="none" />}
            <span><b>{r.name}</b><small>{sensorsIn(id === 'airport' ? s.config[id].sensors.map((x) => (x.kind === 'stock' ? { ...x, room: busy } : x)) : s.config[id].sensors, r.id)}</small></span>
            {r.id === busy ? <output aria-live="off" data-level={level}>{temp(n.stockC)}</output> : <small>no incident</small>}
          </li>
        ))}
      </ul>
      {w && <p className="source">Outdoors now {temp(w.nowC)}, {Math.round(w.rh)} % humidity. Open-Meteo, {clockOf(w)}</p>}
    </section>
  )
}
