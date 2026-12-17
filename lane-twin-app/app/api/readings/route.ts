// Reads the JediSense live feed. Contract: docs/live-feed-prompt.md

const LIVE_WITHIN_MS = 10 * 60_000
const TEN_MIN = 10 * 60_000

type Reading = { measured_at: string | null; received_at: string; temperature_c: number; humidity_pct: number | null }

const ok = (r: unknown): r is Reading => {
  const x = r as Reading
  return !!x && typeof x.temperature_c === 'number' && Number.isFinite(x.temperature_c) && typeof x.received_at === 'string' && !Number.isNaN(Date.parse(x.received_at))
}

import { connection } from 'next/server'

export async function GET() {
  await connection()
  const url = process.env.JEDISENSE_FEED_URL, token = process.env.JEDISENSE_FEED_TOKEN
  if (!url || !token) return Response.json({ status: 'not-connected' })
  try {
    const r = await fetch(url, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store', signal: AbortSignal.timeout(8000) })
    if (!r.ok) return Response.json({ status: 'error', reason: `Feed answered ${r.status}` }, { status: 502 })
    const d = await r.json()
    const now = Date.now()
    const readings = (Array.isArray(d.readings) ? d.readings : []).filter(ok)
      .filter((x: Reading) => Date.parse(x.received_at) <= now + TEN_MIN)
      .sort((a: Reading, b: Reading) => Date.parse(a.received_at) - Date.parse(b.received_at))
    const last = readings.at(-1)
    if (!last) return Response.json({ status: 'empty' })
    // "Live" is earned: a physical device, and a reading that reached the server in the last ten minutes.
    const live = d.source_type === 'physical_device' && now - Date.parse(last.received_at) <= LIVE_WITHIN_MS
    return Response.json({ status: live ? 'live' : 'stale', deviceId: d.device_id ?? null, location: d.location ?? null, sourceType: d.source_type ?? null, readings })
  } catch {
    return Response.json({ status: 'error', reason: 'Feed did not answer' }, { status: 502 })
  }
}
