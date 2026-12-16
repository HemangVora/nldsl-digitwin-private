# ULIP APIs Lane Twin needs

16 Dec 2026. Uvera is registered on goulip.in (Sachin, 16 Dec). The next step is the DATA REQUEST. All API names, fields and rules below come from the ULIP integration documents and the SOP downloaded on 11 Dec 2026; full notes in `data-sources/02-ulip-and-ldb.md`. ULIP lists about 128 to 141 APIs; Lane Twin needs five of them.

## Request these (one use case: "Shelf-life twin for potato and other perishable cargo from cold store to market")

| API | What we send | What we get | Why Lane Twin needs it | Limits to know |
|---|---|---|---|---|
| `FASTAG/01` | vehiclenumber (registration or chassis no.) | Toll crossings: tollPlazaName, tollPlazaGeocode, readerReadTime, laneDirection, vehicleType | Road-leg position and delay without a GPS device: time between plazas shows a truck held in heat. Core of prototype feature 3. | Only the last 72 hours are kept, so we must poll during each trip and store the crossings. Send vehiclenumber or tagid, never both. |
| `FASTAG/02` | vehiclenumber or tagid | Tag details: TAGSTATUS, VEHICLECLASS, COMVEHICLE, ISSUEDATE | Confirms the truck has an active tag (TAGSTATUS "A") before we rely on FASTAG/01 for that trip. | A vehicle can hold several tags; use the active one. |
| `TOLL/01` | one of tollCode, tollName, stateName | Each plaza's latitude, longitude, rates by vehicle class | Puts FASTag crossings on the map and gives the distance and time between plazas on the lane. | Reference data; pull once and refresh rarely. |
| `VAHAN/04` | vehiclenumber | rcBodyTypeDesc, rcVhClassDesc, rcFitUpto, rcInsuranceUpto, rcPuccUpto, rcUnldWt | Tells the twin whether a cold lot is on an open or insulated body, and flags expired fitness or insurance before dispatch. | Goods-vehicle data only. |
| `AGMARKET/01` | state (required); district, commodity, arrivalDate optional | Min_Price, Max_Price, Modal_Price by market and date | Rupees at risk per lot. A second route to mandi prices, because agmarknet.gov.in returned 403 from abroad. | Daily data, not live. |

## Not needed now

- `SARATHI/01`, `/02` (driving licence): no part of the twin uses driver data. Skip; it adds consent burden.
- `EWAYBILL/01`: fresh potatoes move without an e-way bill, so there is nothing to look up.
- `ECHALLAN/01`: traffic fines; no use in the twin.
- `LDB/01`, `CFSICD/01` (containers; CFSICD is for CFS and ICD owners only): only if the Y2 port gateway is built.
- `ACCS` (`KALE/01`, `/02`, air cargo with acceptance and receipt temperature fields): only for a future air vaccine lane.
- `CARBON/02` (road emissions): optional extra for the pitch; there is no refrigerated truck class in its table.
- `WAREHOUSE/01` (CWC) and `GATISHAKTI/02` (storage sites): no temperature or cold-storage fields, so no use for rerouting.

## What ULIP will expect from Uvera

From the SOP (`ULIP_SOP_Data_Access.pdf`) and the portal's own labels:

1. **Data request form:** use case name, target user base, expected outcome, a description of up to 150 words, development time in days, a detailed deck, company profile, power of attorney, security assessment certificate, GST number and certificate, last audited balance sheet, CIN, PAN/TAN, signatory details, and the public IPs to whitelist (up to 6). Only one use case can be submitted at a time.
2. **Server in India:** "The public IP address of the data center (which must be established in India) of the requester shall be whitelisted." The service that calls ULIP must run on an India-hosted server. Check where our current cloud services run before filing.
3. **App rules:** the app that shows ULIP data must be login-based; access logs must be kept for at least one year; a security audit (preferably VAPT) is needed yearly, and the latest report is required to get credentials.
4. **Steps:** review meeting, then NDA / E-Terms, then staging IP whitelisting and API documents, then a test-case submission, then production IP whitelisting and a security audit report, then production APIs, then a live demo to the ULIP team, then monitoring.
5. **Charges:** billed by API hits in slabs (0 to 50K, 50K to 100K, 100K+). Rates are shown only after login.
6. **Use rules:** the portal banner says selling, sublicensing or commercially exploiting ULIP APIs or data is prohibited, and user consent is needed before showing tracking information. We use FASTag data inside the twin for the cargo owner's own lots and never resell it. Get the transporter's consent for the vehicle numbers we look up.
7. **Time to approval:** not stated anywhere we looked. File as early as possible.

## Suggested use-case text (under 150 words)

Lane Twin is a shelf-life digital twin for potatoes and other perishable cargo, built by Uvera Innovation Hub with JediSense sensors. It follows each lot from the cold-store chamber to the market. When a lot is dispatched, the twin uses the vehicle number to read FASTag toll crossings (FASTAG/01, FASTAG/02) and toll plaza locations (TOLL/01). From these it measures delay on the road and updates the lot's remaining shelf life. VAHAN/04 checks the vehicle's body type and fitness before dispatch. AGMARKET/01 prices the shelf life lost in rupees. Users are cold-store owners and operators in Gujarat; our first site is a 50,000-bag store near Modasa. Each trip ends with an anonymised condition record that we offer back to ULIP to help fill the national cold-chain data gap.
