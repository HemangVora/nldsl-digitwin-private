import * as THREE from 'three'
import { distance, type Ground, type Point } from './ground'
import { place, random, repeat } from './land'
import type { Load } from './site'

const CITY = ['town-low', 'town-mid', 'town-shop', 'town-tower'] as const
/** Cell of the building grid, size of a building and how many we can afford. */
const look = { cell: 9, size: 0.95, most: 2200, seed: 7, fields: 420 }

/** Puts buildings where the satellite mosaic shows built-up land, and crops where it shows fields. Positions are real in outline, single buildings are not. */
export async function town(load: Load, g: Ground, image: HTMLImageElement, free: (p: Point, room: number) => boolean) {
  const group = new THREE.Group(), w = 512, h = Math.round((w * image.height) / image.width), c = document.createElement('canvas')
  c.width = w; c.height = h
  const pen = c.getContext('2d', { willReadFrequently: true })!
  pen.drawImage(image, 0, 0, w, h)
  const px = pen.getImageData(0, 0, w, h).data, { minX, maxX, minZ, maxZ } = g.meta, r = random(look.seed)
  const colour = (x: number, z: number) => { const i = 4 * (Math.min(h - 1, Math.floor(((z - minZ) / (maxZ - minZ)) * h)) * w + Math.min(w - 1, Math.floor(((x - minX) / (maxX - minX)) * w))); return [px[i], px[i + 1], px[i + 2]] }
  const homes: { p: Point; built: number }[] = [], fields: Point[] = []
  for (let z = minZ + 12; z < maxZ - 12; z += look.cell) for (let x = minX + 12; x < maxX - 12; x += look.cell) {
    const p = { x: x + (r() - 0.5) * 3, z: z + (r() - 0.5) * 3 }, [a, b, d] = colour(p.x, p.z)
    // Built-up land is bright with little colour; river sand is brighter in red than blue.
    const built = (a + b + d) / 3 > 112 && d > 76 && a - d < 84 ? (a + b + d) / 3 : 0
    if (built && free(p, 9)) homes.push({ p, built })
    else if (!built && b > a * 0.95 && b > 60 && b < 120 && fields.length < 5000 && free(p, 10)) fields.push(p)
  }
  for (const list of [homes, fields]) for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [list[i], list[j]] = [list[j], list[i]] }
  const spots: THREE.Matrix4[][] = CITY.map(() => []), odd: THREE.Matrix4[][] = [[], []], kept = homes.slice(0, look.most)
  for (const { p, built } of kept) {
    const roll = r(), k = built > 165 && roll < 0.2 ? 3 : roll < 0.5 ? 0 : roll < 0.8 ? 1 : 2, m = place(p.x, g.height(p.x, p.z) - 0.1, p.z, Math.round(r() * 4) * (Math.PI / 2) + 0.35, look.size * (0.85 + r() * 0.35))
    if (r() < 0.012) odd[r() < 0.5 ? 0 : 1].push(m); else spots[k].push(m)
  }
  const [models, extra, crop, hay] = await Promise.all([Promise.all(CITY.map(load)), Promise.all(['town-temple', 'town-tank'].map(load)), load('farm-crop'), load('farm-hay')])
  console.info(`[world] town buildings ${kept.length} of ${homes.length}, fields ${fields.length}`)
  const spare = models.find(Boolean) ?? (await load('kit-house'))
  models.forEach((m, i) => { if (m ?? spare) group.add(repeat((m ?? spare)!, spots[i])) })
  extra.forEach((m, i) => { if (m) group.add(repeat(m, odd[i])) })
  const near = fields.slice(0, look.fields).map((p) => place(p.x, g.height(p.x, p.z), p.z, 0.35, 0.9))
  if (crop) group.add(repeat(crop, near))
  if (hay) group.add(repeat(hay, near.filter((_, i) => i % 9 === 0).map((m) => m.clone().setPosition(new THREE.Vector3().setFromMatrixPosition(m).add(new THREE.Vector3(6, 0, 3))))))
  return { group, centres: kept.length ? kept.map((k) => k.p) : [], count: kept.length, isBuilt: (p: Point) => kept.some((k) => distance(k.p, p) < 4) }
}

/** Real towns on the map: name, longitude, latitude, and how far east and south of the centre the name stands so it clears the sites. */
const TOWNS = [['Ahmedabad', 72.5714, 23.0225, 130, 80], ['Gandhinagar', 72.6369, 23.2156, 130, 10], ['Himatnagar', 72.9588, 23.5971, 0, 45], ['Modasa', 73.2986, 23.4626, 0, 75], ['Idar', 73.0022, 23.8386, 0, 0], ['Kapadvanj', 73.0709, 23.0237, 0, 0]] as const

/** Place names for the view of the whole lane. */
export function names(g: Ground, toWorld: (lon: number, lat: number) => Point, font: string) {
  const group = new THREE.Group()
  for (const [name, lon, lat, east, south] of TOWNS) {
    const c = document.createElement('canvas'), pen = c.getContext('2d')!, at = toWorld(lon, lat), p = { x: at.x + east, z: at.z + south }
    pen.font = `500 44px ${font}`
    c.width = Math.ceil(pen.measureText(name).width) + 24; c.height = 64
    pen.font = `500 44px ${font}`
    pen.textBaseline = 'middle'; pen.lineJoin = 'round'; pen.lineWidth = 10
    pen.strokeStyle = 'rgba(10,10,10,.8)'; pen.strokeText(name, 12, 34)
    pen.fillStyle = '#e4e2da'; pen.fillText(name, 12, 34)
    const map = new THREE.CanvasTexture(c)
    map.colorSpace = THREE.SRGBColorSpace
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthTest: false, transparent: true, sizeAttenuation: false, toneMapped: false, fog: false }))
    s.scale.set((0.0165 * c.width) / c.height, 0.0165, 1)
    s.position.set(p.x, g.height(p.x, p.z) + 8, p.z)
    s.renderOrder = 10
    group.add(s)
  }
  return group
}
