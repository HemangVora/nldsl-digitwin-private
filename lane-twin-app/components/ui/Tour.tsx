'use client'
import { useEffect, useRef, useState } from 'react'
import { spanOf } from '@/lib/twin/derive'
import { get, useTwin } from '@/lib/twin/store'
import { TOUR } from '@/lib/twin/tour'
import { endTour, enterTour, firstVisit, markSeen } from './control'

/** Moves the tour on. Mounted afresh for each step, so its time starts from zero; the card itself stays and keeps focus. */
function Timer({ at, held }: { at: number; held: boolean }) {
  const last = at === TOUR.length - 1, { hold } = TOUR[at]
  const [ran] = useState(() => get().playing), spent = useRef(0)
  // A step that started a run waits while the person has stopped it part way, to look or to change something.
  const paused = useTwin((s) => ran && !s.playing && s.hour < spanOf(s)), reading = useTwin((s) => s.why || s.about || s.placing !== null)
  const wait = held || paused || reading

  useEffect(() => {
    if (wait || last) return
    const from = performance.now()
    const t = setTimeout(() => enterTour(at + 1), Math.max(0, hold * 1000 - spent.current))
    return () => { clearTimeout(t); spent.current += performance.now() - from }
  }, [wait, last, at, hold])
  return null
}

export function TourCard({ at }: { at: number }) {
  const step = TOUR[at], last = at === TOUR.length - 1, [held, setHeld] = useState(false)

  useEffect(() => {
    if (step.point) document.querySelector(`[data-tour="${step.point}"]`)?.scrollIntoView({ block: 'nearest' })
  }, [step.point, at])

  return (
    <section className="tour" aria-label="Tour" onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHeld(true) }} onPointerLeave={() => setHeld(false)}
      onFocus={(e) => { if (e.target.matches(':focus-visible')) setHeld(true) }} onBlur={() => setHeld(false)}>
      <Timer key={at} at={at} held={held} />
      <div aria-live="polite"><h2>{step.title}</h2><p>{step.text}</p></div>
      <footer>
        <span>{at + 1} of {TOUR.length}</span>
        {!last && <button className="quiet" onClick={endTour}>End tour</button>}
        {at > 0 && <button className="quiet" onClick={() => enterTour(at - 1)}>Back</button>}
        <button className="plain" onClick={last ? endTour : () => enterTour(at + 1)}>{last ? 'Finish' : 'Next'}</button>
      </footer>
    </section>
  )
}

/** First visit: one sentence and two ways in. */
export function useWelcome() {
  const [open, setOpen] = useState(firstVisit)
  const close = () => { markSeen(); setOpen(false) }
  return { open, close }
}
export function Welcome({ close }: { close: () => void }) {
  const first = useRef<HTMLButtonElement>(null)
  useEffect(() => { first.current?.focus() }, [])
  return (
    <section className="welcome" role="dialog" aria-labelledby="welcome-title">
      <h1 id="welcome-title">Three sites, one truck, one screen</h1>
      <div><button ref={first} className="primary" onClick={() => { close(); enterTour(0) }}>Take the tour</button><button className="plain" onClick={close}>Explore</button></div>
    </section>
  )
}
