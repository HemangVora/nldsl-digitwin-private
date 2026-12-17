'use client'
import { duration, temp } from '@/lib/twin/copy'
import { firstToLast, nowAt, plans } from '@/lib/twin/derive'
import { SITES, STOPS } from '@/lib/twin/sites'
import { goTo, useTwin } from '@/lib/twin/store'
import { isPast } from './data/figures'
import { clockOf, useOutdoors } from './data/weather'
import Feed from './Feed'
import LaneTimeline from './LaneTimeline'
import { Mark } from './parts'
import Spark from './Spark'

/** One row for each stop, the one that needs help first on top. */
function Sites() {
  const s = useTwin((x) => x), outdoors = useOutdoors()
  const times = [...new Set(STOPS.flatMap((id) => { const w = outdoors[id]; return w ? [clockOf(w)] : [] }))].sort()
  return (
    <section className="sites" data-tour="order" aria-labelledby="order-title">
      <header className="side-head"><h2 id="order-title">Sites</h2><small>First to need help on top</small></header>
      <ol className="scroll">
        {firstToLast(s).map(({ id, exit }) => {
          const n = nowAt(s, id), past = isPast(n), level = past ? 'act' : n.level, w = outdoors[id]
          const word = n.left !== null ? `${duration(n.left)} left` : past ? 'past the limit' : exit === null ? 'stays in range' : 'back in range'
          return (
            <li key={id}><button onClick={() => goTo(id)}>
              <span className="site-name"><Mark level={level} /><b>{SITES[id].name}</b><em data-level={level}>{word}</em></span>
              <span className="site-now">
                <Spark id={id} plan={plans(s, id).plan} limits={s.config[id].limitsC} hour={s.hour} />
                <span className="pairs"><i>Stock</i><output aria-live="off" data-level={level}>{temp(n.stockC)}</output><i>Air</i><output aria-live="off">{temp(n.airC)}</output></span>
              </span>
              {w && <small>Outdoors now {temp(w.nowC)}, {Math.round(w.rh)} % humidity</small>}
            </button></li>
          )
        })}
      </ol>
      {times.length > 0 && <p className="source">Outdoors: Open-Meteo, {times.join(' and ')}. Incidents use the outside temperature in Set up.</p>}
    </section>
  )
}

/** The whole lane: sites on the left, what happened on the right, the shared clock below. */
export default function Lane({ inert }: { inert: boolean }) {
  return (
    <div className="deck" inert={inert}>
      <div className="side" data-side="left"><Sites /></div>
      <div className="side" data-side="right"><Feed stop={null} /></div>
      <LaneTimeline />
    </div>
  )
}
