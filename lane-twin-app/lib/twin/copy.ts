import type { Now } from './derive'
import type { StopId } from './sites'

/** Short next step for the card. The full reasoning sits behind "Why". Never says stock is safe or lost. */
export function nextStep(n: Now, cargoIsVaccine: boolean): { title: string; button: string; done: string } {
  if (n.leg.kind === 'stuck') return { title: 'Switch the plant to manual and stop the cold air', button: 'Stop the cold', done: 'Cooling back under control' }
  const by: Record<StopId, { title: string; button: string; done: string }> = {
    potato: { title: 'Keep the doors shut and bring in backup power', button: 'Send a generator', done: 'Generator sent' },
    vaccine: { title: 'Keep the door shut and bring in backup power', button: 'Send a generator', done: 'Generator sent' },
    truck: { title: 'Divert the truck to the nearest cold store', button: 'Divert the truck', done: 'Truck diverted' },
    airport: { title: 'Move the pallet into the cool room', button: 'Move the pallet', done: 'Pallet being moved' },
  }
  return cargoIsVaccine && n.id === 'truck' ? { ...by.truck, title: 'Divert the truck to a monitored 2 to 8 °C store' } : by[n.id]
}

export const duration = (h: number) => {
  const m = Math.round(h * 60)
  return m < 1 ? 'under 1 min' : m < 60 ? `${m} min` : h < 48 ? `${Number(h.toFixed(1))} h` : `${Number((h / 24).toFixed(1))} days`
}
export const temp = (c: number) => `${c.toFixed(1)} °C`
