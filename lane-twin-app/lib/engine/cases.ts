import { CARGO, CONSTANTS as C } from './constants'
import type { HeatCase } from './heat'

const NHB_MASS = 1_250_000
/** The chamber keeps its size, walls and cooling plant when fewer bags are loaded. Above this load it grows with the load. */
const CHAMBER_KG = 500_000
const BULK = C.tuberDensity.value * (1 - C.pilePorosity.value) // kg per m3 of stacked potato
const CP_POTATO = CARGO['potato-table'].cpJkgK.value
const CP_VACCINE = CARGO['vaccine-freeze-sensitive'].cpJkgK.value
const airCap = (m3: number) => m3 * 1.2 * 1006
const leak = (ach: number, m3: number) => (ach / 86400) * m3 * 1.2 * 1000

export function potatoRoom(p: { massKg: number; ach: number; insul: number; area500: number; resp: number; kEff: number; spareW?: number }): HeatCase {
  const m = p.massKg, full = Math.max(m, CHAMBER_KG)
  const area = p.area500 * (m / 500_000) ** (2 / 3)
  const airM3 = (full / NHB_MASS) * C.chamberVolume.value - m / C.tuberDensity.value
  return {
    massKg: m, cp: CP_POTATO, area, depth: m / BULK / area, cells: 20, outerCells: 20 * C.outerShare.value, kEff: p.kEff,
    hOff: C.airToBags.value, hOn: 0, throughStack: C.airToBagsFans.value * C.bagArea.value * m,
    ua: p.insul * C.wallGain.value * (full / NHB_MASS) ** (2 / 3),
    airHeatCap: airCap(airM3), leak: leak(p.ach, airM3), resp: p.resp, solar: 0,
    spareW: p.spareW ?? (C.spareCooling.value * full) / NHB_MASS,
  }
}

export function vaccineRoom(p: { massKg: number; ach: number; u: number; areaPerKg: number; spareW?: number }): HeatCase {
  const scale = Math.max(1, p.massKg / 1000) // 10 m3 up to 1,000 kg, the largest load heat_check.py puts in it
  const ua = p.u * C.vaccineRoomArea.value * scale ** (2 / 3)
  return {
    massKg: p.massKg, cp: CP_VACCINE, area: p.areaPerKg * p.massKg, depth: 1, cells: 1, outerCells: 1, kEff: Infinity,
    hOff: C.airToBags.value, hOn: C.airToBagsFans.value, throughStack: null, ua,
    airHeatCap: airCap(10 * scale), leak: leak(p.ach, 10 * scale), resp: 0, solar: 0,
    spareW: p.spareW ?? C.vaccineSpareCooling.value * ua * 38, // holding load at 43 C outside, 5 C inside
  }
}

export function potatoTruck(p: { massKg: number; body: 'reefer-off' | 'tarpaulin'; k: number; kEff: number; resp: number; solar: number }): HeatCase {
  const size = (p.massKg / 10_000) ** (1 / 3)
  const depth = C.stackDepth.value * size
  const cells = Math.max(4, Math.min(48, Math.round(depth / 0.01)))
  const box = C.reeferArea.value * Math.max(1, p.massKg / 20_000) ** (2 / 3)
  const tarp = p.body === 'tarpaulin'
  return {
    massKg: p.massKg, cp: CP_POTATO, area: p.massKg / BULK / depth, depth, cells,
    outerCells: Math.min(cells, Math.max(1, Math.round((C.outerDepth.value / depth) * cells))), kEff: p.kEff,
    hOff: tarp ? C.tarpToBags.value : C.airToBags.value, hOn: C.airToBagsFans.value, throughStack: null,
    ua: tarp ? null : p.k * box, airHeatCap: airCap((box / 6) ** 1.5), leak: 0, resp: p.resp, solar: p.solar,
    spareW: tarp ? null : Infinity,
  }
}

export function vaccineVan(p: { massKg: number; body: 'reefer-off' | 'tarpaulin'; k: number; areaPerKg: number; solar: number }): HeatCase {
  const box = C.vanArea.value * Math.max(1, p.massKg / 1000) ** (2 / 3)
  const tarp = p.body === 'tarpaulin'
  return {
    massKg: p.massKg, cp: CP_VACCINE, area: p.areaPerKg * p.massKg, depth: 1, cells: 1, outerCells: 1, kEff: Infinity,
    hOff: tarp ? C.tarpToBags.value : C.airToBags.value, hOn: C.airToBagsFans.value, throughStack: null,
    ua: tarp ? null : p.k * box, airHeatCap: airCap((box / 6) ** 1.5), leak: 0, resp: 0, solar: p.solar,
    spareW: tarp ? null : Infinity,
  }
}
