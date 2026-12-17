# 01 Data evidence: is cargo held, and is its condition unseen?

Parsed from the downloaded files, 17 Dec 2026. Pages are PDF pages. "Calc" = my arithmetic.

**Answer: partly.** The data shows containers standing for days. It does not measure how often cargo runs late, or how much spoils. It contradicts "nobody can see cargo": users rate tracking well. The sharper problem: **systems record where cargo is and when it entered or left a node; none we could open records its condition while it waits.** That is a missing field, not proof of loss.

## Strongest findings

1. **No usable condition field in ULIP.** 48 API documents searched. Humidity, reefer, perishable, cold, delay, dwell: 0 hits. Temperature: one document (ACCS air cargo, pp. 7, 12), two fields, always `null`. Refrigerated: an `isRefrigerated` Y/N flag (LDB, pp. 13-14) and a ship type (IIMB). "Condition": only import-policy text (DGFT). Link: https://goulip.in/home. CSV: `01-ulip-field-search.csv`.
   *Proves* the documented fields lack it. *Not* that live systems or private trackers do; text inside images was not searched.

2. **A frozen export lane stands at least as long as it moves.** Meat at -18 °C, Dadri to JNPT: road 8-16 hours, ICD 3-5 days, rail 4 days, port to vessel 2-6 days, total 10-12 days. LEADS 2018, p88, https://www.dpiit.gov.in/static/uploads/2025/07/f5ba3f8e900222dd405c4c6b52db2e27.pdf. Calc: about 5-8 of 10-12 days standing.
   *Proves* one reefer lane's typical times. *Not* current (January 2018) or any spoilage. Page 124 prohibits reproduction without Deloitte's permission: paraphrase and link.

3. **Waiting overruns are reported, and perishables suffer most.** "average truck turnaround time of 2.5 days for a specific OD instead of the expected 1.5 days, mainly due to yard congestion"; "perishables suffer the most due to the lack of cold storage and their time sensitivity" (p93). Monsoon rain "increases average trip durations by 25–40 per cent depending on the region" (p92). "frequent power outages ... often lead to higher dwell times, cargo damage" (p117, warehouses). DPIIT/NCAER, Sept 2025, https://www.dpiit.gov.in/static/uploads/2025/09/c0d7c33f0b737ed71728ff6c2a35f1e7.pdf
   *Proves* operators report it. The 2.5 days is one manufacturer, not a rate.

4. **Counter-evidence: users are satisfied.** Share rating 3 or more out of 5, track and trace / timeliness: Coastal (includes Gujarat) 85% / 83%, Landlocked 93% / 92%, North-East 85% / 83%, Union Territories 95% / 92%. LEADS 2023, pp. 31, 56, 85, 102, https://www.dpiit.gov.in/static/uploads/2025/07/54df328bcdceeff75188644557d2dacb.pdf
   But 3 means "Average", and the question merges tracking with "the condition of cargo and/or container" (p141). No separate result exists for condition, reefer or perishable cargo. That merge is our best opening.

5. **Reefer volume is real and concentrated.** Major ports, 2024-25: 237,883 export reefer TEU, 72% at Jawaharlal Nehru Port (calc). Basic Port Statistics, Table 2.1.9, p125, https://shipmin.gov.in/sites/default/files/BPS%202024-25_compressed.pdf. CSV: `01-reefer-teu-major-ports.csv`.
   *Not* shown: waiting time, cargo, or Mundra (non-major). Avoid the 2024-25 import total: JNPA's 40 ft figure falls from 39,919 to 2,210, possibly a misprint.

6. **Most perishables have no reefer to read.** Of about 104 million tonnes moved a year, "about 100 million MT moves via non-reefer mode". NCCD 2015, p77, https://nccd.gov.in/uploads/All_India_Cold_Chain_Infrastructure_2015_5da1279baa.pdf
   Supports a sensor that rides with the load. Old, an industry estimate, and outside the organiser's list.

7. **Toll counts vary, but hold no time.** 39 monthly files parsed; row totals reconcile. At 645 plazas present throughout 2022-24, heavy vehicles (3-axle and above) per day changed by a median 5.8% month to month; the median plaza's yearly coefficient of variation was 8-9%. Vantada (Aravalli, NH-48): 1,735 a day in August 2022, 3,858 in December 2024. https://ihmcl.co.in/etc-transaction-reports/. CSVs: `01-fastag-*.csv`.
   *Proves* seasonality and growth. *Not* speed, delay, route or cargo.

**LDB (internal only).** August 2026, lowest to highest site: port import 19-50 hours, port export 81-149, CFS 87-189, ICD 137-194; port-CFS transit 0-13. Standing far exceeds short-haul moving. Dwell may include free time and customs (inference), so it is not "delay"; reefers are not separated. The PDF holds definitions only; figures were read off the site, with no file behind them. Terms: visitors "shall not distribute, modify, transmit, reuse, report, or use the content/information of this website for public or commercial purposes." **Do not cite a figure, even with a link, unless NLDSL agrees in writing.** Naming LDB as a source is a smaller risk; ask them.

## Does not support our claims

- **"Used to set the normal transit time" (Step 4, row 5): false.** IHMCL gives monthly counts. Transit time needs the same vehicle timed at two points: ULIP `FASTAG/01` (`readerReadTime`, past 72 hours only, approval needed) or our own unit. Rewrite as "seasonal traffic level and replay volumes".
- **FASTag as the delay sensor on the pilot lane: doubtful.** Near Modasa the monthly files show only Vantada and Kathpur; a direct Ahmedabad trip may cross one or none (inference). Average plaza crossing is 40 seconds ([NETC study](https://ihmcl.co.in/wp-content/uploads/2026/07/Web_ready_Report-Workstream-1-NETC-Impact-Assessment.pdf), p20), so plazas are not where time is lost.
- **"LEADS dropped cold storage ... supports our claim": overreach.** Nine of 16 variables were dropped, including goods vehicles and warehouses (p128). It shows weak state data generally. The cited logistics.gov.in link timed out for us; use the DPIIT PDF.
- **"Once a lot leaves the store, visibility ends":** true only as our site observation. Finding 4 contradicts it nationally.
- **"No public source listed ... gives a live cold-chain feed":** five of 23 never opened. Say "none of the 18 we could open".
- **E-way bill exemption** (cost study, p52) covers produce, meat and cereals. It does not extend to vaccines or cargo generally.
- **560 Gujarat cold stores** are stores *created* by March 2014. Nationally 31.82 million tonnes was created, 26.85 operating (p74).
- **Vehicle "cooling delivered":** wrong for a non-reefer truck; NCCD leaves potato out of its reefer estimate (p40).
- **Rupees at risk from mandi prices:** no current price file obtained; AGMARKNET returned 403 and NHB potato prices stop in December 2022.
- **6 hours at 42 °C, 2-hour warning:** nothing here sources them. Label as our scenario and target.

## Real use in a twin

| Source | Use | Updates |
| --- | --- | --- |
| IHMCL counts | Context; replay volumes | Monthly |
| ULIP FASTag, LDB APIs | Input, once approved | Per event |
| LDB web figures | Calibration of waiting times, with consent | Monthly view |
| Port statistics 2.1.9 | Context | Yearly |
| LEADS 2018, 2023 | Context; scenario ranges | Per edition |
| Cost study 2025 | Context; scenario ranges | One-off |
| AAI freight (41 months) | None; no commodity split, AAI approval needed to reproduce | Monthly |
| GST e-way bills | None; state totals only | Monthly |
| NHB lists (12 subsidised store rows around Modasa/Aravalli, 55,705 t) | Context | Rows end 2018-19 |
| MoFPI (409 projects; none in Aravalli) | Context | June 2026 list |
| NCCD 2015 | Context | One-off |
| NCCD Basic Data Sheet | None; blank forms (useful field list) | January 2025 |

No listed source can **validate** the twin. Validation must come from JediSense logs.
