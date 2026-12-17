# Plan: JediSense Lane Twin (v3.1, 17 Dec 2026; Codex AGREES 9/10 on v3; Neon not yet run)

Evidence: research/01 to 07. Brief: 00-brief.md. Earlier versions and the reviews are in reviews/.

## A. The idea
**Problem.** Indian logistics systems record where cargo is and when it enters or leaves a stop. None of the 48 ULIP API
documents we read has a usable field for the cargo's condition while it waits (01). Where condition is written down, the record
can be wrong: loggers in vaccine stores in three states, including Gujarat, caught excursions that the logbooks missed, and a
potato store's log read in range while the stock sprouted (02). At the store we surveyed, the panel shows alarms but
cannot answer: which lot is at risk first, how long is there, and what should be done?

**Solution.** One twin framework tracks assets, lots and exposure across handovers. JediSense sensors keep it in step. It estimates
the temperature of the cargo, not only of the air. Each cargo profile selects its thermal model, deterioration rules and
intervention limits. One record follows the lot from store to truck. Potato is the first validation case.

**Why it is general.** The framework (assets, lots, exposure, handover, decision log) stays the same; the profile changes. Profiles
differ in kind: potato uses time in band and degree-days, vaccine uses heat exposure plus a freeze event, fish uses ice life (03).

**Demonstrations**
1. *Main:* a SIMULATED outage started from measured chamber conditions. Each monitored zone has its own thermal response, fitted to
   measured pulp temperature, and lots are tied to zones. Output: the earliest predicted band exit among validated zones, with
   uncertainty. Where only a chamber average exists, no lot ranking is shown. CO2 and condensation risk shown only where measured.
2. *Generality:* two documented cargo rules applied to the SAME recorded temperature trace. This isolates the effect of the profile.
   The screen names the measured variable and the vaccine profile is a freeze-sensitive one. Room air is not called cargo temperature.
3. *Supporting, outside the committed features:* a SIMULATED comparison of how long a full potato chamber and a small vaccine room
   hold after the same outage. Shown only if room geometry, load, thermal properties and starting conditions are documented.
   If not, the vaccine rule is shown on the recorded trace only (demonstration 2).
The twin never states that stock is safe or lost. It gives time, uncertainty and a recommended step under the operator's own
approved procedure.

## B. What changes from draft 2
| Draft 2 | Change | Why |
| --- | --- | --- |
| Potato "shelf life left" in hours | Time to leave the band for its use (seed, table, chips), plus degree-days | 03 |
| 6-hour night cut as the emergency | Outage of any length; main case a 2 to 5 day plant failure | A full chamber's mean warms about 0.2 C in 6 h; an extreme bound for outer bags is 0.9 to 2.6 C; both are estimates, not site data (03) |
| 2 to 12 hour forecast | Intended horizon 24 to 72 h for full chambers, 2 to 12 h for vehicles and small rooms; only validated horizons are shown | 03 |
| "Others do not forecast the plant" | "For refrigerated bulk stores, we did not find this combination of chamber-specific fault forecasting, lot-level exposure carried into transport and operator-confirmed interventions"; name Centaur and Coldtivate | 04 |
| Model and what-if "to be built" | Room model, alerts and what-if exist; cargo temperature, lots, handover to be built | 05 |
| FASTag counts give transit time | Context only | 01 |
| ULIP data access | "Registered; access to be requested" | 07 |
| AGMARKNET price | Same AGMARKNET data through data.gov.in (tested 17 Dec, newest 16 Dec), shown as a price range; operator can enter own value | 07 |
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

**Benefits**
- *Claimed:* warning before a band exit. Baseline: 0 hours for an alarm set at the same limit. Target: at least 2 hours before
  confirmed exits, Y1. Assumption: forecasts validated on withheld events.
- *Claimed only once a baseline is measured on matched pilot records, otherwise left out of the form:* excursions captured;
  dispatches with a complete store-to-destination record; alarm-bypass changes logged; loss per incident (owner's figure).

**Prototype features (all five are commitments)**
| # | Feature | How it is shown | Status |
| --- | --- | --- | --- |
| 1 | Existing JediSense room model, threshold alerts and what-if | Open the running product; move the power-cut control; show the alert list; hide its placeholder shelf-life and spoilage figures | Live |
| 2 | 3D twin of one chamber, in step with readings | A sensor reading changes; the same zone changes on screen with its age | Concept |
| 3 | Outage simulation from measured inputs, operator feedback, decision log | Run an outage from the current state; operator accepts or rejects the step; the log shows it | Concept |
| 4 | Lot handover from store to vehicle, exposure carried across | Replay one recorded handover; the lot's exposure continues in the vehicle | Concept |
| 5 | Profile switch on the same recorded trace | Apply two documented cargo rules to one trace; limits and advice change, data does not | Concept |

**Sources:** JediSense sensors (real-time); IMD station weather (planned input); AGMARKNET prices via data.gov.in (updated daily; a real file is saved);
ULIP `FASTAG/01`, `AGMARKET/01`, `WAREHOUSE/01` (planned, access to be requested, not integrated); IHMCL counts (historical, context).

**Buyer and price (proposed in the Stage 1 note, not yet tested with buyers):** cold-store owners first; kit plus Rs 299 / 999 / 1,999 per chamber or vehicle a month;
free 14-day pilot. Then fleets, pharma distributors, logistics parks. Offer depositors a read-only view of their own lots.

## D. Stage 3 build (29 Dec to 18 Jan), after approval
**Must ship:** features 1 to 5. **Order:** 2, 3, 5, 4. The supporting vaccine-room comparison comes last and is not promised.
**Visual scope, kept because Hemang asked for it, sized to fit:** one three.js store scene, one truck, one real-map lane view
using existing map terrain, locked to Gujarat so no national border is drawn, with map
attribution on screen. Visual scope frozen by 4 Jan. Models are our own, made in Sculta.
**Dropped unless time remains:** extra failure types, price feeds, live ULIP, automated bypass monitoring, more cargo profiles.
- Every value shows its age and origin: MEASURED / REPLAY / SIMULATED / FORECAST. Missing data shows as missing.
- **Validation:** collect load, equipment state, outside conditions and pulp temperature at top, middle and door side. Test on
  withheld events against "nothing changes". Report error by horizon and band-exit timing. Suppress unsupported predictions.
  The existing fitted Room 1 constant (18.3 h) does not fit 500 t of stock and is not used for cargo.
- **Security:** sign-in, roles, encryption, audit log. No ULIP data on a public page.
- **Deploy:** Vercel preview; a public link only after Hemang approves.
- **Signed pilot acceptance report (Codex's idea):** before a supervised cooling-off test, record the operator's prediction, the
  twin's and "nothing changes". Then reveal the independent measurement. Report all errors, the decision taken and whether the
  owner would pay the proposed subscription. A short test does not validate a 72-hour forecast, and the report says so.

## E. Agent team for the build
Master > Orchestrator > Manager (checks evidence and tests) > Workers: engine, data, 3D models, map and scene, UI, copy, QA, deploy.
Design checker runs /unslop against uvera.tech. Codex and Neon review the engine, simulations and design.

## F. Open facts (asked, not assumed)
1. Owner's loss from one incident. 2. Link to site photos. 3. Is Adpodra the Modasa plant? 4. Is a unit streaming today?
5. Bag weight, count and potato use per chamber. 6. Can pulp probes and a supervised test be arranged by early January?
7. One participating vehicle for the handover.
**Needed before 29 Dec:** an instrumented room, identified cargo, independent pulp measurements and one vehicle. If any is missing,
the demo states exactly which parts use recorded evidence and which remain unvalidated.
