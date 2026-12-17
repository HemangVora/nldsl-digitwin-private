# Plan: JediSense Lane Twin (v2, 17 Dec 2026)

Evidence: research/01 to 07. Brief: 00-brief.md. Version 1 and the reviews are in reviews/.

## A. The idea
**Problem.** Indian logistics systems record where cargo is and when it enters or leaves a stop. None of the 48 ULIP API
documents we read has a usable field for the cargo's condition while it waits (01). Where condition is written down, the record
can be wrong: loggers in vaccine stores in three states, including Gujarat, caught excursions that the logbooks missed, and a
potato store's log read in range while the stock sprouted (02). After a fault or a delay, the person responsible cannot answer:
which lot is at risk first, how long is there, and what should be done?

**Solution.** One twin framework tracks assets, lots and exposure across handovers. JediSense sensors keep it in step. It estimates
the temperature of the cargo, not only of the air. Each cargo profile selects its thermal model, deterioration rules and
intervention limits. One record follows the lot from store to truck. Potato is the first validation case.

**Why it is general.** The framework (assets, lots, exposure, handover, decision log) stays the same; the profile changes. Profiles
differ in kind: potato uses time in band and degree-days, vaccine uses heat exposure plus a freeze event, fish uses ice life (03).

**Demonstrations**
1. *Main:* a SIMULATED outage started from measured chamber conditions. Output: time until the warmest monitored lot leaves its
   band for its stated use, with uncertainty. CO2 and condensation risk shown only where measured.
2. *Generality:* two documented cargo rules applied to the SAME recorded temperature trace. This isolates the effect of the profile.
3. *Supporting, labelled SIMULATED:* an outage of the same length in a full potato chamber and a small vaccine room, with each
   store's size, load, start and outside temperature on screen. It shows that an air alarm alone cannot rank urgency. Vaccine
   inputs are published WHO figures plus stated loads, not site data.
The twin never states that stock is safe or lost. It gives time, uncertainty and a recommended step under the operator's own
approved procedure.

## B. What changes from draft 2
| Draft 2 | Change | Why |
| --- | --- | --- |
| Potato "shelf life left" in hours | Time to leave the band for its use (seed, table, chips), plus degree-days | 03 |
| 6-hour night cut as the emergency | Outage of any length; main case a 2 to 5 day plant failure | A full chamber's mean warms about 0.2 C in 6 h; outer bags could gain 0.9 to 2.6 C (03) |
| 2 to 12 hour forecast | 24 to 72 h for full chambers; 2 to 12 h for vehicles and small rooms | 03 |
| "Others do not forecast the plant" | "We did not find this combination of chamber-specific fault forecasting, lot-level exposure carried into transport and operator-confirmed interventions"; name Centaur and Coldtivate | 04 |
| Model and what-if "to be built" | Room model, alerts and what-if exist; cargo temperature, lots, handover to be built | 05 |
| FASTag counts give transit time | Context only | 01 |
| ULIP data access | "Registered; access to be requested" | 07 |
| AGMARKNET price | Stock value entered by the operator (exists in the app); Consumer Affairs national price as context | 07 |
| Own 4G gateway "already built" | Own WiFi node; bought-in 4G/RS485 board | 05 |
| LDB figures | Not quoted | 01 |
| IP: thermal model fitting | Cargo profile format and lot record; no filing claimed | 04 |

## C. Stage 2 form (due 18 Dec; aim before 18:00 IST)
1. **Problem & Impact.** Title, problem, 5 evidence rows in this order: potato log case, ammonia leak case, vaccine loggers,
   customs committee, apple trucks. The owner's loss figure only if the owner gives it.
2. **Innovation.** Overview; existing solution = Yes; difference text from 04, edited to match section B; three DigiTwin rows.
3. **Design.** 5 capabilities; all 15 process-flow cells; 3 to 5 tools with reasons; a new architecture diagram.
4. **Feasibility.** Sources with URL, type, purpose; features; risks with impact and mitigation; components with owner, licence,
   status (HiveMQ Cloud = commercial licence). Every portal placeholder cleared.

**Benefits (each with baseline, target, time, assumption)**
| Benefit | Baseline | Target | Assumption |
| --- | --- | --- | --- |
| Excursions captured | Measured in weeks 1 to 4 by matching the pilot's logs to a reference logger | Y1: 100% of excursions over 15 minutes | Continuous sensor coverage |
| Warning before a band exit | Zero for an alarm set at the same limit | Y1: at least 2 hours before confirmed exits | Forecast validated on withheld events |
| Dispatches with a store-to-destination record | To be confirmed by the site | Y1: 100% of pilot dispatches | One unit rides with each dispatch |
| Alarm-bypass changes logged | Nine of 11 alarms can be bypassed at the panel (site survey) | Y1: 100% logged | Panel builder gives the register map |

**Prototype features**
| # | Feature | Status |
| --- | --- | --- |
| 1 | Existing JediSense room model, threshold alerts and what-if interface | Live |
| 2 | 3D twin of one chamber, in step with sensor readings | Concept |
| 3 | Fault simulation from measured inputs, with operator feedback and a decision log | Concept |
| 4 | Lot handover from store to vehicle, exposure carried across | Concept |
| 5 | Cargo profile switch on the same recorded trace | Concept |

**Sources:** JediSense sensors (real-time); IMD station weather (planned input); Consumer Affairs prices (historical, daily);
ULIP FASTag, AGMARKNET, CWC warehouse (planned, access to be requested); IHMCL counts (historical, context).

**Buyer and price (from the Stage 1 note):** cold-store owners first; kit plus Rs 299 / 999 / 1,999 per chamber or vehicle a month;
free 14-day pilot. Then fleets, pharma distributors, logistics parks. Offer depositors a read-only view of their own lots.

## D. Stage 3 build (29 Dec to 18 Jan), after approval
**Must ship:** features 2, 3 and 4 above, on real inputs. **Then:** feature 5 and the supporting vaccine simulation.
**Visual scope, kept because Hemang asked for it, sized to fit:** one three.js store scene, one truck, one real-map lane view
using existing map terrain, locked to Gujarat so no national border is drawn. Models are our own, made in Sculta.
**Dropped unless time remains:** extra failure types, price feeds, live ULIP, more cargo profiles.
- Every value shows its age and origin: MEASURED / REPLAY / SIMULATED / FORECAST. Missing data shows as missing.
- **Validation:** collect load, equipment state, outside conditions and pulp temperature at top, middle and door side. Test on
  withheld events against "nothing changes". Report error by horizon and band-exit timing. Suppress unsupported predictions.
  The present 18.3 h room constant describes the air sensor's response, not 500 t of stock, and is not used for cargo.
- **Security:** sign-in, roles, encryption, audit log. No ULIP data on a public page.
- **Deploy:** Vercel preview; a public link only after Hemang approves.
- **Pilot prediction challenge (Codex's idea):** before a supervised cooling-off test, the operator and the twin each write down
  a prediction. Compare both with the measured result, and record what the operator says it is worth.

## E. Agent team for the build
Master > Orchestrator > Manager (checks evidence and tests) > Workers: engine, data, 3D models, map and scene, UI, copy, QA, deploy.
Design checker runs /unslop against uvera.tech. Codex and Neon review the engine, simulations and design.

## F. Open facts (asked, not assumed)
1. Owner's loss from one incident. 2. Link to site photos. 3. Is Adpodra the Modasa plant? 4. Is a unit streaming today?
5. Bag weight, count and potato use per chamber. 6. Can pulp probes and a supervised test be arranged by early January?
If 6 fails, features 2 to 4 run on any real cold room we can instrument, and the demo says which one.
