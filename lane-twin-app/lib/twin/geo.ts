/** Map to world units. Must match scripts/bake-world.py: 1 unit = 90 m, centred on 72.95 E, 23.35 N, north = -Z. */
const M = 90, LON0 = 72.95, LAT0 = 23.35
const KX = (111320 * Math.cos((LAT0 * Math.PI) / 180)) / M, KZ = 110574 / M
export const toWorld = (lon: number, lat: number) => ({ x: (lon - LON0) * KX, z: -(lat - LAT0) * KZ })
