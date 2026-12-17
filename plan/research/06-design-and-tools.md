# Design rules read from uvera.tech (17 Dec 2026) and tool check

## Tokens (computed styles and CSS)
- Background #080808; alternate section #0b0b0b; panel #111111 / #141414; hairlines #242424; control border #3a3a3a
- Text #f5f5f5; secondary #8a8a8a; dim #5f5f5f (below 4.5:1 on #080808: decoration only, never for status text)
- One accent: #d7ff4f (lime), used for the primary button, live dots and the single highlighted bar
- Type: Space Grotesk 700 for headings (56/46 px, letter-spacing about -0.03em); 400 body; JetBrains Mono 11 px,
  uppercase, +0.1em, for labels, codes, readings ("01 / SERVICES", "IX-03")
- Shape: 0 px radius everywhere, 1 px borders, no shadows, no gradients; ruled tables for lists; numbered sections
- Pattern to reuse: the "Operations sync" table with a live clock and a status word per row

## Extension needed for a twin (not on the site; propose, then ask Uvera)
- Status needs more than one colour: OK = #f5f5f5 outline, LIVE = lime, WATCH = amber, ACT NOW = red.
  Every status carries a word and a shape as well as a colour.
- Data origin tag on every value: LIVE / REPLAY / SIMULATED / FORECAST.

## 3D
- Sculta 0.4.7 via npx runs here; smoke test passed (watertight flange; GLB, PNG and SVG written). Four MCP tools respond.
  No config files changed. A test reefer truck (8 parts, 90 KB GLB) built in 0.1 s.
- Good for: cold store, chambers, racks, bags, compressor, truck, sensor, toll gate, port crane. Flat-shaded preview looks
  plain; the realism must come from three.js materials, lighting and shadows. Weak for: people, plants, terrain.
- Terrain and roads: real map data, not modelled.

## Map risk
The jury is Indian government-linked. Any map must show India's official external boundaries. Keep the camera locked to
the Gujarat lane (no national borders in frame) or use a Survey of India boundary. Attribution for map data on screen.

## Design check: /unslop (plugin heydamir/unslop, read from disk; the Skill tool does not load it in this session)
Applied to the architecture diagram now and to every app screen in Stage 3. Its own rule: a real brand is kept.
- Kept from Uvera where the two differ: square corners, Space Grotesk 700 headings, near-black and lime.
- Taken from unslop: sentence-case labels in the twin UI (uppercase mono only for section codes), 4 px spacing grid,
  one accent, tabular figures, one bright element per screen (the 3D lane), no glow, no gradients, no looping pulse
  except on a value that is really live, no stat cards with decorative sparklines.
- Overridden by Hemang: unslop allows "mock data that looks real". We use no mock data. An empty source shows as empty.
