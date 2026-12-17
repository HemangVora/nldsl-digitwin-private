'use client'
import { duration } from '@/lib/twin/copy'
import { SITES, type StopId } from '@/lib/twin/sites'
import { get, goTo, useTwin } from '@/lib/twin/store'
import { scrubTo } from './control'
import { passed } from './data/activity'
import { Mark } from './parts'

const WORD = { ok: 'Normal', watch: 'Warning', act: 'Alert' } as const
const when = (h: number) => (h < 1e-6 ? 'Start' : h * 60 < 1 ? '< 1 min' : duration(h))

/** What has happened so far in the simulation, newest first. A click goes to that site at that hour. */
export default function Feed({ stop }: { stop: StopId | null }) {
  const events = passed(useTwin((s) => s), stop)
  const open = (id: StopId, hour: number) => { if (get().stop !== id) goTo(id); scrubTo(hour) }
  return (
    <section className="feed" aria-labelledby="feed-title">
      <header className="side-head"><h2 id="feed-title">Activity</h2><small>Simulated</small></header>
      <ol className="scroll">
        {events.map((e) => (
          <li key={e.key}><button onClick={() => open(e.stop, e.hour)}>
            <time>{when(e.hour)}</time><Mark level={e.level} word={WORD[e.level]} />
            <span>{!stop && <small>{SITES[e.stop].name}</small>}{e.text}</span>
          </button></li>
        ))}
      </ol>
    </section>
  )
}
