'use client'
import { useId, type ReactNode } from 'react'
import { useTwin } from '@/lib/twin/store'
import { figures, inRupees, price } from './data/figures'
import { Mark } from './parts'

function Figure({ label, value, note, children }: { label: string; value: ReactNode; note?: string; children: ReactNode }) {
  const id = useId()
  return (
    <div className="fig" tabIndex={0} role="group" aria-label={label} aria-describedby={id}>
      <span>{label}</span>
      <p><output aria-live="off">{value}</output>{note && <small>{note}</small>}</p>
      <div className="tip" role="tooltip" id={id}>{children}</div>
    </div>
  )
}

/** Five figures for the whole lane. They follow the clock; what each one counts is in its tooltip. */
export default function Strip() {
  const f = figures(useTwin((s) => s))
  return (
    <div className="strip">
      <Figure label="Sites in range" value={<><Mark level={f.worst} />{f.inRange} of {f.of}</>}>Simulated. Sites where both the outer and the inner stock are inside the limits set by the admin.</Figure>
      <Figure label="Stock at risk" value={`${f.riskT.toFixed(1)} t`}>Simulated. Stock that is outside its limits, or leaves them within 3 hours by the central estimate.</Figure>
      <Figure label="Potato value at risk, rupees" value={f.rupees === null ? 'No data' : inRupees(f.rupees)} note={price ? 'unit assumed' : undefined}>
        {price
          ? <>Potatoes at risk at the modal price in {price.market}, the nearest market to Modasa in the file: {price.modal.toLocaleString('en-IN')} on {price.date}, data.gov.in. The file gives no unit. Rupees per 100 kg is assumed, as Agmarknet reports it. Vaccine has no price here and is left out.</>
          : 'Needs a potato price for a market near Modasa.'}
      </Figure>
      <Figure label="Alarms raised" value={f.alarms} note={f.sensors ? `${f.sensors} ${f.sensors === 1 ? 'sensor' : 'sensors'}` : 'no sensors'}>Simulated. Air and probe alarms so far. A site raises alarms only once it has a sensor in the affected room. Add one under Set up.</Figure>
      <Figure label="People alerted" value={f.told.length}>{f.told.length ? `${f.told.join(', ')}. ` : ''}Simulated, no message is sent. One person for each site with an alarm, as chosen under Set up.</Figure>
    </div>
  )
}
