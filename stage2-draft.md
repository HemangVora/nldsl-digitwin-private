# Stage 2 draft: JediSense Lane Twin

Draft of 12 Dec 2026 for team review. Not entered in the portal. Due 18 Dec.

Every `[NEEDS SACHIN: ...]` is a fact I do not have and did not invent. Facts about the Modasa site come from the Stage 1 concept note (11 Nov 2026). Facts about data sources come from the research in `data-sources/`.

---

## Step 1. Problem & Impact

### Solution Title

JediSense Lane Twin: a shelf-life digital twin for condition-sensitive cargo, from cold store to gateway

### i. Problem Statement (limit 300 words)

Perishable and temperature-sensitive cargo loses value between the cold store and the port, airport or buyer, and nobody sees it happen. The store owner sees a chamber reading, the transporter sees a truck, the buyer sees the result. No one holds one picture of a lot's condition and remaining shelf life across the whole lane, so nobody acts before the loss.

At our pilot site, Modern Cold Storage near Modasa (5 ammonia chambers, about 50,000 bags), the plant already has a PLC, a touchscreen panel and 11 alarms. The panel shows pressures and alarm states now. It cannot say how long the stock stays safe if a compressor or the power fails, and nine of the eleven alarms can be bypassed from the same screen. The gap is prediction, not data collection. [NEEDS SACHIN: the owner's loss from one bad incident, in ₹ and bags.]

Once a lot leaves the store, visibility ends. We checked every public source listed for this challenge: none gives a live cold-chain feed, and fresh produce moves without e-way bills, so it is absent from that record too. The LEADS 2023 report dropped its cold storage capacity indicator "due to absence of data".

Current approaches fall short in three ways. Monitoring stops at the store wall. Threshold alarms fire after the damage, and say nothing about shelf life already used. Dispatch, pre-cooling and rerouting are decided by phone and experience, with no way to test a decision first.

A digital twin is needed because the question is about the future: will this lot survive the next 10 hours, and what is the cheapest action if not? That needs a model of the store, the truck and the cargo, kept in step with live readings.

Lane Twin fills this gap with one engine and swappable cargo profiles: potato first, vaccines and pharma next, any condition-sensitive cargo after that.

### ii. Supporting Evidence (1 to 5 rows, 100 words each)

1. **Source:** [NEEDS SACHIN: a link we can give for the site survey, for example a shared folder of the plant-room photos and panel screens]
   **Comments:** Field observation by our team at Modern Cold Storage near Modasa, Aravalli district. Five chambers, about 50,000 bags, Kirloskar KCX-3 ammonia compressor on a 75 HP motor, Wecon touchscreen panel. Eleven alarms, nine of which can be bypassed from the same screen. The panel shows current pressures but no forecast of how long stock stays safe after a fault. RS485 and Ethernet ports are open, so values can be read over Modbus without rewiring.

2. **Source:** [NEEDS SACHIN: owner interview note or letter]
   **Comments:** [NEEDS SACHIN: what the owner said about one bad incident: what failed, how many bags, how many rupees, how they found out.]

3. **Source:** https://logistics.gov.in/states-uts/logistics-ease-across-different-states-leads-report/
   **Comments:** LEADS 2023, the national logistics performance survey, lists its cold storage capacity indicator as "Dropped from further analyses due to absence of data". The government's own logistics index could not measure cold storage. This supports our claim that the cold-chain leg is invisible at system level, not only at our pilot site.

4. **Source:** https://nccd.gov.in/uploads/All_India_Cold_Chain_Infrastructure_2015_5da1279baa.pdf
   **Comments:** NABARD Consultancy study for NCCD. Its state table records 560 cold stores in Gujarat with 20,30,873 tonnes of capacity (as of March 2014). This sizes the first market for the store node of the twin in our home state. The same study is the standard reference for the national gap in pack-houses and reefer vehicles, the transit legs our twin covers.

5. **Source:** https://icrier.org/pdf/Policy_Brief_20.pdf
   **Comments:** Context only. Cites the NABCONS 2022 estimate of about ₹1.53 lakh crore of post-harvest loss a year. We include it for scale and rely on rows 1 and 2 for the specific problem.

### iii. Expected Benefits (limit 300 words)

Each benefit lists baseline, target, timeframe and assumption. Baselines marked as gaps will be measured in the first weeks of the pilot and are not claimed in advance.

1. **Warning time before stock leaves its safe band.**
   Baseline: zero hours. Today's alarm fires when the limit is crossed.
   Target: at least 2 hours of warning at the pilot site in Y1, measured against logged events.
   Assumption: the thermal model fitted on 2 to 3 weeks of site data forecasts chamber temperature within [NEEDS SACHIN: target error in °C] at a 2-hour horizon.

2. **Stock lost per incident.**
   Baseline: [NEEDS SACHIN: owner's figure for one bad incident].
   Target: [to set once the baseline is known] in Y1.
   Assumption: with a deadline and a recommended action, the operator moves or dispatches lots in time.

3. **Hidden alarm bypasses.**
   Baseline: bypass state is not logged; nine of eleven alarms can be switched off unnoticed.
   Target: 100% of bypass changes logged and sent to the owner from the first month.
   Assumption: bypass states are readable over Modbus. [NEEDS SACHIN: confirm with the panel builder.]

4. **Lots with a condition record across the lane.**
   Baseline: none; monitoring stops at the store wall.
   Target: 100% of pilot dispatches carry a store-to-destination condition record in Y1; a second cargo profile (pharma) running in Y2.
   Assumption: one sensor unit rides with each pilot dispatch.

5. **Energy.**
   Baseline: [NEEDS SACHIN: monthly units or bill for the plant].
   Target: to be set after 4 weeks of compressor current data.
   Assumption: staggered door openings and earlier maintenance reduce compressor run hours.

---

## Step 2. Innovation & Sectoral Fit

### i. Solution Overview (limit 300 words)

Lane Twin keeps a live virtual copy of every place a lot passes through: the cold store chamber, the vehicle, and the gateway (inland depot, port or airport). Each copy holds its thermal state and the lots inside it. Each lot carries a shelf-life budget that every delay, door opening or fault spends.

The core idea is to track remaining shelf life, not temperature. An operator can ask "what if the truck waits six hours at 42 °C?" and get the shelf life on arrival, the rupees at risk and the cheapest fix.

Three things make it non-obvious.

First, cargo is a profile, not a product. A profile is a small settings file: safe temperature and humidity range, how fast quality drops outside it, value per tonne, alert levels. Potato is the first profile. Switching to vaccines (2 to 8 °C) changes the answers without changing the engine, the screen or the data feeds. The same twin serves agriculture, pharma and any other condition-sensitive cargo.

Second, it is built around the limits of real data. Our own JediSense sensors give continuous readings at rest and in transit. ULIP gives discrete events, such as a toll crossing or a container scan. The twin estimates the lot's state between events and widens its uncertainty when a feed is stale.

Third, it sits on top of the plant's existing controls. At the pilot site we read the installed PLC over Modbus, add room-level sensors, and log every alarm bypass. Nothing is ripped out.

Possible IP: the method for fitting a per-asset thermal model from logged data and combining it with a per-cargo shelf-life budget; the cargo profile format; and the edge controller design. [NEEDS SACHIN: confirm what Uvera wants to name as IP and whether any filing exists.]

### ii. Existing solution?

**Yes.** [Team to confirm. Cold-room monitoring systems and reefer telematics exist; a shelf-life twin across the lane with ULIP events is what we did not find.]

### iii. How Your Solution Differs (limit 300 words)

Three kinds of product exist today.

Cold-room monitoring systems put a probe in a room and send a threshold alert. Listed single-room systems in India cost ₹17,500 to ₹50,000. They report the present and stop at the store wall.

Reefer and fleet telematics track a vehicle's position and box temperature. They do not know what is inside, how much shelf life it had on loading, or what happened before the truck arrived.

Plant automation, like the PLC panel at our pilot site, controls the refrigeration and raises alarms. It does not forecast, and its alarms can be bypassed from the same screen.

Lane Twin differs in four ways.

1. It tracks the lot, not the asset. Shelf life follows the cargo from chamber to truck to gateway as one record.
2. It predicts. A thermal model fitted to each asset's own history forecasts the next hours, so the warning comes before the limit is crossed.
3. It tests decisions. Operators run a power cut, a gate delay or a failing compressor through the model and see rupees at risk and the cheapest action.
4. It is cargo-neutral. One engine with swappable cargo profiles serves potato and vaccines, so the same deployment at a logistics park or airport cargo terminal can serve every tenant.

It also uses national logistics data that monitoring products ignore: ULIP FASTag and Logistics Data Bank events to place the truck or container, and weather to estimate the heat load.

What we found when looking for similar work: public data has no live cold-chain feed, and the national logistics index dropped its cold storage indicator for lack of data. We did not find a deployed twin that carries a shelf-life budget across store, road and gateway. [Team to confirm with a short search of competitors before submission.]

### iv. What Makes It a DigiTwin (three rows, 100 words each)

1. **Physical Entity Represented:** A cold-chain lane as a network: cold store chambers, the vehicles that carry lots, and the gateways they pass through, plus every lot of cargo moving along it. First instance: the five chambers of Modern Cold Storage near Modasa and dispatches from it. Each chamber, vehicle and lot has its own live virtual copy, updated on every sensor reading and every ULIP event.

2. **Behaviour Model:** A grey-box thermal model per asset: a lumped heat balance (wall gain, door openings, produce respiration, cooling delivered) whose constants are fitted to that asset's logged data, with a machine-learning layer correcting for compressor wear and operator habits. On top, a per-lot shelf-life budget: temperature-weighted ageing for produce, Mean Kinetic Temperature for pharma. Between ULIP events the vehicle's position and state are estimated.

3. **Decision / Feedback Loop:** The twin sends the plant operator and owner a deadline and a recommended action over WhatsApp, in Gujarati, Hindi or English. In the pilot the operator approves each action on the panel. After owner sign-off, the twin writes pre-cool and setpoint commands to an agreed list of registers through our edge controller. Dispatchers act on reroute and dispatch-time advice. Every action is logged and fed back to refit the model.

---

## Step 3. Solution Design & Architecture

### i. Capabilities (five rows, 100 words each)

1. **Real-Time Monitoring:** JediSense edge units stream temperature, humidity, door state, compressor current and power status over MQTT; the site PLC is read over Modbus for pressures and alarm states. Each reading updates the chamber or vehicle copy. If a feed drops, the edge unit buffers locally and the twin marks that state stale with growing uncertainty.

2. **Predictive Analytics:** The fitted thermal model forecasts each chamber and vehicle temperature for the next 2 to 12 hours using the weather forecast and equipment state. The shelf-life budget converts that path into hours of life remaining per lot. Forecast error in °C at 2 and 12 hours is reported from logged data, not claimed in advance.

3. **Scenario / Simulation:** The operator changes one input, such as a 6-hour power cut, a truck held at a gate in 42 °C, or a compressor losing capacity, and the twin runs the model forward from the current live state. It returns time to leave the safe band, shelf life used per lot and rupees at risk.

4. **Optimisation / Prescriptive Recommendations:** For each scenario or live alert the twin compares the available actions (restore a chamber first, move a lot, pre-cool longer, dispatch early, reroute to the nearest listed cold store) and ranks them by rupees saved against cost. It recommends one, with the deadline by which it must start.

5. **Decision Support / Alerting:** Alerts go to the named person who must act, over WhatsApp, in their language, with the deadline and the action. Every alarm-bypass change at the plant is logged and reported to the owner. A lot's condition record is available to the buyer or auditor at handover.

### ii. End-to-End Process Flow (five stages)

**1. Data Input**
- What happens: Edge units in each chamber and on each vehicle send readings every [NEEDS SACHIN: interval]. The gateway reads the plant PLC over Modbus. Weather observations and forecasts are pulled for the site and route. When ULIP access is granted, FASTag toll crossings, Logistics Data Bank container events and Vahan vehicle details are requested for vehicles on a pilot dispatch. Until then a replay service supplies recorded and simulated events in the same shape.
- Models / methods: MQTT publish and subscribe; Modbus RTU/TCP polling; local buffering with sync on reconnect; HTTPS POST with bearer token for ULIP.
- Output: time-stamped raw readings and events, each tagged with asset, source and quality flag.

**2. Data Processing & Integration**
- What happens: Readings are validated (range, stuck sensor, clock drift), aligned to a common timeline and stored as time series. Events are matched to the vehicle and lot they belong to. Gaps are flagged, not filled silently.
- Models / methods: rule-based validation; time alignment and resampling; entity matching on vehicle number and lot ID.
- Output: one clean, joined stream per asset and per lot, with an explicit freshness value.

**3. Virtual Model**
- What happens: Each chamber and vehicle has a state: air and cargo temperature, equipment status, contents. Each lot has a cargo profile and a shelf-life budget. Each new reading corrects the state; between readings the thermal model carries it forward.
- Models / methods: lumped-parameter heat balance fitted per asset (grey-box); state estimation with uncertainty; ML residual correction; Arrhenius-type ageing for produce, Mean Kinetic Temperature for pharma.
- Output: the live twin: current state, uncertainty and remaining shelf life for every asset and lot.

**4. Simulation / Analytics**
- What happens: The model runs forward from the live state, both continuously (forecast) and on request (what-if). Candidate actions are simulated and compared.
- Models / methods: forward simulation of the thermal model under scenario inputs; Monte Carlo runs over forecast and model uncertainty; cost comparison of actions.
- Output: forecast band, probability the lot stays within limits, rupees at risk, ranked actions with deadlines.

**5. Output to User / Decision**
- What happens: The operator sees one screen: the lane on a map, each lot's shelf-life bar, the what-if panel and the cargo profile switch. Alerts go out on WhatsApp. Approved actions are sent to the plant controller or to the dispatcher. Outcomes are logged.
- Models / methods: rule-based alert routing by role and language; operator approval step before any control write.
- Output: an alert with deadline and action; a control command where approved; a decision log; a condition record per lot.

### iii. Technology Stack (3 to 5 tools)

1. **JediSense edge hardware (ESP32 with RS485 and 4G)**, layer: Data. Purpose: reads room sensors and the plant PLC, buffers during network loss, carries commands back. Reason: our own design, already built, costs about ₹9,800 per gateway kit, and has the RS485 port the pilot plant's panel exposes.
2. **MQTT broker**, layer: Data. Purpose: carries readings from edge to cloud and commands back. Reason: built for unreliable links and small devices; already the JediSense pipeline.
3. **PostgreSQL with time-series storage**, layer: Data. Purpose: stores readings, events, lots and the decision log in one place. Reason: one database for time series and business records keeps lot-to-reading joins simple; already in use.
4. **Python model service**, layer: Model / Simulation. Purpose: fits the thermal model per asset, runs forecasts and what-if simulations, holds the cargo profiles. Reason: scientific libraries for fitting and simulation; the existing JediSense ML service is extended, not replaced.
5. **Web front end** [NEEDS SACHIN: framework name], layer: UI. Purpose: the single operator screen and the what-if panel. Reason: runs on the phone and office PC the site already has; no install.

### iv. Architecture diagram

To be produced (PNG, under 5 MB). Four layers (assets and sensors; data; twin core; decisions) and one control loop back to the plant.

---

## Step 4. Data & Prototype Feasibility

### i. Data Ecosystem (up to 10 rows)

| # | Data source | Type | Purpose |
| --- | --- | --- | --- |
| 1 | JediSense edge sensors and the pilot plant PLC (own data; link: [NEEDS SACHIN: product or dashboard URL]) | Real-time | Chamber and vehicle temperature, humidity, door, compressor current, power, pressures and alarm states. The core live link of the twin. |
| 2 | https://city.imd.gov.in/ | Real-time | Observed temperature and 7-day forecast near the site and route, used as the outside heat load in the thermal model. Open without a key. Modasa is not a listed station; Deesa and Ahmedabad are. |
| 3 | https://goulip.in/home (ULIP FASTag) | Real-time | Toll-plaza crossing events to place the truck and measure delay. Needs approved ULIP access; a labelled replay is used until then. |
| 4 | https://goulip.in/home (ULIP Logistics Data Bank) | Real-time | Container events at port, depot and rail checkpoints for the gateway leg. Same access condition. |
| 5 | https://goulip.in/home (ULIP Vahan) | Real-time | Validates the assigned vehicle before dispatch. Same access condition. |
| 6 | https://ihmcl.co.in/ | Historical | Monthly traffic per toll plaza by vehicle class, used as the baseline for normal transit time on the lane. |
| 7 | https://www.gst.gov.in/download/gststatistics | Historical | Monthly e-way bill counts per state, within-state and outgoing, for lane volume context. State level only. |
| 8 | https://nccd.gov.in/ and the National Horticulture Board subsidy lists | Historical | Cold stores in Gujarat with place and capacity, used as reroute options in the what-if engine. |
| 9 | https://www.aai.aero/ (monthly traffic news, freight by airport) | Historical | Freight tonnage at the gateway airport for capacity context. Used for our own analysis only. |
| 10 | NLDSL simulated logistics datasets | Historical | Corridor and node traffic patterns for scale tests, not for accuracy claims. [Team to confirm these were provided.] |

### ii. Prototype Features (3 to 5 rows)

| # | Feature | How it will be shown | Status |
| --- | --- | --- | --- |
| 1 | Live chamber twin with shelf-life bar | Real readings from a JediSense unit move the chamber state and the lot's shelf-life bar on screen during the demo. | [NEEDS SACHIN: Live only if a unit is streaming today; otherwise Concept] |
| 2 | What-if: night power cut at the store | Operator sets a 6-hour outage; twin shows hours to leave the safe band per chamber, rupees at risk, and which chamber to restore first. | Concept |
| 3 | What-if: truck held at a gate in heat | A dispatch runs on replayed toll events; a 6-hour hold at 42 °C is injected; twin shows shelf life on arrival and the reroute option. | Concept |
| 4 | Cargo profile switch | The presenter switches the same lot from potato to vaccine; limits, shelf-life maths and the recommended action change on the same screen. | Concept |
| 5 | Alarm-bypass log and WhatsApp alert | A bypass is toggled; the owner's phone receives the alert with the deadline and action. | Concept |

### iii. Key Risks (up to 5 rows)

| # | Risk | Impact | Mitigation |
| --- | --- | --- | --- |
| 1 | ULIP access is not granted within the prototype window. | Medium | A replay service returns events in the same shape as the ULIP responses; features that use it are labelled as replay. Switching to live is a configuration change. |
| 2 | The pilot plant's Modbus register map is not available from the panel builder. | High | Room-level sensors and compressor current clamps are our own and need no panel access; the twin runs on those alone. |
| 3 | Too little logged data to fit the thermal model before the demo. | High | Start logging now; fit on 2 to 3 weeks; report the measured error honestly. If the pilot site is late, fit on a test cold room. |
| 4 | Network drops at a rural site. | Medium | Edge units buffer locally and sync on reconnect; the twin shows stale state with wider uncertainty. |
| 5 | Control writes on an ammonia plant. | High | Recommend-only in the prototype; the operator approves on the panel. Writes only after owner sign-off and only to agreed registers. |

### iv. Pre-Existing Components and Third-Party Tools (up to 8 rows)

| Component | Owner | Licence | Status |
| --- | --- | --- | --- |
| JediSense edge hardware and firmware | Uvera Innovation Hub | Proprietary | Pre-existing |
| JediSense MQTT pipeline, ML service and dashboard | Uvera Innovation Hub | Proprietary | Pre-existing |
| Thermal model fitting and shelf-life budget | Uvera Innovation Hub | Proprietary | To be built |
| What-if simulation engine and cargo profiles | Uvera Innovation Hub | Proprietary | To be built |
| ULIP replay service | Uvera Innovation Hub | Proprietary | To be built |
| MQTT broker [NEEDS SACHIN: which one] | Third party | Open source | Third-party |
| PostgreSQL | PostgreSQL Global Development Group | Open source | Third-party |
| Python scientific libraries | Third party | Open source | Third-party |

---

## Before this goes into the portal

1. Fill every `[NEEDS SACHIN]` gap.
2. Decide the Live or Concept status of feature 1 from what is actually running.
3. Confirm the "Yes" answer in Step 2 ii with a short competitor check.
4. Clear the dummy text now saved in the portal draft.
5. Produce and upload the architecture diagram.
