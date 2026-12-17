# Lane Twin v3: a working place

The owner's words about v2: "so plain", "the map is very 2D, make it 3D", "too minimalistic right now", "have some data around it, have some things
going on around it, have some people working around it, create using Blender". Desktop only: no phone work.
`docs/WORLD.md` and the truth rules in `docs/BUILD.md` still hold, except that "minimal" now means well organised, not empty.

## Picture to aim for
A large physical scale model of north Gujarat on a dark table, lit by low afternoon sun: thick cut edges, raised hills, real land colour, towns, traffic on
the highway, people and forklifts at work, an aircraft at the apron. Busy with purpose: every moving thing has a job. Colours natural and a little muted;
lime stays for JediSense, the live route and the selection.

## Truth
People, traffic, town buildings and yard work are illustration, and About says so. They react to the simulated incident, never to pretend live data.
Real data is named with source and time: weather (Open-Meteo), potato price (data.gov.in), terrain, roads, land colour. Simulated values stay under "Simulated".

## Models made in Blender
Blender 5 runs headless: `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup -P script.py -- args`. One Blender process at a time on this Mac
(16 GB): take the lock with `until mkdir /tmp/lane-blender.lock 2>/dev/null; do sleep 3; done` and always `rmdir` it after.
Sources are Python scripts in `models-src/blender/`. Output GLB in `public/models/`: metres, Y up, origin on the ground, no textures over 512 px, no downloaded assets,
no logos or readable signs. Preview with Eevee or Workbench to `models-src/previews/` and look at the PNG before calling it done.

| File | Owner | Contents |
| --- | --- | --- |
| `worker.glb` | people | One skinned, rigged adult worker, under 5,000 triangles, facing +Z, 1.7 m. Materials named `skin`, `hair`, `shirt`, `vest`, `trousers`, `shoes`, `helmet`, so the app can recolour each. Clips: `idle`, `walk` (in place, 1.3 m/s), `carry` (walking with both arms holding a box), `push` (walking, hands on a trolley bar), `inspect` (standing, reading a tablet), `wave` (directing a vehicle), `run` (2.6 m/s). Seamless loops at 24 fps. Separate nodes `tool-tablet`, `tool-box` parented to the hands, hidden by the app when unused |
| `veh-car.glb`, `veh-auto.glb`, `veh-bus.glb`, `veh-bike.glb`, `veh-tractor.glb`, `veh-lorry.glb` | vehicles | Indian road vehicles, front towards -X, wheels as `wheel-*` nodes spinning about local Z, under 3,500 triangles each, body material named `paint` |
| `town-low.glb`, `town-mid.glb`, `town-shop.glb`, `town-tower.glb`, `town-temple.glb`, `town-tank.glb` | vehicles | Town buildings under 700 triangles each, flat roofs, balconies, water tanks, colour as vertex colours or a few flat materials |
| `farm-crop.glb`, `farm-hay.glb`, `farm-pump.glb` | vehicles | A 10 x 10 m patch of crop rows under 900 triangles, a hay stack, a small pump house |

## Code
- `components/world/life/**` (Codex): people, traffic, aircraft, yard work.
- `components/world/town.ts` and the land, light and camera (lead).
- `components/ui/**`, `app/globals.css` (data builder).
- `lib/**`, `data/**`, `app/**`, `World.tsx` (lead).
No git, installs, builds or servers for anyone but the lead.

`components/world/life/index.ts` exports:
```ts
export type LifeContext = {
  scene: THREE.Scene; load: Load; still: boolean
  ground: Ground; level: (p: Point) => number          // road surface height
  lanes: Road[]                                          // the two highways, potato-airport first
  roads: Point[][]                                       // other main roads, world units
  houses: Building[]                                     // .group, .nav, .walk, .id
}
export async function createLife(c: LifeContext): Promise<{
  update(dt: number, s: { state: State; now: Record<StopId, Now>; camera: THREE.Camera; time: number }): void
  dispose(): void
}>
```
