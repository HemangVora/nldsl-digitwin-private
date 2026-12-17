import type { CargoId, CargoProfile, Constant, Insulation, VvmType } from './types'

const NHB = 'NHB cold storage standard cs1.pdf'
const sourced = (value: number, unit: string, source: string, range?: [number, number]): Constant =>
  ({ value, unit, source, assumed: false, ...(range && { range }) })
const assumed = (value: number, unit: string, why: string, range?: [number, number]): Constant =>
  ({ value, unit, source: `ASSUMED: ${why}`, assumed: true, ...(range && { range }) })

/** Values and sources follow plan/research/heat_check.py. Entries marked "not in heat_check.py" are additions. */
export const CONSTANTS = {
  respiration3C: sourced(0.018, 'W/kg', `${NHB} p.51 (quoting ASHRAE 2006)`),
  respiration15C: sourced(0.027, 'W/kg', `${NHB} p.51 (quoting ASHRAE 2006)`),
  respirationFactor: sourced(1, 'x NHB rate', 'Low: Sutton Bridge Report 6 pt 2 (1973) Table 1. High: USDA AH66 intro table', [0.0117 / 0.019, 0.0356 / 0.0194]),
  wallGain: sourced(12350 / 39, 'W/K per 1,250 t chamber', `${NHB} pp.50-52; scaled to the load by (mass)^(2/3)`),
  chamberVolume: sourced(21 * 16 * 13.7, 'm3 per 1,250 t', `${NHB} p.38`),
  spareCooling: sourced(84450 - 32930, 'W per 1,250 t', `${NHB} pp.40-41, pull-down minus holding load; scaled by mass`),
  wetBulb: assumed(22.1, 'C', `humidity of a Delhi design day (${NHB} p.50), held for every hour; capped at the outside temperature`),
  tuberDensity: sourced(1089, 'kg/m3', 'Empa engrXiv 2292 Table 2.5'),
  pilePorosity: assumed(0.4, 'fraction', 'no source opened'),
  airToBags: assumed(3, 'W/m2 K', 'still air to bags with fans off'),
  airToBagsFans: assumed(8, 'W/m2 K', 'moving air to bags; the value heat_check.py uses for a bag in moving air'),
  bagArea: assumed(1.5 / 50, 'm2/kg', 'a 50 kg bag with 1.5 m2 of face, as in heat_check.py; once fans run, air is taken to reach every bag'),
  exposedBagArea: assumed(1000, 'm2 per 500 t', 'bag face that meets the room air; scaled by (mass)^(2/3)', [500, 3000]),
  stackConductivity: assumed(0.3, 'W/m K', 'bag stack in still air; heat_check.py runs 0.15 and 0.5, the middle value is ours', [0.15, 0.5]),
  outerShare: assumed(0.1, 'share of chamber stock', 'outer bags = the tenth of the stock nearest the air, as in the heat_check.py hot-spot bound; the layer itself is our addition'),
  insulationNew: assumed(1, 'x NHB wall gain', 'new-build walls; upper value is half way to "worn"', [1, 1.5]),
  insulationWorn: assumed(2, 'x NHB wall gain', 'worn walls; range is half way to the classes on each side', [1.5, 2.5]),
  insulationPoor: assumed(3, 'x NHB wall gain', 'poor walls; 3 is the highest value heat_check.py considers', [2.5, 3]),
  bodyK: sourced(0.7, 'W/m2 K', 'Tassou (Brunel) DEFRA transport slides: class limits 0.40 and 0.70; high value adds the 50 % ageing they quote', [0.4, 1.05]),
  reeferArea: assumed(75, 'm2', '20 ft class box outer surface'),
  vanArea: assumed(25, 'm2', 'small van body, for vaccine loads up to 1,000 kg'),
  solarBox: assumed(8, 'K', 'sun on a closed box, added to outside air; low value is shade or night', [0, 8]),
  solarTarp: assumed(10, 'K', 'sun on a dark tarpaulin, added to outside air; low value is shade or night', [0, 10]),
  tarpToBags: assumed(8, 'W/m2 K', 'tarpaulin to bags'),
  stackDepth: assumed(0.48, 'm at 10 t', 'depth of load behind each exposed face; scaled by (mass)^(1/3)'),
  outerDepth: assumed(0.1, 'm', 'outer bags on a truck = the outer 10 cm, as in heat_check.py'),
  vaccineRoomU: sourced(0.17, 'W/m2 K', 'WHO PQS E001/CR-FR01.3 cl. 4.2.8: 0.17 hot zone, 0.25 temperate limit', [0.17, 0.25]),
  vaccineRoomArea: assumed(28, 'm2 for a 10 m3 room', 'room 2.5 x 2 x 2 m; larger above 1,000 kg'),
  packArea: assumed(0.07, 'm2/kg', 'carton face that meets the air, about a 10 kg carton of 0.35 m; not in heat_check.py', [0.03, 0.15]),
  vaccineInsulationWorn: assumed(2, 'x WHO hot-zone U', 'worn panels; factors borrowed from the potato store', [1.5, 2.5]),
  vaccineInsulationPoor: assumed(3, 'x WHO hot-zone U', 'poor panels; factors borrowed from the potato store', [2.5, 3]),
  vaccineSpareCooling: assumed((84450 - 32930) / 32930, 'x holding load', 'same spare-to-holding ratio as the NHB potato plant; not in heat_check.py'),
  truckSpareCooling: assumed((84450 - 32930) / 32930, 'x holding load', 'truck cooling unit, same spare-to-holding ratio as the NHB potato plant; not in heat_check.py'),
  airChangesShut: sourced(2.7, 'air changes a day', 'FAO V3630E ch. 8 example, as in heat_check.py'),
  airChangesAjar: assumed(24, 'air changes a day', 'door ajar, as in heat_check.py'),
  mktEa: sourced(83144, 'J/mol', 'pharmaguideline.com MKT calculator page (default value)'),
  actionLeadHours: assumed(24, 'h', 'time to arrange repair, backup power or a move; the operator should set this; not in heat_check.py'),
} satisfies Record<string, Constant>

export const INSULATION: Record<'potato' | 'vaccine', Record<Insulation, Constant>> = {
  potato: { new: CONSTANTS.insulationNew, worn: CONSTANTS.insulationWorn, poor: CONSTANTS.insulationPoor },
  vaccine: { new: { ...CONSTANTS.vaccineRoomU, value: 1, range: [1, 0.25 / 0.17] }, worn: CONSTANTS.vaccineInsulationWorn, poor: CONSTANTS.vaccineInsulationPoor },
}

/** [C, days to end point] pairs. WHO/PQS/E006/IN05.4 Table 1a. */
export const VVM: Record<VvmType, [[number, number], [number, number]]> = {
  VVM30: [[37, 30], [25, 193]],
  VVM14: [[37, 14], [25, 90]],
  VVM7: [[37, 7], [25, 45]],
  VVM2: [[37, 2], [5, 225]],
}

const potatoCp = sourced(3433, 'J/kg K', `${NHB} p.51`)
const potatoFreeze = sourced(-1, 'C', 'USDA Handbook 66, potato: "freeze at approximately -1 C"')
const potatoSources = [`${NHB} pp.3, 51`, 'USDA Handbook 66, potato chapter']

export const CARGO: Record<CargoId, CargoProfile> = {
  'potato-seed': {
    name: 'Seed potato', bandC: [2, 4], freezeC: potatoFreeze, cpJkgK: potatoCp, respires: true,
    rule: 'Hold at 3 C, plus or minus 1 C. Warm time adds degree-days toward sprouting; cold time adds chilling risk.',
    sources: potatoSources,
  },
  'potato-table': {
    name: 'Table potato', bandC: [3, 5], freezeC: potatoFreeze, cpJkgK: potatoCp, respires: true,
    rule: 'Hold at 4 C, plus or minus 1 C. Warm time adds degree-days toward sprouting; cold time raises sugar.',
    sources: potatoSources,
  },
  'potato-chips': {
    name: 'Chipping potato', bandC: [7.2, 10], freezeC: potatoFreeze, cpJkgK: potatoCp, respires: true,
    rule: 'Hold at 7.2 to 10 C. Below the band sugar builds up and may not reverse; above it sprouting speeds up. The standard also records 11 C advice from CPRI.',
    sources: potatoSources,
  },
  'vaccine-freeze-sensitive': {
    name: 'Freeze-sensitive vaccine', bandC: [2, 8],
    freezeC: sourced(-0.5, 'C', 'WHO/IVB/06.10: freezing point about -0.5 C'),
    cpJkgK: assumed(3000, 'J/kg K', 'packed vaccine'), respires: false,
    rule: 'Hold at 2 to 8 C and never freeze. Heat exposure adds up; a freeze is a separate event that heat measures do not show.',
    sources: ['WHO/IVB/06.10 Figure 1', 'WHO/PQS/E006/IN05.4 Table 1a', 'WHO PQS E001/CR-FR01.3'],
  },
}
