'use client'
import { Component, useEffect, useState, useSyncExternalStore, type ReactNode } from 'react'
import { runClock, togglePlay } from '@/lib/twin/clock'
import { get, goTo, initial, restore, set, useTwin } from '@/lib/twin/store'
import { TOUR } from '@/lib/twin/tour'
import { enterTour, escape, scrubTo } from './control'
import { About, Why } from './Drawers'
import Lane from './Lane'
import Rooms from './Rooms'
import Setup from './Setup'
import Feed from './Feed'
import { Answer, SiteHead } from './Site'
import Strip from './Strip'
import Timeline from './Timeline'
import { TourCard, useWelcome, Welcome } from './Tour'
import Walk from './Walk'

type Feed = { status?: string; location?: string | null; deviceId?: string | null; readings?: { temperature_c: number }[] }

/** The real sensor feed. null unless the server itself says the device is live. */
function useLive() {
  const [live, setLive] = useState<string | null>(null)
  useEffect(() => {
    let on = true
    const pull = () => fetch('/api/readings').then((r) => r.json()).catch(() => null).then((f: Feed | null) => {
      const last = f?.status === 'live' ? f.readings?.at(-1) : undefined, where = f?.location ?? f?.deviceId
      if (on) setLive(last ? `${last.temperature_c.toFixed(1)} °C${where ? `, ${where}` : ''}` : null)
    })
    void pull()
    const t = setInterval(pull, 60_000)
    return () => { on = false; clearInterval(t) }
  }, [])
  return live
}

function TopBar({ bare }: { bare: boolean }) {
  const stop = useTwin((s) => s.stop), touring = useTwin((s) => s.tour !== null), live = useLive()
  return (
    <header className="bar">
      <strong className="brand">uvera<b>.</b></strong>
      <span className="product">Lane Twin</span>
      {stop && <button className="plain" onClick={() => goTo(null)}>All sites</button>}
      {!stop && <Strip />}
      <div className="bar-end">
        {live && <p className="live" title={live}><b>Live</b> {live}</p>}
        <button className="quiet" onClick={() => set((s) => ({ about: !s.about, why: false }))}>Simulated</button>
        {!touring && !bare && <button className="plain" onClick={() => enterTour(0)}>Tour</button>}
      </div>
    </header>
  )
}

/** Keys that work anywhere, unless the focused control has its own use for them. */
function useKeys(off: boolean) {
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return
      const el = e.target instanceof Element ? e.target : null
      if (e.key === 'Escape') return el?.closest('.block-menu') ? undefined : escape() // the block menu closes itself
      if (off || get().walk || el?.closest('button, a, select, summary, [role=slider], [role=dialog], input:not(.scrub)')) return
      const by = { ArrowLeft: -0.25, ArrowRight: 0.25 }[e.key]
      if (e.key !== ' ' && !by) return
      e.preventDefault()
      if (by) scrubTo(get().hour + by)
      else togglePlay()
    }
    // Capture: the world also listens for Esc. Running first keeps one press from closing two things.
    window.addEventListener('keydown', down, true)
    return () => window.removeEventListener('keydown', down, true)
  }, [off])
}

function Screen() {
  const stop = useTwin((s) => s.stop), walk = useTwin((s) => s.walk), setup = useTwin((s) => s.setup), placing = useTwin((s) => s.placing)
  const why = useTwin((s) => s.why), about = useTwin((s) => s.about), tour = useTwin((s) => s.tour), welcome = useWelcome()
  useEffect(() => { restore(); return runClock() }, [])
  useKeys(welcome.open)
  const site = stop && !walk ? stop : null
  return (
    <div className="shell" data-view={walk ? 'walk' : stop ? 'site' : 'lane'} data-setup={(site && setup) || undefined} data-placing={placing ?? undefined} data-point={tour === null ? undefined : TOUR[tour].point}>
      {!walk && <TopBar bare={welcome.open} />}
      {!stop && <Lane inert={welcome.open} />}
      {welcome.open ? <Welcome close={welcome.close} /> : <>
        {site && <>
          <div className="side" data-side="left" hidden={setup}><SiteHead id={site} /><Rooms id={site} /></div>
          {setup && <Setup key={`setup-${site}`} id={site} />}
          <div className="side" data-side="right"><Answer id={site} /><Feed stop={site} /></div>
          <Timeline key={site} id={site} />
        </>}
        {stop && walk && <Walk id={stop} hint={tour === null} />}
        {placing && <p className="placing" role="status">{stop === 'truck' ? 'Click on the truck' : 'Click in the building'} <button className="quiet" onClick={() => set({ placing: null })}>Cancel</button></p>}
        {tour !== null && <TourCard at={tour} />}
      </>}
      {site && why && <Why id={site} />}
      {about && !walk && <About />}
    </div>
  )
}

class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError = () => ({ failed: true })
  /** The setup that broke the forecast may be the saved one, so this also replaces it. */
  reset = () => {
    set({ ...initial(), log: get().log })
    this.setState({ failed: false })
  }
  render() {
    if (!this.state.failed) return this.props.children
    return (
      <div className="shell"><section className="welcome" role="alert">
        <h1>The forecast could not run with this setup</h1>
        <div><button className="plain" onClick={this.reset}>Start again with the default setup</button></div>
      </section></div>
    )
  }
}

const never = () => () => {}
/** Everything here depends on this browser's saved setup, so nothing is drawn on the server. */
export default function Shell() {
  const mounted = useSyncExternalStore(never, () => true, () => false)
  return mounted ? <Boundary><Screen /></Boundary> : null
}
