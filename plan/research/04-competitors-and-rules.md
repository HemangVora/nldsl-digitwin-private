# 04. Competitors and rules

Checked 17 Dec 2026, about 70 pages opened, not signed in. "Not seen" means not on the pages opened.

## 1. Verdict on the novelty claim

**The claim fails as written.** Centaur comes closest: a physics twin per store, what-if tests, safe-storage time, PLC link, warehouse-to-vessel record. It handles grain.

| Draft says | Verdict |
|---|---|
| Others "do not forecast the plant" | False. Centaur, Gyre and a Lineage patent model the store. |
| One shelf-life record, store to truck | Not new. DeltaTrak, Zest and Coldtivate come close. |
| Tests decisions first | Not new. Centaur, Decklar, SmartCAE. |
| Mandi prices | Not new. Coldtivate uses AGMARKNET. |
| Reads the existing plant | Not new. Centaur, Gyre. |
| "Trackers keep shipment data private" | No source seen. Delete. |
| IP: fitting a thermal model from logged data | Risky. Lineage's US patent describes this. |

**Safe to claim:** the combination, for refrigerated bulk stores, worded as "we did not find". Hours left after a fault, per lot, carried to the truck, with actions ranked in rupees.

### Replacement for "How Your Solution Differs"

> Yes, comparable solutions exist, and some are strong. We read their public pages in December 2026.
>
> **Monitoring.** TagBox (India) places sensors in cold rooms and reefer trucks and predicts shipment risk. Decklar (formerly Roambee), Controlant, Sensitech and Carrier Lynx Fleet track shipments or refrigeration units.
>
> **Shelf life.** Coldtivate, from BASE and Empa, runs digital twins of stored crops in India, covers cold rooms and refrigerated trucks, and shows price forecasts. DeltaTrak updates remaining shelf life at each logistics event.
>
> **Store twins.** Centaur builds a physics twin of each grain store, tests aeration plans before they run, and forecasts cargo condition in ship holds. Gyre models cold stores to cut energy cost.
>
> So store twins, shelf-life records and what-if tests are not new by themselves. Lane Twin differs in the question it answers: when a compressor or the power fails, how many hours does each lot have, and what is the cheapest action?
>
> We did not find a public product that does all of the following for refrigerated bulk stores:
>
> - forecasts each chamber's temperature after a fault, using a model fitted to that chamber's own data;
> - turns that forecast into hours left for each lot, not one figure for the room;
> - starts the truck leg with the shelf life already used in the store;
> - ranks the operator's real choices (repair, generator, shift, dispatch) by rupees at risk.
>
> We start where this gap is plain: a five-chamber ammonia potato store near Modasa whose panel shows alarms but no forecast. Cargo is a settings profile, so the same engine can serve other goods. We do not claim better pharma compliance than Controlant or Sensitech.

## 2. What each product's page says

| Product | Page wording | Overlap |
|---|---|---|
| [TagBox](https://tagbox.in/food-casestudy.php) | Sensors in "cold rooms" and "reefer truck"; "predicted shipment risk" | High. Draft wrongly limits it to stores. [Release](https://www.prnewswire.com/in/news-releases/rebel-foods-deploying-real-time-cold-chain-monitoring-system-from-tagbox-893361121.html) confirms door and power monitoring. |
| [Roambee, now Decklar](https://www.decklar.com/?p=27259) | "officially rebranded to Decklar"; [lists](https://www.decklar.com/ai-platform/decision-ai/) "No-code “What-if” Scenarios" | Medium. Expiry-prediction page is gone; drop that claim. |
| [Controlant](https://www.controlant.com/) | "GxP-validated platform"; "from the first mile to the last" | Low. Draft correct. |
| [Sensitech](https://www.sensitech.com/en/products/software/) | "end-to-end, real-time visibility" | Low. Draft correct. |
| [Carrier Lynx Fleet](https://www.carrier.com/truck-trailer/en/in/service-support/LYNX_fleet/) | Predict: "Enables proactive outreach to prevent product waste" | Low. Shelf life not seen. |
| [Coldtivate](https://coldtivate-docs.pages.dev) | "produce stored in cooling units and refrigerated trucks"; "remaining storage life"; "price forecasts for key crops in India" | **High.** [Scrapes agmarknet.gov.in](https://coldtivate-docs.pages.dev/core-concepts/repositories/backend/ml4market-india/). Fault forecast not seen. |
| TCS potato twin | Did not open | Unverified. Cut it, or open it from India. |
| [Centaur](https://centaur.ag/faq/) | "builds a digital twin of each store"; "runs “what if” scenarios… before you commit"; [record](https://centaur.ag/supply-chain/) "from warehouse to barge to vessel" | **Highest.** Grain; cooling-failure forecast and rupee ranking not seen. |
| [Lineage patent US12000649B2](https://patents.google.com/patent/US12000649B2/en) | "determining a thermal model of a cold storage facility" from measured warming | High on method. Aim is energy cost. |
| [Gyre](https://www.gyreenergy.com/) | "A digital twin of the cooling system. It learns how the facility behaves" | Medium. Energy. |
| [WHO E006/EM01.1](https://extranet.who.int/prequal/sites/default/files/document_files/PQS_E006_EM01.1.pdf) | Optional field: "estimated number of days of holdover/autonomy/independence time remaining" | Time left without power is an established idea for vaccine fridges. |
| [DeltaTrak](https://deltatrak.com/ubq-network/freshness-index/) | "Each new logistics event updates the prediction" | High on the record. |
| [Zest Labs](https://trellis.net/article/how-zest-labs-tracking-produce-reduce-waste/) (article) | Tracks lifespan "from the farm to the grocery store" | Same. Own site down. |
| [Empa](https://www.admin.ch/en/newnsb/xjaPhlpg798S) | Truck twin; "will be linked to real-time sensor data" in future | Medium. Research. |
| [SmartCAE](https://chemanager-online.com/en/news/a-digital-twin-for-the-cold-chain), [SkyCell](https://blog.skycell.ch/blog/how-to-save-a-pharma-shipment-before-its-too-late) | "thousands of scenarios can be tested"; "every lane is simulated in advance" | Medium. Pharma lanes. |
| [Maersk](https://www.maersk.com/digital-services/captain-peter) | Flags risk from "current and historical data" | Low. |
| [Axiom](https://www.axiomcloud.ai/), [DATOMS](https://datoms.io/blogs/cold-chain/cold-storage-dark-stores/iot-potato-storage-solutions/), [Ecozen](https://www.ecozensolutions.com/ecofrost) | Predictive maintenance. DATOMS targets Indian potato stores. | Low to medium. |
| [Wiliot](https://www.wiliot.com/solutions/temperature-monitoring), [Tive](https://www.tive.com/), [Overhaul](https://www.over-haul.com/), [Copeland](https://www.copeland.com/en-us/products/controls-monitoring-systems/facility-monitoring/food-quality-reports), Danfoss Alsense, ORBCOMM, [Nexleaf](https://www.nexleaf.org/), Celcius, Snowman, Stellapps, Inficold | Tracking, monitoring, storage or equipment | Low. One page each. |

## 3. Rules and rubric ([public site](https://digitwingrandchallenge.nldsl.in/))

- **Deadline:** "09 – 18 Dec 2026 Detailed Idea Submission by shortlisted teams · Stage 2 (10 days)." **No closing time is stated.** The timeline code ends phases at 23:59:59 IST, but that is not a rule. Submit before 18:00 IST on Friday 18 Dec, when support closes ("Monday – Friday, 09:30 – 18:00 IST").
- **Editing after submission:** public site silent. Our 11 Dec portal notes say it can be edited and resubmitted until the window closes.
- **Dates:** "Dates are indicative and subject to approval by the Competent Authority." Stage 3 shortlist 28 Dec; build 29 Dec to 18 Jan; jury demos 18 to 28 Jan; winners 29 Jan.
- **Stage 2 rubric:** none published. Only an "Indicative Evaluation Framework (Final Stage)":

| Criterion | Weight | Wording |
|---|---|---|
| Prototype Readiness | 20% | "Live demo of a working system (not slides)"; "Real-time data sync between the real asset and its virtual model"; "Accuracy of the virtual model"; "What-if simulation"; "Prediction and optimisation output"; "Clear results on real or test data" |
| Innovation | 15% | "New and original approach"; "Use of AI/ML, simulation or optimisation" |
| Data Use and Integration | 10% | "Joining data from multiple sources"; "Using ULIP, LDB or other open APIs preferred but is not compulsory" |
| Technical Strength and Scalability | 15% | "Ability to scale to national level"; "Security (authentication, access control, encryption)" |
| Market Readiness | 20% | "Clear business model"; "Tested with users or stakeholders"; "Deployment plan" |
| Pitch and Q&A | 20% | "Correct and confident answers to jury questions" |

- **Data:** "Participants may use their own datasets, simulated/dummy datasets, and other relevant datasets".
- **IP:** only "subject to applicable licensing, intellectual-property and usage requirements". Ownership not stated.
- **AI use, pre-existing work:** no public rule seen. The form asks for pre-existing components.
- **Eligibility:** "minimum of 2 and a maximum of 5 members"; one with technical capability; "open across India only".
- **Our sector lists** "Farm-to-market cold-chain twins".

## 4. Did not open

- TCS: 403 on three URLs, one retried.
- SGS/Centaur: 403 twice.
- 403 once: RAIRO cold-chain paper, The Packer, Oxford Saïd (Gyre).
- 404: Roambee's two cold-chain pages, Copeland Oversight, ORBCOMM reefer pages, SkyCell SkyMind.
- No response: zestlabs.com, coldtivate.org.
- "Hwa-sensor": not found in one search.
- Not checked: launch video, Indian patents.
