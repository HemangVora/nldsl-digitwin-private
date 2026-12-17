'use client'
import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import type { Level } from '@/lib/twin/derive'
import { BUILDING, loadNav, type Nav } from '@/lib/twin/nav'
import type { StopId } from '@/lib/twin/sites'

const WORD: Record<Level, string> = { ok: 'In range', watch: 'Near the limit', act: 'Past the limit' }
/** Status shape: square, diamond or triangle. The word is there for people who do not see it. */
export const Mark = ({ level, word = WORD[level] }: { level: Level; /** What the shape stands for, when it is not the state of the stock. */ word?: string }) => <span className="mark" data-level={level} role="img" aria-label={word} title={word} />

export function useNav(stop: StopId | null): Nav | null {
  const [loaded, setLoaded] = useState<{ stop: StopId; nav: Nav } | null>(null)
  useEffect(() => {
    if (!stop || stop === 'truck') return
    let on = true
    loadNav(BUILDING[stop]).then((nav) => { if (on) setLoaded({ stop, nav }) }, () => { /* no walk map: the room names stay away */ })
    return () => { on = false }
  }, [stop])
  return loaded?.stop === stop ? loaded!.nav : null
}

/** Keeps what is typed until it is a usable number, so a half-typed value never reaches the forecast. */
export function NumberField({ value, set, min, max, step = 1, unit, label }: { value: number; set: (n: number) => void; min: number; max: number; step?: number; unit: string; label: string }) {
  const [draft, setDraft] = useState<string | null>(null)
  const good = (t: string) => t.trim() !== '' && Number(t) >= min && Number(t) <= max
  return (
    <span className="number">
      <input type="number" aria-label={label} inputMode="decimal" min={min} max={max} step={step} value={draft ?? String(Number(value.toFixed(2)))} aria-invalid={draft !== null && !good(draft)}
        onChange={(e) => { setDraft(e.target.value); if (good(e.target.value)) set(Number(e.target.value)) }} onBlur={() => setDraft(null)} />
      <span>{unit}</span>
    </span>
  )
}

/** Right-hand drawer. Takes focus when it opens and gives it back when it closes. */
export function Drawer({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const id = useId(), button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const before = document.activeElement
    button.current?.focus()
    return () => { if (before instanceof HTMLElement && before.isConnected) before.focus() }
  }, [])
  return (
    <aside className="drawer" role="dialog" aria-labelledby={id}>
      <header><h2 id={id}>{title}</h2><button ref={button} className="quiet" onClick={close}>Close</button></header>
      <div className="drawer-body">{children}</div>
    </aside>
  )
}
