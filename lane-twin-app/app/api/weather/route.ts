import { SITES } from '@/lib/twin/sites'

/** Current outdoor weather and the next days at one stop. Real, from Open-Meteo. */
export async function GET(request: Request) {
  const stop = new URL(request.url).searchParams.get('stop') ?? 'potato'
  if (stop !== 'potato' && stop !== 'vaccine' && stop !== 'airport') return Response.json({ error: 'Unknown stop' }, { status: 400 })
  const { lat, lon } = SITES[stop]
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m&hourly=temperature_2m&forecast_days=7&timezone=Asia%2FKolkata`, { next: { revalidate: 900 }, signal: AbortSignal.timeout(8000) })
    if (!r.ok) return Response.json({ error: `Weather source answered ${r.status}` }, { status: 502 })
    const d = await r.json()
    return Response.json({
      nowC: d.current.temperature_2m, rh: d.current.relative_humidity_2m, at: d.current.time,
      hourly: { time: d.hourly.time, c: d.hourly.temperature_2m },
    })
  } catch {
    return Response.json({ error: 'Weather source did not answer' }, { status: 502 })
  }
}
