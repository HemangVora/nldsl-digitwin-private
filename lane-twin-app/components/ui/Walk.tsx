'use client'
import { useEffect, useState } from 'react'
import type { StopId } from '@/lib/twin/sites'
import { set, setWalk, useTwin } from '@/lib/twin/store'
import { useNav } from './parts'

const HINT_MS = 5000

export default function Walk({ id, hint }: { id: StopId; hint: boolean }) {
  const nav = useNav(id), going = useTwin((s) => s.goRoom), [faded, setFaded] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setFaded(true), HINT_MS)
    return () => clearTimeout(t)
  }, [])
  return (
    <>
      <nav className="walk-bar" aria-label="Rooms">
        <button className="plain" onClick={() => setWalk(false)}>Leave</button>
        {nav?.rooms.map((r) => <button key={r.id} className="quiet" aria-pressed={going === r.id} onClick={() => set({ goRoom: r.id })}>{r.name}</button>)}
      </nav>
      {hint && <p className="hint" data-faded={faded || undefined} aria-hidden={faded}>Drag to look, <span className="keys">arrow keys</span><span className="touch">stick</span> to walk</p>}
    </>
  )
}
