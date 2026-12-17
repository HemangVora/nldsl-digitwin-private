# Plan: JediSense Lane Twin (v1, 17 Dec 2026, for review by Codex and Gemini 4 Neon)

Evidence: research/01 to 07 in this folder. Brief: 00-brief.md.

## A. The idea, unchanged in kind, sharpened by the evidence
**Problem.** Indian logistics systems record where cargo is and when it enters or leaves a stop. None of the 48 ULIP API
documents has a usable field for the cargo's condition while it waits (01). Where condition is written down, the record can be
wrong: vaccine stores in three states incl. Gujarat were out of range 24.6-43.9% of storage time, yet logbooks showed a deviation
for 5.6% of devices (02, row 1); a potato store's log read in range while the stock sprouted (02, row 2).
So after a fault or a delay, the person responsible cannot answer: is this lot still safe, for how long, and what should I do first?

**Solution.** A live twin of each place a lot waits or moves (chamber, vehicle, dock). JediSense sensors keep it in step. One
heat model estimates the temperature of the CARGO, not only the air. A cargo profile turns that into time left and an action.
One record follows the lot from store to truck.

**General by design.** One engine, one profile per cargo, each with its own damage rule (03). Profiles: potato (first proof,
Modasa), 2-8 C vaccine (demonstration only), then milk, fish, banana once their constants are fitted.

**The idea in one demo.** The same 6-hour power cut on two cargoes:
- Full potato chamber (500 t): air rises about 3 C, the pulp about 0.2 C. Answer: no loss, do not panic, ventilate for CO2.
- Small vaccine room (10 m3, 100 kg): 8 C is reached in 1 to 1.5 hours. Answer: act now.
An air-temperature alarm treats both the same. The twin gives opposite, correct decisions.

## B. What changes from draft 2
| Draft 2 | Change | Why |
| --- | --- | --- |
| "Shelf life left" for potato, in hours | Time until the cargo leaves its band, plus degree-days | Potato storage life is months (03) |
| 6-hour night cut as the emergency | Paired cut above, plus a 2 to 5 day plant failure | 6 hours does no harm to a full store (03) |
| 2 to 12 hour forecast for chambers | 24 to 72 hours for chambers; 2 to 12 for vehicles and small rooms | Thermal mass (03) |
| Novelty: "others do not forecast the plant" | "We did not find" the combination; name Centaur and Coldtivate | Claim was false (04) |
| Model and what-if "to be built" | What-if page exists in JediSense; cargo-temperature node to be built | 05 |
| FASTag counts give transit time | Context only | They hold counts, not times (01) |
| ULIP data access | "Registered; access to be requested" | Account shows no access granted (07) |
| AGMARKNET price | Consumer Affairs national price, or operator's entry | AGMARKNET is down (07) |
| Own 4G gateway "already built" | Own WiFi node; bought-in 4G/RS485 board | 05 |
| LDB figures | Not quoted | Terms bar reuse (01) |
| IP: fitting a thermal model from logged data | Cargo profile format and lot record only; no filing claimed | Existing US patent (04) |

## C. Stage 2: what must be submitted (due 18 Dec; aim before 18:00 IST, support closes then)
1. Problem & Impact: title; problem (300 words); evidence rows (5, from 02); benefits with baseline, target, time, assumption.
2. Innovation: overview; existing solution = Yes; how it differs (275-word text ready in 04); three DigiTwin rows.
3. Design: 5 capabilities; 5-stage flow; 3-5 tools; architecture diagram (PNG/PDF under 5 MB, uvera.tech style).
4. Feasibility: data sources; 3-5 features Live/Concept; risks; existing components.

**Benefits with baselines we can defend:** (a) unseen excursions: 5.6% of devices flagged by logbook vs 24.6-43.9% of time out of
range measured by loggers; target: every excursion over 15 min recorded; (b) warning time: 0 h from a threshold alarm;
(c) false alarms: air-only alarm vs cargo estimate, baseline measured in the first weeks; (d) lots with a record from store
to destination: 0 today at the pilot site. The owner's loss figure goes in only if the owner gives it.

**Prototype features and status**
| # | Feature | Status to declare |
| --- | --- | --- |
| 1 | Live chamber twin on a 3D scene from JediSense readings | Live only for what runs today: readings, alerts, fitted room model |
| 2 | Paired what-if: same power cut, two cargoes, opposite decisions | Concept (power-cut what-if for a room exists) |
| 3 | Multi-day plant failure: which chamber first, time to band exit | Concept |
| 4 | Truck held in heat, carrying the store's history | Concept |
| 5 | Alert with deadline and action, logged with the outcome | Concept (threshold alerts exist) |

**Data sources row by row:** JediSense sensors (real-time); IMD weather (real-time); Consumer Affairs daily prices
(daily); ULIP FASTag, AGMARKNET, CWC warehouse (planned, access to be requested); IHMCL counts (historical, context).

## D. Stage 3 build (29 Dec to 18 Jan), after approval
- **App:** Next.js, three.js, MapLibre with real terrain and roads, locked to the Gujarat lane so no national border is drawn.
- **Scenes:** lane map > store > chamber > lot; truck. Every asset shows a status word, its data age, and an origin tag:
  LIVE / REPLAY / SIMULATED / FORECAST. Missing data shows as missing.
- **Models:** our own, made in Sculta (store, chambers, racks, bags, compressor, truck, JediSense node). Realism from
  materials, light and shadow in three.js.
- **Engine:** air + cargo (+ outer bags) heat model, Kalman update, per-cargo damage rules; forecast error published against
  "nothing changes". Start from research/heat_check.py.
- **Simulations:** power cut, plant failure, door left open, truck held in heat, sensor dropout. Always started from real inputs.
- **Security:** sign-in, roles, encrypted links, audit log. ULIP data never on a public page.
- **Deploy:** Vercel preview first; public link only after Hemang approves.

## E. Agent team for the build
Master (owns brief, decides) > Orchestrator (order, hand-offs) > Manager (checks evidence and tests) > Workers: engine, data,
3D models, map and scene, UI, copy, QA, deploy. Design checker runs /unslop against uvera.tech. Codex and Neon review the
engine, the simulations and the design; work repeats until both agree.

## F. Open facts (asked, not assumed)
1. Owner's loss from one bad incident. 2. Link to site photos. 3. Is Adpodra the Modasa plant? 4. Is a unit streaming today?
5. Bag weight, count and potato use per chamber at Modasa. 6. Gujarat price (data.gov.in key).
Without 1 and 2, the form uses published evidence only and describes the site as our team's field observation.
