# Lane Twin v2: one world, many sites

The truth rules, colours and type rules in `docs/BUILD.md` still hold. This file replaces its screens and file ownership.

## What the owner asked for
1. Several facilities go through trouble, not one: a potato cold store, a vaccine store, cargo stuck too long at an airport, plus a truck on the road.
2. The person using it is the **admin**. The demo walks through configuration as well as readings.
3. One continuous 3D world in our own style. People can move through it and walk inside the buildings.
4. Far less text. Minimal screens. Detail only on request.
5. Incidents are dynamic: built from steps the admin can edit, not three fixed tabs.

## The world
- 1 unit = 1 metre for models. Y up. North is -Z, east is +X.
- Ground between sites is real terrain and real roads, compressed: 1 unit = 90 m of map. Heights are exaggerated. Say so in About.
- The camera is never cut. It flies from the whole lane down to a site and, in walk mode, through its doors.
- Stops: `potato` (Modasa), `truck` (on the Modasa road), `vaccine` (Gandhinagar), `airport` (Ahmedabad).
  All are example sites. The vaccine store and airport terminal are not models of real buildings and the incidents did not happen there.

## Look
Near-black ground (#0d0d0c to #1a1a17) with fine contour lines, off-white architecture, one lime (#d7ff4f) for the live road, the selection and
JediSense nodes. Amber #e0a43a = watch, red-orange #e5553d = act. Warm key light, long soft shadows, dark haze at the horizon.
No neon glow, no bloom, no gradients on UI, no emoji, 0 radius, 1px borders, sentence case.

## Stock colour
Jute or white in range, amber near the limit, red past it. Colour always means forecast stock temperature against the admin's limits.

## Files and owners
- models A: `models-src/vaccine-store*`, `models-src/van*` and their GLB + nav files
- models B: `models-src/air-*` and their GLB + nav files
- models C: `models-src/kit-*`, `public/models/cold-store.nav.json`
- engine (Codex): `lib/engine/**`
- world (Codex): `components/world/**`
- interface (Codex): `components/ui/**`, `app/globals.css`
- lead: `lib/twin/**`, `data/**`, `app/**`, `scripts/**`, everything else

Nobody but the lead runs git, installs, builds, a dev server or a deploy. Type-check with `npx tsc --noEmit` and ignore errors in files you do not own.

## Model files
GLB in `public/models/`, metres, Y up, front towards +Z, origin at ground level in the middle of the footprint. Under 1.2 MB and 60k triangles each.
Same material palette as `models-src/cold-store.sculta`. Screens, number plates and signs stay blank. No logos, no airline livery.
Every building is **walkable**: doors stand open and are at least 1.3 m wide and 2.2 m high, floors are flat, steps have a ramp beside them, aisles are at least 1.6 m.
The parts an app must lift off are separate named nodes: `roof` (everything above head height), `front-wall` (what hides the inside from +Z).

Each building also has `public/models/<name>.nav.json`:
```json
{
  "size": [x, y, z],
  "spawn": { "x": 0, "z": 0, "yaw": 0 },
  "floors": [{ "minX": 0, "maxX": 0, "minZ": 0, "maxZ": 0, "y": 1.0 }],
  "ramps": [{ "minX": 0, "maxX": 0, "minZ": 0, "maxZ": 0, "axis": "z", "from": 0, "to": 1.0 }],
  "walls": [[minX, minZ, maxX, maxZ]],
  "rooms": [{ "id": "1", "name": "Chamber 1", "minX": 0, "maxX": 0, "minZ": 0, "maxZ": 0, "y": 1.0, "height": 10 }],
  "stock": [{ "room": "1", "x": 0, "y": 1.15, "z": 0, "yaw": 0 }],
  "sensors": [{ "room": "1", "x": 0, "y": 2.0, "z": 0, "yaw": 0 }]
}
```
`walls` are the solid rectangles a walker cannot enter (walls, racks, machines), with real gaps at the doors. `spawn` is outside the main door, facing in
(yaw 0 looks towards -Z, positive turns left). `stock` lists where the app puts stock pieces. `sensors` lists good mounting points: one on a wall, one in the stock, per room.
