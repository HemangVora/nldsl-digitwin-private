# Stage 2 answers, final (17 Dec 2026). Entry DT26-1457

Combines the team's draft 3 of 16 Dec (pilot site, incident) with the prototype as it runs today.

Paste field by field. Nothing here is submitted.

# Step 1. Problem & Impact

## Solution Title
JediSense Lane Twin: a digital twin that shows how long temperature-sensitive cargo has left, from cold store to truck to airport

## i. Problem Statement
At our pilot site, Modern Cold Storage near Modasa, Gujarat (five ammonia chambers, about 50,000 bags of 50 kg), humidity in one chamber rose too high about two years ago and nobody read it overnight. Water condensed on the potatoes and soft rot set in. Action took almost 24 hours. The owner reports losing 2,500 to 3,000 bags, about Rs 25 to 30 lakh.

The plant panel has 11 alarms; nine can be bypassed from its screen. None says how long the stock has left.

That is the gap. When power fails, a truck is held up, or a pallet waits on an airport apron, the person on duty has three questions. Which cargo is in danger first? How long is left? What now? A thermometer alarm answers none of them. Room air warms in minutes, but a full chamber warms over hours and a small pallet in the sun can cross its limit in minutes.

The problem is wider than one store. Loggers in vaccine stores in Bihar, Gujarat and Kerala found 24.6 to 43.9% of storage time outside 2 to 8 °C, while staff logbooks showed a deviation in 5.6% of devices. Ahmedabad air cargo reported temperature damage for lack of cold facilities.

Current approaches fall short: handwritten logs miss excursions, alarms show a limit already crossed, and the store's history is lost when the cargo leaves. Of 48 ULIP API documents we read, none has a usable field for the cargo's condition.

A digital twin is needed because the answer depends on the building, the load, the weather and the cargo's own rules, and it changes every minute. Lane Twin fills this gap: it models each store, vehicle and lot, predicts when cargo will leave its limits, and lets the operator test an action first.

## ii. Supporting Evidence
1. https://drive.google.com/drive/folders/1f8oR8LJ7j8nxj6w8Wq0VPVUcl4w4zWsW?usp=sharing
   Our own site survey of Modern Cold Storage near Modasa (12 photos) and an interview with its owner by our team in August 2026. The panel lists eleven alarms, with bypass switches for nine. It does not show how long stock has left after a fault. The owner's verbal account: about two years ago high humidity went unread overnight, water condensed and soft rot set in. Action took almost 24 hours. The loss was 2,500 to 3,000 bags of 50 kg, about Rs 25 to 30 lakh at Rs 20 per kg. No written record exists.
2. https://link.springer.com/article/10.1186/s40794-020-00109-z
   Peer-reviewed field study in Bihar, Gujarat and Kerala. Loggers in 213 vaccine storage devices recorded 59,039 hours. Temperature was outside 2 to 8 °C for 24.6 to 43.9% of storage time, depending on store level. Staff logbooks showed a deviation in only 5.6% of devices. Frozen vials were found at 25 health centres, seven of them in Gujarat. This supports continuous sensing, and treating cold as seriously as heat.
3. https://files.capexil.org/2025/12/21-NOV-FINAL-REPORT-TEMP-SENSITIVE-CARGO.pdf
   Report of a CBIC committee on temperature-sensitive cargo. In its data sample, air imports that took more than three days to clear averaged 6.3 days; Ahmedabad averaged 5.9. Of 22 locations surveyed, eleven had no cold facilities. Four, including Ahmedabad air cargo, had seen cargo damaged by temperature variation because cold facilities were missing. The report also names power and refrigeration failures as risks.
4. https://www.advocatekhoj.com/library/judgments/announcement.php?WID=14625
   Supreme Court judgment on one cold store (Civil Appeal 2371 of 2019, 24 Jan 2022). Its insurance policy required temperature and humidity to be logged every four hours. The log stayed within the 4.4 °C limit, yet in October 2008 the potatoes had sprouted. The surveyor saw no cause except higher humidity and temperature, which did not match the log. The Court relied on the log and the claim failed; it did not find that the temperature rose. The case shows what happens when a handwritten log and the stock disagree.
5. https://www.downtoearth.org.in/governance/truckloads-of-kashmir-apples-rot-after-2-week-closure-of-key-highway
   Field report on loaded trucks held on the road. The Srinagar-Jammu highway closed for 14 days in September 2025. A growers' association president said more than 2,000 apple trucks were stranded and about half the fruit in affected trucks was damaged. These are a trade leader's estimates, not measurements.

## iii. Expected Benefits
**1. Warning before cargo leaves its limits**
- Baseline: 0 hours. An alarm set at the limit sounds when it is crossed.
- Target: at least 2 hours' warning before confirmed exits in full cold-store chambers.
- Timeframe: Y1.
- Assumption: forecasts pass a test on events the model has not seen. Small loads in the sun can cross in minutes, so this target does not apply to them.

**2. Time to act, and stock lost**
- Baseline: one humidity incident at the pilot site took almost 24 hours to act on and cost 2,500 to 3,000 bags, about Rs 25 to 30 lakh (owner's account).
- Target: every excursion reaches a named person within 15 minutes and is acted on within 1 hour.
- Timeframe: Y1.
- Assumption: shift operators receive and confirm alerts on their phones.

**3. Hidden alarm bypasses**
- Baseline: not logged. Nine of eleven alarms at the pilot site can be switched off unnoticed.
- Target: 100% of bypass changes logged and sent to the owner.
- Timeframe: Y1.
- Assumption: the owner gives read access to the panel. The panel builder has confirmed that bypass states can be read.

**4. Condition carried across handovers**
- Baseline: 0 lots. At the pilot site, monitoring stops at the store wall.
- Target: 80% of pilot dispatches with one record from store to destination.
- Timeframe: Y2.
- Assumption: one sensor unit rides with each pilot dispatch and lots are tagged at loading.

We do not claim a percentage cut in losses yet. It will be measured on pilot records.

# Step 2. Innovation & Sectoral Fit

## i. Solution Overview
Lane Twin is one admin screen for every place temperature-sensitive cargo can wait: a cold store, a vaccine store, an air cargo terminal and a truck. Each place has a virtual copy made of three parts: the room or vehicle, the cargo inside it, and the rules for that cargo.

The core idea is to predict the cargo, not the room. JediSense sensors measure the air and the stock. A heat model then estimates how fast the outer and inner stock will warm or cool, and reports one figure: hours until it leaves its limits, with an earliest and latest estimate.

What is less obvious is that one engine serves very different cargo. A cargo profile holds its limits and its way of failing. Potatoes are judged by their end use: seed, table or chips. Vaccines have a freeze event as well as heat exposure. Changing the profile changes the advice, not the software.

The admin can configure a site, place sensors in a 3D model, build an incident step by step (power cut, door left open, plant stuck on, pallet on the apron, truck held), and compare "act now" with "do nothing" before acting. All sites run on one clock, so the screen ranks who needs help first.

The exposure record is designed to follow the lot when it changes hands. Stage 3 also adds humidity: comparing the chamber's dew point with the estimated stock temperature warns of condensation, the cause of our pilot site's loss.

IP this might generate: the cargo profile format, the lot exposure record and the 3D configuration workflow. We have filed nothing and do not claim novelty for fitting thermal models, which is known art.

Live demo: https://lane-twin.vercel.app
Code: https://github.com/HemangVora/lane-twin (private, access on request)

## ii. Existing solution?
Yes

## iii. How Your Solution Differs
Comparable solutions exist, and some are strong. We read their public pages in December 2026.

Monitoring: TagBox places sensors in cold rooms and reefer trucks and predicts shipment risk. Decklar, Controlant and Sensitech track shipments. Shelf life: Coldtivate runs digital twins of stored crops in India, covers refrigerated trucks and shows price forecasts; DeltaTrak updates remaining shelf life at each logistics event. Potato store control: Omnivent and Tolsma sell computers that run temperature, humidity and airflow; Tolsma also uses the weather forecast to plan ventilation and sends alerts. Store twins: Centaur builds a physics twin of each grain store, tests plans before they run and follows cargo into ship holds.

So store twins, shelf-life records and what-if tests are not new by themselves. We did not find a public product that does all of the following for refrigerated bulk stores:
- forecasts what happens to the cargo in a chamber after a fault, separately for the outer and inner stock;
- uses the same engine for a store, a truck and an airport pallet, with the cargo's rules as a profile;
- ranks several sites by who needs help first;
- lets an admin edit the incident and compare acting with not acting before doing anything;
- is built to carry the store's exposure record into the transport leg.

We begin where the gap is plain: our pilot store near Modasa, whose panel shows alarms but no forecast. We do not claim better pharmaceutical compliance than Controlant or Sensitech.

## iv. What Makes It a DigiTwin
1. **Physical entity:** Temperature-controlled rooms, vehicles and pallets, with the cargo lots inside them. The first real site is Modern Cold Storage near Modasa, with five chambers. Each twin holds the room's size, insulation and cooling, the load, sensor positions, backup power and the cargo's limits.
2. **Behaviour model:** A heat-balance model of room air, outer stock and inner stock, solved over time for each step of an incident: cooling on or off, door shut or open, outside temperature, sun. Cargo profiles turn temperature into time outside limits, degree-days and freeze events. Every result carries a range from running the model across documented constants. Constants show their source or are marked assumed.
3. **Decision / feedback loop:** The shift operator or store manager sees the time left and a recommended step, then accepts it or not. The decision is logged with its time. The step changes the real operation (generator, doors, dispatch, moving a pallet), sensors show the effect, and the forecast is run again. The decision side works today on simulated incidents; the sensor side is connected in Stage 3.

# Step 3. Solution Design & Architecture

## i. Capabilities
1. **Real-Time Monitoring:** Outdoor weather for each site is read live today. In Stage 3, JediSense nodes will send room and stock temperature over MQTT; the twin will show each reading with its age and mark missing data as missing. "Live" appears only when a device reading is under 10 minutes old.
2. **Predictive Analytics:** A heat model predicts outer and inner stock temperature and the hours until the cargo leaves its limits, with earliest and latest estimates. Stage 3 adds a condensation warning from humidity.
3. **Scenario / Simulation:** The admin builds an incident from editable steps (power cut, open door, stuck cooling, held truck, pallet on the apron) and runs it on any site or on all at once.
4. **Optimisation / Prescriptive Recommendations:** The twin compares acting with not acting, shows the time gained, and ranks sites by who needs help first.
5. **Decision Support / Alerting:** Air and stock alarms name who must act, with the time left and the next step, and accepted steps are logged. Messages to that person's phone are built in Stage 3.

## ii. End-to-End Process Flow
**1. Data Input**
- What happens: JediSense WiFi nodes read temperature and publish it over MQTT; linking them to the twin is the first task of Stage 3. An admin enters what sensors cannot know: cargo, load, limits, insulation condition and backup power. Outside weather comes from Open-Meteo for the prototype, with IMD planned. Mandi prices come from data.gov.in. ULIP vehicle and warehouse APIs are planned; access is to be requested.
- Models / methods: MQTT over TLS, REST, schema checks, time stamps at source.
- Output: time-stamped readings and one configuration per site.

**2. Data Processing & Integration**
- What happens: The twin already refuses readings that are old or incomplete. Stage 3 adds checks for gaps, stuck values and impossible jumps, and ties each reading to a site, room and lot. Nothing missing is filled in silently. The source of every value (measured, entered, assumed) is kept with it.
- Models / methods: range and gap checks, unit conversion, time alignment.
- Output: a clean state for each room and lot, with the age and origin of every value.

**3. Virtual Model**
- What happens: Each site becomes a 3D model and a heat model that share one state. The heat model links room air, outer stock and inner stock. The cargo profile adds the limits and what counts as harm.
- Models / methods: lumped and layered heat balance, solved implicitly; cargo rules as data.
- Output: estimated air, outer and inner stock temperature now, shown on the 3D model.

**4. Simulation / Analytics**
- What happens: The model runs forward through the incident's steps. It is repeated across the documented range of uncertain constants. A second run without the action shows what the action changes. All sites run on one clock for ranking.
- Models / methods: time-stepped simulation, parameter-range runs, scenario comparison.
- Output: hours until limits are crossed (earliest, central, latest), time outside limits, degree-days and freeze events.

**5. Output to User / Decision**
- What happens: The admin sees one figure, one reason and one recommended step for each site, and a list of who needs help first. The alarm names who must act. They accept the step or leave it, and the decision is logged. Phone messages are added in Stage 3. New readings update the twin.
- Models / methods: rule-based recommendation under the operator's own procedure; role-based alerts.
- Output: an alert, a recorded decision and an updated forecast. The twin never states that stock is safe or lost.

## iii. Technology Stack
1. **JediSense sensor node (ESP32, MQTT). Layer: Data.** Purpose: measures room conditions and sends them to the twin. Reason: it is our own hardware, so we control placement, sampling and cost, and can fit it in an existing store without touching the refrigeration controls.
2. **Heat and exposure engine (TypeScript). Layer: Simulation.** Purpose: predicts cargo temperature and time left for any sequence of steps. Reason: it is small and transparent, so each constant can be shown to an operator or juror. It ran our default incidents in under 20 milliseconds each on a laptop, so the forecast changes while the admin drags a slider.
3. **three.js with our own 3D models. Layer: UI.** Purpose: shows the sites, the road and the stock coloured by predicted temperature, and lets the admin place sensors and walk inside. Reason: it runs in a normal browser, so a store office needs no special software.
4. **Next.js on Vercel. Layer: Infra.** Purpose: serves the app and keeps access keys on the server. Reason: one codebase for screens and data routes, and a link the jury can open.
5. **Open geographic data (OpenStreetMap, Sentinel-2 mosaic by EOX, open elevation tiles). Layer: Data.** Purpose: real terrain, roads, rivers and route lengths. Reason: the lane model rests on real geography with a licence we can meet.

## iv. Diagram
Upload `docs/lane-twin-architecture.png`.

# Step 4. Data & Prototype Feasibility

## i. Data Ecosystem
| Source | Type | Purpose |
| --- | --- | --- |
| https://sandbox.jedisense.tech (JediSense) | Real-time | Room temperature feed. The sandbox holds test data from one room, last reading 15 Dec 2026. Connecting a physical device is part of Stage 3. |
| https://open-meteo.com | Real-time | Outdoor temperature and humidity at each site |
| https://www.data.gov.in (Variety-wise Daily Market Prices) | Historical | Potato prices in Gujarat, to express stock at risk in rupees |
| https://www.openstreetmap.org | Historical | Roads, rivers and the Modasa to Ahmedabad route |
| https://s2maps.eu (EOxCloudless 2016) | Historical | Land colour for the 3D lane |
| https://registry.opendata.aws/terrain-tiles | Historical | Elevation for the 3D lane |
| https://goulip.in (ULIP: vehicle and warehouse APIs) | Real-time | Planned. FASTag toll crossings, toll plaza locations and vehicle details, to measure delay on the road leg. Uvera is registered on ULIP; the data request is not filed yet and nothing is integrated today. |

## ii. Prototype Features
1. **Run incidents at several sites at once.** Shown: at https://lane-twin.vercel.app, press Run; a potato store, a vaccine store, an air cargo terminal and a truck each go through an incident on one clock, and the list shows who needs help first. Status: Live (simulated incidents).
2. **Configure a site as an admin.** Shown: change cargo, limits, load and backup power, place a sensor by clicking in the 3D building, and watch the forecast change. Status: Live.
3. **Build an incident and compare actions.** Shown: drag and add steps on the timeline, accept a recommended step, and compare it with doing nothing. The decision appears in the log. Status: Live (simulated incidents).
4. **Twin in step with a real sensor.** Shown: warm a JediSense node in the room; the reading, its age and the forecast change on screen, with a condensation warning from humidity. Status: Concept.
5. **Exposure carried from store to truck.** Shown: one lot leaves the store and its exposure continues in the vehicle. Status: Concept.

## iii. Key Risks
1. **The forecast is wrong for a real chamber.** Impact: High. Mitigation: compare with pulp temperature at the top, middle and door side during a supervised test; report errors openly; show only the forecast lengths that pass.
2. **No live device in time.** Impact: High. Mitigation: prepare two nodes by the first week of January; label recorded or simulated data as such if a device fails during the demo.
3. **ULIP access is delayed.** Impact: Medium. Mitigation: the prototype does not depend on it; the vehicle leg uses our own sensor and an entered route.
4. **Operators do not trust or use the advice.** Impact: Medium. Mitigation: one figure and one step per site, reasons and sources one click away, testing with store staff, and the operator always decides.

## iv. Pre-Existing Components and Third-Party Tools
| Component | Owner | Licence | Status |
| --- | --- | --- | --- |
| JediSense platform and sensor firmware | Uvera Innovation Hub | Proprietary | Pre-existing |
| JediSense sensor node and enclosure | Uvera Innovation Hub | Proprietary | Pre-existing |
| Lane Twin engine, screens and 3D models | Uvera Innovation Hub | Proprietary | Pre-existing (built December 2026 for this challenge) |
| HiveMQ Cloud (MQTT broker) | HiveMQ GmbH | Commercial licence | Third-party |
| Next.js, React, three.js | Their authors | Open source (MIT) | Third-party |
| OpenStreetMap, EOxCloudless 2016, open elevation tiles | Their publishers | Other (ODbL, CC BY 4.0, open data) | Third-party |
| Vercel hosting | Vercel Inc. | Commercial licence | Third-party |
| Device link, accounts and roles, lot handover | Uvera Innovation Hub | Proprietary | To be built |

## v. Supporting document (optional)
Upload `docs/lane-twin-prototype-screens.pdf`.

# Not for the form: confirm before submitting
1. The benefit 2 targets (15 minutes, 1 hour) are proposals from draft 3, not agreed with the store.
2. The store's owner is content for the store to be named with its loss. Draft 3 says the owner must not be named, and the answers do not name them.
3. Uvera owns the JediSense platform and node, and HiveMQ is the broker in use.
