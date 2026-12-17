'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { CARGO, type CargoId, type Insulation } from '@/lib/engine'
import { duration } from '@/lib/twin/copy'
import { SITES, type Config, type Sensor, type StopId } from '@/lib/twin/sites'
import { configure, get, removeSensor, set, useTwin } from '@/lib/twin/store'
import { changeCargo, changeOutside } from './control'
import { clockOf, highest24h, useOutdoors } from './data/weather'
import { NumberField, useNav } from './parts'

const SENSOR: Record<Sensor['kind'], { name: string; place: string }> = {
  air: { name: 'Air sensor', place: 'Place air sensor' },
  stock: { name: 'Stock probe', place: 'Place stock probe' },
}
const WAITS = [10, 30, 60, 120], TELL: Config['tell'][] = ['Shift operator', 'Store manager', 'Owner']

/** Real forecast for the place the cargo is in. The truck has no station of its own, so it uses the town it leaves from. */
function TodaysWeather({ id }: { id: StopId }) {
  const from = id === 'truck' ? 'potato' : id, w = useOutdoors()[from], high = w ? highest24h(w) : null
  if (!w || high === null) return null
  return (
    <div className="today">
      <button className="quiet" onClick={() => changeOutside(id, high)}>Use today&apos;s weather</button>
      <small>{high.toFixed(1)} °C, highest of the next 24 h in {SITES[from].place}. Open-Meteo, {clockOf(w)}</small>
    </div>
  )
}

export default function Setup({ id }: { id: StopId }) {
  const c = useTwin((s) => s.config[id]), outsideC = useTwin((s) => s.incident[id].outsideC), touched = useTwin((s) => s.touched), placing = useTwin((s) => s.placing)
  const site = SITES[id], nav = useNav(id), title = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (get().tour !== null) return // the tour card keeps the focus
    title.current?.focus()
    return () => document.getElementById('open-setup')?.focus()
  }, [])
  const change = (patch: Partial<Config>) => configure(id, patch)
  const guess = (...fields: string[]) => !fields.some((f) => touched.includes(`${id}.${f}`)) && <i>assumed</i>
  const row = (label: ReactNode, control: ReactNode) => <label className="row"><span>{label}</span>{control}</label>
  const [lo, hi] = c.limitsC, { load } = site, amount = c.massKg / load.perUnitKg
  const waits = c.backupMin === null || WAITS.includes(c.backupMin) ? WAITS : [...WAITS, c.backupMin].sort((a, b) => a - b)

  return (
    <aside className="setup" aria-labelledby="setup-title">
      <header><h2 id="setup-title" ref={title} tabIndex={-1}>Set up</h2><button className="quiet" onClick={() => set({ setup: false, placing: null })}>Close</button></header>

      <section data-tour="cargo">
        {row(<>Cargo {guess('cargo')}</>, site.cargos.length > 1
          ? <select value={c.cargo} onChange={(e) => changeCargo(id, e.target.value as CargoId)}>{site.cargos.map((k) => <option key={k} value={k}>{CARGO[k].name}</option>)}</select>
          : <b>{CARGO[c.cargo].name}</b>)}
        <div className="row"><span>Limits</span>
          <span className="pair">
            <NumberField key={`lo-${c.cargo}`} label="Lowest" value={lo} set={(n) => change({ limitsC: [n, hi] })} min={-10} max={hi - 0.5} step={0.1} unit="to" />
            <NumberField key={`hi-${c.cargo}`} label="Highest" value={hi} set={(n) => change({ limitsC: [lo, n] })} min={lo + 0.5} max={40} step={0.1} unit="°C" />
          </span>
        </div>
      </section>

      <section>
        <label className="load"><span>Load {guess('massKg')}</span><output>{amount.toLocaleString('en-IN')} {load.unit}</output>
          <input type="range" min={load.min} max={load.max} step={load.step} value={amount} onChange={(e) => change({ massKg: Number(e.target.value) * load.perUnitKg })} />
        </label>
      </section>

      <section data-tour="sensors" aria-label="Sensors">
        <h3>Sensors</h3>
        {c.sensors.length > 0 && <ul>{c.sensors.map((x) => {
          const room = nav?.rooms.find((r) => r.id === x.room)?.name, name = `${SENSOR[x.kind].name}${room ? `, ${room}` : ''}`
          return <li key={x.id}><span>{name}</span><button className="quiet" aria-label={`Remove ${name}`} onClick={() => removeSensor(id, x.id)}>Remove</button></li>
        })}</ul>}
        <div className="pair">{(['air', 'stock'] as const).map((k) => <button key={k} className="plain" aria-pressed={placing === k} onClick={() => set({ placing: placing === k ? null : k })}>{SENSOR[k].place}</button>)}</div>
      </section>

      <section>
        {site.hasBackup && row('Backup power', <select value={c.backupMin ?? 'off'} onChange={(e) => change({ backupMin: e.target.value === 'off' ? null : Number(e.target.value) })}>
          <option value="off">Off</option>{waits.map((m) => <option key={m} value={m}>After {duration(m / 60)}</option>)}
        </select>)}
        {row('Alert goes to', <select value={c.tell} onChange={(e) => change({ tell: e.target.value as Config['tell'] })}>{TELL.map((t) => <option key={t}>{t}</option>)}</select>)}
      </section>

      <details>
        <summary>More</summary>
        <div className="row"><span>Start temperature {guess('startC')}</span><NumberField label="Start temperature" value={c.startC} set={(startC) => change({ startC })} min={-5} max={40} step={0.1} unit="°C" /></div>
        <div className="row"><span>Outside {guess('outsideC')}</span><NumberField label="Outside temperature" value={outsideC} set={(n) => changeOutside(id, n)} min={-10} max={55} step={0.1} unit="°C" /></div>
        <TodaysWeather id={id} />
        {site.hasBackup && row(<>Walls {guess('insulation')}</>, <select value={c.insulation} onChange={(e) => change({ insulation: e.target.value as Insulation })}><option value="new">New</option><option value="worn">Worn</option><option value="poor">Poor</option></select>)}
        {id === 'truck' && row(<>Truck body {guess('body')}</>, <select value={c.body} onChange={(e) => change({ body: e.target.value as Config['body'] })}><option value="covered">Covered</option><option value="cooled">Cooled</option></select>)}
        <div className="row"><span>Action takes effect after {guess('actMin')}</span><NumberField label="Minutes until an action takes effect" value={c.actMin} set={(actMin) => change({ actMin })} min={0} max={600} step={5} unit="min" /></div>
      </details>
    </aside>
  )
}
