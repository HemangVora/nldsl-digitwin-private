# Lane Twin

Demo digital twin of temperature-sensitive cargo across a potato cold store, a vaccine store, an air cargo terminal and the road between them, by Uvera (JediSense). Built for desktop.

    npm install --legacy-peer-deps
    npm run dev
    npm test

- `lib/engine`: heat, exposure and advice calculations. No dependencies. Every constant carries its source and an assumed flag.
- `lib/twin`: sites, incidents, shared state, forecasts and the guided tour. `twin.test.ts` checks that the tour's claims match the model.
- `components/world`: the 3D world (three.js), walking and the camera. Tunable numbers are in `look.ts`.
- `components/ui`: the admin screens.
- `public/world`: real terrain, roads, rivers and routes, written by `scripts/bake-world.py`.
- `models-src`: our own 3D models in Sculta; `build.sh` writes `public/models`.
- `app/api/readings`: JediSense live feed. Set `JEDISENSE_FEED_URL` and `JEDISENSE_FEED_TOKEN`. Contract: `docs/live-feed-prompt.md`.

Room 1 readings are JediSense sandbox data, not field evidence. All sites are examples and all incidents are simulated; the buildings are not surveys of real ones.
