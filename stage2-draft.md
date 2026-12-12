# Stage 2 draft: JediSense Lane Twin

Draft 2 of 12 Dec 2026 for team review. Not entered in the portal. Due 18 Dec.

Every `[NEEDS SACHIN: ...]` is a fact I do not have and did not invent. Facts about the Modasa site come from the Stage 1 concept note (11 Nov 2026). Facts about data sources come from the research in `data-sources/`. Facts about other products come from a web search on 12 Dec; see "Sources for the competitor section" at the end.

Changes from draft 1 are listed at the end.

---

## Step 1. Problem & Impact

### Solution Title

JediSense Lane Twin: a shelf-life digital twin for condition-sensitive cargo, from cold store to destination

### i. Problem Statement (limit 300 words)

Perishable and temperature-sensitive cargo loses value between the cold store and the buyer, and nobody sees it happen. No one holds one picture of a lot's condition and remaining shelf life across the store and the road, so nobody acts before the loss.

At our pilot site, Modern Cold Storage near Modasa (5 ammonia chambers, about 50,000 bags), the plant already has a PLC, a touchscreen panel and 11 alarms. The panel shows pressures and alarm states now. It cannot say how long the stock stays safe if a compressor or the power fails, and nine of the eleven alarms can be bypassed from the same screen. The gap is prediction, not data collection. [NEEDS SACHIN: the owner's loss from one bad incident, in ₹ and bags.]

Once a lot leaves the store, visibility ends. No public source listed for this challenge gives a live cold-chain feed, and fresh produce moves without e-way bills, so it is absent from that record too. The LEADS 2023 report dropped its cold storage capacity indicator "due to absence of data".

Current approaches fall short in three ways. Monitoring stops at the store wall. Threshold alarms fire after the damage, and say nothing about shelf life already used. Dispatch and pre-cooling are decided by phone and experience, with no way to test a decision first.

A digital twin is needed because the question is about the future: will this lot survive the next 10 hours, and what is the cheapest action if not? That needs a model of the store, the truck and the cargo, kept in step with live readings.

Lane Twin fills this gap with one engine and swappable cargo profiles: potato first, a 2 to 8 °C vaccine profile second, other condition-sensitive cargo after that.

### ii. Supporting Evidence (1 to 5 rows, 100 words each)

1. **Source:** [NEEDS SACHIN: a link we can give for the site survey, for example a shared folder of the plant-room photos and panel screens]
   **Comments:** Field observation by our team at Modern Cold Storage near Modasa, Aravalli district. Five chambers, about 50,000 bags, Kirloskar KCX-3 ammonia compressor on a 75 HP motor, Wecon touchscreen panel. Eleven alarms, nine of which can be bypassed from the same screen. The panel shows current pressures but no forecast of how long stock stays safe after a fault. RS485 and Ethernet ports are open, so values can be read over Modbus without rewiring.

2. **Source:** [NEEDS SACHIN: owner interview note or letter]
   **Comments:** [NEEDS SACHIN: what the owner said about one bad incident: what failed, how many bags, how many rupees, how they found out.]

3. **Source:** https://logistics.gov.in/states-uts/logistics-ease-across-different-states-leads-report/
   **Comments:** LEADS 2023, the national logistics performance survey, lists its cold storage capacity indicator as "Dropped from further analyses due to absence of data". The government's own logistics index could not measure cold storage. This supports our claim that the cold-chain leg is invisible at system level, not only at our pilot site, and it is the gap our anonymised condition records are meant to fill.

4. **Source:** https://nccd.gov.in/uploads/All_India_Cold_Chain_Infrastructure_2015_5da1279baa.pdf
   **Comments:** NABARD Consultancy study for NCCD. Its state table records 560 cold stores in Gujarat with 20,30,873 tonnes of capacity. The figure is as of March 2014 and is the latest state-wise count we could open; we use it only to size the first market for the store node in our home state.

5. **Source:** https://icrier.org/pdf/Policy_Brief_20.pdf
   **Comments:** Context only. Cites the NABCONS 2022 estimate of about ₹1.53 lakh crore of post-harvest loss a year. We include it for scale and rely on rows 1 and 2 for the specific problem.

### iii. Expected Benefits (limit 300 words)

Each benefit lists baseline, target, timeframe and assumption. A baseline marked as a gap will be measured in the first weeks of the pilot and is not claimed in advance.

1. **Warning time before stock leaves its safe band.**
   Baseline: zero hours. Today's alarm fires when the limit is crossed.
   Target: at least 2 hours of warning at the pilot site in Y1, measured against logged events.
   Assumption: the thermal model fitted on 2 to 3 weeks of site data forecasts chamber temperature within [NEEDS SACHIN: target error in °C] at a 2-hour horizon.

2. **Stock lost per incident.**
   Baseline: [NEEDS SACHIN: owner's figure for one bad incident, in bags and ₹].
   Target: [set once the baseline is known] in Y1.
   Assumption: with a deadline and a recommended action, the operator moves or dispatches lots in time.

3. **Hidden alarm bypasses.**
   Baseline: bypass state is not logged; nine of eleven alarms can be switched off unnoticed.
   Target: 100% of bypass changes logged and sent to the owner in Y1.
   Assumption: bypass states are readable over Modbus. [NEEDS SACHIN: confirm with the panel builder.]

4. **Lots with a condition record from store to destination.**
   Baseline: none; monitoring stops at the store wall.
   Target: 100% of pilot dispatches carry a store-to-destination record in Y1.
   Assumption: one sensor unit rides with each pilot dispatch.

5. **Cold-chain condition data available to national logistics planning.**
   Baseline: none; LEADS 2023 dropped its cold storage indicator for lack of data.
   Target: one anonymised condition record per pilot dispatch (time outside the safe band, delay, shelf life used), offered to ULIP in an agreed format in Y1; a second site contributing in Y2.
   Assumption: NLDSL agrees a format and a route for receiving it. This is our proposal, not an existing arrangement.

---

## Step 2. Innovation & Sectoral Fit

### i. Solution Overview (limit 300 words)

Lane Twin keeps a live virtual copy of each place a lot passes through: the cold store chamber and the vehicle. Each copy holds its thermal state and the lots inside it. Each lot carries a shelf-life budget that every delay, door opening or fault spends.

The core idea is to track remaining shelf life, not temperature. An operator can ask "what if the truck waits six hours at 42 °C?" and get the shelf life on arrival, the rupees at risk and the cheapest action.

Four things make it non-obvious.

First, it models the plant, not only the room. A thermal model fitted to each chamber's own logged data says how many hours the stock stays safe after a power or compressor failure. It reads the installed PLC and adds room sensors; nothing is ripped out.

Second, cargo is a profile, not a product. A profile is a small settings file: safe temperature and humidity range, how fast quality drops outside it, value, alert levels. Potato is the first profile. Switching to a 2 to 8 °C vaccine profile changes the answers without changing the engine or the screen. Validated pharma monitoring (GxP) is later work and is not claimed.

Third, it is honest about its data. Our sensors give continuous readings; public sources give weather and prices. The twin shows how fresh each input is and widens its uncertainty when a feed is stale.

Fourth, it gives data back. Each trip produces an anonymised condition record that could feed the cold-chain gap in national logistics data.

Possible IP: the method for fitting a per-asset thermal model from logged data and combining it with a per-cargo shelf-life budget; the cargo profile format; and the edge controller design. [NEEDS SACHIN: confirm what Uvera wants to name as IP and whether any filing exists.]

### ii. Existing solution?

**Yes.**

### iii. How Your Solution Differs (limit 300 words)

Comparable products exist. We found four kinds, described here from their public pages.

1. **Store and asset monitoring.** TagBox (India) monitors temperature, door opening and power use of cold-chain equipment and flags anomalies. The plant PLC at our pilot site controls refrigeration and raises alarms.
2. **Shipment trackers.** Roambee, Controlant and Sensitech put a connected logger on the shipment and report temperature and location in transit. Roambee also lists stock expiry prediction. Controlant and Sensitech are strongest in validated pharma.
3. **Reefer telematics.** Carrier's Lynx Fleet monitors the refrigeration unit on trucks and containers.
4. **Shelf-life models.** Coldtivate, an app from Empa and BASE, estimates remaining shelf life for crates in small farm-gate cold rooms in India. TCS has published a research digital twin that predicts potato shelf life.

So monitoring, tracking and shelf-life estimation each exist. What we did not find is one system that does the following together.

- **Forecasts the store itself.** A thermal model fitted to a large multi-chamber store gives hours until stock is unsafe after a fault. The products above alert on a reading or estimate shelf life from it; they do not forecast the plant.
- **Carries one shelf-life record from chamber to truck,** so the truck leg starts with the life the lot already used in the store.
- **Tests decisions before they are taken,** with rupees at risk from public mandi prices and a ranked action.
- **Reads the plant that is already there** through an edge kit costing about ₹9,800, a price a mid-size store owner can pay.
- **Gives data back.** Trackers keep shipment data private. Lane Twin produces an anonymised condition record per trip for national use.

We are not claiming better pharma compliance than Controlant or Sensitech. The vaccine profile shows that the engine is cargo-neutral.

### iv. What Makes It a DigiTwin (three rows, 100 words each)

1. **Physical Entity Represented:** A cold-chain lane as a small network: the chambers of a cold store, the vehicles that carry lots out of it, and every lot of cargo moving along it. First instance: the five chambers of Modern Cold Storage near Modasa and dispatches from it. Each chamber, vehicle and lot has its own virtual copy, updated on every sensor reading. Destinations (market yard, depot, port or airport) are modelled as a waiting time at a given temperature; a live gateway node is planned for Y2.

2. **Behaviour Model:** A heat-balance model per chamber and vehicle: heat gained through walls and door openings and from the produce, against cooling delivered. Its constants are fitted to that asset's own logged data, so it forecasts temperature for the next hours under a fault or delay. On top, a shelf-life budget per lot: each hour spends life at a rate set by temperature and the cargo profile. Forecast error is measured against logged data and reported.

3. **Decision / Feedback Loop:** The twin sends the plant operator and owner a deadline and one recommended action over WhatsApp, in Gujarati, Hindi or English: restore this chamber first, start the generator, shift the lot, pre-cool longer, or dispatch early. The operator acts and confirms. Each action and its outcome are logged and used to refit the model. In the prototype the twin recommends only. Writing setpoints to the plant is a later step that needs the owner's sign-off.

---

## Step 3. Solution Design & Architecture

### i. Capabilities (five rows, 100 words each)

1. **Real-Time Monitoring:** JediSense edge units stream temperature, humidity, door state, compressor current and power status over MQTT. Where the plant allows it, the site PLC is read over Modbus for pressures and alarm states. Each reading updates the chamber or vehicle copy. If a feed drops, the edge unit buffers locally and the twin marks that state stale.

2. **Predictive Analytics:** The fitted heat-balance model forecasts each chamber and vehicle temperature for the next 2 to 12 hours using the weather forecast and equipment state. The shelf-life budget converts that path into hours of life remaining per lot. Forecast error in °C at 2 and 12 hours is reported from logged data, not claimed in advance.

3. **Scenario / Simulation:** The operator changes one input, such as a 6-hour power cut, a truck held for 6 hours in 42 °C, or a compressor losing capacity, and the twin runs the model forward from the current live state. It returns time to leave the safe band, shelf life used per lot and rupees at risk.

4. **Optimisation / Prescriptive Recommendations:** For each scenario or live alert the twin compares the actions the operator really has: which chamber to restore first, start the generator, shift a lot to another chamber, pre-cool longer before loading, dispatch early. It ranks them by rupees saved against cost and recommends one, with the time by which it must start.

5. **Decision Support / Alerting:** Alerts go to the named person who must act, over WhatsApp, in their language, with the deadline and the action. A lot's condition record is available to the buyer at handover. An anonymised copy of that record, without names or prices, is the data offered back to ULIP.

### ii. End-to-End Process Flow (five stages)

**1. Data Input**
- What happens: Edge units in each chamber and on each vehicle send readings every [NEEDS SACHIN: interval]. The gateway kit reads the plant PLC over Modbus where access is given. Weather observations and forecasts are pulled for the site and route. Daily mandi prices are pulled for the cargo. For the road leg, the phone or 4G unit with the load gives position. ULIP FASTag toll events are a planned input once access is approved; until then the prototype plays back recorded and simulated toll events, labelled as replay on screen.
- Models / methods: MQTT publish and subscribe; Modbus RTU/TCP polling; local buffering with sync on reconnect; scheduled pulls for weather and prices.
- Output: time-stamped raw readings and events, each tagged with asset, source and a live or replay flag.

**2. Data Processing & Integration**
- What happens: Readings are checked (range, stuck sensor, clock drift), aligned to one timeline and stored as time series. Events are matched to the vehicle and lot they belong to. Gaps are flagged, not filled silently.
- Models / methods: rule-based checks; time alignment and resampling; matching on vehicle number and lot ID.
- Output: one clean, joined stream per asset and per lot, with a freshness value.

**3. Virtual Model**
- What happens: Each chamber and vehicle has a state: air and cargo temperature, equipment status, contents. Each lot has a cargo profile and a shelf-life budget. Each new reading corrects the state; between readings the heat-balance model carries it forward.
- Models / methods: heat-balance model with constants fitted per asset from logged data; shelf-life budget with a temperature-dependent ageing rate from the cargo profile (for the vaccine profile, time outside 2 to 8 °C and Mean Kinetic Temperature).
- Output: the live twin: current state, freshness and remaining shelf life for every asset and lot.

**4. Simulation / Analytics**
- What happens: The model runs forward from the live state, both continuously (forecast) and on request (what-if). The operator's available actions are simulated and compared.
- Models / methods: forward runs of the heat-balance model under scenario inputs; repeated runs across the range of the weather forecast to give a band, not a single line; cost comparison of actions using the day's price.
- Output: forecast band, time to leave the safe band, rupees at risk, ranked actions with deadlines.

**5. Output to User / Decision**
- What happens: The operator sees one screen: the lane on a map, each lot's shelf-life bar, the what-if panel and the cargo profile switch. Alerts go out on WhatsApp. The operator confirms the action taken. At the end of a trip the lot's condition record is closed and an anonymised copy is written out.
- Models / methods: alert routing by role and language; operator confirmation step; removal of names, prices and exact locations from the shared record.
- Output: an alert with deadline and action; a decision log; a condition record per lot; an anonymised lane record for ULIP.

### iii. Technology Stack (3 to 5 tools)

1. **JediSense edge hardware (ESP32 with RS485 and 4G)**, layer: Data. Purpose: reads room sensors and the plant PLC, buffers during network loss, rides with the load on the road leg. Reason: our own design, already built, costs about ₹9,800 per gateway kit, and has the RS485 port the pilot plant's panel exposes.
2. **MQTT broker**, layer: Data. Purpose: carries readings from edge to cloud. Reason: built for unreliable links and small devices; already the JediSense pipeline.
3. **PostgreSQL with time-series storage**, layer: Data. Purpose: stores readings, events, lots and the decision log in one place. Reason: one database for time series and business records keeps lot-to-reading joins simple; already in use.
4. **Python model service**, layer: Model / Simulation. Purpose: fits the heat-balance model per asset, runs forecasts and what-if runs, holds the cargo profiles. Reason: scientific libraries for fitting and simulation; the existing JediSense service is extended, not replaced.
5. **Web front end** [NEEDS SACHIN: framework name], layer: UI. Purpose: the single operator screen and the what-if panel. Reason: runs on the phone and office PC the site already has; no install.

### iv. Architecture diagram

`docs/architecture.png` (also `.svg`). Four layers (assets and sensors; data; twin core; decisions) with the feedback loop to the operator and the anonymised record out to ULIP.

---

## Step 4. Data & Prototype Feasibility

### i. Data Ecosystem (up to 10 rows)

| # | Data source | Type | Purpose |
| --- | --- | --- | --- |
| 1 | JediSense edge sensors and the pilot plant PLC (own data; link: [NEEDS SACHIN: product or dashboard URL]) | Real-time | Chamber and vehicle temperature, humidity, door, compressor current, power, and (with panel access) pressures and alarm states. The core live link of the twin. |
| 2 | https://city.imd.gov.in/ | Real-time | Observed temperature and 7-day forecast near the site and route, used as the outside heat load in the model. Open without a key. Modasa is not a listed station; Deesa and Ahmedabad are. |
| 3 | https://agmarknet.gov.in/ (daily mandi prices; same data is shown at https://enam.gov.in/dashboard/agmarknet) | Real-time | Daily potato price at nearby markets, used to turn shelf life lost into rupees at risk. Updated daily, not by the minute. |
| 4 | https://goulip.in/home (ULIP FASTag) | Real-time | Planned, not connected today. Toll-plaza crossing events to measure delay on the road leg. Needs approved ULIP access. The prototype uses a replay of recorded and simulated events, labelled as replay. |
| 5 | https://ihmcl.co.in/ | Historical | Monthly traffic per toll plaza by vehicle class, used to set the normal transit time on the lane and to build the replay. |
| 6 | NLDSL simulated logistics datasets | Historical | Corridor traffic patterns for scale tests, not for accuracy claims. [Team to confirm these were provided.] |

Removed from draft 1 because the twin does not use them: Logistics Data Bank container events (they cover export-import containers, not a domestic truck), GST e-way bill statistics (fresh produce is exempt), airport freight statistics, and cold-store lists for rerouting.

### ii. Prototype Features (3 to 5 rows)

| # | Feature | How it will be shown | Status |
| --- | --- | --- | --- |
| 1 | Live chamber twin with shelf-life bar | Real readings from a JediSense unit move the chamber state and the lot's shelf-life bar on screen during the demo. | [NEEDS SACHIN: Live only if a unit is streaming today; otherwise Concept] |
| 2 | What-if: night power cut at the store | Operator sets a 6-hour outage; twin shows hours to leave the safe band per chamber, rupees at risk at the day's mandi price, and which chamber to restore first. | Concept |
| 3 | Road leg: truck held in heat | A dispatch runs with a sensor unit riding in the load and replayed toll events; a 6-hour hold at 42 °C is injected; twin shows shelf life on arrival and whether dispatching earlier or pre-cooling longer would have saved it. | Concept |
| 4 | Cargo profile switch | The presenter switches the same lot from potato to the vaccine profile; limits, shelf-life maths and the recommended action change on the same screen. Labelled as a cargo-neutrality demo, not a validated pharma product. | Concept |
| 5 | WhatsApp alert with deadline and action | A live or what-if event sends the owner's phone a message with the deadline and the one recommended action; the operator's confirmation appears in the decision log. | Concept |

Build order if time runs short: 1, 2, 5, 3, 4. Features 1, 2 and 5 need only our own sensors.

### iii. Key Risks (up to 5 rows)

| # | Risk | Impact | Mitigation |
| --- | --- | --- | --- |
| 1 | Too little logged data to fit the heat-balance model before the demo. | High | Start logging now; fit on 2 to 3 weeks; report the measured error honestly. If the pilot site is late, fit on a test cold room and say so. |
| 2 | The pilot plant's Modbus register map is not available from the panel builder. | High | No prototype feature depends on it. Room sensors and compressor current clamps are our own; the twin runs on those alone. Bypass logging follows once access is given. |
| 3 | ULIP access is not granted within the prototype window. | Medium | The road leg runs on our own unit's position plus a labelled replay of toll events. Switching to live events is a configuration change. |
| 4 | Network drops at a rural site. | Medium | Edge units buffer locally and sync on reconnect; the twin shows stale state with wider uncertainty. |
| 5 | The vaccine profile is read as a claim of pharma compliance. | Medium | It is labelled on screen and in the pitch as a cargo-neutrality demo. Validated monitoring is named as later work. |

### iv. Pre-Existing Components and Third-Party Tools (up to 8 rows)

| Component | Owner | Licence | Status |
| --- | --- | --- | --- |
| JediSense edge hardware and firmware | Uvera Innovation Hub | Proprietary | Pre-existing |
| JediSense MQTT pipeline, ML service and dashboard | Uvera Innovation Hub | Proprietary | Pre-existing |
| Heat-balance model fitting and shelf-life budget | Uvera Innovation Hub | Proprietary | To be built |
| What-if engine and cargo profiles | Uvera Innovation Hub | Proprietary | To be built |
| Toll-event replay and anonymised lane record | Uvera Innovation Hub | Proprietary | To be built |
| MQTT broker [NEEDS SACHIN: which one] | Third party | Open source | Third-party |
| PostgreSQL | PostgreSQL Global Development Group | Open source | Third-party |
| Python scientific libraries | Third party | Open source | Third-party |

---

## Before this goes into the portal

1. Fill every `[NEEDS SACHIN]` gap. The four that decide the score: the owner's loss from one incident, whether a unit is streaming, a link for the site survey, and the owner interview note.
2. Decide the Live or Concept status of feature 1 from what is actually running.
3. Open each competitor's own page once and confirm the one-line description in Step 2 iii.
4. Open https://agmarknet.gov.in/ from an Indian connection; it returned 403 from abroad on 11 Dec. The e-NAM dashboard page did open.
5. Clear the dummy text now saved in the portal draft.
6. Upload the architecture diagram.

## Sources for the competitor section

Read from search results on 12 Dec 2026, not from a page-by-page visit. Product pages change; item 3 above is the check.

- TagBox: https://www.prnewswire.com/in/news-releases/rebel-foods-deploying-real-time-cold-chain-monitoring-system-from-tagbox-893361121.html (2022; temperature, door and power monitoring, energy anomalies)
- Roambee: https://roambee.com/?p=225828 (cold storage page lists "Stock Expiry Date Prediction"; no method given)
- Controlant: https://www.controlant.com/partnerships (GxP-validated real-time loggers for pharma logistics)
- Sensitech: https://www.pharmaceuticalcommerce.com/view/sensitech-upgrades-its-real-time-cold-chain-tracking-capabilities (SensiWatch platform, in-transit monitoring and lane analytics)
- Carrier Lynx Fleet: https://www.carrier.com/truck-trailer/en/in/service-support/LYNX_fleet/ (reefer unit telematics; no shelf-life or twin feature found)
- Coldtivate (Empa and BASE): https://www.empa.ch/web/s604/food-waste (shelf life from cold-room sensor data, India rollout from late 2022)
- TCS: https://www.tcs.com/what-we-do/research/article/digital-twin-technology-food-freshness-monitoring (research twin predicting potato shelf life)

## Changes from draft 1

Made after the outside review of 12 Dec (score 4.5 out of 10).

1. Dropped data sources the twin does not use: Logistics Data Bank, GST e-way bills, airport freight, cold-store lists, Vahan.
2. ULIP FASTag is now described as planned and not connected, with the replay labelled.
3. Added AGMARKNET mandi prices as the source of rupees at risk (decided 12 Dec).
4. Recommendations are now actions the operator really has. Rerouting to a listed cold store is gone.
5. Competitors are named, and the "we did not find anything like it" claim is narrowed to what holds.
6. Added the give-back: an anonymised condition record per trip, offered to ULIP. It is a proposal and is written as one.
7. The vaccine profile stays (decided 12 Dec), labelled as a cargo-neutrality demo with pharma compliance out of scope.
8. Prototype feature 5 no longer depends on plant panel access. Bypass logging remains a Y1 benefit.
9. The model description is plainer: one heat-balance model and one shelf-life budget.
10. The energy benefit is removed; it had no baseline.
11. The gateway (port or airport) is no longer presented as a live node. It is a waiting time in the prototype and a Y2 item.
