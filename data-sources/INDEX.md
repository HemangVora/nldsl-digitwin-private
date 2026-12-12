# Data sources drill-down: index

Checked 11 Dec 2026 by eight research agents, from a connection that exits outside India (an IP check returned country "SI"). Every line below comes from a page opened or a file downloaded that day; the detail and the evidence are in the numbered reports. "Did not open" means from this network on this day, and says nothing about what the source holds.

## Reports

| File | Covers |
| --- | --- |
| `01a-aai-traffic-news.md` | AAI monthly traffic statistics (inventory only; the PDFs are behind a form) |
| `01b-aai-site-and-cargo.md` | Rest of www.aai.aero, plus the cargo subsidiary's sites |
| `02-ulip-and-ldb.md` | ULIP (48 API documents catalogued) and Logistics Data Bank |
| `03-roads.md` | IHMCL FASTag, MoRTH, PMGSY GeoSadak, NHLML logistics parks |
| `04-ports-waterways-rail.md` | Indian Ports Association, Shipping ministry, IWAI, DFCCIL |
| `05-places-and-parks.md` | NICDC, PM MITRA, Local Government Directory, PM GatiShakti, SEZ India, DC-MSME, ICEGATE |
| `06-open-data-and-trade.md` | data.gov.in, GST statistics, DPIIT, DGCIS trade data |
| `07-cold-chain-specific-sources.md` | Sources outside the portal's list: NHB, MoFPI, APEDA, IMD, e-NAM, CWC, NCCD, AGMARKNET, MIDH, WDRA |
| `aai_traffic_inventory.csv` | 738 AAI traffic documents, Jan 2017 to Oct 2026, addresses as printed (not opened) |

Downloaded files are under `downloads/<source>/` (about 284 MB). Helper scripts and the rules the agents followed are in `../tools/`.

## The 23 portal sources: what happened

| # | Source | Result | What is really there |
| --- | --- | --- | --- |
| 1 | AAI traffic statistics | Opened; data gated | 118 months of traffic PDFs, each behind a name + email + one-time-code form. Freight is by airport, with no commodity split. Reuse needs AAI's approval. |
| 2 | ULIP | Opened | 48 API documents and the SOP download without sign-in. Calling any API needs approval (see below). |
| 3 | Logistics Data Bank | Opened | Dwell and transit hours by port, CFS and ICD readable without login (Jun to Aug 2026 plus quarterly and yearly views). 17 periodic reports need an email form. Terms bar reuse "for public or commercial purposes". |
| 4 | IHMCL FASTag reports | Opened | Monthly files per toll plaza and vehicle class, Jan 2022 to Nov 2026 (1,279 plazas in Nov 2026). A 2023 plaza list has coordinates; 777 plazas match by name. No commodity or reefer field. |
| 5 | MoRTH | Opened | 264 documents. Yearbook 2019-20 has goods vehicles by class and state. Nothing on refrigerated transport. Latest yearbook (39.6 MB) not downloaded. |
| 6 | PMGSY GeoSadak | Did not open | HTTP 401 "Unauthorized" on every path, 3 tries. |
| 7 | NHLML logistics parks | Opened | 14 parks with state and a status sentence. No area, cost or capacity. |
| 8 | DFCCIL | Opened in part | Station sequence with codes and distances for both corridors. Trucks-on-Train service New Rewari to New Palanpur. Dashboard is behind a login. Nothing on refrigerated traffic. |
| 9 | Indian Ports Association | Opened | Monthly traffic spreadsheet and daily vessel positions. No reefer or perishable split. |
| 10 | Shipping ministry (Transport Research) | Opened | Basic Port Statistics 2024-25 has Table 2.1.9, reefer container traffic at major ports: the only explicit reefer dataset found. Annual, port level. |
| 11 | IWAI national waterways | Opened | Waterway list with lengths and terminals. Inland water transport statistics 2024-25 have commodity rows, including food items and fish. |
| 12 | IWAI cargo portal (CAR-D) | Did not open | Timeouts. |
| 13 | DGCIS trade data | Opened | National trade by HS code to 8 digits, by country, annual and monthly, free. No port or state level, despite the portal's description. |
| 14 | NICDC | Opened | 11 corridors, 20 node pages. Its land platform lists 4,024 industrial parks with coordinates; terms forbid copying or commercial use. |
| 15 | PM MITRA (Textiles ministry) | Did not open | 403 "Access Denied", 3 tries. Five of the seven parks were found on the NICDC land platform instead. |
| 16 | Local Government Directory | Opened in part | State codes open (Gujarat = 24). Everything below state level is behind a CAPTCHA. |
| 17 | PM GatiShakti public portal | Did not open | 403, "configured to block access from your country". |
| 18 | SEZ India | Opened | 277 operational SEZs, 22 in Gujarat; 23 typed pharma, food, agro or biotech. |
| 19 | DC-MSME cluster list | Opened | The PDF is dated 23 May 2011. 172 clusters, none for cold storage or dairy. |
| 20 | ICEGATE location codes | Did not open | Connection reset or time-out, 3 tries. |
| 21 | data.gov.in | Did not open | 403 in the browser, 503 on plain download. Nothing verified. |
| 22 | GST statistics | Did not open | `www.gst.gov.in` fails name resolution; `gst.gov.in` times out. |
| 23 | DPIIT logistics division | Files only | Web pages returned 403. Six PDFs were found by search and read: LEADS 2023 and a Sept 2025 logistics cost study. LEADS 2024/2025 and the National Logistics Policy text not found. |

## Cold-chain data that was actually found

| Item | Source | Detail | Limits |
| --- | --- | --- | --- |
| Subsidised cold stores with address and capacity | NHB project report | Gujarat: 97 NHB and 256 horticulture-mission rows, several in Modasa and Aravalli | Rows end 2018-19 and 2014-15 |
| Cold storage subsidy by district | NHB subsidy report | Aravalli since 1 Apr 2024: 1 project, Rs 101.26 lakh, 4,255 tonnes | District totals only |
| Approved cold-chain projects | MoFPI PDF, as on 30 Jun 2026 | 409 projects with district, sector, cost, status; 29 in Gujarat | Scheme projects only |
| Packhouses | APEDA register | 201 with addresses; 9 in Gujarat | Export packhouses only |
| Weather | IMD city pages | Observations and 7-day forecast, no key; Deesa verified | Modasa not listed; the API needs a key |
| Cold storage at airports | aaiclas.aero | "Dedicated Cold Storage" at 21 of 34 stations, including Ahmedabad and Surat | No capacity or temperature |
| Reefer containers at ports | Basic Port Statistics 2024-25 | Annual TEUs by port | Annual only |
| Cost benchmarks | DPIIT/NCAER study, Sept 2025 | Temperature-controlled warehousing about Rs 58.5 per sq ft per month; road freight Rs 3.78 per tonne-km | National averages |

Not obtained: AGMARKNET (403), MIDH (403), WDRA (timeout), e-NAM (pages opened, data calls returned 500). NHB's own potato price data stops at December 2022.

## ULIP: what the documents say (no API was called)

- **AGMARKNET (`AGMARKET/01`):** input is state, with optional district, commodity and arrival date. It returns minimum, maximum and modal price per market, commodity, variety and grade. There is no arrival quantity field. The sample rows in the document are from 2006, so freshness is not established.
- **FASTag (`FASTAG/01`):** input is a vehicle number. It returns toll crossings with plaza name, plaza coordinates and time, for the past 72 hours only.
- **CWC warehouse (`WAREHOUSE/01`):** capacity and vacant space per warehouse by state. No temperature or cold storage field.
- **Refrigeration fields:** `isRefrigerated` per container in `CFSICD/01`, which the document says is for CFS and ICD owners only; two air-cargo temperature fields that are null in every example.
- **Access:** a registered company, a use case, a signed NDA, a whitelisted public IP at a data centre in India, a login-based app, one year of access logs and a yearly security audit. A staging environment exists. Fees and timelines are not stated.
- **Terms:** the site banner prohibits "selling, sublicensing, or commercially exploiting the ULIP APIs or any data received through ULIP".
- The documents hold 128 API sections; the site counter says 141. Not reconciled.

## Other findings that matter

- Fruits, vegetables and meat are exempt from e-way bills (DPIIT/NCAER study, PDF p52). Produce will not appear in e-way bill data.
- LEADS 2023 asked states for cold storage capacity and dropped it "due to absence of data" (p128).
- The October 2026 AAI freight annexure was fetched by direct address before the form was known about. Ahmedabad that month: 10,646.2 tonnes international, 7,106.0 tonnes domestic.

## Open items

- The AAI freight series (47 files) waits on a decision: fill in AAI's form, allow direct addresses, or leave it as inventory only.
- Seven portal sources and four cold-chain sources need a retry from an Indian connection: PM GatiShakti, data.gov.in, GST, ICEGATE, PMGSY, PM MITRA, IWAI cargo portal; AGMARKNET, MIDH, WDRA, e-NAM.
- Lead not opened: IHMCL's traffic survey map at `ihmcltrafficsurvey.in` (the site says 5,100+ locations).
- Each report has its own "Inferred, not verified" and "Not checked" lists; read those before quoting a figure.

## Retry of blocked sources, 12 Dec 2026 (connection exits in Singapore, not India)

Opened this time:
- ICEGATE live locations PDF: downloaded (`downloads/icegate/ICEGATE_live_locations.pdf`, 8 pages). A list of customs location codes with category (ICD / SEA / AIR), name, state and go-live date. No volumes.
- GST statistics page (gst.gov.in/download/gststatistics): opened. E-way bill files for 2018-19 to 2026-27 downloaded to `downloads/gst/` (9 xlsx). One row per state per month: suppliers, number of e-way bills and assessable value, for within-state and outgoing movements (other column groups not yet read). State level only; no commodity, route or district. Latest month in the file read: October 2026.

Still not opened (result as seen, nothing assumed about the content):
- PM GatiShakti (ugi.pmgatishakti.gov.in): 403, "configured to block access from your country".
- data.gov.in: 403 Access Denied in the browser, 503 to a plain request.
- PMGSY GeoSadak OpenData: 401 Unauthorized.
- Textiles ministry data page (PM MITRA): 403 Access Denied in the browser; a plain request returns a page shell with no data.
- IWAI CAR-D: timeout.
- AGMARKNET: 403 Forbidden.
- MIDH: connection fails immediately.
- WDRA: timeout.
- e-NAM trade data page: page loads, shows no data table and no filters.
