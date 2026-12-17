// Small software renderer for the kit previews: no browser, no GPU. One warm key light with a shadow map, sky fill, dark ground.
// Usage: node kit-render.mjs out.png WxH model.glb view [view ...]    view = azimuth,elevation,zoom[,targetX,targetY,targetZ]
// azimuth 0 looks at the front (+Z side), 90 at the +X side. Two or more views make a contact sheet.
import { readFileSync, writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const [out, dims, file, ...views] = process.argv.slice(2)
const [W, H] = dims.split('x').map(Number), SS = 2

const b = readFileSync(file), jn = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + jn)), bin = 28 + jn
const read = (i) => {
  const a = j.accessors[i], v = j.bufferViews[a.bufferView], w = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type]
  const [size, get] = { 5121: [1, 'readUInt8'], 5123: [2, 'readUInt16LE'], 5125: [4, 'readUInt32LE'], 5126: [4, 'readFloatLE'] }[a.componentType]
  const at = bin + (v.byteOffset ?? 0) + (a.byteOffset ?? 0), st = v.byteStride ?? size * w, o = []
  for (let k = 0; k < a.count; k++) { const e = []; for (let c = 0; c < w; c++) e.push(b[get](at + k * st + c * size) / (a.normalized ? 256 ** size - 1 : 1)); o.push(e) }
  return o
}
const sub = (a, c) => [a[0] - c[0], a[1] - c[1], a[2] - c[2]], dot = (a, c) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2]
const cross = (a, c) => [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]], unit = (a) => { const l = Math.hypot(...a) || 1; return a.map((v) => v / l) }
const tris = [], lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]
const walk = (i, up, upN) => {
  const o = j.nodes[i], [x, y, z, w] = o.rotation ?? [0, 0, 0, 1], s = o.scale ?? [1, 1, 1], t = o.translation ?? [0, 0, 0]
  const turn = (p) => { const u = [2 * (y * p[2] - z * p[1]), 2 * (z * p[0] - x * p[2]), 2 * (x * p[1] - y * p[0])]; return [p[0] + w * u[0] + y * u[2] - z * u[1], p[1] + w * u[1] + z * u[0] - x * u[2], p[2] + w * u[2] + x * u[1] - y * u[0]] }
  const to = (p) => up(turn([p[0] * s[0], p[1] * s[1], p[2] * s[2]]).map((v, k) => v + t[k])), toN = (p) => upN(unit(turn([p[0] / s[0], p[1] / s[1], p[2] / s[2]])))
  if (o.mesh != null) for (const p of j.meshes[o.mesh].primitives) {
    const v = read(p.attributes.POSITION).map(to), nr = p.attributes.NORMAL != null ? read(p.attributes.NORMAL).map(toN) : null, col = p.attributes.COLOR_0 != null ? read(p.attributes.COLOR_0) : null
    const f = p.indices != null ? read(p.indices).flat() : v.map((_, k) => k), m = j.materials?.[p.material]?.pbrMetallicRoughness ?? {}, base = m.baseColorFactor ?? [1, 1, 1, 1]
    const two = j.materials?.[p.material]?.doubleSided
    for (const q of v) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], q[k]); hi[k] = Math.max(hi[k], q[k]) }
    for (let k = 0; k < f.length; k += 3) {
      const id = [f[k], f[k + 1], f[k + 2]], g = unit(cross(sub(v[id[1]], v[id[0]]), sub(v[id[2]], v[id[0]])))
      tris.push({ p: id.map((e) => v[e]), n: nr ? id.map((e) => nr[e]) : [g, g, g], c: id.map((e) => (col ? [0, 1, 2].map((c) => base[c] * col[e][c]) : base)), metal: m.metallicFactor ?? 1, rough: m.roughnessFactor ?? 1, two })
    }
  }
  for (const c of o.children ?? []) walk(c, to, toN)
}
for (const i of j.scenes[0].nodes) walk(i, (p) => p, (p) => p)
const mid = lo.map((v, k) => (v + hi[k]) / 2), span = Math.hypot(...sub(hi, lo)), G = span * 4
const ground = { c: [1, 1, 1].map(() => [0.028, 0.028, 0.026]), n: [1, 1, 1].map(() => [0, 1, 0]), metal: 0, rough: 1, ground: true }
const scene = [...tris]
for (let a = -40; a < 40; a++) for (let c = -40; c < 40; c++) { const g = G / 40, q = [[a, c], [a, c + 1], [a + 1, c + 1], [a + 1, c]].map(([u, v]) => [mid[0] + u * g, -0.002, mid[2] + v * g]); scene.push({ ...ground, p: [q[0], q[1], q[2]] }, { ...ground, p: [q[0], q[2], q[3]] }) }

const raster = (w, h, pts, inv, put) => { // pts: screen x, y, depth, 1/w
  const [A, B, C] = pts, area = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0])
  if (Math.abs(area) < 1e-9) return
  const x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]))), x1 = Math.min(w - 1, Math.ceil(Math.max(A[0], B[0], C[0]))), y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]))), y1 = Math.min(h - 1, Math.ceil(Math.max(A[1], B[1], C[1])))
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const px = x + 0.5, py = y + 0.5, u = ((B[0] - px) * (C[1] - py) - (B[1] - py) * (C[0] - px)) / area, v = ((C[0] - px) * (A[1] - py) - (C[1] - py) * (A[0] - px)) / area, t = 1 - u - v
    if (u >= 0 && v >= 0 && t >= 0) put(y * w + x, u, v, t)
  }
}
// key light from the front left, shadow map
const L = unit([-0.55, 0.75, 0.62]), LX = unit(cross([0, 1, 0], L)), LY = cross(L, LX), S = 3000, sr = span * 0.62, smap = new Float32Array(S * S).fill(-1e9)
const toL = (p) => { const d = sub(p, mid); return [(dot(d, LX) / sr / 2 + 0.5) * S, (dot(d, LY) / sr / 2 + 0.5) * S, dot(d, L)] }
for (const t of tris) { const q = t.p.map(toL); raster(S, S, q, 0, (k, u, v, w) => { const d = u * q[0][2] + v * q[1][2] + w * q[2][2]; if (d > smap[k]) smap[k] = d }) }
const lit = (p, nl) => { const [x, y, d] = toL(p); if (x < 3 || y < 3 || x > S - 4 || y > S - 4) return 1; let s = 0; const bias = span * (0.0012 + 0.003 * (1 - nl)); for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) s += smap[(Math.floor(y) + a) * S + Math.floor(x) + c] < d + bias ? 1 : 0; return s / 25 }
const sky = (y) => { const t = Math.max(0, Math.min(1, y * 1.6 + 0.5)), u = Math.max(0, y); return [0.10 + 0.28 * t + 0.45 * u, 0.098 + 0.29 * t + 0.46 * u, 0.09 + 0.31 * t + 0.48 * u] }

const cols = views.length > 1 ? 2 : 1, rows = Math.ceil(views.length / cols), img = new Uint8Array(W * H * 3)
views.forEach((view, n) => {
  const [az, el, zoom, tx, ty, tz] = view.split(',').map(Number), w = Math.floor(W / cols) * SS, h = Math.floor(H / rows) * SS, aim = Number.isFinite(tx) ? [tx, ty, tz] : mid
  const a = az * Math.PI / 180, e = el * Math.PI / 180, D = [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)], dist = span * 1.9 / zoom, eye = aim.map((v, k) => v + D[k] * dist)
  const X = unit(cross([0, 1, 0], D)), Y = cross(D, X), F = h / 2 / Math.tan(15 * Math.PI / 180), near = dist * 0.02
  const z = new Float32Array(w * h).fill(0), buf = new Float32Array(w * h * 3).fill(0.006)
  for (const t of scene) {
    const q = t.p.map((p) => { const d = sub(p, eye), k = -dot(d, D); return k < near ? null : [w / 2 + dot(d, X) / k * F, h / 2 - dot(d, Y) / k * F, 0, 1 / k] })
    if (q.includes(null)) continue
    raster(w, h, q, 0, (k, u, v, s) => {
      const iz = u * q[0][3] + v * q[1][3] + s * q[2][3]
      if (iz <= z[k]) return
      const [f, g, i] = [u * q[0][3] / iz, v * q[1][3] / iz, s * q[2][3] / iz], mix = (m) => [0, 1, 2].map((c) => f * m[0][c] + g * m[1][c] + i * m[2][c])
      let N = unit(mix(t.n)); const P = mix(t.p), V = unit(sub(eye, P)), C = mix(t.c)
      if (dot(N, V) < 0) { if (t.two) N = N.map((m) => -m); else if (dot(cross(sub(t.p[1], t.p[0]), sub(t.p[2], t.p[0])), V) < 0) return }
      z[k] = iz
      const fog = t.ground ? Math.min(1, Math.max(0, Math.hypot(P[0] - mid[0], P[2] - mid[2]) / G * 1.5 - 0.25)) : 0
      const nl = Math.max(0, dot(N, L)), sh = nl > 0 ? lit(P, nl) : 0, hv = unit([V[0] + L[0], V[1] + L[1], V[2] + L[2]]), nh = Math.max(0, dot(N, hv)), r2 = Math.max(0.02, t.rough ** 4)
      const spec = nl * sh * Math.min(6, r2 / (Math.PI * (nh * nh * (r2 - 1) + 1) ** 2) * 0.25), fres = 0.04 + 0.96 * (1 - Math.max(0, dot(N, V))) ** 5 * (1 - t.rough)
      const R = N.map((m, c) => 2 * dot(N, V) * m - V[c]), amb = sky(N[1]), env = sky(t.rough > 0.7 ? N[1] : R[1]), key = [3.0, 2.75, 2.4]
      for (let c = 0; c < 3; c++) {
        const f0 = 0.04 * (1 - t.metal) + C[c] * t.metal
        buf[k * 3 + c] = C[c] * (1 - t.metal) * (key[c] * nl * sh / Math.PI * 1.25 + amb[c] * 0.42) + (f0 + fres * (1 - t.metal)) * (key[c] * spec * 1.5 + env[c] * 0.75)
        buf[k * 3 + c] = buf[k * 3 + c] * (1 - fog) + 0.006 * fog
      }
    })
  }
  const ox = (n % cols) * (w / SS), oy = Math.floor(n / cols) * (h / SS)
  for (let y = 0; y < h / SS; y++) for (let x = 0; x < w / SS; x++) for (let c = 0; c < 3; c++) {
    let s = 0
    for (let u = 0; u < SS; u++) for (let v = 0; v < SS; v++) { const m = buf[((y * SS + u) * w + x * SS + v) * 3 + c] * 1.15; s += Math.min(1, m * (2.51 * m + 0.03) / (m * (2.43 * m + 0.59) + 0.14)) }
    img[((oy + y) * W + ox + x) * 3 + c] = Math.round(255 * (s / SS / SS) ** (1 / 2.2))
  }
})
const crcT = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const chunk = (type, d) => { const t = Buffer.concat([Buffer.from(type), d]), o = Buffer.alloc(8 + t.length); let c = ~0; for (const v of t) c = crcT[(c ^ v) & 255] ^ (c >>> 8); o.writeUInt32BE(d.length, 0); t.copy(o, 4); o.writeUInt32BE(~c >>> 0, 4 + t.length); return o }
const raw = Buffer.alloc((W * 3 + 1) * H); for (let y = 0; y < H; y++) Buffer.from(img.buffer, y * W * 3, W * 3).copy(raw, y * (W * 3 + 1) + 1)
const head = Buffer.alloc(13); head.writeUInt32BE(W, 0); head.writeUInt32BE(H, 4); head[8] = 8; head[9] = 2
writeFileSync(out, Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]))
