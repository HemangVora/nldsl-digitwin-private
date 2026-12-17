export const palette = {
  haze: '#080808', low: '#1a1b1b', high: '#4a4a46', contour: '#e8dfc8',
  road: '#8a857a', river: '#3d6475', asphalt: '#4a4946', yard: '#6b675c', soil: '#5b4532', rock: '#2c2723', table: '#131312', paint: '#bcb9ad',
  lime: '#d7ff4f', jute: '#b79a6b', warm: '#e0a43a', hot: '#e5553d',
  panel: '#111111', border: '#3a3a3a', text: '#f5f5f5',
}
export const land = {
  relief: 125, curve: 0.85, soften: 4, depth: 46, colour: 0.72, bright: 1.3, pad: 80, blend: 150, shoulder: 7, verge: 16, edge: 115,
  width: 0.68, fadeFrom: 740, fadeTo: 2050,
  street: 0.9, river: 1.6, route: 5, dash: 0.16, period: 5, trail: 2,
  roadY: 0.065, parking: { potato: 84, vaccine: 60, airport: 84 },
}
export const lights = {
  sun: '#ffefd9', strength: 3.15, direction: [-80, 46, 52] as const,
  sky: '#dbe6ff', bounce: '#7e715c', ambient: 0.63, environment: 0.24,
  exposure: 1, shadow: 2048, bias: -0.00022, normalBias: 0.045, radius: 3,
  nearFog: 130, farFog: 490, inside: '#fff1dc', power: 24, off: 0.2,
}
export const view = {
  desktop: 900, lift: 14, card: 344, side: 328, bottom: 176, top: 64, mobileBottom: 0.33,
  fov: 39, walkFov: 68, flight: 2.4, reduced: 0.22, drift: 0.018,
  network: { yaw: 0.3, elevation: 34, margin: 1.06 },
  potato: { yaw: 0.37, elevation: 38, margin: 1.2, lift: 14 },
  vaccine: { yaw: 0.4, elevation: 40, margin: 1.02, lift: 40 },
  airport: { yaw: 0.42, elevation: 40, margin: 1.0, lift: 44 },
  truck: { side: 0.91, elevation: 20, distance: 19, aimY: 1.7, follow: 4 },
  minRadius: 3, maxRadius: 4500, maxPolar: 1.52, clearance: 1.25,
  near: 0.04, far: 1500, labelGap: 6, labelLift: 10,
}
export const scale = {
  site: 420, siteMax: 2, truck: 70, truckMax: 6, stock: 260,
  sensor: 7, walkSensor: 2.5, ghost: 0.58, wheel: 0.5,
  treeMin: 0.75, treeSpread: 0.53,
}
export const motion = {
  eye: 1.65, radius: 0.35, cell: 0.4, walk: 2.2, hurry: 4.4, turn: 0.005,
  lookAhead: 1.6, pitch: 1.36, stick: 44, fan: 9, pulley: 6,
  lift: 8, openRate: 1.5, swing: 1.3, slide: 2.2, glide: 4,
  vibration: 0.015, frequency: 47, neutral: 0.52, warm: 0.55, hot: 1.35,
}
export const yard = {
  seed: 29413, treeStep: 30, houses: 16, clearance: 10, gate: 8,
  compressor: [29.6, 1.035, -5.2] as const,
  freighter: [0, 0, -44] as const, tug: [14, 0, -20] as const,
  fallback: { potato: [59, 14, 27], airport: [46, 10, 32], vaccine: [22, 6, 15] } as const,
}
export const performanceBudget = { dpr: 2, low: 1.25, slowFps: 49, sampleMs: 1000 }
