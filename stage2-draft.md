# Stage 2 draft: JediSense Lane Twin

Draft 3 of 16 Dec 2026, final for team review. Not entered in the portal. Due 18 Dec.

Facts about the Modasa site come from the Stage 1 concept note (11 Nov 2026) and Sachin's answers of 16 Dec (incident, customers, Modbus, ULIP, IP). Facts about data sources and ULIP APIs come from the research in `data-sources/` (ULIP documents read on 11 Dec). Facts about other products, prices and potato storage come from web searches on 12 and 16 Dec; see "Sources" at the end.

Changes from draft 2 are listed at the end.

---

## Step 1. Problem & Impact

### Solution Title

JediSense Lane Twin: a shelf-life digital twin for condition-sensitive cargo, from cold store to destination

### i. Problem Statement (limit 300 words)

Perishable cargo loses value between the cold store and the buyer, and nobody sees it happen. No one holds one picture of a lot's condition and remaining shelf life across store and road, so nobody acts before the loss.

At our pilot site, Modern Cold Storage near Modasa (five ammonia chambers, about 50,000 bags of 50 kg), humidity in one chamber rose too high about two years ago and nobody read it overnight. Water condensed on the tubers and soft rot set in. Action came after almost 24 hours, and the store lost 2,500 to 3,000 bags, about ₹25 to 30 lakh.

The plant has a PLC, a touchscreen panel and 11 alarms, nine of which can be bypassed from the same screen. It cannot warn that condensation is coming or say how long stock stays safe after a fault. The gap is prediction and response, not data collection.

Once a lot leaves the store, visibility ends. No public source for this challenge gives a live cold-chain feed; fresh produce needs no e-way bill; and LEADS 2023 dropped its cold storage indicator "due to absence of data".

Current approaches fall short: monitoring stops at the store wall, threshold alarms fire after the damage, and dispatch and pre-cooling are decided by phone, with no way to test a decision first.

A digital twin is needed because the question is about the future: will this lot survive the next 10 hours, and what is the cheapest action if not? That needs a live model of the store, the truck and the cargo.

Lane Twin fills this gap with one engine and swappable cargo profiles: potato first, a 2 to 8 °C vaccine profile second, other condition-sensitive cargo after that.

### ii. Supporting Evidence (1 to 5 rows, 100 words each)

1. **Source:** https://drive.google.com/drive/folders/1f8oR8LJ7j8nxj6w8Wq0VPVUcl4w4zWsW?usp=sharing
   **Comments:** Field observation by our team at Modern Cold Storage near Modasa, Aravalli district (photos at the link). Five chambers, about 50,000 bags, Kirloskar KCX-3 ammonia compressor on a 75 HP motor, Wecon touchscreen panel. The alarm screen lists eleven alarms; the settings screen has bypass switches for nine of them. The panel shows current suction and discharge pressure but no forecast of how long stock stays safe after a fault. The panel's serial port is free, so values can be read over Modbus without rewiring.

2. **Source:** Interview with the owner of Modern Cold Storage, near Modasa, by Sachin Upadhyay (Uvera), August 2026. Verbal account; no written record.
   **Comments:** About two years ago, humidity in one chamber went above the safe level and nobody read it overnight. Water condensed on the tubers and soft rot set in. Staff acted after almost 24 hours and brought humidity under control, but the rot was found on inspection a few days later. Loss: 2,500 to 3,000 bags of 50 kg (125 to 150 tonnes), about ₹25 to 30 lakh at ₹20 per kg. That price is below 2024 Deesa mandi modal prices of about ₹23 to 25 per kg, so the figure is not inflated.

3. **Source:** https://logistics.gov.in/states-uts/logistics-ease-across-different-states-leads-report/
   **Comments:** LEADS 2023, the national logistics performance survey, lists its cold storage capacity indicator as "Dropped from further analyses due to absence of data". The government's own logistics index could not measure cold storage. This supports our claim that the cold-chain leg is invisible at system level, not only at our pilot site, and it is the gap our anonymised condition records are meant to fill.

4. **Source:** https://nccd.gov.in/uploads/All_India_Cold_Chain_Infrastructure_2015_5da1279baa.pdf
   **Comments:** NABARD Consultancy study for NCCD. Its state table records 560 cold stores in Gujarat with 20,30,873 tonnes of capacity. The figure is as of March 2014 and is the latest state-wise count we could open; we use it only to size the first market for the store node in our home state.

5. **Source:** https://icrier.org/pdf/Policy_Brief_20.pdf
   **Comments:** Context only. Cites the NABCONS 2022 estimate of about ₹1.53 lakh crore of post-harvest loss a year. We include it for scale and rely on rows 1 and 2 for the specific problem.

### iii. Expected Benefits (limit 300 words)

1. **Warning before stock leaves its safe temperature or humidity band.**
   Baseline: zero hours; today's alarm fires when the limit is crossed.
   Target: at least 2 hours of warning at the pilot site in Y1, measured against logged events.
   Assumption: the model fitted on 2 to 3 weeks of site data forecasts chamber temperature within ±1 °C at 2 hours.

2. **Time to act on an excursion, and stock lost.**
   Baseline: one humidity incident about two years ago took almost 24 hours to act on and cost 2,500 to 3,000 bags, about ₹25 to 30 lakh at ₹20 per kg.
   Target: in Y1, every excursion reaches the owner within 15 minutes and is acted on within 1 hour; none runs overnight unseen.
   Assumption: the operator acts on a WhatsApp alert carrying a deadline and one action.

3. **Hidden alarm bypasses.**
   Baseline: not logged; nine of eleven alarms can be switched off unnoticed.
   Target: 100% of bypass changes logged and sent to the owner in Y1.
   Assumption: the owner gives read access to the panel. The panel builder has confirmed bypass states are readable over Modbus.

4. **Lots with a condition record from store to destination.**
   Baseline: none; monitoring stops at the store wall.
   Target: 100% of pilot dispatches in Y1.
   Assumption: one sensor unit rides with each pilot dispatch.

5. **Cold-chain condition data for national logistics planning.**
   Baseline: none; LEADS 2023 dropped its cold storage indicator for lack of data.
   Target: one anonymised record per pilot dispatch (time outside the safe band, delay, shelf life used), offered to ULIP in Y1; a second site, Kisan Cold Storage near Modasa (verbal agreement), contributing in Y2.
   Assumption: NLDSL agrees a format and route. This is our proposal, not an existing arrangement.

---

## Step 2. Innovation & Sectoral Fit

### i. Solution Overview (limit 300 words)

Lane Twin keeps a live virtual copy of each place a lot passes through: the cold store chamber and the vehicle. Each copy holds its thermal state and the lots inside it. Each lot carries a shelf-life budget that every delay, door opening or fault spends.

The core idea is to track remaining shelf life, not temperature. An operator can ask "what if the truck waits six hours at 42 °C?" and get the shelf life on arrival, the rupees at risk and the cheapest action.

Four things make it non-obvious.

First, it models the plant, not only the room. A thermal model fitted to each chamber's own logged data says how many hours stock stays safe after a power or compressor failure. It compares the chamber's dew point with the modelled tuber temperature, so it warns before water condenses on the stock, the cause of our pilot site's soft-rot loss. It reads the installed PLC and adds room sensors; nothing is ripped out.

Second, cargo is a profile, not a product: a small settings file with safe temperature and humidity range, how fast quality drops outside it, value and alert levels. Potato is the first profile. Switching to a 2 to 8 °C vaccine profile changes the answers, not the engine or screen. Validated pharma monitoring (GxP) is not claimed.

Third, it is honest about its data. The twin shows how fresh each input is and widens its uncertainty when a feed is stale.

Fourth, it gives data back: an anonymised condition record per trip for the cold-chain gap in national logistics data.

IP: Uvera plans to protect its shelf-life and value counter for cargo in logistics, the per-lot budget every delay spends, shown in rupees at risk. The form of protection is not yet decided; nothing is filed.

### ii. Existing solution?

**Yes.**

### iii. How Your Solution Differs (limit 300 words)

Comparable products exist. We found five kinds, described here from their public pages.

1. **Store and asset monitoring.** TagBox (India) monitors temperature, door opening and power use of cold-chain equipment. Plant PLCs, as at our pilot site, control refrigeration and raise alarms.
2. **Potato store climate control.** Omnivent (OmniCuro) and Tolsma (Vision Control) sell storage computers that run fans, humidity and cooling, with remote alerts. Omnivent has had an exclusive India partner since October 2025.
3. **Shipment trackers.** Roambee, Controlant and Sensitech report temperature and location in transit. Roambee also lists stock expiry prediction. Controlant and Sensitech lead in validated pharma.
4. **Reefer telematics.** Carrier's Lynx Fleet monitors truck and container refrigeration units.
5. **Shelf-life models.** Coldtivate (Empa and BASE) estimates shelf life for crates in small Indian farm cold rooms. TCS has published a research twin predicting potato shelf life.

So control, monitoring, tracking and shelf-life estimation each exist. What we did not find is one system that does the following together.

- **Forecasts the store itself:** hours until stock is unsafe after a fault, and condensation before it forms. The public material above shows control and alerts on current readings, not this forecast.
- **Carries one shelf-life record from chamber to truck,** so the truck leg starts with the life the lot already used in the store.
- **Tests decisions before they are taken,** with rupees at risk from public mandi prices and a ranked action.
- **Reads the plant that is already there** through an edge kit costing about ₹9,800, a price a mid-size store owner can pay.
- **Gives data back.** Trackers keep shipment data private. Lane Twin produces an anonymised condition record per trip for national use.

We are not claiming better pharma compliance than Controlant or Sensitech. The vaccine profile shows that the engine is cargo-neutral.

### iv. What Makes It a DigiTwin (three rows, 100 words each)

1. **Physical Entity Represented:** A cold-chain lane as a small network: the chambers of a cold store, the vehicles that carry lots out of it, and every lot of cargo moving along it. First instance: the five chambers of Modern Cold Storage near Modasa and dispatches from it. Each chamber, vehicle and lot has its own virtual copy, updated on every sensor reading. Destinations (market yard, depot, port or airport) are modelled as a waiting time at a given temperature; a live gateway node is planned for Y2.

2. **Behaviour Model:** A heat-balance model per chamber and vehicle: heat gained through walls and door openings and from the produce, against cooling delivered. Its constants are fitted to that asset's own logged data, so it forecasts temperature for the next hours under a fault or delay. Air dew point is compared with tuber temperature to flag condensation risk. On top, a shelf-life budget per lot: each hour spends life at a rate set by temperature and the cargo profile. Forecast error is measured against logged data and reported.

3. **Decision / Feedback Loop:** The twin sends the plant operator and owner a deadline and one recommended action over WhatsApp, in Gujarati, Hindi or English: restore this chamber first, run air circulation to dry the chamber, start the generator, shift the lot, pre-cool longer, or dispatch early. The operator acts and confirms. Each action and its outcome are logged and used to refit the model. In the prototype the twin recommends only. Writing setpoints to the plant is a later step that needs the owner's sign-off.

---

## Step 3. Solution Design & Architecture

### i. Capabilities (five rows, 100 words each)

1. **Real-Time Monitoring:** JediSense edge units stream temperature, humidity, door state, compressor current and power status over MQTT. Where the plant allows it, the site PLC is read over Modbus for pressures and alarm states. Each reading updates the chamber or vehicle copy. If a feed drops, the edge unit buffers locally and the twin marks that state stale.

2. **Predictive Analytics:** The fitted heat-balance model forecasts each chamber and vehicle temperature for the next 2 to 12 hours using the weather forecast and equipment state, and flags when humidity and tuber temperature put the stock at risk of condensation. The shelf-life budget converts that path into hours of life remaining per lot. Forecast error in °C at 2 and 12 hours is reported from logged data, not claimed in advance.

3. **Scenario / Simulation:** The operator changes one input, such as a 6-hour power cut, a truck held for 6 hours in 42 °C, or a compressor losing capacity, and the twin runs the model forward from the current live state. It returns time to leave the safe band, shelf life used per lot and rupees at risk.

4. **Optimisation / Prescriptive Recommendations:** For each scenario or live alert the twin compares the actions the operator really has: which chamber to restore first, start the generator, shift a lot to another chamber, pre-cool longer before loading, dispatch early. It ranks them by rupees saved against cost and recommends one, with the time by which it must start.

5. **Decision Support / Alerting:** Alerts go to the named person who must act, over WhatsApp, in their language, with the deadline and the action. A lot's condition record is available to the buyer at handover. An anonymised copy of that record, without names or prices, is the data offered back to ULIP.

### ii. End-to-End Process Flow (five stages)

**1. Data Input**
- What happens: Edge units in each chamber and on each vehicle send a reading every 1 to 2 minutes; the interval is set per device. The gateway kit reads the plant PLC over Modbus where access is given. Weather observations and forecasts are pulled for the site and route. Daily mandi prices are pulled for the cargo. For the road leg, the phone or 4G unit with the load gives position. ULIP FASTag toll events, toll plaza locations and VAHAN vehicle look-ups are planned inputs once the ULIP data request is approved; until then the prototype plays back recorded and simulated toll events, labelled as replay on screen.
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
2. **MQTT brokers (Aedes, bridged to HiveMQ Cloud)**, layer: Data. Purpose: carries readings from edge to cloud. Reason: MQTT is built for unreliable links and small devices; Aedes takes device traffic and relays it to HiveMQ Cloud, which is already the JediSense pipeline.
3. **PostgreSQL with time-series storage**, layer: Data. Purpose: stores readings, events, lots and the decision log in one place. Reason: one database for time series and business records keeps lot-to-reading joins simple; already in use.
4. **Python model service**, layer: Model / Simulation. Purpose: fits the heat-balance model per asset, runs forecasts and what-if runs, holds the cargo profiles. Reason: scientific libraries for fitting and simulation; the existing JediSense service is extended, not replaced.
5. **Next.js web front end**, layer: UI. Purpose: the single operator screen and the what-if panel. Reason: runs on the phone and office PC the site already has; no install.

### iv. Architecture diagram

`docs/architecture.png` (also `.svg`). Four layers (assets and sensors; data; twin core; decisions) with the feedback loop to the operator and the anonymised record out to ULIP.

---

## Step 4. Data & Prototype Feasibility

### i. Data Ecosystem (up to 10 rows)

| # | Data source | Type | Purpose |
| --- | --- | --- | --- |
| 1 | JediSense edge sensors and the pilot plant PLC (own data; link: https://sandbox.jedisense.tech) | Real-time | Chamber and vehicle temperature, humidity, door, compressor current, power, and (with panel access) pressures and alarm states. The core live link of the twin. |
| 2 | https://city.imd.gov.in/ | Real-time | Observed temperature and 7-day forecast near the site and route, used as the outside heat load in the model. Open without a key. Modasa is not a listed station; Deesa and Ahmedabad are. |
| 3 | https://agmarknet.gov.in/ (daily mandi prices; same data is shown at https://enam.gov.in/dashboard/agmarknet and offered on ULIP as AGMARKET/01) | Real-time | Daily potato min, max and modal price at nearby markets (Deesa, Modasa area), used to turn shelf life lost into rupees at risk. Updated daily, not by the minute. |
| 4 | https://goulip.in/home (ULIP FASTAG/01 and FASTAG/02) | Real-time | Planned. Uvera is registered on ULIP; the data request is the next step. FASTAG/01 gives toll crossings (plaza, time, direction) for a vehicle number over the last 72 hours, to measure delay on the road leg; FASTAG/02 gives tag status. Until approval the prototype replays recorded and simulated events, labelled as replay. |
| 5 | https://goulip.in/home (ULIP TOLL/01) | Historical | Planned, same request. Location of each toll plaza, to place crossings on the map and time each stretch of the lane. |
| 6 | https://goulip.in/home (ULIP VAHAN/04) | Real-time | Planned, same request. Body type, fitness, insurance and PUC validity of the truck assigned to a lot, so the twin knows whether a cold lot is on an open truck. |
| 7 | https://ihmcl.co.in/ | Historical | Monthly traffic per toll plaza by vehicle class, used to set the normal transit time on the lane and to build the replay. |
| 8 | NLDSL simulated logistics datasets | Historical | Corridor traffic patterns for scale tests, not for accuracy claims. [Team to confirm these were provided.] |

Removed from draft 1 because the twin does not use them: Logistics Data Bank container events (they cover export-import containers, not a domestic truck), GST e-way bill statistics (fresh produce is exempt), airport freight statistics, and cold-store lists for rerouting.

### ii. Prototype Features (3 to 5 rows)

| # | Feature | How it will be shown | Status |
| --- | --- | --- | --- |
| 1 | Live chamber twin with shelf-life bar and condensation warning | Real readings from a JediSense unit move the chamber state, the condensation-risk flag and the lot's shelf-life bar on screen during the demo. | Concept |
| 2 | What-if: night power cut at the store | Operator sets a 6-hour outage; twin shows hours to leave the safe band per chamber, rupees at risk at the day's mandi price, and which chamber to restore first. The engine already runs this scenario on sample data; the demo will run it on logged site data. | Concept |
| 3 | Road leg: truck held in heat | A dispatch runs with a sensor unit riding in the load and replayed toll events; a 6-hour hold at 42 °C is injected; twin shows shelf life on arrival and whether dispatching earlier or pre-cooling longer would have saved it. | Concept |
| 4 | Cargo profile switch | The presenter switches the same lot from potato to the vaccine profile; limits, shelf-life maths and the recommended action change on the same screen. Labelled as a cargo-neutrality demo, not a validated pharma product. Both profiles already run on sample data. | Concept |
| 5 | WhatsApp alert with deadline and action | A live or what-if event sends the owner's phone a message with the deadline and the one recommended action; the operator's confirmation appears in the decision log. | Concept |

Build order if time runs short: 1, 2, 5, 3, 4. Features 1, 2 and 5 need only our own sensors.

### iii. Key Risks (up to 5 rows)

| # | Risk | Impact | Mitigation |
| --- | --- | --- | --- |
| 1 | Too little logged data to fit the heat-balance model before the demo. | High | Start logging now; fit on 2 to 3 weeks; report the measured error honestly. If the pilot site is late, fit on a test cold room and say so. |
| 2 | The panel builder has confirmed that bypass states are readable over Modbus, but the register map or the owner's access may come late. | Medium | No prototype feature depends on it. Room sensors and compressor current clamps are our own; the twin runs on those alone. Bypass logging follows once access is given. |
| 3 | ULIP data access is not approved within the prototype window. Approval needs an India-hosted server IP, a login-based app, one year of access logs and a yearly security audit. | Medium | Uvera is already registered. The ULIP-facing service is built to these rules from the start. Until approval the road leg runs on our own unit's position plus a labelled replay; switching to live events is a configuration change. |
| 4 | Network drops at a rural site. | Medium | Edge units buffer locally and sync on reconnect; the twin shows stale state with wider uncertainty. |
| 5 | The vaccine profile is read as a claim of pharma compliance. | Medium | It is labelled on screen and in the pitch as a cargo-neutrality demo. Validated monitoring is named as later work. |

### iv. Pre-Existing Components and Third-Party Tools (up to 8 rows)

| Component | Owner | Licence | Status |
| --- | --- | --- | --- |
| JediSense edge hardware and firmware | Uvera Innovation Hub | Proprietary | Pre-existing |
| JediSense MQTT pipeline, ML service and dashboard | Uvera Innovation Hub | Proprietary | Pre-existing |
| Heat-balance model fitting and shelf-life budget (first version built Nov 2026; extended for chambers and vehicles during the challenge) | Uvera Innovation Hub | Proprietary | Pre-existing |
| What-if engine and cargo profiles (potato and 2 to 8 °C profiles built Nov to Dec 2026) | Uvera Innovation Hub | Proprietary | Pre-existing |
| Toll-event replay and anonymised lane record | Uvera Innovation Hub | Proprietary | To be built |
| Aedes MQTT broker (open source), bridged to HiveMQ Cloud (commercial service) | Third party | Other | Third-party |
| PostgreSQL | PostgreSQL Global Development Group | Open source | Third-party |
| Python scientific libraries | Third party | Open source | Third-party |

---

## Before this goes into the portal

1. Team review on 17 Dec. Check the three targets I set in benefit 2 (alert within 15 minutes, action within 1 hour, nothing overnight unseen). They are proposals, not agreed numbers.
2. Open each competitor's own page once and confirm the one-line description in Step 2 iii (Omnivent and Tolsma were added on 16 Dec from search results).
3. Open https://agmarknet.gov.in/ from an Indian connection; it returned 403 from abroad on 11 Dec. The e-NAM dashboard page did open.
4. Clear the dummy text now saved in the portal draft.
5. Upload the architecture diagram.
6. After submission: file the ULIP data request for FASTAG/01, FASTAG/02, TOLL/01, VAHAN/04 and AGMARKET/01 (see `ulip-api-needs.md`).

## Sources

Read from search results on 12 and 16 Dec 2026, not from a page-by-page visit, unless stated. Product pages change; item 2 above is the check.

Competitors:
- TagBox: https://www.prnewswire.com/in/news-releases/rebel-foods-deploying-real-time-cold-chain-monitoring-system-from-tagbox-893361121.html (2022; temperature, door and power monitoring, energy anomalies)
- Omnivent: https://www.potatobusiness.com/business-news/omnivent-and-ross-enterprises-announce-strategic-partnership-to-strengthen-potato-storage-solutions/ (Ross Enterprises exclusive India channel partner, Oct 2025; OmniCuro storage management, 24/7 control and monitoring; active in India since 2008)
- Tolsma: https://www.tolsmagrisnich.com/pages/vision-control (Vision Control storage computer: temperature, humidity, CO2; app with alerts; paid remote monitoring service)
- Roambee: https://roambee.com/?p=225828 (cold storage page lists "Stock Expiry Date Prediction"; no method given)
- Controlant: https://www.controlant.com/partnerships (GxP-validated real-time loggers for pharma logistics)
- Sensitech: https://www.pharmaceuticalcommerce.com/view/sensitech-upgrades-its-real-time-cold-chain-tracking-capabilities (SensiWatch platform, in-transit monitoring and lane analytics)
- Carrier Lynx Fleet: https://www.carrier.com/truck-trailer/en/in/service-support/LYNX_fleet/ (reefer unit telematics; no shelf-life or twin feature found)
- Coldtivate (Empa and BASE): https://www.comsol.com/story/forecasting-fruit-freshness-with-simulation-apps-119431 (crate-level shelf life from cold-room temperature and humidity, recalculated every six hours; piloted in 17 cold rooms in Bihar, Himachal Pradesh and Odisha, self-reported)
- TCS: https://www.tcs.com/what-we-do/research/article/digital-twin-technology-food-freshness-monitoring (research twin predicting potato shelf life)

Prices and storage science (for checking our figures, not quoted in the form except the 2024 Deesa range):
- Deesa (Deesa Veg Yard) potato, 24 Jun 2024: ₹2,200 to 2,750 per quintal; 5 Dec 2024: modal ₹2,350; 24 Dec 2024: modal ₹2,300. From NaPanta, an aggregator of AMC data: https://www.napanta.com/agri-commodity-prices/gujarat/potato/24-Jun-2024/ and https://napanta.com/agri-commodity-prices/gujarat/potato/25-Dec-2024. Not checked against AGMARKNET (item 3). The owner's ₹20 per kg is below these modal prices, so the loss figure is not inflated.
- Loss check: 2,500 to 3,000 bags × 50 kg × ₹20 per kg = ₹25 to 30 lakh. 2,500 to 3,000 bags is 5 to 6% of the store's 50,000 bags.
- Indian table and seed potatoes are usually stored at 2 to 4 °C with relative humidity above 90% (ICAR-CPRI author, Indian Farming): https://epubs.icar.org.in/index.php/IndFarm/article/download/151959/54629/414087. NHB cold storage standard lists 90 to 95% RH for potato: https://www.nhb.gov.in/documents/cs1.pdf
- Condensation (free water on tubers) lets soft rot develop; rotting tubers give off heat that drives more condensation on their neighbours: https://teagasc.ie/crops/crops/potatoes/potatoes-agronomy/storage/ and https://horticulture.ahdb.org.uk/knowledge-library/storage-practices-to-minimise-the-risk-of-soft-rot-and-blackleg-in-seed-potatoes
- Aravalli district produced about 6.99 lakh tonnes of potato in 2024-25 (Banaskantha 18.70 lakh tonnes): https://deshgujarat.com/2025/08/23/banaskantha-leads-gujarats-potato-output-with-18-70-lakh-tonnes-in-2024-25-sabarkantha-aravalli-follow

ULIP: API names, fields and access rules are from the ULIP documents and SOP downloaded on 11 Dec; see `data-sources/02-ulip-and-ldb.md`.

## Changes from draft 2

Made on 16 Dec after Sachin's answers.

1. Problem statement and evidence row 2 now carry the real incident: a humidity excursion unread overnight, condensation and soft rot, almost 24 hours to act, 2,500 to 3,000 bags and ₹25 to 30 lakh lost (owner interview, Aug 2026, verbal). The owner is not named.
2. Benefit 2 has its baseline and a response-time target. Benefit 3's Modbus assumption is now confirmed by the panel builder. Benefit 5 names Kisan Cold Storage as the Y2 second site (verbal agreement).
3. The twin now also warns of condensation (dew point against tuber temperature), the cause of the pilot site's loss.
4. Feature 1 is Concept.
5. IP line now states Uvera's plan to protect the shelf-life and value counter; form of protection not yet decided.
6. Competitors: added potato store climate control (Omnivent, Tolsma).
7. Data ecosystem: ULIP registration noted; FASTAG/01 and /02, TOLL/01 and VAHAN/04 listed as planned; AGMARKET/01 named as a second route to mandi prices. Risk 3 lists the ULIP approval conditions.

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
