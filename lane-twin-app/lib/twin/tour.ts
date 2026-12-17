import { room1 } from '@/lib/data'
import { initial, type State } from './store'
import { SITES, type Config, type Sensor, type StopId } from './sites'

export type TourStep = {
  title: string
  text: string
  /** Builds the screen for this step from a clean state. Steps can be opened in any order. */
  set: (s: State) => Partial<State>
  /** Element to point at: the value of its data-tour attribute. */
  point?: string
  /** Seconds before the tour moves on by itself. */
  hold: number
}

const keep = (s: State): State => ({ ...initial(), tour: s.tour, log: s.log })
const sensor = (kind: Sensor['kind'], room = '1'): Sensor => ({ id: `tour-${kind}`, kind, room, x: NaN, y: NaN, z: NaN, yaw: 0 }) // NaN = use the room's own mounting point
const withConfig = (s: State, id: StopId, patch: Partial<Config>) => ({ ...s.config, [id]: { ...s.config[id], ...patch } })
const pickIncident = (s: State, id: StopId, incident: string) => ({ ...s.incident, [id]: SITES[id].incidents.find((i) => i.id === incident)! })
const both = [sensor('air'), sensor('stock')]

export const TOUR: TourStep[] = [
  {
    title: 'Three sites and a truck', text: 'One admin looks after all of them from here.',
    set: (s) => ({ ...keep(s) }), hold: 7,
  },
  {
    title: 'Everything goes wrong at once', text: 'The twin runs each incident and shows who needs help first.',
    set: (s) => ({ ...keep(s), playing: true }), point: 'order', hold: 15,
  },
  {
    title: 'Set up a site', text: 'Pick the cargo. Its limits come with it, and the admin can tighten them.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'potato', setup: true, config: withConfig(k, 'potato', { sensors: [] }) } }, point: 'cargo', hold: 9,
  },
  {
    title: 'Place the sensors', text: 'One JediSense node for the room air, one probe in the bags.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'potato', setup: true, config: withConfig(k, 'potato', { sensors: both }) } }, point: 'sensors', hold: 9,
  },
  {
    title: 'Cut the power', text: 'The air alarm sounds in minutes. The bags take hours. The twin shows the difference.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'potato', playing: true, config: withConfig(k, 'potato', { sensors: both }) } }, point: 'answer', hold: 16,
  },
  {
    title: 'Change the setup, run it again', text: 'Same cut, with backup power after 30 minutes.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'potato', playing: true, config: withConfig(k, 'potato', { sensors: both, backupMin: 30 }) } }, point: 'timeline', hold: 14,
  },
  {
    title: 'The same cut in a vaccine store', text: 'Vaccine, 2 to 8 °C. The same twin, with another cargo and other limits.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'vaccine', playing: true, config: withConfig(k, 'vaccine', { sensors: both }) } }, point: 'answer', hold: 15,
  },
  {
    title: 'Too cold is also an incident', text: 'A plant that sticks on can freeze vaccine. Heat records do not show that.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'vaccine', playing: true, incident: pickIncident(k, 'vaccine', 'stuck') } }, point: 'timeline', hold: 13,
  },
  {
    title: 'Held at the airport', text: 'The flight is late and the pallet stands in the sun. Its outer cartons pass 8 °C within minutes.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'airport', playing: true } }, point: 'answer', hold: 15,
  },
  {
    title: 'Act, and see what it changes', text: 'Moving the pallet early cuts the time over the limit. The dim line shows the wait without it.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'airport', hour: 1.4, action: { ...k.action, airport: { hour: 1.2 } }, playing: true } }, point: 'timeline', hold: 13,
  },
  {
    title: 'Held on the road', text: 'A covered truck has no cooling of its own. The same twin follows the cargo out of the store.',
    set: (s) => ({ ...keep(s), stop: 'truck', playing: true }), point: 'answer', hold: 14,
  },
  {
    title: 'Walk through the store', text: 'Use the arrow keys or drag. Every room and sensor is where it would be.',
    set: (s) => { const k = keep(s); return { ...k, stop: 'potato', walk: true, config: withConfig(k, 'potato', { sensors: both }) } }, hold: 14,
  },
  {
    title: 'Your turn', text: 'Open any site, change its setup, and build your own incident.',
    set: (s) => ({ ...keep(s) }), hold: 10,
  },
]

export const ABOUT = [
  ['What is simulated', 'Every incident and forecast, and the sensors and alerts shown with them. People, traffic and single buildings are illustration. The sites are examples: the vaccine store and the air cargo terminal are not models of real buildings, and these incidents did not happen there.'],
  ['What is real', 'Land colour, terrain, main roads, rivers, the truck route and outdoor weather. Towns stand where the satellite mosaic shows built-up land. The ground between sites is compressed and heights are exaggerated. Site positions are town centres, not exact addresses.'],
  ['Room temperature', `The potato store starts at ${room1.c[room1.c.length - 1].toFixed(1)} °C, the last reading in the JediSense sandbox (15 Dec 2026). It is test data from one room. No device is streaming now.`],
  ['The forecast', 'A heat balance of room air, outer stock and inner stock. Published constants are named with their source and the rest are marked assumed, under Why. It has not been checked against measured stock temperature.'],
] as const
export const CREDITS = 'Map data © OpenStreetMap contributors (ODbL). Routes by OSRM. Elevation by Mapzen on AWS Open Data. Land colour: EOxCloudless 2016 by EOX, CC BY 4.0, with modified Copernicus Sentinel data. Weather by Open-Meteo. Potato prices from data.gov.in.'
