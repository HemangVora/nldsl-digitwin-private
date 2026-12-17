'use client'
import { fmtIst } from '@/lib/data'
import { CARGO, duration, recommend, type Constant } from '@/lib/engine'
import { plans } from '@/lib/twin/derive'
import { SITES, type StopId } from '@/lib/twin/sites'
import { set, useTwin } from '@/lib/twin/store'
import { ABOUT, CREDITS } from '@/lib/twin/tour'
import { Drawer } from './parts'

const close = () => set({ why: false, about: false })
const words = (k: string) => k.replace(/([A-Z]|\d+C?)/g, ' $1').toLowerCase().replace(/^./, (c) => c.toUpperCase()).replace(/(\d+)c\b/, '$1 °C')
const origin = (c: Constant) => (c.assumed ? `Assumed: ${c.source.replace(/^ASSUMED: /, '')}` : c.source)

export function Why({ id }: { id: StopId }) {
  const s = useTwin((x) => x), c = s.config[id], { plan } = plans(s, id), r = plan.result
  const { earliest, central, latest } = r.bandExitHours, [lo, hi] = CARGO[c.cargo].bandC
  // recommend() words its reason for the cargo's default limits, so it is shown only while those are in use.
  const standard = c.limitsC[0] === lo && c.limitsC[1] === hi
  const when = (h: number | null) => (h === null ? 'not in this incident' : duration(h))
  return (
    <Drawer title="Why" close={close}>
      {standard
        ? <p>{recommend(r, c.cargo, id === 'truck' || id === 'airport' ? 'truck' : 'room').reason}</p>
        : <><p>Time until the estimate leaves your limits of {c.limitsC[0]} to {c.limitsC[1]} °C.</p>
          <dl>{([['Earliest', earliest], ['Central', central], ['Latest', latest]] as const).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{when(v)}</dd></div>)}</dl></>}
      <h3>Notes</h3>
      <ul>{r.notes.map((n) => <li key={n}>{n}</li>)}</ul>
      <h3>Constants</h3>
      <table>
        <thead><tr><th scope="col">Name and source</th><th scope="col">Value</th></tr></thead>
        <tbody>{Object.entries(r.constants).map(([k, v]) => <tr key={k}><th scope="row">{words(k)}<small>{origin(v)}</small></th><td>{Number(v.value.toPrecision(3))} {v.unit}</td></tr>)}</tbody>
      </table>
    </Drawer>
  )
}

export function About() {
  const log = useTwin((s) => s.log)
  return (
    <Drawer title="About" close={close}>
      {ABOUT.map(([title, text]) => <section key={title}><h3>{title}</h3><p>{text}</p></section>)}
      <h3>Decision log</h3>
      {log.length === 0
        ? <p>No decisions yet</p>
        : <ol className="log">{log.map((d) => <li key={d.at}><b>{d.what}</b><small>{SITES[d.stop].name}, {d.incident.toLowerCase()}, at {d.hour.toFixed(1)} h. Recorded {fmtIst(new Date(d.at))}</small></li>)}</ol>}
      <p className="credits">{CREDITS} Outdoor weather by Open-Meteo.com (CC BY 4.0). Potato prices by the Directorate of Marketing and Inspection, data.gov.in.</p>
    </Drawer>
  )
}
