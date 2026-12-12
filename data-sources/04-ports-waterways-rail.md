# 04 - Ports, waterways and rail freight corridors

Agent session: `ports-rail`. All pages opened with the gstack browser on 11 Dec 2026.
Times are the laptop clock as printed by `date` (it prints "CST"). Every statement below
comes from a page opened or a file downloaded and parsed in this session. Inferences are labelled.

Downloads are under `~/nldsl-digitwin/data-sources/downloads/{ipa,mopsw,iwai,dfccil}/`.

Method notes (departures from the standard routine, stated so they can be judged):
- Slow file links (shipmin.gov.in at about 8-10 KB/s, dfccil.com at about 20 KB/s) cut `tools/fetch.sh` off at its 240 s limit, so those files were fetched with a small resumable plain-download script (`tools/scratch-ports-rail/fetch_resume.sh`, curl with `-C -`, certificate checking left on, destination restricted to the downloads folder). No page was read this way, only files.
- Some commands ran longer than the 3-minute tool limit and were moved to the background by the tool; one long resumed download (the 15.8 MB inland-water statistics PDF) was left running in the background on purpose while I read pages on a different site. No two requests went to the same site at once.
- The shared browser answered "Command timed out after 30s (server still alive - busy, not restarting)" for long stretches (about 15:19-15:37 and 15:50-16:03). Pages lost to that are listed under "Did not open" in section 5.
- Scanned PDFs have no text layer; where I quote them I rendered the page to an image and read it, and say so. Where only noisy OCR text was available I say that instead.

---

## 1. Indian Ports Association (IPA)

- Portal link: https://ipa.org.in/reports-statistics      Checked: 11 Dec 2026, 14:22
- Result: opened (HTTP 200). Page title "Reports - Indian Ports Association". Pages took 5-30 s each.

### Pages opened

| URL | What is on it |
|---|---|
| https://ipa.org.in/reports-statistics | "List of operational reports from Indian Ports Association". One client-side table, "Showing 1 to 10 of 107 entries", columns `# / Title / Date / Action`. All 107 rows were read out of the table with a page script (saved in `tools/scratch-ports-rail/ipa_rows.txt`). |
| https://ipa.org.in/page/381/traffic-major-ports-november-2026 | One link: "Major Ports Traffic from November 2026" -> an .xlsx file. No table on the page itself. |
| https://ipa.org.in/page/205/container-traffic-unloaded-loaded | "Container Traffic (unloaded loaded)": links for year pairs 1997-98 ... 2013-14 (HTML pages /page/207 to /page/216), two PDFs (2013-14 & 2014-15; 2014-15 to 2016-17), and "2017-2018 to 2019-2020" which points to the old domain www.ipa.nic.in. |
| https://ipa.org.in/page/166/container-traffic-unloaded-loaded | Duplicate of the above with a second set of page ids (/page/152 to /page/163). |
| https://ipa.org.in/page/207 | HTML table "2013-2014 and 2012-2013", "Last Updated On: 10/11/2014": PORT / UNIT (TONNAGE, TEUs) / UNLOAD / LOAD / TOTAL for 12 ports + TOTAL. |
| https://ipa.org.in/page/204/major-port-statistics | Three links: "Daily Vessel Position (230KB)" PDF, "Monthly Traffic at Major Ports (56KB)" PDF, "UNNATI Status (56KB)" (xls on www.ipa.nic.in). |
| https://ipa.org.in/page/168/principal-commodity-wise-cargo-traffic and https://ipa.org.in/page/234 | "Principal Commodity Wise Cargo Traffic": 15 year-pair PDFs from "1995-96 and 1994-95" to "2014-2015 and 2013-2014", all on www.ipa.nic.in; "2015-2016 and 2016-2017" (PDF on ipa.org.in via /page/234; on /page/168 the same label links to the empty /page/169); "2018-2019 and 2017-2018" and "2019-2020 and 2018-2019" on www.ipa.nic.in (showimg.cshtml?ID=2072, 2073). |
| https://ipa.org.in/page/167/cargo-traffic-at-major-ports | "Cargo Traffic at Major Ports": 16 PDFs "1995-96 AND 1994-95" ... "2014-2015 and 2013-2014" on www.ipa.nic.in; "2015-2016 and 2016-2017" (-> /page/165, empty); "2017-2018", "2018-2019 and 2017-2018", "2019-2020 and 2018-2019" on www.ipa.nic.in. |
| https://ipa.org.in/page/169 and https://ipa.org.in/page/165 | Only a heading "2015-2016 and 2016-2017". No data, no file. |
| https://ipa.org.in/page/134/monthly-traffic-at-major-ports-40kb | One link "Monthly Traffic at Major Ports" -> .xls |
| https://ipa.org.in/page/135/state-wise-number-of-ports | Links WEST COAST (/page/136), EAST COAST (/page/144) and two PDFs "State wise number of Ports on East/West Coast". |
| https://ipa.org.in/page/250/operation-details | Index: Container Traffic (/page/231), Cargo Traffic at Major Ports (/page/233), Principal Commodity Wise Cargo Traffic (/page/234), Equipments (/page/236), Vessel Traffic Category Wise (/page/249). |
| https://ipa.org.in/page/249 | "Vessel Traffic Category Wise": year-pair pages 1994-95 ... 2013-14 (/page/237 to /page/248) and "2012-2013 to 2019-2020" on www.ipa.nic.in (showimg.cshtml?ID=2075). |
| https://ipa.org.in/page/220/development-details | Index: Investments Undertaken, Recent & Emerging Opportunities, two PDFs on www.ipa.nic.in. |
| https://ipa.org.in/page/170/equipments | "List of surplus Equipments (38KB)" (xls on www.ipa.nic.in), "Proposed for Acquisition" (/page/171). |
| https://ipa.org.in/page/40/major-ports-of-india-a-profile-2022-2023 | Says: "IPA's Annual publication 'Major Ports of India - A Profile : 2024-25' is available for sale... Please send a DD for Rs. 4000.00". Not downloadable. |
| https://ipa.org.in/copyright-policy | Copyright policy (quoted below). |
| https://ipa.org.in/sitemap/sitemap.xml | XML sitemap, 326 distinct URLs. Statistics pages in it are the ones listed above; no other statistics section seen. |
| https://ipa.org.in/ | Home page. Lists 12 member ports (links /port/1 ... /port/13), a "What's new" list and the same reports list. Footer "Useful Links" includes https://ldb.co.in/ldb/containersearch. |

### Report types in the reports list (all 107 rows read; list sorted newest first)

| Type (titles as written) | Count | Oldest entry in list | Newest entry in list | Format |
|---|---|---|---|---|
| Daily vessel position ("Daily_vessels_position_All_Ports_(as_on_DD_Mon_2026)", earlier "DAILY VESSEL PROFILE", "Daily vessels Position ...") | 84 | "Daily Vessel Position updated", 30 October 2024; then continuous from "DAILY VESSEL PROFILE", 6 July 2026 | as_on_08_Dec_2026, listed 8 December 2026 | 1-page PDF, 0.04-0.11 MB |
| Monthly traffic ("Major Ports Traffic for June 2026", "Major Ports Traffic from April to July 2026", "Major Ports Traffic for August 2026", "Traffic Month of September 2026", "Traffic Major Ports Oct 2026", "Traffic Major Ports November 2026") | 6 | June 2026 (listed 6 July 2026) | November 2026 (listed 7 December 2026) | page with an .xlsx link |
| Statistics index pages: "Operation Details", "Development Details" (3 Oct 2025), "Container Traffic (unloaded loaded)" (two entries: 1 Oct 2025, 22 Apr 2025), "Major Port Statistics" (1 Oct 2025), "Principal Commodity Wise Cargo Traffic", "Cargo Traffic at Major Ports", "Equipments", "Investments Undertaken", "Recent & Emerging Opportunities", "State Wise Number of Ports", "Monthly Traffic at Major Ports (40KB)", "2009-2010 and 2008-2009" (all 22 Apr 2025) | 13 | - | - | HTML pages with links |
| Policy documents: "Guidelines for Joint Venture", "Guidelines to be followed by Major Port Trust for private participation...", "Private Sector Participation : Major Ports", "Guidelines for private sector participation in ports through joint venture and foreign collaborations" | 4 | 16 November 2024 | 16 November 2024 | pages |

Not every day has a daily vessel file: the list jumps e.g. from 04 Dec to 08 Dec 2026 and from 27 Oct to 02 Nov 2026.
Monthly traffic for July 2026 appears only as "April to July 2026"; no separate entry for May 2026 or earlier months is in the list.

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Traffic handled at major ports, cumulative April-November 2026 vs 2025 | https://ipa.org.in/upload/media/media-2026120710195252847257.xlsx (from /page/381) | XLSX, 2 sheets | 12 major ports (Kolkata split into Kolkata Dock System and Haldia Dock Complex) + All Ports; by commodity group | Cumulative April-November 2026 (tentative) and April-November 2025 | Not stated on page. Inference from the list: one file a month, posted in the first week of the following month. | Free, direct file | Downloaded (39,429 bytes), parsed with openpyxl |
| Daily vessels position, all ports | e.g. https://ipa.org.in/upload/page-pdf-file20261208173830931549561796731710.pdf | PDF, 1 page | 13 rows: Kolkata Dock System, Haldia Dock Complex and 11 other major ports + TOTAL | "As on 08 Dec 2026"; list goes back continuously to 6 July 2026 (one stray entry 30 Oct 2024) | Not stated. Files are posted on most working days (inference from dates). | Free, direct file | Downloaded (47,799 bytes), pdftotext |
| Monthly Traffic at Major Ports (older posting) | https://ipa.org.in/upload/media/media-2026072713111871068183.xls (from /page/134) | XLS | Same layout as the monthly statement | "APRIL TO JUNE'2026 VIS-A-VIS APRIL TO JUNE'2025" | Not stated | Free | Downloaded (57,344 bytes). No .xls parser available here; verified only by extracting text strings (sheet names "Traffic", "Old2026_27"; headings PORT, P.O.L., Coal, Containers, Tonnage, TEUs, "(IN '000 TONNES)"). Cell values not read. |
| Monthly Traffic at Major Ports, full year (on "Major Port Statistics" page) | https://ipa.org.in/upload/media/media-2026050515355631833141.pdf | PDF, 3 pages | Same ports | "APRIL TO MARCH, 2026* VIS-A-VIS APRIL TO MARCH, 2025" | Not stated | Free | Downloaded (93,869 bytes), pdftotext |
| Principal commodity wise cargo traffic, 2015-16 and 2016-17 | https://ipa.org.in/upload/media/media-2025100313115156507112.pdf | PDF, 1 page | 12 ports + Kolkata total + All Ports | April-March 2017 vs April-March 2016 | Annual series, year-pair files listed from 1994-95 to 2019-20 | Free. Files up to 2014-15 and from 2017-18 are on www.ipa.nic.in, which did not respond (see below) | Downloaded (83,018 bytes), pdftotext |
| Container traffic unloaded/loaded, 2014-15 to 2016-17 | https://ipa.org.in/upload/media/media-2025100117192827812918.pdf | PDF, 1 page | 13 port rows + All Ports | 2014-15, 2015-16, 2016-17 | Year-pair pages listed from 1997-98 to 2019-20 | Free. 1997-98 to 2013-14 are HTML tables on ipa.org.in (/page/207-216); 2017-18 to 2019-20 on www.ipa.nic.in (did not respond) | Downloaded (53,241 bytes), pdftotext; /page/207 read in browser |
| State wise number of ports (East coast) | https://ipa.org.in/upload/media/media-2026050517143862368477.pdf | PDF, 6 pages | Named non-major ports listed by state (Tamil Nadu, Puducherry, Andhra Pradesh, Odisha ... seen) | No date in the part read | Not stated | Free | Downloaded (166,218 bytes), first 40 lines read |
| Vessel traffic category wise | https://ipa.org.in/page/249 (year pages /page/237-248) | HTML pages; 2012-13 to 2019-20 on www.ipa.nic.in | Not opened | 1994-95 to 2019-20 by the link labels | - | Free | Index page read only; year pages not opened |
| "Major Ports of India - A Profile : 2024-25" | https://ipa.org.in/page/40/major-ports-of-india-a-profile-2022-2023 | Printed publication | - | 2024-25 | Annual ("IPA's Annual publication") | Paid: "send a DD for Rs. 4000.00" | Page text read |

### What is inside

**`ipa/traffic-major-ports-november-2026.xlsx`** (sheets `November (1)` and `November 2`)

- Sheet `November (1)`: "TRAFFIC HANDLED AT MAJOR PORTS (DURING APRIL TO NOVEMBER, 2026* VIS-A-VIS APRIL TO NOVEMBER, 2025) (*) TENTATIVE", "(IN ' 000 TONNES)", "Ref.No. IPA/SRS/S-3/2025".
  Columns: PORTS | TARGET | TRAFFIC 2026* | TRAFFIC 2025 | TARGET | % VARIATION AGAINST PREV. YEAR TRAFFIC.
  The TARGET columns hold spreadsheet errors (`#REF!`, `#DIV/0!`, `#VALUE!`) or "-" in the published file.
  Sample rows (thousand tonnes): Kolkata Dock System 12385 / 11816 / 4.82; Haldia Dock Complex 34640 / 32928 / 5.20; PARADIP 100502 / 101754 / -1.23; JNPA 76441 / 66471 / 15.00; DEENDAYAL 138390 / 102401 / 35.15; TOTAL 650155 / 591606 / 9.90.
- Sheet `November 2` ("SRS-TR-II"): one block per port with three rows: `TAR APRIL-NOV.'2025` (target row, mostly `#REF!`), `TRF APRIL-NOV.'2026`, `TRF APRIL-NOV.'2025`.
  Commodity columns exactly as headed: **P.O.L. (Crude, Prod., LPG/LNG) | Other Liquids | Iron Ore Incl. Pellets | Fertilizers FIN. | Fertilizers RAW | Coal Thermal & Steam | Coal Coking & Others | Containers Tonnage | Containers TEUs | Other Misc. Cargo | TOTAL | TARGET | % VAR. AGAINST 2024-25**. Header says "(IN '000 TONNES)".
  Sample (TRF APRIL-NOV.'2026): J.N.P.A.: POL 1880, Other liquids 1667, Containers tonnage 70992, TEUs 6397, Other misc. 1902, Total 76441. CHENNAI: container tonnage 25544, TEUs 1324. ALL PORTS: POL 199940, Other liquids 22058, Iron ore 34217, Fert. fin. 8411, Fert. raw 5561, Thermal coal 93700, Coking coal 45492, Container tonnage 151732, TEUs 11077, Other misc. 89044, Total 650155. Last row: "% Variation from previous year".
  Ports covered: Kolkata Dock System, Haldia Dock Complex, Paradip, Visakhapatnam, Kamarajar (Ennore), Chennai, V.O. Chidambaranar, Cochin, New Mangalore, Mormugao, Mumbai, J.N.P.A., Deendayal, All Ports.
  Inference: the TEUs column is in thousand TEUs (the 2016-17 PDF of the same statement labels it "TEUs (In '000s)"; the 2026 sheet does not label the unit).
  The figures are **cumulative from April**, not for the single month. A single month would have to be derived by subtracting the previous month's file (inference).
- **Refrigerated containers / perishables: not separated.** Containers are one tonnage column and one TEU column. All perishables would sit inside "Containers" or "Other Misc. Cargo" (inference); the file has no such breakdown.

**`ipa/daily-vessels-position-all-ports-08-dec-2026.pdf`**: "Indian Ports Association - Daily Vessels Position, All Ports, (As on 08 Dec 2026)".
Columns: Name Of Port | Number of Vessels At Berth (working vessels waiting for sailing) | At Anchorage (waiting for berthing)* | Remark (*Waiting for berthing).
Sample: Kolkata Dock System 8 / 0; Paradip 21 / 7 / "Vessel Ready-2, Vessel Not Ready-5"; Chennai 10 / 5 / "1 Container Vessel, 1 Project /Container Cargo Vessel and 3 POL Tankers waiting for Agent Confirmation."; J.N.P.A 13 / 7 / "Waiting for Berth-7"; Deendayal 19 / 62 / "Ready-29, Not Ready-33"; TOTAL 149 / 129.
It is a count per port with free-text remarks; no vessel names, no cargo quantities.

**`ipa/principal-commodity-wise-2015-16-and-2016-17.pdf`**: columns Port | Period | POL Crude + Product | Iron Ore | Fertilizer Finished | Fertilizer Raw Mat. | Coal Thermal | Coal Coking | Container Tonnage | Container TEUs (In '000s) | Others | Total | % Var. Against 2015-16; "(In 000 Tonnes)". Sample: J.N.P.T. TRF APRIL-MAR.'2017: POL 4490, container tonnage 54530, TEUs 4500, others 3131, total 62151. ALL PORTS 2016-17 total 648398.

**`ipa/container-traffic-2014-15-to-2016-17.pdf`**: "CONTAINER TRAFFIC [UNLOADED/LOADED] 2014-2015 TO 2016-2017 (Figures In 000's)". Columns Port | Unit (Tonnage, TEUs) | Unloaded | Loaded | Total for each year. Sample: J.N.P.T. 2016-17 tonnage 29547 / 24983 / 54530, TEUs (2,273) / (2,227) / (4,500); ALL PORTS 2016-17 tonnage 124577, TEUs (8,446). No reefer split.

**`ipa/major-port-statistics-monthly-traffic.pdf`**: April-March 2026* vs 2025, thousand tonnes: e.g. PARADIP 156451 / 150408, JNPA 102008 / 92115, DEENDAYAL 160114 / 150157, TOTAL 915173 / 854856.

### Cold-chain content

- Searched the 107 report titles, the 326 sitemap URLs, and the text of all seven downloaded files for: reefer, refriger, cold, perish, fruit, vegetable, potato, dairy, milk, meat, fish, pharma, vaccine, temperature, frozen.
- Found: **nothing** (0 matches everywhere). IPA's published statements do not split containers by type or list any perishable commodity.

### Licence / update / API

- Copyright policy (https://ipa.org.in/copyright-policy): "Material featured on this site may be reproduced free of charge in any format or media without requiring specific permission. This is subject to the material being reproduced accurately and not being used in a derogatory manner or in a misleading context. Where the material is being published or issued to others, the source must be prominently acknowledged."
- No API seen. No update schedule stated; file names carry no period (random media ids), so the period must be read from the list title.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.ipa.nic.in/WriteReadData/Links/traffic2-2015c9e0d477-f323-4a20-9c0a-c196ee5e1c40.pdf (Principal commodity wise 2014-15, linked from /page/168) | Browser download: "Command timed out after 30s"; plain download: "curl: (28) Connection timed out after 40001 milliseconds", HTTP 000 | 2 (14:27, 14:28) |
| http://www.ipa.nic.in//showimg.cshtml?ID=2073 (Principal commodity wise 2019-20 and 2018-19) | Browser: "Operation timed out: goto: Timeout 15000ms exceeded", no page | 1 (14:28). Same host as the row above, so the whole old domain www.ipa.nic.in looks unreachable from here. |
| https://ipa.org.in/site-map | Redirected to https://ipa.org.in/500 "Internal Server Error". This URL was my own guess; the site's real sitemap link is /sitemap/sitemap.xml, which opened. | 1 |

Consequence: every IPA annual file hosted on www.ipa.nic.in (commodity-wise 1994-95 to 2014-15 and 2017-18 to 2019-20; cargo traffic 1994-95 to 2014-15 and 2017-18 to 2019-20; container traffic 2017-18 to 2019-20; vessel traffic 2012-13 to 2019-20; UNNATI status; surplus equipment list) could not be fetched in this session.

### Not checked

- The individual HTML year pages /page/208-216 (container traffic before 2012-13), /page/237-248 (vessel traffic by category), /page/136 and /page/144 (state-wise port lists), /page/171, /page/172, /page/173, /page/218, /page/219.
- The 12 member-port profile pages /port/1 ... /port/13.
- Monthly traffic files for June-October 2026 (same series; only November 2026 downloaded).
- The "Daily Vessel Position (230KB)" PDF on the Major Port Statistics page.
- No annual commodity file later than 2019-20 was seen anywhere on the site; years 2020-21 onward appear only as the monthly cumulative statements (2025-26 full year and 2026-27 months).

### Leads on other domains

- https://www.ipa.nic.in/ (old IPA domain holding the older statistics files)
- https://ldb.co.in/ldb/containersearch (in IPA footer "Useful Links")

---

## 2. Ministry of Ports, Shipping and Waterways - Transport Research Wing (TRW)

- Portal link: https://shipmin.gov.in/en/division/transport-research      Checked: 11 Dec 2026, 14:34
- Result: opened (browser printed "goto: Timeout 15000ms exceeded" but the page finished loading within the long wait; 5,496 characters of text, title "Transport Research | Ministry of Ports,Shipping and Waterways").
- The site is very slow for files from here: about 10 KB per second. The standard download script's 4-minute limit cut the first file, so files were fetched with a resumable plain download (`tools/scratch-ports-rail/fetch_resume.sh`, certificate checking on).

### What the page says about itself

"Transport Research Wing (TRW) ... collects, compiles and disseminates data on Ports, Shipping and Waterways." Sources named on the page: "12 Major Ports, State Maritime Boards/ State Directorates, the Directorate General of Shipping, the Shipping Corporation of India, Indian Oil Corporation, Shipping Companies in the Private sector, Ship-Building and Ship-Repairing Public and Private sector Companies, Inland Waterways Authority of India, National Crime Records Bureau ... and State Governments/ Maritime Boards."
Publications named: Annual - Basic Port Statistics; Indian Shipping Statistics; Statistics of India's Ship Building and Ship-repairing Industry; Statistics on Inland Water Transport. Bi-annual - Update on Indian Port Sector. Monthly - Cargo Handling Status of Major Ports; Cargo Handling Status of Non-Major Ports - State Maritime Boards / Directorate of Ports.

### Pages opened

| URL | What is on it |
|---|---|
| https://shipmin.gov.in/en/division/transport-research (= tab `?qt-trw=0`) | Intro text and tab "Monthly": 20 rows, January 2026 to October 2026, one Major and one Non-Major report per month. No pagination and no older months shown. |
| `?qt-trw=1` | Tab "Annual": 86 rows (list below). |
| `?qt-trw=2` | Tab "Bi-Annual": 35 rows, "Update on Indian Port Sector", 31.03.2008 to April-September 2025. |
| `?qt-trw=3` | Tab "Others": 3 rows (Report of Working Group with 10 files; Basic Service Price Index formats; Manual on Port Statistics 2015). |
| `?qt-trw=4` | Tab "Dataset/Metadata": 18 rows = 9 small Excel time-series files, each with a metadata file. |
| `?qt-trw=5` | Tab "Advance release calendar Data/Publication": 1 row (2026-2027). |
| `?qt-trw=6` | Tab "One pager cargo": 7 rows, April 2026 to October 2026. |
| https://shipmin.gov.in/node/2017 ("TRW publication" in the Publication menu) | Same tabbed list (Monthly tab shows the same 20 rows). |
| https://shipmin.gov.in/en/trw?field_group_category_tid=73 | The list's own filter form posts here; the page loaded with a title "TRW" and no table (685 characters). So the "Group Category" filter gave nothing. |
| https://shipmin.gov.in/en/footer/copyrightpolicy | Copyright policy (quoted below). |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Basic Port Statistics of India 2024-25 | https://shipmin.gov.in/sites/default/files/BPS%202024-25_compressed.pdf | PDF, 243 pages, 2,469,332 bytes | All India; 12 major ports (KDS and HDC separate), non-major ports by maritime state and selected port; by commodity | 2024-25, with 2022-23 and 2023-24 in most tables; time series back to 1991-92 (major ports) and 2001-02 (all ports) | Annual. Advance release calendar: "Basic Port Statistics of India 2025-26 - March, 2027" | Free, direct file | Downloaded, pdftotext; contents list and seven tables read |
| Monthly Cargo Traffic handled at Major Ports | e.g. https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20October%2C%202026.pdf | PDF, 10 pages, 2,447,042 bytes | 12 major ports (KDS, HDC shown too); overseas / coastal; by commodity (all ports combined) | Listed: Jan 2026 - Oct 2026 | "20th of Succeding month" (release calendar) | Free | Downloaded, pdftotext |
| Monthly Cargo Traffic handled at Non-Major Ports | e.g. https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20October%2C%202026.pdf | PDF, 10 pages, 2,360,221 bytes | By State Maritime Board / Directorate of Ports (GMB, MMB, TNMB, Goa, KMB, Puducherry, Andhra Pradesh, A & N Island, Karnataka, Odisha ... seen); overseas / coastal; by commodity | Listed: Jan 2026 - Oct 2026 | "20th of Succeding month" | Free | Downloaded, pdftotext |
| One pager cargo information | e.g. https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information_0.pdf (October 2026) | PDF, 1 page, 1,096,575 bytes. **Image only, no text layer** (three JPEG images) | Not readable by text extraction | Listed: Apr 2026 - Oct 2026 | Monthly (by the list) | Free | Downloaded; pdfimages shows 3 images; content not read |
| Dataset: Cargo Traffic at Major Ports | https://shipmin.gov.in/sites/default/files/Cargo%20Traffic%20at%20Major%20Ports_0.xls | XLS, 25,600 bytes | 13 port columns (HDC and KDS separate) + Total; annual | 2001-02 to 2025-26(P) | Not stated | Free | Downloaded; read with a small BIFF reader written for this session (`xls_min.py`) |
| Dataset: Trend in Cargo Traffic Handled at Non-Major Ports | https://shipmin.gov.in/sites/default/files/Trend%20in%20Cargo%20Traffic%20Handled%20at%20Non-Major%20Ports.xlsx | XLSX, 15,247 bytes | 11 states/UTs + Total; annual | 2003-04 to 2025-26(P) | Not stated | Free | Downloaded, openpyxl |
| Dataset: Cargo Movement on NWs | https://shipmin.gov.in/sites/default/files/Cargo%20Movement%20on%20NWs.xls | XLS, 42,496 bytes | By National Waterway number (26 waterways named), annual | 2014-15 to 2024-25 | Not stated | Free | Downloaded, `xls_min.py` |
| Other datasets on the tab (not downloaded): Average Output per Ship Berth Day at Major Ports; Trend of Indian Shipping; Avg. TRT; Commodity-wise Capacity at Major Ports; Total and Navigable Length; PBDT Time series data; plus a "Metadata for ..." file for each | URLs in the list below | XLS / XLSX, 15-132 KB | - | - | - | Free | Listed only |
| Advance release calendar 2026-2027 | https://shipmin.gov.in/sites/default/files/2626-27.pdf | PDF, 1 page | - | 2026-27 | - | Free | Downloaded, pdftotext |
| Statistics of Inland Water Transport 2024-25 | https://shipmin.gov.in/sites/default/files/Statistics%20of%20Inland%20Water%20Transport%202024-25.pdf | PDF, 140 pages, 15,844,522 bytes | National Waterways by number; state waterways; river stretch / origin-destination pairs with operator, distance, tonnes and cargo type; terminals | 2024-25 with 2019-20 onward in the commodity tables; series listed on the page from 2008-09 | Annual; "2025-26 - March, 2027" | Free | Downloaded in 10 resumed pieces (about 8 KB/s), pdftotext; table list and five tables read |

### What is inside

**`mopsw/basic-port-statistics-2024-25.pdf`** (243 pages; text extracted to `tools/scratch-ports-rail/bps2024-25.txt`)

Contents list as printed (table number, title, page):
- Section I, chapters: Global Environment & Sea-borne Trade (1-7); Overview of Performance of Indian Ports (8-12); Performance of Major Ports (13-26); Performance of Non-Major Ports (27-42).
- 1. Port infrastructure: 1.1 Number of Major & Non-Major Ports in the Maritime States (43); 1.2 List of Non-Major Ports (44); 1.3 Topography of Major Ports (45); 1.4 Berths Available at Major Ports (46-52); **1.5 Storage Facilities Available at Major Ports (53-56)**; 1.6 Capacity 2018-19 to 2024-25 (57); 1.7 Number of Berths (58); 1.8 Cargo Handling Equipment (59); **1.9 Container Handling Facilities Available at Major Ports (60)**; 1.10 Berthing Facilities at Non-Major Ports (61-66); 1.11 Equipment at Non-Major Ports (67-69); 1.12 Navigational Aids (70). All "as on 31.3.2025".
- 2.1 Major ports: 2.1.1 Traffic Handled 2024-25 (71); 2.1.2 Traffic by Selected Commodities (72); **2.1.3 Traffic Handled - Port-wise and Principal Commodity-wise, 2022-23 to 2024-25 (73-86)**; 2.1.4 Share of Indian Flag Vessels (87); **2.1.5 Container Traffic - Type-wise (88-93)**; 2.1.6 Overseas Cargo of Principal Commodities Unloaded by Country, port-wise (94-105); 2.1.7 same, Loaded (106-111); 2.1.8 Tare-weight of Containers (112); **2.1.9 Reefer Container Traffic at Major Ports in 2023-24 & 2024-25 (113)**; 2.1.10 Level of Containerization in General Cargo (114); **2.1.11 Inland Container Movement at Major Ports (115)**; **2.1.12 Inland Container Depot Movement of Containers (116)**; 2.1.13-2.1.29 performance indicators (turn-round time, pre-berthing detention, berth occupancy, output per ship berth-day, container handling rate, equipment); 2.1.30 Capacity & Utilisation (139); 2.1.31-2.1.36 employment and finance.
- 2.2 Non-major ports: 2.2.1 Traffic State-wise & Port-wise (145-146); 2.2.2 State-wise and Principal Commodity-wise (147-149); 2.2.3 Commodity-wise Overseas Cargo at Select Non-Major Ports (150-152); 2.2.4 Commodity-wise Coastal Cargo (153-155); 2.2.5 Manpower; 2.2.6 Physical Performance.
- 3. Time series: 3.1.1 Trend in Cargo Traffic at Indian Ports 2001-02 to 2024-25; 3.1.2-3.1.4 State-wise traffic / unloaded / loaded 2014-15 to 2024-25; 3.2.1-3.2.3 Major port traffic, port-wise and commodity-wise, 1991-92 to 2024-25; 3.2.4 Type-wise 1996-97 to 2024-25; 3.2.5 Container Traffic 2016-17 to 2024-25; 3.2.6 Container Traffic 2005-06 to 2024-25; 3.3.1-3.3.7 non-major port series.
- 4. International port statistics (4.1-4.3); 5. General statistics incl. 5.3 Import and 5.4 Export of Principal Commodities 2019-20 to 2024-25.
- Appendices: Organization of Major Ports; Definitions of Terms.

Tables read in detail:

- **Table 2.1.9 Reefer Container Traffic at Major Ports in 2023-24 & 2024-25** (page 113). Columns: Port | Year | Export: 20 ft Containers (TEUs, Tonnes), 40 ft Containers (TEUs, Tonnes) | Import: 20 ft (TEUs, Tonnes), 40 ft (TEUs, Tonnes). The Tonnes columns are 0 or "-" in every row seen. Rows as printed (export 20ft TEUs / export 40ft TEUs / import 20ft TEUs / import 40ft TEUs):
  - Kolkata Dock System 2023-24: 326 / 7112 / 317 / 6674; 2024-25: 359 / 6462 / 192 / 6137
  - Haldia Dock Complex 2023-24: 0 / 2 / 0 / 133; 2024-25: 0 / 105 / 4 / 196
  - Paradip: "-" in both years
  - Visakhapatnam 2023-24: 145 / 21491 / 475 / 12186; 2024-25: 48 / 21153 / 196 / 7359
  - Chennai 2023-24: 1763 / 10825 / 1596 / 5679; 2024-25: 1040 / 9202 / 1489 / 5168
  - V.O. Chidambaranar 2023-24: 212 / 4665 / 73 / 468; 2024-25: 151 / 4451 / 9 / 307
  - Cochin 2023-24: 499 / 12950 / 529 / 23564; 2024-25: 425 / 12690 / 447 / 21193
  - New Mangalore 2023-24: 81 / 3246 / - / 2516; 2024-25: - / 1975 / 6 / 2978
  - Mormugao: 0 in both years
  - Jawahar Lal Nehru 2023-24: 3579 / 161008 / 4979 / 39919; 2024-25: 3653 / 168684 / 5356 / 2210 (the 2210 is as printed; it is far below the previous year's 39919 and may be a misprint - inference)
  - Mumbai: "-" in both years; Deendayal 2023-24 "-", 2024-25: 0 / 0 / 2 / 3
  - Kamarajar 2023-24: 64 / 6662 / 34 / 7403; 2024-25: 72 / 7413 / 26 / 3569
  - **Total 2023-24: 6669 / 227961 / 8003 / 98542; 2024-25: 5748 / 232135 / 7727 / 49120**
- Table 2.1.8 notes: "Tareweight is taken for 20' ctr is 2.5 Mt and for 40' and above is 3.5 Mt. Tare weight for Reefer is taken for 20' ctr is 3.5 Mt and for 40' nd above is 4.5 Mt."
- **Table 2.1.5 Container Traffic - Type-wise** "(Nos.)": per port and year, IMPORT / EXPORT / TOTAL each split into 20' and 40', Stuffed and Empty. Footnotes: "** includes reefers"; "Bifurcation in to LCL,FCL, Stuffed,empty,20'& 40' & Dry/Reefer has not been provided by the terminal operator M/s ABGKCTL,to Deendayal Port." Sample: Jawahar Lal Nehru IMPORT 2024-25: 3458084, of which 20' 994692, 40' 1231696.
- **Table 2.1.3 Port-wise and Principal Commodity-wise** (one block per port; Overseas and Coastal, each Unloaded / Loaded / Total, three years; thousand tonnes by the numbers). Commodity rows exactly: POL Crude, POL Products, Fertiliser, FRM - Dry, FRM - Liquid, **Food Grains**, Iron & Steel, Iron Scrap, **Sugar**, **Veg. Oil**, Salt, Coking Coal, Thermal Coal, Cement, Iron Ore/Pellets, Other Ore, **Tea and Coffee**, Chemicals, Container, Others, Total. Sample (Kolkata Dock System 2022-23 overseas): Food Grains 0 unloaded / 413 loaded; Veg. Oil 446 unloaded; Container 4248 / 4217 / 8464.
- **Table 2.1.11 Inland Container Movement at Major Ports**: Port | Year | Incoming to port By Rail (TEUs, Tonnes), By Road (TEUs, Tonnes) | Outgoing from port By Rail, By Road | Total. Sample: Visakhapatnam 2024-25 incoming by rail 58274 TEUs / 858575 tonnes, by road 242787 TEUs / 4639670 tonnes. Cochin 2024-25 by rail 0, by road 327355 TEUs incoming.
- **Table 2.1.12 Inland Container Depot Movement** "(TEUs)": Port | ICD moved in / moved out / total | Total container traffic, for 2023-24 and 2024-25. Sample: Haldia Dock Complex 2024-25: 13752 in, 16537 out, 30289 total, container traffic 180094.
- **Table 1.5 Storage facilities**: per port, covered area (transit sheds, warehouses), open area, container yard, and for some ports "Reefer Points (No.)": Deendayal "Reefer Points (No.) 1 / 96" (two figures on the line; the table's column meaning was not confirmed), Mormugao "Reefer Points(No) 72", another port block "Reefer Points (No.) indise port 64" (port name for that block not confirmed from the extracted text), V.O. Chidambaranar has a "Reefer" line with no figure in the extract.
- Abbreviation list defines "TEU - Twenty Tonnes Equivalent Unit" (as printed).

**`mopsw/cargo-major-ports-october-2026.pdf`** "CARGO HANDLING STATUS FOR MAJOR PORTS DURING OCTOBER 2026"
- Says: "There are 12 Major Ports ... which provide monthly information on Port Data Management Portal 2.0 (PDMP2.0) of the Ministry on cargo handled by them. This publication provides data for October 2026 (Advance Estimates) compared with provisional estimates of October 2025."
- "TABLE-1 : Major Port-wise Monthly Cargo handled (in Tonnes)": Name of Port | Overseas / Coastal / Total | October 2025 (P) | October 2026 (A) | percent share | % change | April-October 2025-26 (P) | April-October 2026-27 (A) | share | % change. Sample: JNPA Total 8500635 -> 10122643 (+19.08%); Paradip Total 12191562 -> 13161090; All ports Total October 2026: 93642924 tonnes (Overseas 62017174, Coastal 31625750); April-October 2026-27: 566388499.
- "Table-2: Commodity-Wise Cargo handled by Major Ports (in Tonnes)", commodity rows exactly: POL Crude; POL Products; LPG or LNG; Thermal Coal; Coking Coal; Other Coal; Iron Ore Pellets/ Fine; FRM-Liquid; Fertilizer; FRM-Dry; **Food Grains excluding Pulses**; **Edible Oil**; Other Ores; **Pulses**; **Sugar**; Cement; Iron and Steel; Project Cargo; Other Commodities; Container (Tonnes and TEUs, "*TEUs in Numbers"); Total. Sample October 2026: Food Grains excluding Pulses 498936 t; Edible Oil 1460695 t; Pulses 24438 t; Sugar 386142 t; Container 19588600 t and 1468130 TEUs.
- The commodity table is for all major ports combined; the port table has no commodity split. Unlike IPA's file, this gives the **single month** as well as the cumulative.
- No reefer or perishable line (0 matches for reefer/refriger/perish/cold/fruit/fish/frozen).

**`mopsw/cargo-non-major-ports-october-2026.pdf`**: same layout. "TABLE-1 : Non-Major Port-wise Monthly Cargo handled (in Tonnes)" has rows by maritime board/state, not by individual port: GMB 40011720 -> 45964882; MMB 6466988 -> 6411113; TNMB 917966 -> 1223419; Andhra Pradesh 7487596 -> 9297690 (October 2025 -> October 2026 totals). "Table-2: Commodity-Wise Cargo handled by Non-Major Ports"; container TEUs October 2026: 1308221. "Source: State Maritime Boards/ Directorate of Ports through PDMP". 0 cold-chain term matches.

**`mopsw/dataset-cargo-traffic-major-ports.xls`**: sheet "Cargo traffic at Major Ports", "Port-wise Cargo Traffic Handled at Major Ports (In Million Tonnes)", columns Year | Deendayal | Mumbai | J.L. Nehru | Mormugao | New Mangalore | Cochin | V. O. Chidambanar | Chennai | Kamarajar | Visakha patnam | Paradip | SMP Kolkata (Haldia Dock Complex, Kolkata Dock System) | Total. Rows 2001-02 (Total 287.58) to 2024-25 (854.86) and 2025-26(P) (914.73).

**`mopsw/dataset-trend-cargo-non-major-ports.xlsx`**: sheet "Sheet2", "Trend in Cargo Traffic Handled At Non-Major Ports State - wise (in Million Tonne)", columns Year | Gujatat | Maharashtra | Goa | Andhra Pradesh | Karnataka | Kerala | Tamilnadu | Pudduchery | Odisha | A&N Island | Lakshadweep | Total. 2003-04 (118.86) to 2024-25 (742.41), 2025-26(P) (753.07).

**`mopsw/dataset-cargo-movement-on-nws.xls`**: sheet "Nw's", "Cargo Movement on National Waterways (In Million Tonnes)", one row per waterway, columns 2014-15 ... 2024-25. "Source: Inland Waterways Authority of India (IWAI)". Rows: NW-1 (5.05 in 2014-15 ... 12.82 in 2023-24, 16.38 in 2024-25); NW-2 (0.59, 0.9); NW-3 (3.29, 3.49); NW-4 (4.3, 10.4); NW-5 (0.64, 0.38); NW-8; NW-9; NW-14; NW-16 (0, 0.18); NW-23; NW-31; NW-44 (0.48, 0.49); NW-48 (2.4 in 2024-25); NW-53 (2.7 in 2024-25); NW-64 (0.67, 0.4); NW-86; NW-94 (1.16, 0.97); NW-97 Sunderbans (5.19, 5.98); Maharashtra waterways NW-10 Amba (30.17, 29.69), NW-83, NW-85, NW-91 (37.05, 32.64); Goa NW-68 (2.42, 2.84), NW-111 (1.1, 1.32); Gujarat NW-73 (0.06, 0.06), NW-100 Tapi (31.46, 33.31); **Grand Total 29.16 (2014-15) ... 133.03 (2023-24), 145.84 (2024-25)**. Totals only; no commodity split.

**`mopsw/statistics-of-inland-water-transport-2024-25.pdf`** (140 pages; text in `tools/scratch-ports-rail/iwt2024-25.txt`). This is the richest inland-waterway cargo file found, and the nearest substitute seen for the CAR-D portal that did not open.
- Tables found by title: Table 1 Total and Navigable Length of Waterways in different States in 2024-25 (in Km); Table 1.1 Navigable Waterways in India (state, river/canal, total length, navigable length; e.g. Andhra Pradesh - Godavari 1465 / 171, Krishna 1400 / 157; Assam - Brahmaputra 2900 / 891, Barak 564 / 121); Table 1.2 Infrastructure Facilities Available on State Waterways (as on 31-3-2025); Table 2 / 2.1 Cargo Movement on Waterways; Table 3 Passengers movement on National Waterways during 2024-25; **Table 4 Commodity-wise Cargo Movement on NW-1 (in Tonne)**; Table 5 Capital Expenditure; Table 6 Cargo movement on NW-2 (in Tonnes, by commodity, 2019-20 to 2024-25); Table 7 Cargo movement on NW-3 (in Tonnes, by commodity); Table 8 Movement of Cargo on IBP route (Million Tonne, 2015-16 to 2024-25, with commodities); **Table 2.2 Details of Cargo Moved on National Waterways** (about 28 pages); **Table 2.3 Infrastructure Facilities Available on National Waterways (As on 31-3-2025)**; Table 9 State-wise number of Inland Water Vessels and Passenger Carried; Table 3.1 Number of IWT Vessels With Valid Certificate of Survey by Type; Table 10 Top Private Companies - Cargo moved along with Powered Vessels 2024-25.
- Table 4 (NW-1, tonnes), rows: Building Material; Fertilizers; **Food items**; Miscellaneous; Mix; Ore/Minerals; POL/POL products; Coal; Iron steel; Total. Columns 2019-20 ... 2024-25 with percentage of total in brackets. Sample: Food items 5134 (2019-20), 105743.4 (2020-21), 162372.71, 19716.09, 2816.30, 648780.75 (2024-25, 3.98%); Building Material 6970396.03 (2024-25, 42.78%); Total 9112397 (2019-20) ... 12824112 (2023-24), 16381041 (2024-25). Notes: "Mix - General cargo, Passenger Goods etc."; "Miscellaneous - Consisting Container, Vehicles, Passenger etc." Source: IWAI.
- Table 2.2 columns: Sl. No. | River/Stretch | Approximate Distance (Kms) | 2024-25 Cargo (in tonne) | Cargo generally moved; grouped by operator. Sample rows (NW-1): "Haldia-Kolkata | 105 | 1,61,000.00 | FO & HSD"; "Kolkata-IWT Terminal Gaighat | 815.00 | 154.90 | Edible oil"; "Kolkata to IWT Terminal Gaighat, Patna | 815.00 | 1,000.00 | Gypsum"; "G.R. Jetty-2, Kolkata - Pandu | 1354 | 1,512.00 | Cement in Bags". Sample (NW-3): "RO-RO SERVICE BETWEEN BOLGATTY TO WILLINGTON ISLAND | 3.7 | 7,71,473.00 | VARIOUS COMMODITIES IN CONTAINERS, CARS BIKES ..."; a block "F Fish Cargo (NW-3)": "Sea (Distance upto Sea Mouth) - Thoppumpady Harbour | 4.8 | 30,172.00 | Fish"; "... Munambam Harbour | 1.5 | 85,064.00 | Fish"; "... Vypeen Harbour | 1 | 40,203.00 | Fish"; "... Azheekkal Harbour | 0.05 | 31,278.00 | Fish"; "Outersea - Fortkochi | 3 | 9,575.00 | Fish"; "Dalavapuram - Kollam | 8 | 16,733.00 | Fish"; "Sub-total(fish) 2,13,025.00".
- Table 2.3 columns: Place | Size of Vessels that can be accommodated (DWT) | No. of Berths | Cargo Handling Equip. and their Capacity | Type and Extent of Storage Facility Available | Remarks like Road / Rail connectivity, land details, usage etc. Sample: "National Waterway No.1, 1. Haldia - Farakka : (560 Km), Depth - 2.6 to 3.0; (i) Haldia | 1500 | Three(Floating) | Nil | One Godown of size 12 x 30m and Open space 1630 m2 | Land taken from Haldia Dock Complex (HDC) on lease basis."
- Table 10 sample: JSW Dharamtar Port Pvt. Ltd. 23060.86 thousand tonnes, 60 powered vessels; PNP Maritime Services Pvt. Ltd. 5267.50, 23.
- Cold-chain search in this file (same word list): "Fish" as a cargo type on NW-3 (rows above) and in descriptive text ("fish products", fish landing platforms); "Food items" on NW-1; "Edible oil" (two stretch rows); "Food grains" and "Tea" in terminal commodity lists; "Agriculture and horticulture products" in terminal descriptions. No hits for reefer, refriger, perish, cold, vegetable, potato, dairy, milk, meat, pharma, vaccine, temperature, frozen. "fruit" also has no hits (separate grep, 0 lines).

**`mopsw/advance-release-calendar-2026-27.pdf`**: Basic Port Statistics of India 2025-26 - March, 2027; Update on Indian Port Sector (up to September, 2026) - March, 2027; Update ... (up to 31st March, 2026) - September, 2026; Statistics of India's Ship Building & Ship Repairing Industry 2025-26 - March, 2027; Statistics of Inland Water Transport 2025-26 - March, 2027; Indian Shipping Statistics 2026 - March, 2027; Monthly Cargo Traffic handled at Major Ports - 20th of succeeding month; Monthly Cargo Traffic handled at Non Major Ports - 20th of succeeding month.

### Cold-chain content

- Searched the extracted text of Basic Port Statistics 2024-25 and both October 2026 monthly reports for: reefer, refriger, perish, cold stor, fruit, vegetable, potato, dairy, milk, meat, fish, pharma, vaccine, temperature, frozen, onion, edible, food grain, sugar.
- Found in Basic Port Statistics 2024-25: **Table 2.1.9 Reefer Container Traffic at Major Ports** (TEUs by port, export/import, 20 ft/40 ft, two years; figures above); reefer tare-weight note; "Reefer Points (No.)" in Table 1.5; footnote "** includes reefers" in Table 2.1.5; commodity rows Food Grains, Sugar, Veg. Oil / Edible Oil, Tea and Coffee. "Fish" appears only in names of fishing jetties. Nothing for fruit, vegetable, potato, dairy, milk, meat, pharma, vaccine, temperature, frozen, onion, cold storage.
- Monthly reports: Food Grains excluding Pulses, Pulses, Edible Oil, Sugar are separate commodity lines; no reefer or perishable line.
- The reefer table is annual and national-port level only; no monthly reefer series, no commodity inside the reefer boxes, no origin/destination. (Statement of what was seen, not of what exists elsewhere.)

### Licence / update / API

- Copyright policy page: "Material featured on this site may be reproduced free of charge in any format or media without requiring specific permission. This is subject to the material being reproduced accurately and not being used in a derogatory manner or in a misleading context. Where the material is being published or issued to others, the source must be prominently acknowledged. ..." Page footer: "Page Last Update on- 28-08-2019".
- Update schedule: the Advance release calendar above.
- No API seen. The monthly reports name the "Port Data Management Portal 2.0 (PDMP2.0)" as the system ports report into; no link to it was seen on the TRW page.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://shipmin.gov.in/en/trw?field_group_category_tid=73 | Loaded (title "TRW") but empty: no table, 685 characters, still empty after a further 20 s | 1 |
| Browser-side download of any shipmin.gov.in file | "[browse] Command timed out after 30s"; plain download works at about 10 KB/s. First attempt at Basic Port Statistics 2024-25 was cut at 2,342,912 bytes by the 4-minute limit and then completed by resuming (HTTP 206) | - |

### Not checked

- The other annual series were listed but not downloaded: Indian Shipping Statistics (2009-2025), Statistics of India's Ship Building and Ship Repairing Industry (2008-09 to 2024-25), Update on Indian Port Sector (2008-2025), older Basic Port Statistics (1990, 1992-93 to 2023-24).
- Files over the 30 MB limit, skipped: Basic Port Statistics 2023-24 (46.56 MB), 2007-08 (38.79), 2006-07 (35.7), 2005-06 (39.85), 2004-05 (36.56), 2003-04 (41.64), 2002-03 (40.9), 1990 (44.64).
- "Report of Working Group" files (one PDF and nine .xls named Fin, perf, Container, Cargo, VP, QH, Mon, other, Annex) and "MANUAL ON PORT STATISTICS 2015" (4.64 MB): listed, not opened.
- Dataset tab files other than the three downloaded.
- One-pager content (image-only PDF; would need OCR).
- Monthly reports before January 2026: none are listed on the page; whether they exist elsewhere on the site was not established.
- Other MoPSW menu items seen but not opened: Publication > Annual Report (https://shipmin.gov.in/en/publication/annual-reports), Annual Reports (Ports & IWAI) (https://shipmin.gov.in/en/publication/annual-reports-ports), Miscellaneous Report, Sagarvidya Kosh Weekly Report, Sagarmala Project Reports, Parliament questions.

### Leads on other domains

- https://mopsw.nic.in/ ("Sagar Vidya Kosh & Gyan Kosh", linked from the IWAI site)
- Port Data Management Portal 2.0 (PDMP 2.0) - named in the monthly reports; no URL seen.

### Full publication lists (title, size and file URL exactly as listed on 11 Dec 2026)


**Tab "Monthly"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=0) - 20 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | Monthly Cargo Traffic handled at Major during October 2026 | 2.33 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20October%2C%202026.pdf |
| 2 | Monthly Cargo Traffic handled at Non-Major during October 2026 | 2.25 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20October%2C%202026.pdf |
| 3 | Monthly Cargo Traffic handled at Non Major Ports during September 2026 | 2.35 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20Sep%202026.pdf |
| 4 | Monthly Cargo Traffic handled at Major Ports during September 2026 | 1.4 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20Sep%202026.pdf |
| 5 | Monthly Cargo handled at Non-Major Ports Aug 2026 | 961.7 KB | https://shipmin.gov.in/sites/default/files/Non-Major%20Cargo%20report%20August%202026_0.pdf |
| 6 | Monthly Cargo handled at Major Ports Aug 2026 | 1.14 MB | https://shipmin.gov.in/sites/default/files/Report%20Cargo%20handled%20at%20Major%20Ports%20August%202026.pdf |
| 7 | Monthly Cargo Traffic handled at Non-Major during July 2026 | 950.64 KB | https://shipmin.gov.in/sites/default/files/Non-Major%20Cargo%20Report%20July%202026.pdf |
| 8 | Monthly Cargo Traffic handled at Major Ports during July 2026 | 1.04 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20July%202026.pdf |
| 9 | Monthly Cargo Traffic handled at Major ports during June 2026 | 1.03 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20June%202026.pdf |
| 10 | Monthly Cargo Traffic handled at Non-Major during June 2026 | 943.93 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20June%202026.pdf |
| 11 | Monthly Cargo Traffic handled at Non-Major Ports during May 2026 | 954.42 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-%20Major%20Ports%20May%202026.pdf |
| 12 | Monthly Cargo Traffic handled at Major Ports during May 2026 | 994.22 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20May%202026.pdf |
| 13 | Monthly Cargo Traffic handled at Major Port during April 2026 | 997.07 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20April%202026.pdf |
| 14 | Monthly Cargo Traffic handled at Non- Major Port during April 2026 | 936.07 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20April%202026.pdf |
| 15 | Monthly Cargo Traffic handled at Non-Major Ports during March 2026 | 966.78 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20March%202026.pdf |
| 16 | Monthly Cargo Traffic handled at Major Ports during March 2026 | 1 MB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20March%202026.pdf |
| 17 | Monthly Cargo Traffic handled Major Ports during February 2026 | 1000.07 KB | https://shipmin.gov.in/sites/default/files/Report%20Monthly%20Major%20Port%20February%202026.pdf |
| 18 | Monthly Cargo Traffic handled at Non-Major Ports" during February 2026 | 966.51 KB | https://shipmin.gov.in/sites/default/files/Non-Major%20Cargo%20report%20Feb%202026.pdf |
| 19 | Monthly Cargo Traffic handled at Non-Major Ports during January 2026 | 952.15 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Non-Major%20Ports%20January%202026.pdf |
| 20 | Monthly Cargo Traffic handled at Major Ports during January 2026 | 998.38 KB | https://shipmin.gov.in/sites/default/files/Cargo%20handled%20at%20Major%20Ports%20January%202026.pdf |

**Tab "Annual"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=1) - 86 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | Indian Shipping Statistics 2025 | 15.26 MB | https://shipmin.gov.in/sites/default/files/Indian%20Shipping%20Statistics%202025.pdf |
| 2 | Indian Shipping Statistics 2024 | 7.79 MB | https://shipmin.gov.in/sites/default/files/ISS%20Final%202024.pdf |
| 3 | Basic Port Statistics of India 2024-25 | 2.35 MB | https://shipmin.gov.in/sites/default/files/BPS%202024-25_compressed.pdf |
| 4 | Statistics of Inland Water Transport 2024-25 | 15.11 MB | https://shipmin.gov.in/sites/default/files/Statistics%20of%20Inland%20Water%20Transport%202024-25.pdf |
| 5 | Statistics of India's Ship Building and Ship Repairing Industry: 2024-25 | 13.49 MB | https://shipmin.gov.in/sites/default/files/Statistics%20of%20Indias%20Ship%20Building%20and%20Ship%20repairing%20Industry%202024-25.pdf |
| 6 | Indian Shipping Statistics 2023 | 7.78 MB | https://shipmin.gov.in/sites/default/files/ISS%202023.pdf |
| 7 | Basic Port Statistics of India 2023-24 | 46.56 MB | https://shipmin.gov.in/sites/default/files/Revised%20Basic%20Port%20Statistics%20of%20India%202023-24%20%281%29.pdf |
| 8 | Statistics of Inland Water Transport 2023-24 | 12.89 MB | https://shipmin.gov.in/sites/default/files/IWT%202023-24.pdf |
| 9 | Statistics of India's Ship-Building and Ship-Repairing Industry 2023-24 | 7.55 MB | https://shipmin.gov.in/sites/default/files/SBR%202023-24%20%283%29.pdf |
| 10 | Statistics of Inland Water Transport 2022-23 | 8.2 MB | https://shipmin.gov.in/sites/default/files/IWT%202022%2023%20APPROVED.pdf |
| 11 | Basic Port Statistics of India 2022-23 | 3.47 MB | https://shipmin.gov.in/sites/default/files/Approve%20BPS%202022-23.pdf |
| 12 | Statistics Of India’s Ship Building And Ship Repairing Industry 2022-23 | 7.46 MB | https://shipmin.gov.in/sites/default/files/SBR%202022-23.pdf |
| 13 | Indian Shipping Statistics 2022 | 5.75 MB | https://shipmin.gov.in/sites/default/files/ISS%202022%20_31032023.pdf |
| 14 | Statistics of India's Ship Building And Ship Repairing Industry 2021-2022 | 5.28 MB | https://shipmin.gov.in/sites/default/files/Revised%20SBR%202021-22.pdf |
| 15 | Statistics of Inland Water Transport 2021-22 | 9.08 MB | https://shipmin.gov.in/sites/default/files/IWT%202021-22%20Approved%20Publication.pdf |
| 16 | Indian Shipping Statistics 2021 | 5.8 MB | https://shipmin.gov.in/sites/default/files/ISS_2021_FINAL.pdf |
| 17 | Basic Port Statistics 2021-2022 | 5.86 MB | https://shipmin.gov.in/sites/default/files/BPS%202021%2022%2002082023.pdf |
| 18 | Statistics of India's ship building and ship repairing industry-2020-21 | 5.57 MB | https://shipmin.gov.in/sites/default/files/SBR%20FINAL%202020%2021.pdf |
| 19 | Basic Ports Statistics of India, 2020-2021 | 6.42 MB | https://shipmin.gov.in/sites/default/files/bps2021pdf_compressed%20%282%29.pdf |
| 20 | Statistics of Inland Water Transport 2020-21 | 8.11 MB | https://shipmin.gov.in/sites/default/files/Approved%20IWT%20Publication.pdf |
| 21 | Indian Shipping Statistics 2020 | 6.01 MB | https://shipmin.gov.in/sites/default/files/ISS2020.pdf |
| 22 | Basic Port Statistics 2019-2020 | 2.68 MB | https://shipmin.gov.in/sites/default/files/BPS2020.pdf |
| 23 | Statistics of Inland Water Transport 2019-20 | 7.54 MB | https://shipmin.gov.in/sites/default/files/IWT%202019-20%20Final%20Publication.pdf |
| 24 | Statistics of India's ship building and ship repairing industry-2019-20 | 8.78 MB | https://shipmin.gov.in/sites/default/files/SBR_2019-20_inc.pdf |
| 25 | Indian Shipping Statistics 2019 | 4.93 MB | https://shipmin.gov.in/sites/default/files/iss.pdf |
| 26 | Statistics of India's ship building and ship repairing industry-2018-19 | 1.18 MB | https://shipmin.gov.in/sites/default/files/SBR_compressed.pdf |
| 27 | Statistics of Inland Water Transport 2018-19 | 1.16 MB | https://shipmin.gov.in/sites/default/files/IWT_compressed.pdf |
| 28 | Basic Port Statistics 2018-2019 | 818.39 KB | https://shipmin.gov.in/sites/default/files/bps%20corrected.pdf |
| 29 | Indian Shipping Statistics 2018 | 3.89 MB | https://shipmin.gov.in/sites/default/files/71646871482018Final.pdf |
| 30 | Statistics of Inland Water Transport 2017-18 | 3.04 MB | https://shipmin.gov.in/sites/default/files/7841625184IWT.pdf |
| 31 | Statistics of India's ship building and ship repairing industry-2017-18 | 11.46 MB | https://shipmin.gov.in/sites/default/files/SBR%202017-18.pdf |
| 32 | Basic Port Statistics 2017-2018 | 2.88 MB | https://shipmin.gov.in/sites/default/files/5515335175FinalBPSnew.pdf |
| 33 | Indian Shipping Statistics 2017 | 4.47 MB | https://shipmin.gov.in/sites/default/files/7648077342iss2017_0.pdf |
| 34 | Statistics of Inland Water Transport 2016-17 | 1.09 MB | https://shipmin.gov.in/sites/default/files/IWT%202016-17_compressed_0.pdf |
| 35 | Statistics of India's ship building and ship repairing industry-2016-17 | 1.05 MB | https://shipmin.gov.in/sites/default/files/SBR%202016-17_.pdf |
| 36 | Basic Port Statistics 2016-2017 | 3.14 MB | https://shipmin.gov.in/sites/default/files/bps%202016-17.pdf |
| 37 | Indian Shipping Statistics 2016 | 1.76 MB | https://shipmin.gov.in/sites/default/files/ISS%202016_compressed.pdf |
| 38 | Statistics of Inland Water Transport 2015-16 | 1.15 MB | https://shipmin.gov.in/sites/default/files/IWT%202015-16_compressed.pdf |
| 39 | Statistics of India's ship building and ship repairing industry-2015-16 | 1.6 MB | https://shipmin.gov.in/sites/default/files/SBR%202015-16.pdf |
| 40 | Basic Port Statistics 2015-2016 | 2.76 MB | https://shipmin.gov.in/sites/default/files/BPS%202015-16.pdf |
| 41 | Indian Shipping Statistics 2015 | 1.26 MB | https://shipmin.gov.in/sites/default/files/ISS%202015_compressed.pdf |
| 42 | Basic Port Statistics 2014-2015 | 2.51 MB | https://shipmin.gov.in/sites/default/files/bps%202014-15.pdf |
| 43 | Statistics of Inland Water Transport 2014-15 | 2.97 MB | https://shipmin.gov.in/sites/default/files/IWT%202014-15.pdf |
| 44 | Statistics of India's ship building and ship repairing industry-2014-15 | 1.02 MB | https://shipmin.gov.in/sites/default/files/SBR%202014-15_compressed%20%281%29.pdf |
| 45 | Indian Shipping Statistics 2014 | 5.99 MB | https://shipmin.gov.in/sites/default/files/ISS%202014_compressed.pdf |
| 46 | Statistics of Inland Water Transport 2013-14 | 2.48 MB | https://shipmin.gov.in/sites/default/files/IWT%202013-14.pdf |
| 47 | Statistics of India's ship building and ship repairing industry-2013-14 | 1001.57 KB | https://shipmin.gov.in/sites/default/files/SBR%202013-14_compressed.pdf |
| 48 | Basic Port Statistics 2013-2014 | 2.81 MB | https://shipmin.gov.in/sites/default/files/BPS%202013-14.pdf |
| 49 | Indian Shipping Statistics 2013 | 4.5 MB | https://shipmin.gov.in/sites/default/files/ISS%202013.pdf |
| 50 | Statistics of Inland Water Transport 2012-13 | 3.57 MB | https://shipmin.gov.in/sites/default/files/IWT%202012-13.pdf |
| 51 | Statistics of India's ship building and ship repairing industry-2012-13 | 5.14 MB | https://shipmin.gov.in/sites/default/files/SBR%202012-13.pdf |
| 52 | Basic Port Statistics 2012-2013 | 2.52 MB | https://shipmin.gov.in/sites/default/files/bps%202012-13_compressed.pdf |
| 53 | Indian Shipping Statistics 2012 | 2.49 MB | https://shipmin.gov.in/sites/default/files/ISS%202012.pdf |
| 54 | Statistics of Inland Water Transport 2011-12 | 3.4 MB | https://shipmin.gov.in/sites/default/files/IWT%202011-12.pdf |
| 55 | Statistics of India's ship building and ship repairing industry-2011-12 | 2.4 MB | https://shipmin.gov.in/sites/default/files/SBR%202011-12.pdf |
| 56 | Statistics of Inland Water Transport 2010-11 | 3.22 MB | https://shipmin.gov.in/sites/default/files/iwt%202010-11.pdf |
| 57 | Basic Port Statistics 2011-2012 | 2.87 MB | https://shipmin.gov.in/sites/default/files/BPS%202011-12.pdf |
| 58 | Indian Shipping Statistics 2011 | 5.92 MB | https://shipmin.gov.in/sites/default/files/ISS%202011-min%20%281%29.pdf |
| 59 | Indian Shipping Statistics 2010 | 7.54 MB | https://shipmin.gov.in/sites/default/files/ISS%202010.pdf |
| 60 | Basic Port Statistics 2010-2011 | 1.85 MB | https://shipmin.gov.in/sites/default/files/bps%202010-11_compressed_0.pdf |
| 61 | Statistics of India's ship building and ship repairing industry-2010-11 | 1.17 MB | https://shipmin.gov.in/sites/default/files/SBR%202010-11.pdf |
| 62 | Statistics of Inland Water Transport 2010-11 | 3.22 MB | https://shipmin.gov.in/sites/default/files/IWT%202010-11_0.pdf |
| 63 | Statistics of Inland Water Transport 2009-10 | 2.03 MB | https://shipmin.gov.in/sites/default/files/IWT%202009-10.pdf |
| 64 | Basic Port Statistics 2009-2010 | 7.82 MB | https://shipmin.gov.in/sites/default/files/bps%202009-10_compressed.pdf |
| 65 | Statistics of India's ship building and ship repairing industry-2009-10 | 2.57 MB | https://shipmin.gov.in/sites/default/files/SBR%202009-10.pdf |
| 66 | Indian Shipping Statistics 2009 | 6.19 MB | https://shipmin.gov.in/sites/default/files/ISS%202009_compressed.pdf |
| 67 | Statistics of India's ship building and ship repairing industry-2008-09 | 5.12 MB | https://shipmin.gov.in/sites/default/files/SBR%202008-09.pdf |
| 68 | Statistics of Inland Water Transport 2008-09 | 4.62 MB | https://shipmin.gov.in/sites/default/files/IWT%202008-09.pdf |
| 69 | Basic Port Statistics 2008-2009 | 10.82 MB | https://shipmin.gov.in/sites/default/files/bps%202008-09_compressed_compressed%20%281%29.pdf |
| 70 | Basic Port Statistics 2007-2008 | 38.79 MB | https://shipmin.gov.in/sites/default/files/BPS%202007-08_new1.pdf |
| 71 | Basic Port Statistics 2006-2007 | 35.7 MB | https://shipmin.gov.in/sites/default/files/BPS%202006-07_new.pdf |
| 72 | Basic Port Statistics 2005-2006 | 39.85 MB | https://shipmin.gov.in/sites/default/files/BPS%202005-06.pdf |
| 73 | Basic Port Statistics 2004-2005 | 36.56 MB | https://shipmin.gov.in/sites/default/files/BPS%202004-05.pdf |
| 74 | Basic Port Statistics 2003-2004 | 41.64 MB | https://shipmin.gov.in/sites/default/files/BPS%202003-04_new.pdf |
| 75 | Basic Port Statistics 2002-2003 | 40.9 MB | https://shipmin.gov.in/sites/default/files/BPS%202002-03new.pdf |
| 76 | Basic Port Statistics 2001-2002 | 17.14 MB | https://shipmin.gov.in/sites/default/files/bps%202001-02.pdf |
| 77 | Basic Port Statistics 2000-2001 | 11.12 MB | https://shipmin.gov.in/sites/default/files/BPS%202000-01%20new.pdf |
| 78 | Basic Port Statistics 1999-2000 | 14.39 MB | https://shipmin.gov.in/sites/default/files/BPS%201999-2000%20new.pdf |
| 79 | Basic Port Statistics 1998-1999 | 13.96 MB | https://shipmin.gov.in/sites/default/files/BPS%201998-99%20new.pdf |
| 80 | Basic Port Statistics 1997-1998 | 13.17 MB | https://shipmin.gov.in/sites/default/files/BPS%201997-98%20new.pdf |
| 81 | Basic Port Statistics 1996-1997 | 12.9 MB | https://shipmin.gov.in/sites/default/files/BPS%201996-97%20new.pdf |
| 82 | Basic Port Statistics 1995-1996 | 12.36 MB | https://shipmin.gov.in/sites/default/files/BPS%201995-96%20New.pdf |
| 83 | Basic Port Statistics 1994-1995 | 11.52 MB | https://shipmin.gov.in/sites/default/files/BPS%201994-95%20new.pdf |
| 84 | Basic Port Statistics 1993-1994 | 11.7 MB | https://shipmin.gov.in/sites/default/files/BPS%201993-94%20new.pdf |
| 85 | Basic Port Statistics 1992-1993 | 12.91 MB | https://shipmin.gov.in/sites/default/files/BPS%201992-93%20new.pdf |
| 86 | Basic Port Statistics 1990 | 44.64 MB | https://shipmin.gov.in/sites/default/files/BPS%201990.pdf |

**Tab "Bi-Annual"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=2) - 35 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | Update on Indian Port Sector 31.03.2025 | 6.17 MB | https://shipmin.gov.in/sites/default/files/Update%20on%20Indian%20Ports%20Sector%20upto%2031.03.2025_0.pdf |
| 2 | Update on Indian Ports Sector: April-September 2025 | 5.56 MB | https://shipmin.gov.in/sites/default/files/Update%20on%20the%20Indian%20Port%20Sector%20April-Sept%202025.%20%281%29.pdf |
| 3 | Update on Indian Port Sector upto 31.03.2024 | 5.93 MB | https://shipmin.gov.in/sites/default/files/UPDATE%20ON%20INDIAN%20PORT%20SECTOR%2031.03.2024.pdf |
| 4 | Update on Indian Port Sector 30.09.2024 | 6 MB | https://shipmin.gov.in/sites/default/files/Update%20on%20Indian%20Port%20Sector%2030%2009%202024.pdf |
| 5 | Updates on Indian Port Sector upto 31.03.2023 | 5.25 MB | https://shipmin.gov.in/sites/default/files/updates%20on%20indian%20port%20sector%2031032023.pdf |
| 6 | Update on Indian Port Sector 30.09.2023 | 5.38 MB | https://shipmin.gov.in/sites/default/files/Update%20on%20Indian%20Port%20Sector%2030.09.2023.pdf |
| 7 | Update on Indian Port Sector up to 30.09.2022 | 8.09 MB | https://shipmin.gov.in/sites/default/files/update%20sept%202022%20pdf%2024.03.2023.pdf |
| 8 | Update on Indian Port Sector up to 31.03.2022 | 4.78 MB | https://shipmin.gov.in/sites/default/files/update_March_2022_Pdf%20%281%29.pdf |
| 9 | Update on Indian Port Sector up to 31.03.2021 | 5.59 MB | https://shipmin.gov.in/sites/default/files/update_March_2021_rev_09.08.2021.pdf |
| 10 | Update on Indian Port Sector up to 30.09.2021 | 5.17 MB | https://shipmin.gov.in/sites/default/files/update%20on%20Indian%20Port%20sector%20final%20up%20to%20september%202021.pdf |
| 11 | Update on Indian Port Sector up to 30.09.2020 | 3.43 MB | https://shipmin.gov.in/sites/default/files/update_sept2020.pdf |
| 12 | Update on Indian Port Sector up to 31.03.2020 | 2.68 MB | https://shipmin.gov.in/sites/default/files/UPDATE%20ON%20INDIAN%20PORT%20SECTOR%2031%20MARCH%202020_0.pdf |
| 13 | Update on Indian Port Sector up to 31.03.2019 | 1.03 MB | https://shipmin.gov.in/sites/default/files/marchupadtenew.pdf |
| 14 | Update on Indian Port Sector up to 31.03.2018 | 2.94 MB | https://shipmin.gov.in/sites/default/files/update%20MARCH%202018_0.pdf |
| 15 | Update on Indian Port Sector up to 30.09.2018 | 1.92 MB | https://shipmin.gov.in/sites/default/files/1517522989uptoSeptember_0.pdf |
| 16 | Update on Indian Port Sector up to 30.09.2019 | 1.04 MB | https://shipmin.gov.in/sites/default/files/septcompressed.pdf |
| 17 | Update on Indian Port Sector up to 31.03.2017 | 3.04 MB | https://shipmin.gov.in/sites/default/files/update%20march%202017.pdf |
| 18 | Update on Indian Port Sector up to 30.09.2017 | 2.85 MB | https://shipmin.gov.in/sites/default/files/Update%20%20September%202017.pdf |
| 19 | Update on Indian Port Sector up to 31.03.2016 | 2.52 MB | https://shipmin.gov.in/sites/default/files/update%20march%202016.pdf |
| 20 | Update on Indian Port Sector up to 30.09.2016 | 1.9 MB | https://shipmin.gov.in/sites/default/files/update%20SEP%202016.pdf |
| 21 | Update on Indian Port Sector up to 30.09.2015 | 2.7 MB | https://shipmin.gov.in/sites/default/files/update%20sept%202015.pdf |
| 22 | Update on Indian Port Sector up to 31.03.2015 | 4.99 MB | https://shipmin.gov.in/sites/default/files/2015update.pdf |
| 23 | Update on Indian Port Sector up to 31.03.2014 | 2.81 MB | https://shipmin.gov.in/sites/default/files/update%20MARCH%202014%20.pdf |
| 24 | Update on Indian Port Sector up to 30.09.2014 | 1.88 MB | https://shipmin.gov.in/sites/default/files/update%20SEPTEMBER%202014.pdf |
| 25 | Update on Indian Port Sector up to 31.03.2013 | 1.16 MB | https://shipmin.gov.in/sites/default/files/update%20march%202013-compressed.pdf |
| 26 | Update on Indian Port Sector up to 30.09.2013 | 3.68 MB | https://shipmin.gov.in/sites/default/files/Update%20September%202013.pdf |
| 27 | Update on Indian Port Sector up to 31.03.2012 | 1.07 MB | https://shipmin.gov.in/sites/default/files/update%20MARCH%202012.pdf |
| 28 | Update on Indian Port Sector up to 30.09.2012 | 1.06 MB | https://shipmin.gov.in/sites/default/files/UPDATES%20SEPTEMBER%20%202012.pdf |
| 29 | Update on Indian Port Sector up to 31.03.2011 | 3.98 MB | https://shipmin.gov.in/sites/default/files/updates%20MARCH%202011_compressed_compressed%20%281%29.pdf |
| 30 | Update on Indian Port Sector up to 30.09.2011 | 1.25 MB | https://shipmin.gov.in/sites/default/files/Update%20September%202011.pdf |
| 31 | Update on Indian Port Sector up to 30.09.2010 | 3.21 MB | https://shipmin.gov.in/sites/default/files/updates%20SEPTEMBER%202010.pdf |
| 32 | Update on Indian Port Sector up to 31.03.2009 | 5.46 MB | https://shipmin.gov.in/sites/default/files/update%20%20MARCH%202009.pdf |
| 33 | Update on Indian Port Sector up to 30.09.2009 | 3.18 MB | https://shipmin.gov.in/sites/default/files/updates%20SEPTEMBER%202009.pdf |
| 34 | Update on Indian Port Sector up to 31.03.2008 | 3.06 MB | https://shipmin.gov.in/sites/default/files/Update%20MARCH%202008.pdf |
| 35 | Update on Indian Port Sector up to 30.09.2008 | 4.9 MB | https://shipmin.gov.in/sites/default/files/updates%20SEPTEMBER%202008.pdf |

**Tab "Others"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=3) - 3 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | Report of Working Group | 517.1 KB 132 KB 81.5 KB 37.5 KB 74 KB 40 KB 46 KB 55.5 KB 217.23 KB 26.5 KB | https://shipmin.gov.in/sites/default/files/2827153454wg%20%281%29_0.pdf ; https://shipmin.gov.in/sites/default/files/7353881273Fin.xls ; https://shipmin.gov.in/sites/default/files/3547592329perf_0.xls ; https://shipmin.gov.in/sites/default/files/2554241069Container.xls ; https://shipmin.gov.in/sites/default/files/9400571868Cargo.xls ; https://shipmin.gov.in/sites/default/files/1830860745VP.xls ; https://shipmin.gov.in/sites/default/files/3543526114QH.xls ; https://shipmin.gov.in/sites/default/files/7050261672Mon.xls ; https://shipmin.gov.in/sites/default/files/502392410Annex.pdf ; https://shipmin.gov.in/sites/default/files/7581264481other.xls |
| 2 | Formats and instructions for compilation of Basic Service Price Index related to Port Sector | 463.91 KB | https://shipmin.gov.in/sites/default/files/Format%20basic%20service%20price%20index%20trw.pdf |
| 3 | MANUAL ON PORT STATISTICS 2015 | 4.64 MB | https://shipmin.gov.in/sites/default/files/MANUAL%202015.pdf |

**Tab "Dataset/Metadata"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=4) - 18 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | Cargo Traffic at Major Ports | 25 KB | https://shipmin.gov.in/sites/default/files/Cargo%20Traffic%20at%20Major%20Ports_0.xls |
| 2 | Metadata for Cargo Traffic at Major Ports | 35 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Cargo%20Traffic%20at%20Major%20Ports_0.xls |
| 3 | Average Output per Ship Berth Day at Major Ports | 24.5 KB | https://shipmin.gov.in/sites/default/files/Average%20Output%20per%20Ship%20Berth%20Day%20at%20Major%20Ports_1.xls |
| 4 | Metadata for Average Output per Ship Berth Day at Major Ports | 32.5 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Average%20Output%20per%20Ship%20Berth%20Day%20at%20Major%20Ports.xls |
| 5 | Trend of Indian Shipping | 29 KB | https://shipmin.gov.in/sites/default/files/Trend%20of%20Indian%20Shipping_0.xls |
| 6 | Metadata for Trend of Indian Shipping | 24 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Trend%20of%20Indian%20Shipping_0.xls |
| 7 | Cargo Movement on NWs | 41.5 KB | https://shipmin.gov.in/sites/default/files/Cargo%20Movement%20on%20NWs.xls |
| 8 | Metadata for Cargo Movement on NWs | 35 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Cargo%20Movement%20on%20NWs.xls |
| 9 | Avg. TRT | 31 KB | https://shipmin.gov.in/sites/default/files/Avg.%20TRT_0.xls |
| 10 | Metadata for Avg. TRT at Major Ports | 35 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Avg.%20TRT%20at%20Major%20Ports_0.xls |
| 11 | Commodity-wise Capacity at Major Ports | 33.5 KB | https://shipmin.gov.in/sites/default/files/Commodity-wise%20Capacity%20at%20Major%20Ports.xls |
| 12 | Metadata for Commodity-wise Capacity at Major Ports | 35 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Commodity-wise%20Capacity%20at%20Major%20Ports_0.xls |
| 13 | Trend in Cargo Traffic Handled at Non-Major Ports | 14.89 KB | https://shipmin.gov.in/sites/default/files/Trend%20in%20Cargo%20Traffic%20Handled%20at%20Non-Major%20Ports.xlsx |
| 14 | Metadata for Cargo Traffic at Non-Major Ports | 35 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Cargo%20Traffic%20at%20Non-Major%20Ports.xls |
| 15 | Total and Navigable Length | 25 KB | https://shipmin.gov.in/sites/default/files/Total%20and%20Navigable%20Length_0.xls |
| 16 | Metadata for Total and Navigable Length | 35 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Total%20and%20Navigable%20Length%20%282%29.xls |
| 17 | PBDT Time series data | 131.71 KB | https://shipmin.gov.in/sites/default/files/PBDT%20Time%20series%20data.xlsx |
| 18 | Metadata for Average Pre Bearthing Detention at Major Ports | 32.5 KB | https://shipmin.gov.in/sites/default/files/Metadata%20for%20Average%20Pre%20Bearthing%20Detention%20at%20Major%20Ports%20%283%29.xls |

**Tab "Advance release calendar Data/Publication"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=5) - 1 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | Advance release calendar 2026-2027 | 363.35 KB | https://shipmin.gov.in/sites/default/files/2626-27.pdf |

**Tab "One pager cargo"** (https://shipmin.gov.in/en/division/transport-research?qt-trw=6) - 7 rows, no pagination shown

| # | Title as listed | Size as listed | File URL |
|---|---|---|---|
| 1 | One Pager information October 2026 | 1.05 MB | https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information_0.pdf |
| 2 | One pager cargo information September 2026 | 1.06 MB | https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information%20%282%29.pdf |
| 3 | One pager cargo information August 2026 | 1.07 MB | https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information.pdf |
| 4 | One pager cargo information July 2026 | 1.05 MB | https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information%20July%202026.pdf |
| 5 | One pager cargo information June 2026 | 1.06 MB | https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information%20June%202026.pdf |
| 6 | One pager cargo information May 2026 | 1.03 MB | https://shipmin.gov.in/sites/default/files/One%20pager%20cargo%20information%20May%202026.pdf |
| 7 | One Pager cargo information April 2026 | 1.04 MB | https://shipmin.gov.in/sites/default/files/One%20Pager%20cargo%20information%20April%202026.pdf |

Note on the "Others" tab row 1 (Report of Working Group): the ten files are, in order, 2827153454wg (1)_0.pdf, 7353881273Fin.xls, 3547592329perf_0.xls, 2554241069Container.xls, 9400571868Cargo.xls, 1830860745VP.xls, 3543526114QH.xls, 7050261672Mon.xls, 502392410Annex.pdf, 7581264481other.xls.

---

## 3. IWAI - National Waterways list

- Portal link: https://iwai.gov.in/national-waterway      Checked: 11 Dec 2026, 14:53
- Result: opened (HTTP 200; browser printed "goto: Timeout 15000ms exceeded" but the page completed). Title "National Waterways | Inland Waterways Authority of India, Government of India".
- **Main finding: the page does not list all declared National Waterways with their stretches.** It lists 7 entries only.

### Pages opened

| URL | What is on it |
|---|---|
| https://iwai.gov.in/national-waterway | A card list with filters (Category; sort Oldest/Latest; items per page 5/10/25/50/75/100, set to 10). **7 entries, no pagination**: New National Waterways, National Waterways 1, 2, 3, 4, 5, 16. Category filter options are the same seven. |
| https://iwai.gov.in/offerings/national-waterway/new-national-waterways | Text on the 106 new waterways and one table "State-wise Distribution of New Waterways" (23 states; river/canal names only). |
| https://iwai.gov.in/offerings/national-waterway/national-waterways1 (+ `?page=1`, `?page=2`) | NW-1 text; terminals table; Farakka lock; fairway stretches with depth; community jetties; ship repair; a "Cargo Movements" paragraph; consultancy studies. |
| https://iwai.gov.in/offerings/national-waterway/national-waterways2 (+ `?page=1`) | NW-2 text; 12 terminals; navigation marks by stretch; jetties; ship repair facility; cargo paragraph. |
| https://iwai.gov.in/offerings/national-waterway/national-waterways3 (+ `?page=1`) | NW-3 features table; 11 terminals; navigation aids by stretch; jetties. |
| https://iwai.gov.in/offerings/national-waterway/national-waterways4 (+ `?page=1`) | NW-4 stretch lengths; extension table; classification by stretch; cargo movement by year; proposed Ro-Ro terminals. |
| https://iwai.gov.in/offerings/national-waterway/national-waterways5 | "IWAI IN ODISHA": NW-5 stretches and project status; index map image. |
| https://iwai.gov.in/offerings/national-waterway/national-waterways16 | NW-16 text; three terminals. |

### What the list itself contains (copied from the list page)

| Entry | Text on the list card |
|---|---|
| New National Waterways | Established : 2016 |
| National Waterways 1 | Established : October 1986 Length : 1,620 km (1,010 mi) Fixed Terminals : Haldia, Kolkata, Sahibganj, Farrakka and Patna. Floating Terminals : Haldia, Kolkata, Diamond Harbour, Katwa, Tribeni, Baharampur, Jangipur, Bhagalpur, Munger, Semaria, Doriganj, Ballia, Ghazipur, Chunar, Varanasi and Prayagra... (card text continues; a cargo movement figure was reported earlier by the coordinator but the card text read in this session was cut at this point, so the figure is not confirmed here) |
| National Waterways 2 | Established : September 1988 Length : 891 km (554 mi) Fixed Terminals : Pandu. Floating Terminals : Dhubri, Jogighopa, Tezpur, Silghat, Dibrugarh, Jamuguri, Bogibil, Saikhowa and Sadiya Cargo Movement : 2 million tonnes |
| National Waterways 3 | Established : February 1993 Length : 205 km (127 mi) Fixed Terminals : Aluva, Vaikom, Kayamkulam, Kottappuram, Maradu, Cherthala, Thrikkunnapuzha, Kollam and Alappuzha Cargo Movement : 1 million tonne |
| National Waterways 4 | Established : November 2008 Length : 1,095 km (680 mi) |
| National Waterways 5 | Established : November 2008 Length : 623 km (387 mi) |
| National Waterways 16 | Established : 2016 Length : 121 km (75 mi) |

No waterway numbers other than 1, 2, 3, 4, 5 and 16 have their own entry. No start and end points per waterway, no coordinates, no map file, no downloadable list (no PDF/XLS/KML link on the list or detail pages; only JPG/PNG index-map images).

### What is inside the detail pages

**New National Waterways** (page text): "identification of 106 new National Waterways" under the National Waterways Act, 2016, grouped into Category I (most viable, Phase-I), Category II (coastal rivers and canals in clusters), Category III (remote, hilly). Table "State-wise Distribution of New Waterways", columns S.No. | State | No. of rivers / canal | Name of the River / Canal:

| State | No. | Names as listed |
|---|---|---|
| Andhra Pradesh | 2 | Pennar and Tungabhadra |
| Arunachal Pradesh | 1 | Lohit |
| Assam | 14 | Aai, Barak, Beki, Dhansiri / Chathe, Dehing, Dikhu, Doyans, Gangadhar, Jinjiram, Kopili, Lohit, Puthimari, Subansiri and Tlwang (Dhaleswari) |
| Bihar | 6 | Gandak, Ghaghra, Karamnasa, Kosi, Punpun and Sone |
| Delhi | 1 | Yamuna |
| Goa | 6 | Chapora, Cumberjua, Mandovi, Mapusa, Sal and Zuari |
| Gujarat | 5 | Jawai-Luni - Rann of Kutch, Mahi, Narmada, Sabarmati and Tapi |
| Haryana | 2 | Indira Gandhi Canal and Yamuna |
| Himachal Pradesh | 3 | Beas, Ravi and Sutlej |
| Jammu & Kashmir | 4 | Chenab, Indus, Jhelum and Ravi |
| Jharkhand | 2 | Kherkai and Subarnarekha |
| Karnataka | 11 | Bheema, Ghataprabha, Gurupur, Kabini, Kali, Malaprabha, Netravathi, Panchagangavali (Panchagangoli), Sharavati, Tungabhadra and Udayavara |
| Kerala | 4 | AVM Canal, Alappuzha- Changanassery Canal, Alappuzha- Kottayam - Athirampuzha Canal and Kottayam-Vaikom Canal |
| Maharashtra | 14 | Amba, Arunawati - Aran, Dabhol Creek - Vashishti River, Kalyan-Thane-Mumbai Waterway - Vasai Creek - Ulhas River, Manjara, Nag, Narmada, Penganga - Wardha, Rajpuri Creek, Revadanda Creek - Kundalika River, Savitri (Bankot Creek), Shastri River - Jaigad Creek, Tapi and Wainganga - Pranahita |
| Meghalaya | 5 | Ganol, Jinjiram, Kynshi, Simsang and Umngot (Dawki) |
| Mizoram | 1 | Tlwang (Dhaleswari) |
| Nagaland | 1 | Tizu - Zungki |
| Odisha | 5 | Baitarni, Birupa - Badi Genguti - Brahmani, Budha Balanga, Mahanadi and Subarnarekha |
| Punjab | 3 | Beas, Indira Gandhi Canal and Sutlej |
| Rajasthan | 3 | Indira Gandhi Canal, Jawai-Luni - Rann of Kutch and Luni |
| Tamil Nadu | 9 | AVM Canal, Bhavani, Kaveri - Kollidam, Manimutharu, Palar, Pazhyar, Ponniyar, Tamaraparani and Vaigai |
| Telangana | 5 | Bheema, Manjara, Penganga - Wardha, Tungabhadra and Wainganga - Pranahita |
| Uttar Pradesh | 10 | Asi, Betwa, Chambal, Gandak, Ghaghra, Gomti, Karamnasa, Tons, Varuna and Yamuna |

The table gives river names per state only: no NW number, no length, no stretch limits. Rivers shared by states repeat, and the state counts add up to more than 106 (117 by my addition - inference). West Bengal does not appear in the table as read.

**NW-1**: "The Ganga - Bhagirathi - Hooghly river system between Haldia (Sagar) and Prayagraj (1620 km) was declared as National Waterway-1 (NW-1) in 1986." Jal Marg Vikas Project, Haldia to Varanasi 1390 km. Terminals table (S. No. | Terminal Type | Capacity | Terminal Location | Waterway | Major Commodities): Multimodal 1.26 MTPA Varanasi, Uttar Pradesh - "Containers, construction materials, food grains, edible oil, fertilizers, bulk cargo"; Intermodal Container 77,000 TEU/year Kalughat, Bihar - "Containerized cargo"; Multimodal 3.03 MTPA Sahibganj, Jharkhand - "Bulk cargo, coal, stone chips"; Multimodal 3.08 MTPA Haldia, West Bengal - "Containers, fly ash, fertilizers, edible oil". Fairway table (Stretch | Least Available Depth | Status): Haldia Access Channel 3 m; Tribeni - Katwa 3 m; Katwa - Farakka 3 m; Farakka - Kalhalgaon 3 m; Sultanganj - Mahendrapur 3 m; Mahendrapur - Barh 2.5 m; Barh - Digha 2.5 m; Kalughat Access Channel 2.5 m; Digha - Majhua 2.5 m; Majhua - Ghazipur 2.5 m; Ghazipur - Varanasi 2.2 m. Community jetties: Uttar Pradesh 15, Bihar & Jharkhand 23, West Bengal 22, Total 60. Cargo paragraph: NW-1 "12.82 Million Metric Tonnes (MMT) in FY 2023-24 to 16.38 MMT in FY 2024-25"; NW-4 "from 4.30 MMT to 10.40 MMT"; NW-97 "5.20 MMT in FY 2023-24 to 5.98 MMT in FY 2024-25".

**NW-2**: "River Brahmaputra, having a length of 891 km between the Bangladesh Border and Sadiya ... declared as National Waterway No. 2 (NW-2) on 1st September 1988." LAD 2.5 m Bangladesh Border-Neamati (629 km), 2.0 m Neamati-Dibrugarh (139 km), 1.5 m Dibrugarh-Sadiya. Terminals: Hatsingimari, Dhubri, Jogighopa, Pandu (Guwahati), Tezpur, Biswanath Ghat, Silghat, Neamati, Bogibeel, Dibrugarh, Sengajan / Panbari, Oriumghat (Sadiya), each with type and purpose (e.g. Pandu: "low- and high-level jetties; shore and container cranes; rail connectivity via BG siding"). Cargo paragraph: "approximately 6 lakh tonnes (approx.) of cargo is transported annually on NW-2, comprising building materials, food grains, fertilisers, and over-dimensional cargo (ODC)". (The list card says "2 million tonnes"; the two figures differ.)

**NW-3**: Features table: Date of declaration February, 1993; West coast canal (Kottapuram - Kollam) 168 km; Udyogmandal canal (Kochi Pathalam bridge) 23 km; Champakara canal (Kochi - Ambalamugal) 14 km; Total length 205 km. "During FY 2023-24, NW-3 handled approximately 32.90 lakh tonnes of cargo (... mainly consists of sulphur, phosphoric acid, liquefied ammonia gas, rock phosphate, containers, vehicles, passengers etc.)". 11 terminals: Kottappuram, Aluva, Maradu, Vaikkom, Thanneermukkom, Alappuzha, Thrikkunnappuzha, Kayamkulam, Kollam, Willingdon Island Ro-Ro, Bolgatty Ro-Ro, with status/operator (several "leased to KSWC" = Kerala State Warehousing Corporation). Jetty table shows "Storage Facilities: Nil" for the two Ro-Ro container jetties.

**NW-4**: "Lengths of Individual Stretches (NW-4)": Kakinada Canal 50; Eluru Canal 139; Krishna River (Prakasam Barrage-Wazirabad) 157; Godavari River (Rajahmundry-Bhadrachalam) 171; Commamuru Canal 113; North Buckingham Canal 316; South Buckingham Canal 110; Marakkanam-Puducherry Section 22; Total (Original) 1,078 km. Extension under the 2016 Act: Krishna River (Wazirabad to Galagali) 636.2 km; Godavari River (Bhadrachalam to Nashik) 1,201.60 km; "Revised Total Consented Length 2,890". Cargo table: FY 19-20 0.08; FY 20-21 6.83; FY 21-22 11.23; FY 22-23 8.42; FY 23-24 4.3; FY 2024-25 4.9 (MMT). (The NW-1 page and the MoPSW dataset give 10.4 for 2024-25; the list card gives the length as 1,095 km. These differences are on the site as read.)

**NW-5**: "declared as a NW in November 2008 for total length of about 588 Km": Stretch I Talcher to Mangalgadi 237 km; Stretch II Dhamra to Paradip 95 km; Stretch III Dhamra to Geonkhali 256 km. (List card says 623 km.)

**NW-16**: "Barak River stretch from Lakhipur to Bhanga, covering a length of approximately 121 km in the state of Assam." Terminals: Badarpur, Karimganj, Sonamura (Tripura).

### Cold-chain content

- Site search (https://www.iwai.gov.in/search/node?keys=...) for "cold", "perishable", "reefer": each returned "Your search yielded no results."
- Detail pages: the only food-related words are "food grains" and "edible oil" in terminal commodity lists (Varanasi, Haldia, NW-2 cargo paragraph, Biswanath Ghat "foodgrain"). No cold storage or reefer facility is mentioned at any terminal read.

### Did not open

None for this source.

### Not checked

- NW-3 and NW-16 pages were read; NW-5 has one page; no further pages exist in their pagers. All listed pages of NW-1 (3), NW-2 (2), NW-3 (2), NW-4 (2) were opened.
- The official numbered list of all 111 waterways with stretch limits was **not seen** on this site section. Waterway numbers and names for 26 waterways with cargo do appear in the cargo tables (see next section).
- IWAI "Acts and Policies" and "Gazetted Notifications" pages (https://www.iwai.gov.in/act-rules-regulations-notifications, https://www.iwai.gov.in/gazettes-notifications), where the Act's schedule may be posted, were not opened.

---

## 4. IWAI - CAR-D cargo portal and other cargo data

- Portal link: https://www.iwai.gov.in/      Checked: 11 Dec 2026, 14:56
- Result: IWAI home page opened (HTTP 200). **The CAR-D portal itself, https://card.iwai.gov.in/, did not open** (connection timed out, 3 tries).

### How the portal was located

- IWAI menu Offerings > Digital Platforms (https://www.iwai.gov.in/digital-platform) lists six platforms. Card text: "Cargo Data Portal (CAR-D) - CAR-D is a web-based portal for collection & compilation, analysis and dissemination of all the cargo and cruise movement data for IWAI and its stakeholders." Its link is https://card.iwai.gov.in/ (the same link is an icon on the home page).
- Other platforms on that page: Jalyan & Navic Portal (https://navic.iwai.gov.in/); IWAI Vessel Tracker & PANI Portal (https://ntcpwcit.in/iwai-vesseltracker/map); NOC Portal for Jetties / Terminals "Jal Samriddhi" (https://noc.iwai.gov.in/); NOC Portal For Cross Structures (https://noc.bisag-n.gov.in/NOC_Structure/login); Least Available Depth Information of National Waterways (https://portal.iwai.gov.in/lad_pub.php).

### Pages opened

| URL | What is on it |
|---|---|
| https://www.iwai.gov.in/ | Home page; 112 links read. Menus: About Us, Offerings (Schemes and Services, Waterways, Tenders, Digital Platforms, Vacancies), Documents (Reports, Acts and Policies, Orders and Notices, Publications, Gazetted Notifications, Guidelines, Press Release, MOUs), Media, Connect. |
| https://www.iwai.gov.in/digital-platform | The six platform cards above. |
| https://www.iwai.gov.in/reports | Reports list with categories Annual Reports, DPR Reports, FSR Reports; pager shows pages up to "Last" = page 17. First page: FSR of Cement Transport from Nalagonda (20-11-2026); DPR for Ship Repairing Facility at Varanasi; NW 1 (JMVP) Sahibganj DPR; Farakka lock DPR/CSR/Inception Report; IWAI Annual Report 2024-2025, 2023-2024, 2022-2023, 2021-2022. |
| https://www.iwai.gov.in/publications | Categories E-MAGZINE, Employee Handbook, Standardised Vessel Design; 3 pages. First page is vessel designs (Dumb Barge, RoRo Vessel, Push boat, Car Carrier, Container CO2 ...). |
| https://www.iwai.gov.in/researcher | "For Researcher" link hub (Acts, Waterways, MOUs, Digital Platforms, Reports, Parliament Questions, Directory). No data. |
| https://www.iwai.gov.in/search/node?keys=cargo%20data | Site search; found two cargo statement pages (below), the CAR-D card and "Office Memorandum Dated:4/09/2020 Beta Launch of Cargo Data (Car-D) Portal" (http://www.iwai.gov.in/node/2700, not opened). |
| https://www.iwai.gov.in/node/9718 | "Monthly Cargo Data - Statement of Cargo/Traffic movement for the month of Oct-2024" (HTML table). |
| https://www.iwai.gov.in/node/914 | "Cargo data - Statement of Cargo/Traffic movement for the month of Feb-2024" (HTML table). |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| CAR-D Cargo Data Portal | https://card.iwai.gov.in/ | Web portal | Not seen | Not seen | Not seen | **Unknown - did not open** | 3 browser tries and 2 plain connection tests failed |
| Statement of Cargo/Traffic movement, Oct-2024 | https://www.iwai.gov.in/node/9718 | HTML table, 38 rows | 26 National Waterways by number and name, with sub-totals for Maharashtra, Goa, Gujarat waterways, grand total and an "IBP" row | Oct-2023 vs Oct-2024; Apr-Oct 2023 vs Apr-Oct 2024 | Not stated. Only two such monthly pages were found (Feb-2024, Oct-2024); no index of months seen | Free, no login | Opened and read in browser |
| Statement of Cargo/Traffic movement, Feb-2024 | https://www.iwai.gov.in/node/914 | HTML table, 35 rows | Same | Feb-2023 vs Feb-2024; Apr 2022-Feb 2023 vs Apr 2023-Feb 2024 | Not stated | Free | Opened and read |
| Cargo Movement on National Waterways (annual, 2014-15 to 2024-25) | https://shipmin.gov.in/sites/default/files/Cargo%20Movement%20on%20NWs.xls (MoPSW TRW dataset, "Source: IWAI") | XLS | Same 26 waterways | 11 years | Not stated | Free | Downloaded and parsed (see section 2) |
| IWAI Annual Reports 2021-22 to 2024-25 | https://www.iwai.gov.in/sites/default/files/2026-12/iwai_annual_report_2024-2025_english_compressed_0.pdf ; .../2026-05/iwai_annual_report_2023-2024.pdf ; .../2026-05/iwai_annual_report_2022-2023.pdf ; .../2026-05/iwai_annual_report_2021-2022.pdf | PDF | Not read | 2021-22 to 2024-25 | Annual | Free | Listed. Server reports sizes 40,829,771 bytes (2024-25), 26,126,926 (2023-24), 56,983,816 (2022-23). The page's "TYPE/SIZE" column shows 7.02 MB / 8.56 MB / 38.94 MB / 24.92 MB, which does not match, so that column is unreliable. Not downloaded (2024-25 and 2022-23 are over the 30 MB limit). |
| Terminal lists per waterway | NW detail pages in section 3 | HTML tables | Terminal name, type, capacity or status, commodities | Current | Not stated | Free | Read in browser |

### What is inside (the two cargo statements on the IWAI site)

Columns: National Waterways | [month] previous year (Metric Tonnes) | [month] current year (Metric Tonnes) | Percentage increase/decrease over the corresponding month of the last year | April-to-month previous year | April-to-month current year | Percentage increase/decrease over the corresponding period.

Sample rows, Oct-2024 statement (Oct-2023 / Oct-2024 / Apr-Oct 2023 / Apr-Oct 2024, metric tonnes, Indian digit grouping as printed):
- NW-1 (Ganga-Bhagirathi-Hooghly River System (Haldia-Allahabad)): 13,18,103 / 11,06,532 / 67,85,669 / 85,91,337
- NW-3 (West Coast Canal): 3,31,377 / 3,06,415 / 17,79,805 / 19,01,062
- NW-4 (Krishna Godavari River Systems): 2,80,715 / 14,21,977 / 30,69,566 / 47,03,043
- NW-10 (Amba River): 27,32,137 / 28,92,260 / 1,78,17,918 / 1,69,77,352
- NW-91 (Shastri River - Jaigad Creek System): 34,68,752 / 33,30,308
- NW-100 (Tapi River): 31,30,197 / 32,03,047
- Grand Total Metric Tonnes: 1,25,59,536 / 1,38,21,108 / 7,68,05,382 / 8,15,60,624; "Grand Total Million Metric Tonnes 12.56 / 13.82 / 76.81 / 81.56"; "IBP 0.31 / 0.34 / 2.83 / 2.60".

Waterways named in the statements: NW-1, 2, 3, 4, 5, 8, 9, 14, 16, 23, 31, 44, 48, 53, 64, 86, 94, 97; Maharashtra NW-10, 83, 85, 91; Goa NW-68, 111; Gujarat NW-73, 100.
**Totals per waterway only: no commodity, no terminal, no origin-destination, no vessel data in what was reachable.** No export button on these pages (plain HTML tables).

### Cold-chain content

- Site search for "cold", "perishable", "reefer": no results (see section 3).
- Nothing about refrigerated cargo, perishables or cold storage in any IWAI page read. Whether CAR-D holds commodity-level data could not be checked because the portal did not open.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://card.iwai.gov.in/ | Browser: "Operation timed out: goto: Timeout 15000ms exceeded", then chrome-error page with no content. Plain connection test: "curl: (28) Connection timed out after 40003 milliseconds" (https) and "Connection timed out after 25002 milliseconds" (http). The name resolves to 164.164.36.138. | 3 browser tries (14:57, 14:59, 15:04) + 2 plain |
| https://portal.iwai.gov.in/lad_pub.php (Least Available Depth portal) | Browser: timeout then chrome-error page; plain: "curl: (28) Connection timed out after 25002 milliseconds" | 1 browser + 1 plain (15:05) |

Inference (not verified): both failing hosts are IWAI application servers on addresses different from the main website, and may be refusing connections from outside India, as other government hosts did today. The portal should be re-tested from an Indian network before concluding anything about CAR-D.

### Not checked

- CAR-D contents: waterways, commodities, periods, export options - **all unknown**.
- http://www.iwai.gov.in/node/2700 (Office Memorandum 4/09/2020, beta launch of CAR-D), node/11241 and node/10735 (CAR-D cards).
- Reports pages 2-17, Publications pages 2-3, Press Release, Parliament Questions, Schemes and Services (incl. https://www.iwai.gov.in/jalvahak-scheme and https://www.iwai.gov.in/least-available-depth-lad), Jalyan & Navic, NOC portals.
- IWAI Annual Report 2023-24 (26 MB, under the limit) was not downloaded for lack of time.
- Commodity-wise and stretch-wise inland cargo WAS found, but on the Ministry site, not on IWAI's: see "Statistics of Inland Water Transport 2024-25" in section 2 (annual PDF; NW-1/2/3 by commodity, and stretch-level rows with operator, distance, tonnes and cargo type for 2024-25).

### Leads on other domains

- https://ntcpwcit.in/iwai-vesseltracker/map (IWAI Vessel Tracker & PANI Portal)
- https://ntcpwcit.in/sagarmanthan/
- https://noc.bisag-n.gov.in/NOC_Structure/login
- https://www.shipindia.com/page/icsl_page/jal_vahak_scheme
- https://mopsw.nic.in/

---

## 5. DFCCIL - Dedicated Freight Corridor Corporation of India Ltd

- Portal link: https://dfccil.com/      Checked: 11 Dec 2026, 15:11 to 15:55
- Result: opened. Home page: browser printed "goto: Timeout 15000ms exceeded" and then the page was readable (title "DFCCIL", 136 links). The site answered at roughly 20 KB/s. Content pages all have the form `https://dfccil.com/Home/DynemicPages?MenuId=<n>` (spelling as on the site).
- Short answer to the assignment: (1) the corridor pages give no station list, but two "Line Diagram" PDFs under Operations do, with a chainage for almost every station; (2) "Map View" is one very large PNG picture, not a map service; (3) the "DFCCIL Dashboard" link is a login page with a captcha, nothing is shown without signing in; (4) the only statistics found are three charts (trains per day, GTKM, NTKM by year); (5) nothing on refrigerated or perishable traffic or milk was found; Trucks-on-Train and a small-cargo (parcel van) service are documented in circulars.

### Pages opened

| # | URL | Time (11 Dec 2026) | Result |
|---|---|---|---|
| 1 | https://dfccil.com/ | 15:11 | Opened after a "goto: Timeout 15000ms exceeded" message; 1,948 characters of text, 136 links read with `$B links` |
| 2 | https://dfccil.com/Home/DynemicPages?MenuId=327 (Map View) | 15:12-15:18, again 15:19 | 1st try: `chrome-error://chromewebdata/`, 0 characters. 2nd try: opened |
| 3 | https://dfccil.com/Home/DynemicPages?MenuId=79 (Tabular View) | about 15:20 and 15:47 | Both tries redirected to https://dfccil.com/Home/ProgressStatusImage, which is an empty document (39 characters of HTML: `<html><head></head><body></body></html>`) |
| 4 | https://dfccil.com/Home/DynemicPages?MenuId=75 (Salient Features) | between 15:19 and 15:37, minute not kept | Opened; "Last Updated On:29/04/2026"; only an image |
| 5 | https://dfccil.com/Home/DynemicPages?MenuId=158 (Eastern DFC) | same window | Opened; heading "Eastern Corridor Land Acquisition", "Last Updated On:27/06/2022" |
| 6 | https://dfccil.com/Home/DynemicPages?MenuId=159 (Western DFC) | same window | Opened; heading "Western Corridor Land Acquisition", "Last Updated On:04/07/2022" |
| 7 | https://dfccil.com/Home/DynemicPages?MenuId=376 (Logistics) | same window | Opened; only three links to x.com posts |
| 8 | https://dfccil.com/Home/DynemicPages?MenuId=230 (Freight Policy) | same window | Opened; "Last Updated On:18/02/2026" |
| 9 | https://dfccil.com/Home/DynemicPages?MenuId=286 (Operations) | 15:38-15:39 | Opened; list of files |
| 10 | https://dfccil.com/Home/DynemicPages?MenuId=284 (Business Development Activities) | 15:38-15:39 | Opened; "Last Updated On:04/11/2026" |
| 11 | https://dfccil.com/Home/DynemicPages?MenuId=296 (Commercial Circulars) | 15:39 and 15:44 | Opened twice; "Last Updated On:29/10/2026"; full text saved the second time (21,173 bytes) |
| 12 | https://dfccil.com/Home/DynemicPages?MenuId=375 (menu name "Infrastructures") | 15:39 | Opened; the page is headed "Media Post" (61,532 characters of social-media post summaries, "Last Updated On:04/11/2026"), not infrastructure data |
| 13 | https://dfcprog.dfccil.com/Account/Login1 (home-page link "DFCCIL Dashboard") | 15:46 | Opened after "goto: Timeout 15000ms exceeded"; it is a login form. Nothing typed, nothing submitted |
| 14 | https://dfccil.com/Home/DynemicPages?MenuId=140 (Annual Report) | 15:47 | Opened; "Last Updated On:08/12/2025"; 20 file links |
| 15 | https://dfccil.com/Home/DynemicPages?MenuId=74 (Milestones) | 15:49 | Opened; "Last Updated On:30/07/2026"; 8,059 characters, of which my script saved the first 6,000 (entries March 2026 back to Dec 2020) |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Line Diagram EDFC [1691KB] | https://dfccil.com/images/uploads/img/Line-Diagram-EDFC_7ZB3.pdf | PDF, 1 page 3685 x 850 pts, drawing with a text layer, 1,732,481 bytes | One row per DFC station: name, station code, DFC chainage in km, the parallel Indian Railways (IR) station and its km; also markers TSS / SSP / SP and spacings such as "14 KM" | PDF creation date 21 Jan 2026 (pdfinfo); no date printed that I captured | None stated | Free, no login | Downloaded (2 pieces), `pdftotext -layout` and `pdftotext -bbox`; station list built by script, see below |
| Line Diagram WDFC [1676KB] | https://dfccil.com/images/uploads/img/Line-Diagram-WDFC_UJKF.pdf | PDF, 1 page 4819 x 850 pts, drawing with a text layer (labels are rotated), 1,716,574 bytes | Same kind of content for the Western corridor, plus names of private terminals (e.g. "GCT SCH-1", "M/S CENTRAL WAREHOUSING", "CONCOR KATHUWAS (CMLK)", "Navkar PFT", "HAZIRA PORT") | PDF creation date 21 Jan 2026 | None stated | Free, no login | Downloaded (2 pieces), same parsing |
| Operations at a glance [484KB] | https://dfccil.com/images/uploads/img/DFCCIL-website_graph---Oct'26_4U44.pdf | PDF, 3 pages, bar charts as pictures (text layer holds only the captions), 496,136 bytes | Whole EDFC, whole WDFC, overall; one value per financial year | 2020-21 to 2026-27; "Data updated till Oct 2026" | None stated (file name says Oct'26) | Free, no login | Downloaded; rendered to an image and read by eye |
| Commercial Circulars list | https://dfccil.com/Home/DynemicPages?MenuId=296 | HTML table (Circular No., Date, Subject), each row linking a PDF | Station openings, station details and inter-station distances, terminals, services, rebates | 2019 to 2026; 149 circular numbers counted in the page text, 151 file links; latest 19/2026 dated 29.10.2026 | "Last Updated On:29/10/2026" | Free, no login | Page text saved to `tools/scratch-ports-rail/dfc_296_full.txt`, links to `dfc_296_links.txt`; three circulars downloaded |
| Commercial Circular 13/2026, station details New Saphale to New JNPT [1677KB] | https://dfccil.com/images/uploads/img/BD-Circlar-No.-13-of-2026-Reg.-Station-distance-between-SHAN-to-JNPN-dection_26MO.pdf | Scanned PDF, 4 pages, no text layer, 1,717,322 bytes | Annexure A: station name, alphabetical code, numeric code, district and state. Annexure B (page 4): inter-station distances | Dated 11.06.2026 | Not applicable | Free, no login | Downloaded; pages 1-3 rendered and read by eye. Page 4 (Annexure B) not viewed |
| ToT Policy - Circular No.01/2024 [412KB] | https://dfccil.com/images/uploads/img/Business-Development-Circular-no-01-of-2024_CPAL_QBUV.pdf | Scanned PDF, 4 pages, 421,956 bytes | Trucks-on-Train service rules, New Rewari - New Palanpur | Dated 24.01.2024 | Not applicable | Free, no login | Downloaded; page 1 rendered and read by eye, later pages only through noisy OCR text |
| NMGHS Policy - Circular no.10/2024 [237KB] | https://dfccil.com/images/uploads/img/BD-Circular-no.-10-of-2024-REJN-SAUN-Small-Cargo_20240409_0001_PBQJ_8FOA.pdf | Scanned PDF, 2 pages, 243,576 bytes | Small-cargo (parcel van) service rules, New Rewari - New Sanand North | Dated 09.04.2024 | Not applicable | Free, no login | Downloaded; read only through noisy OCR text, not checked against the image |
| Map View picture | https://dfccil.com/images/uploads/img/MapDFC_NIZC.png | PNG, 15001 x 14093 pixels, 8-bit RGBA; server said content-length 26380976 | Whole network, as a picture | Page says "Last Updated On:06/03/2023" | None stated | Free, no login | PNG header read from the first 3,110,215 bytes; NOT kept (see Not checked) |
| Annual Reports | https://dfccil.com/Home/DynemicPages?MenuId=140 | 19 PDFs plus one speech | Company-wide | 2006-2007 to 2024-2025 | Annual; page "Last Updated On:08/12/2025" | Free, no login | List read; none downloaded. Sizes as listed: 2024-2025 [56561KB] (over the 30 MB limit) https://dfccil.com/images/uploads/img/DFCCIL-Annual-Report-2024-25-19112025_LR6E.pdf ; 2023-2024 [9414KB] https://dfccil.com/images/uploads/img/DFCCIL-Annual-Report-2024_Final_3M0F.pdf ; 2022-2023 [3564KB] https://dfccil.com/images/uploads/img/DFCCIL_Annual-Report-2022-23_UTEY.pdf |
| Freight policy files | https://dfccil.com/Home/DynemicPages?MenuId=230 | PDFs | Policy text | 2022 to 18.02.2026 | "Last Updated On:18/02/2026" | Free, no login | List read; only the two circulars above downloaded |

### What is inside

**Corridor pages (what the page says).**
- Eastern DFC page: "The Eastern Dedicated Freight Corridor with a route length of 1873km consists of two distinct segments: an electrified double-track segment of 1426km between Dankuni in West Bengal & Khurja in Uttar Pradesh & an electrified single-track segment of 447 km between Ludhiana (Dhandarikalan) - Khurja - Dadri in the state of Punjab, Haryana and Uttar Pradesh." It lists towns bypassed by detours ("Mughalsarai, Allahabad, Kanpur, Etawah, Ferozabad, Tundla, Barhan, Hathras, Aligarh, Hapur, Meerut, Saharanpur, Ambala, Rajpura, Sirhind, Doraha and Sanehwal") and junction arrangements ("Dankuni, Andal, Gomoh, Sonnagar, Ganjkhwaja, Mughalsarai, Jeonathpur, Naini/Cheoki, Prempur, Bhaupur, Tundla, Daudkhan, Khurja, Kalanaur, Rajpura, Sirhind and Dhandarikalan"). One file: "Eastern Corridor Land Acquisition [47KB]" https://dfccil.com/images/uploads/img/EDFC-Summery_5YAZ.pdf (not downloaded). No station table on the page.
- Western DFC page: "The Western Dedicated Freight Corridor covers a distance of 1504 km of double line electric (2 X 25 KV) track from JNPT to Dadri via Vadodara-Ahmedabad-Palanpur-Phulera-Rewari. Alignment has been generally kept parallel to existing lines except provision of detour at Diva, Surat, Ankleshwar, Bharuch, Vadodara, Anand, Ahmedabad, Palanpur, Phulera and Rewari." One file: "Western Corridor Land Acquisition [94KB]" https://dfccil.com/images/uploads/img/LA-for-website-May,-2021_DGPA.pdf (not downloaded). No station table on the page.
- The two pages are dated 2022 and describe the plan. The Milestones page (updated 30/07/2026) gives different lengths: "the completion of the entire 1,337 km EDFC" (Oct 2023 entry) and, for March 2026, "trial runs of freight trains on the JNPT-New Saphale (Vaitarna) section on 31stMarch 2026, marking the completion of the entire WDFC". The pages do not reconcile 1873 km with 1,337 km; The difference is 536 km (my arithmetic). I did not find an explanation; the site has a "Sonnagar - Dankuni" page (MenuId=324) that may give one, but it did not open (see Did not open). Any link between the two facts is a guess, not verified.

**Station sequence, Eastern corridor - copied from `dfccil/line-diagram-edfc.pdf`.** Title printed on the drawing: "LINE DIAGRAM OF NEW SON NAGAR- NEW BORAKI & NEW KHURJA-NEW CHAWAPAIL SECTION OF EASTERN DEDICATED FREIGHT CORRIDOR RAILWAY". Station labels have the form "(KNNN) NEW KHANNA CS" with "(DFC-1229.086 KM, IR- 338.198 KM)" under them; "JS" and "CS" are printed after each name and are not expanded anywhere I read. Method: `pdftotext -layout`, then a script (`tools/scratch-ports-rail/parse_line_diagram.py`) paired each "(DFC- x KM" text with the nearest "NEW ..." label; 63 chainages were found and 62 paired. The order was cross-checked against the left-to-right position of the labels (`bbox_seq2.py`), which gave the same sequence. Rows sorted by DFC km:

| DFC km as printed | Station as printed | Code | IR km as printed |
|---|---|---|---|
| 14.500 | NEW KARWANDIYA CS | KWDN | 564.978 |
| 44.354 | NEW KUDRA CS | KTQN | 596.380 |
| 75.750 | NEW DURGAUTI CS | DGON | 625.260 |
| 112.780 | NEW GANJKHWAJA JS | GAQN | not captured |
| 123.232 | NEW PT. DD UPADHYAY JS | DDUN | not captured |
| 139.400 | NEW AHRAURA RD JS | ARWN | 687.136 |
| 162.500 | NEW DAGMAGPUR JS | DAPN | 710.120 |
| 192.700 | NEW MIRZAPUR CS | MZPN | not captured |
| 234.900 | NEW UNCHDIH CS | UNDN | 776.850 |
| 268.868 | NEW KARCHANA JS | KCNN | not captured |
| 295.772 | NEW MANAURI CS | MREN | 840.481 |
| 333.608 | NEW SHUJATPUR JS | SJTN | not captured |
| 378.310 | NEW RASULABAD CS | RUBN | 920.00 |
| 422.666 | NEW MALWAN CS | MWHN | 961.00 |
| 460.536 | NEW KANPUR JS | CNBN | 999.00 |
| 485.910 | NEW BHIMSEN JS | BZMN | not captured |
| 518.085 | NEW BHAUPUR JS | BPUN | 1047.500 |
| 558.275 | NEW KANCHAUSI CS | KNSD | 1087.688 |
| 584.887 | NEW ACHALDA CS | ULDN | 1114.300 |
| 618.253 | NEW EKDIL CS | EKLN | 1145.468 |
| 664.422 | NEW BHADAN JS | BDNN | 1190.150 |
| 696.372 | NEW MAKHANPUR CS | MNRN | 1222.100 |
| 726.035 | NEW TUNDLA JS | TDLN | not captured |
| 768.685 | NEW HATHRAS CS | NHRS | 1288.400 |
| 797.858 | NEW DAUDKHAN JS | DAQN | 1316.600 |
| 849.144 | NEW KHURJA JS | KRJN | not captured |
| 860.131 | NEW KHURJA CITY CS | KJYN | 04.62 |
| 871.821 | NEW MAMAN CS | MOMN | 16.47 |
| 881.771 | NEW BULAND SHAHAR CS | BSCD | 26.62 |
| 893.226 | NEW CHAPRAWAT CS | CHWN | 38.25 |
| 903.446 | NEW GULAOTHI CS | GLHN | 47.85 |
| 915.370 | NEW HAPUR CS | HPUN | not captured |
| 924.799 | NEW PILKHUA CS | PKWN | not captured |
| 936.070 | NEW MOHIUDDINPUR CS | MUZN | not captured |
| 944.570 | NEW PARTAPUR CS | PRTD | not captured |
| 956.240 | NEW MEERUT CANTT CS | MUTD | not captured |
| 965.730 | NEW DAURALA CS | DRLN | not captured |
| 974.373 | NEW SAKHOTI CS | SKFN | 88.45 |
| 983.071 | NEW KHATAULI JS | KATN | 97.25 |
| 993.181 | NEW MANSURPUR CS | MSPN | 107.25 |
| 1002.901 | NEW JARAUDA NARA CS | JDWN | not captured |
| 1012.941 | NEW MUZAFFAR NAGAR CS | MOZN | not captured |
| 1020.766 | NEW ROHAN KALAN CS | RNAN | not captured |
| 1031.115 | NEW DEOBAND CS | DBDN | not captured |
| 1043.802 | NEW TALHERI BUZURG CS | THJN | 155.35 |
| 1058.092 | NEW TAPRI CS | TPZN | 169.41 |
| 1072.489 | NEW SAHARANPUR CS | SREN | 184.110 |
| 1079.395 | NEW PILKHANI JS | PKYN | 190.959 |
| 1094.388 | NEW KALANOUR JS | KNZN | 204.675 |
| 1105.133 | name not paired by my script; by position on the drawing it is NEW JAGADHARI W/S CS (inference) | JUDN (inference) | 217.484 |
| 1112.713 | NEW DARAZPUR CS | DZPN | 224.140 |
| 1123.333 | NEW BARARA CS | RAAN | 234.773 |
| 1135.193 | NEW KESARI CS | KESN | 246.607 |
| 1144.363 | NEW DUKHERI CS | DOKN | 255.788 |
| 1156.856 | NEW AMBALA CITY CS | UBCD | 267.444 |
| 1170.435 | NEW SHAMBHU JS | SMUN | 281.027 |
| 1188.575 | NEW SARAI BANJARA JS | SBJN | 299.085 |
| 1202.015 | NEW SIRHIND JS | NSIR | 315.111 |
| 1213.186 | NEW MANDI GOVINDGARH CS | GVGN | 324.770 |
| 1229.086 | NEW KHANNA CS | KNNN | 338.198 |
| 1237.576 | NEW CHAWAPAIL JS | CHAN | 346.697 |

Notes on the Eastern list:
- At the Son Nagar end the drawing prints, in this order: "SON NAGAR (549.00 KM) NEW SON NAGAR LINK JS (SEBL)", "(SEBN) NEW SON NAGAR JS (DFC: 0.160 KM, IR- 549.840 KM)", "(DFC: -6.030 KM, IR- 405.675 KM F. GOMOH)", "NEW CHIRAILAPATHU JS (CPBN)", "CHIRAILAPATHU (543.00 KM) TO HOWRAH". My reading (inference): New Son Nagar is km 0.160 and New Chirailapathu is km -6.030; the script did not pair these, so they are not in the table.
- Labels with no code or chainage captured: "NEW BARHAN JS (PROP.)" and "NEW JEONATHPUR JS".
- Khurja - Dadri branch (my reading of the drawing; these two rows sort into the middle of the list by number but sit on the branch):

| DFC km as printed | Station as printed | Code | IR km as printed |
|---|---|---|---|
| 893.822 | NEW BORAKI JS | BRKN | 1408.905 |
| 1457.462 | NEW DADRI JS | DERN | not captured |

- The drawing ends at NEW CHAWAPAIL JS (CHAN), DFC 1237.576 km. Beyond it only IR stations are printed: "CHAWA PAIL (343.90 KM)", "DORAHA (353.31 KM)", "SANEHWAL (360.54 KM)", "DHANDARI KALAN", "LUDHIANA (375.65 KM)". No "NEW SAHNEWAL" label is in the text layer, although the Milestones page speaks of "New Sahnewal (Ludhiana)".
- The words Dankuni, Andal and Gomoh (as stations) are not in the drawing. No station list for Sonnagar - Dankuni was found.

**Station sequence, Western corridor - copied from `dfccil/line-diagram-wdfc.pdf`.** Title printed: "LINE DIAGRAM OF NEW DADRI- NEW JNPT SECTION OF WESTERN DEDICATED FREIGHT CORRIDOR RAILWAY". Labels are rotated, so the order below is the left-to-right position of each label on the drawing and each chainage is the "(DFC-..." text nearest to it (`tools/scratch-ports-rail/bbox_km.py`); 52 station labels, 51 chainage texts.

| Order on drawing (left to right) | Station as printed | Code | DFC km as printed | Chainage text as printed next to it |
|---|---|---|---|---|
| 1 | NEW BORAKI JS | BRKN | 893.822 | (DFC-893.822 (EDFC), IR-220.55) |
| 2 | NEW DADRI JS | DERN | 1457.462 | (DFC - 1457.462) IMSD |
| 3 | NEW FARIDABAD CS | FDBN | 1442.123 | (DFC-1442.123) |
| 4 | NEW PRITHALA JS | PRLN | 1411.173 | (DFC - 1411.173 KM) |
| 5 | NEW TAURU CS | TAUN | 1376.974 | (DFC- 1376.974) |
| 6 | NEW DHARUHEDA CS | DRHN | 1346.384 | (DFC- 1346.384) |
| 7 | NEW REWARI JS | REJN | 1331.695 | (DFC -1331.695) |
| 8 | NEW ATELI JS | AELN | 1304.230 | (DFC-1304.230, IR-32.36) IMSD |
| 9 | NEW DABLA CS | DBLN | 1264.367 | (DFC-1264.367, IR-72.39) IMSD CORPORATION (GCT SCH-2) |
| 10 | NEW BHAGEGA CS | BAGN | 1229.587 | (DFC-1229.587, IR-107.12) IMSD |
| 11 | NEW SHRI MADHOPUR CS | SMPN | 1192.637 | (DFC-1192.637, IR-144.00) |
| 12 | NEW MALIKPUR JS | PMPN | 1163.828 | (DFC-1163.828, IR-173.10) |
| 13 | NEW PHULERA JS | FLN | 1115.905 | (DFC-1115.905, IR-220.55) |
| 14 | NEW SAKHUN CS | SKNN | 1096.320 | (DFC-1096.320, IR-239.70) IMSD SOLUTIONS PVT. LTD. |
| 15 | NEW KISHANGARH JS | KSGN | 1062.697 | (DFC-1062.697, IR-274.00.) |
| 16 | NEW MADAR JS | none printed (PROP.) | 1047.758 | (DFC-1047.758) |
| 17 | NEW SARADHANA CS | SDHN | 1034.945 | (DFC- 1034.945, IR-304.80) |
| 18 | NEW BANGURGRAM JS | BGMN | 998.804 | (DFC-998.804, IR-340.85) IMSD |
| 19 | NEW HARIPUR CS | HPRN | 957.823 | (DFC-957.823, IR-382.25) IMSD |
| 20 | NEW CHANDAWAL CS | CNLN | 938.897 | (DFC-938.897, IR-401.45) IMSD |
| 21 | NEW MARWAR JS | MJND | 903.146 | (DFC-903.146, IR-436.95) RCRV |
| 22 | NEW JAWALI CS | JALN | 867.438 | (DFC-867.438, IR-472.75) IMSD |
| 23 | NEW BIROLIYA CS | BRLN | 833.727 | (DFC-833.727, IR-506.35) IMSD |
| 24 | NEW KESHAVGANJ CS | KVJN | 793.517 | (DFC-793.517, IR-546.55) |
| 25 | NEW BANAS CS | BNSN | 774.783 | (DFC-774.783, IR-565.06) IMSD |
| 26 | NEW SWARUPGANJ CS | SRPD | 763.973 | (DFC-763.973, IR-575.75) IMSD |
| 27 | NEW SHRI AMIRGARH CS | SIMN | 724.375 | (DFC-724.375, IR-615.55) IMSD |
| 28 | NEW PALANPUR JS | PNUN | 695.616 | (DFC- 695.616, IR-645.60) |
| 29 | NEW CHADOTAR JS | CDQN | 14.642 | (DFC-14.642, IR- 8.723) |
| 30 | NEW UMARDASI CS | UMND | 676.375 | (DFC-676.375, IR- 664.90) |
| 31 | NEW MOTIDAU JS | BHUN | 632.768 | (DFC-632.768, IR- 708.00) IMSD |
| 32 | NEW GHUMASAN CS | GUSN | 592.892 | (DFC-592.892) MG |
| 33 | NEW SANAND-NORTH JS | SAUN | 561.751 | (DFC-561.751) |
| 34 | NEW SANAND-SOUTH JS | SAUS | 552.003 | (DFC-552.003) |
| 35 | NEW TIMBA CS | TBAN | 528.324 | (DFC-528.324) |
| 36 | NEW CHANGA CS | CGYN | 486.468 | (DFC-486.468) |
| 37 | NEW VASAD CS | VDAN | 458.096 | (DFC- 458.096) |
| 38 | NEW MAKARPURA JS | MPRN | 422.766 | (DFC- 422.766) |
| 39 | NEW VAREDIYA CS | VREN | 385.273 | (DFC- 385.273) |
| 40 | NEW SANJALI JS | SNJN | 355.912 | (DFC- 355.912) |
| 41 | NEW ANKLESHWAR CS | AKVN | 355.912 (same token also paired to NEW SANJALI; one of the two is wrong, see note) | (DFC- 355.912) |
| 42 | NEW GOTHANGAM JS | GTXN | 319.069 | (DFC- 319.069) |
| 43 | NEW UDHNA JS | UDNN | 301.405 | (DFC-301.405 ) |
| 44 | NEW BHESTAN JS | BHEN | 291.028 | (DFC-291.028) |
| 45 | NEW ANCHELI CS | ACLN | 260.445 | (DFC-260.445, IR- 224.79 WR) |
| 46 | NEW PARDI CS | PADN | 222.736 | (DFC-222.736 IR- 185.90 WR) |
| 47 | NEW UMBERGAON ROAD JS | UBRN | 182.215 | (DFC- 182.215, IR- 147.06) |
| 48 | NEW PALGHAR CS | PLGN | 141.63 | (DFC- 141.63, IR- 109.49) IMSD |
| 49 | NEW SAPHALE JS | SAHN | 107.072 | (DFC-107.072, IR- 74.39) |
| 50 | NEW KHARBAO JS | KHBN | 67.40 | (DFC- 67.40, IR- 70.48) |
| 51 | NEW NILJE JS | NILN | 38.311 | (DFC- 38.311, IR- 53.94) |
| 52 | NEW JNPT JS | JNPN | 0.00 | (DFC- 0.00, IR-92.36 ) |

Notes on the Western list:
- Row 1 (NEW BORAKI) carries the Eastern corridor number, printed "(DFC-893.822 (EDFC), IR-220.55)".
- NEW CHADOTAR JS shows "(DFC-14.642, IR- 8.723)", which breaks the falling sequence; the drawing also prints "NEW PALANPUR - NEW CHADOTAR" as a section name (inference: it is on a short link line with its own numbering).
- "(DFC- 355.912)" is printed between the NEW SANJALI and NEW ANKLESHWAR labels and my script paired it to both. Only one chainage text exists there, so the km of one of these two stations was not captured.
- "NEW MADAR JS (PROP.)" has no station code printed.
- Spellings differ between sources: the drawing has "NEW KHARBAO", "NEW NILJE", "NEW JNPT"; Circular 13/2026 has "New Kharbav", "New Nilaje", "New Jawaharlal Nehru Port Trust"; the subject of Circular 19/2026 has "New Khabav".
- The drawing also prints "(CH: 1461.400-1335.200= 126.2 KM)" near the Dadri - Rewari section.

**Circular 13/2026 (11.06.2026), Annexure 'A', read from the page image** - "DFC Stations New Saphale (SAHN)- New Jawaharlal Nehru Port Trust (JNPN) section over Western DFC (WDFC) Division on DFCR". Columns: S. No. | DFCR Divn. | Divn. Code | CGM Off. | Name of DFCC Station | Station Code | Numeric Code | District, State. Rows: 1 Western DFC, WDFC, Mumbai, New Saphale, SAHN, 17227045, Palghar, Maharashtra; 2 New Kharbav, KHBN, 17227046, Thane, Maharashtra; 3 New Nilaje, code read as "NIJN" at low resolution (the line diagram prints NILN; not resolved), 17227047, Thane, Maharashtra; 4 New Jawaharlal Nehru Port Trust, JNPN, 17227048, Raigad, Maharashtra. Body text: "administrative approval for opening of three (03) new DFC stations ... for public carriage of Goods Traffic"; codes "have been assigned by Indian Railway Conference Association (IRCA)"; "Inter Station Distances ... is attached as Annexure - 'B'".

**Other circulars that carry station details and inter-station distances** (date and subject copied from the list; files not downloaded): 15.07.2025 New Umbergaon Road (UBRN) - New Saphale (SAHN) over WDFC "including IR connectivity with New Saphale, New Malikpur and New Kishangarh stations"; 09.10.2023 New Sanand South (SAUS) - New Makarpura (MPRN) over WDFC; 09.10.2023 New Pilkhani (PKYN) - New Chawapail (CHAN) over EDFC; 24.05.2023 New Khurja (KRJN) - New Saharanpur (SREN) over EDFC; 10.05.2023 New Boraki (BRKN); 10.05.2023 New Bhandu (BHUN) - New Sanand North (SAUN) over WDFC; 29.03.2023 New Rewari (REJN) - New Dharuhera (DHRN) - New Dadri (DERN) - New Boraki (BRKN) over WDFC; 06.02.2023 New Deen Dayal Upadhyay Jn. (DDUN) to New Chiraila Pauthu (CPBN) and New Son Nagar Link (SEBL) to New Son Nagar Jn. (SEBN) over EDFC; 15.11.2022 New Bhimsen to New Kanpur and New Shujatpur to New Pt. Deen Dayal Upadhyay Jn. on EDFC; 10.08.2022 New Palanpur to New Mahesana Jn. & New Chadotar Jn. on WDFC; 12.06.2022 New Kanpur to New Shujatpur on EDFC; 05.03.2021 New Bhaupur to New Khurja on EDFC; 17.12.2020 New Saradhana to New Palanpur on WDFC; 30.09.2020 Madar to New Kishangarh; 10.08.2020 New Rewari to New Kishangarh; 03.02.2020 "Calculation of chargeable Inter Station Distance, and Through Distance (in case of sidings)". Together these look like the official distance tables for freight charging (inference from the subjects).

**Map View.** The page says "Project Status Summary Map View - Last Updated On:06/03/2023" and holds one image, https://dfccil.com/images/uploads/img/MapDFC_NIZC.png (server reply: 200, image/png, content-length 26380976; header says 15001 x 14093 pixels). There is no interactive map, no layer control and no KML / shapefile / GeoJSON link on the page. It can be downloaded only as that picture. The companion "Tabular View" page is empty (see Did not open).

**Dashboard.** The home-page link "DFCCIL Dashboard" goes to https://dfcprog.dfccil.com/Account/Login1. Visible text: "Dedicated Freight Corridor Corporation of India Limited / Ministry of Railways, Government of India / LOG IN" and a captcha string. Form fields: UserId, Password, CaptchaText, submit. Nothing is shown without signing in; I stopped there. What is behind it is not stated on the page (the host name "dfcprog" suggests project progress - inference).

**Statistics: "Operations at a glance"** (`dfccil/operations-at-a-glance-oct-2026.pdf`, each page marked "Data updated till Oct 2026"). Three pages of bar charts; values read by eye from a 60-dpi rendering (`tools/scratch-ports-rail/ops-all.png`), so the smallest 2020-21 labels may be misread:

| Measure | Series | 2020-21 | 2021-22 | 2022-23 | 2023-24 | 2024-25 | 2025-26 | 2026-27 |
|---|---|---|---|---|---|---|---|---|
| "Average number of trains" per day | EDFC | 16 | 28 | 98 | 149 | 197 | 214 | 234 |
| | WDFC | 6 | 36 | 72 | 92 | 159 | 191 | 210 |
| | Overall | 22 | 64 | 170 | 241 | 356 | 406 | 444 |
| "Average GTKMs ... (in million per day)" | EDFC | 13 | 26 | 72 | 220 | 356 | 357 | 384 |
| | WDFC | 4 (unclear) | 29 | 62 | 106 | 170 | 202 | 229 |
| | Overall | 16 | 55 | 134 | 326 | 526 | 558 | 613 |
| "Average NTKM ... (in million per day)" | EDFC | 5 (unclear) | 12 | 38 | 126 | 208 | 198 | 212 |
| | WDFC | 2 (unclear) | 10 | 23 | 58 | 100 | 108 | 123 |
| | Overall | 7 | 22 | 61 | 182 | 307 | 306 | 335 |

Page captions: "Year-on-year growth of average number of trains per day running in DFC network", "... average GTKM per day transported in DFC network", "... average NTKM per day transported in DFC network". The charts also print a percentage change over the previous year above each bar. GTKM and NTKM are not expanded in the file. There is no breakdown by commodity, wagon type, origin-destination, station or month, and no tonnage. No other statistics page was found on the site.

**Operations page, other files listed** (not downloaded): DFCR G&SR (English) [6694KB], (Hindi) [5419KB]; G&SR Correction slips [64982KB] (over the 30 MB limit); Operating Manual (English) [3416KB] https://dfccil.com/images/uploads/img/Operating-Manual-in-English_updated_W08A.pdf ; Operating Manual (Hindi) [4979KB]; Correction Slip [842KB]; Accident Manual (English) and (Hindi) [27397KB]; Block working Manual (Hindi) and (English) [1612KB]; Operating instructions [6532KB] https://dfccil.com/images/uploads/img/Operating-Instructions-2024-26_8HHZ.pdf .

**Milestones page** (dated entries, newest first; samples): "October 2025 The Vaitarna-Kharbao section of WDFC (30 km) successfully commissioned."; "July 2025 India's first GCT developed under "Schedule-1" (on private land) at New Ankleshwar commissioned."; "Feb 2026 The Union Budget 2026-27 marks the next phase of the Dedicated Freight Corridor with the announcement of the East-West Dedicated Freight Corridor (EWDFC), connecting Dankuni (West Bengal) and Surat (Gujarat)."; "Dec 2021 Public Private Partnership Appraisal Committee (PPPAC) has given approval for ... Sonnagar-Gomoh section on hybrid DBFOT model."; "Aug 2021 Trucks on Trains (ToT) service has started from New Rewari (Haryana) of WDFC." First 6,000 of 8,059 characters in `tools/scratch-ports-rail/dfc_74.txt`; entries older than Dec 2020 were not read.

**Freight Policy page** (list only): "GCT POLICY" - 18.02.2026 "Policy to promote Rail Based logistics through development of 'Gati Shakti Cargo Terminals (GCT)' and 'Cargo Related Facilities (CRF)'" [18833KB]; 08.01.2026 Revised Master Circular GCT 2026 [14445KB] https://dfccil.com/images/uploads/img/GCT-Master-Circular-2026_JDJJ.pdf ; amendments 1-3 to GCT 2022; Master Circular GCT 2022 [14347KB]. "ToT and NMGHS Policies" - the two circulars in the Datasets table. "Old Terminals Policies" - Private Siding, Private Freight Terminal, Port Rail Terminal Connectivity Policy https://dfccil.com/upload/DFC-PORT_RAIL_TERMINAL_CONNECTIVITY_POLICY.pdf [382KB].

**Business Development Activities page** (list only, "Last Updated On:04/11/2026"): Expressions of Interest for leasing a Parcel Cargo Express Train (PCET) to a private operator (closing 31.07.2026); a Gati Shakti Cargo Terminal on railway land between New Dadri and New Boraki [137KB]; 'Cargo Related Facilities (CRF)' on DFCCIL land; "utilization of the proposed Joint Parcel Product - Rapid Cargo Service (JPP-RCS) on the Western Dedicated Freight Corridor (WDFC) between New Rewari and New Ancheli (near Surat)" [8295KB] (closing 31.03.2026); Bulk Cement Handling Terminals [2757KB]; lists of empanelled consultants. Links in `tools/scratch-ports-rail/dfc_284_links.txt`. None downloaded.

### Cold-chain content

- **Refrigerated / perishable / milk: nothing found.** Words searched (case-insensitive): milk, perish, reefer, refriger, cold, fruit, vegetable, dairy, fish, pharma, food, kisan. Zero hits in the full Commercial Circulars list (all 149 subjects, 2019-2026). The Business Development page has hits only for "parcel" (the PCET and JPP-RCS items below). A longer list (reefer, refriger, perish, cold, fruit, vegetable, potato, onion, dairy, milk, amul, meat, fish, pharma, vaccine, temperature, frozen, truck, ro-ro, kisan, food) has zero hits in the text layer of both line diagrams, in the home-page link list and in the saved text of the Freight Policy, Operations, Eastern DFC and Western DFC pages; one hit in the Milestones text (the Trucks on Trains entry). **Gap:** for the "Media Post" page (MenuId=375) my page-dump script kept only the first 6,000 of 61,532 characters; those have zero hits, and the other nine-tenths were NOT searched because the shared browser was busy from 15:50 to 16:06. Social-media summaries are the likeliest place on this site for a mention of milk or perishables, so this page should be re-read before concluding there is none. The three chart pages contain only the captions quoted above.
- **Trucks on Train (ToT / Ro-Ro) - exists, documented.** Circular list entry: "24.01.2024 Trucks on Train (TOT/RO-RO) service between New Rewari and New Palanpur stations of DFCCIL." From page 1 of the downloaded circular (read from the page image): "DFCR Business Development Circular No. 01 of 2024 (DFCR/BD - 01 of 2024)", "DFCCIL is commencing TOT service between New Rewari and New Palanpur for all the customers on open indent basis w.e.f. 25 Jan 2024."; the service starts with 05 wagons from each direction and 10 indents are permitted per date per direction; registration is on TMS FOIS and indents go through e-RD; minimum one wagon and maximum five per indent; "The frequency of service will be daily from each direction"; freight is "per wagon per single trip as per Railway Board's Circular no. TCR/1078/2020/Ro-Ro/DFCCIL/3333602 dated 14.09.2023"; OCC-Ahmedabad is the customer helpdesk. From noisy OCR of later pages, NOT checked against the image: three hours free time; flammable / hazardous commodities not accepted; a fare for the escorting driver. The rate itself is not in this circular. Milestones page: "Aug 2021 Trucks on Trains (ToT) service has started from New Rewari (Haryana) of WDFC." Nothing seen says what the trucks carry; the word milk does not appear in what I read.
- **Small cargo in parcel vans (NMGHS).** Circular list: "13.10.2023 Intra DFC small cargo in NMGHS Cargo vans" and "09.04.2024 Intra DFC small cargo traffic in NMGHS Cargo Vans." From the downloaded 10/2024 circular, read only through noisy OCR (treat every detail as unverified): the existing small-cargo service between New Rewari and New Palanpur is extended to run between New Rewari and New Sanand North and the service from/to New Palanpur stops; booking is through the Parcel Management System under 'DFC Booking'; 100% advance freight; freight at the Indian Railways parcel rate for the stencilled carrying capacity of the NMGHS van; advance booking up to 90 days. NMGHS is not expanded in what I read. Nothing says the vans are insulated or refrigerated.
- **Stations opened for small cargo / parcel traffic** (circular subjects): New Rewari Jn. (REJN) and New Palanpur (PNUN) 24.04.2023; New Pt. Deen Dayal Upadhyaya Jn. (DDUN) 22.12.2023 and 01.02.2024; New Son Nagar Jn (SEBN) 01.02.2024; New Sanand North (SAUN) 02.02.2024; New Ancheli (ACLN) 20.09.2024; New Bhandu (BHUN) 14.01.2025; New Kalanour (KNZN) 11.08.2025 "Small Cargo (Parcel) Traffic"; New Dadri Jn. (DERN) 15.04.2026.
- **Fast parcel product.** Circular 16/2026 (06.08.2026): "Operation of Joint Parcel Product-Rapid Cargo Service (JPP-RCS) between New Dadri-New Motidau-New Ancheli stations" [1190KB] https://dfccil.com/images/uploads/img/20260806-DFCR-16-of-2026_1H2S.pdf (not downloaded). Together with the PCET and JPP-RCS Expressions of Interest above, this is the nearest thing to a time-sensitive freight service on the site; whether it takes perishables is not stated in the titles (not verified).
- **Containers.** Circular subjects mention container handling at New Rewari ("DFCCIL Gati Shakti Multi-Modal Cargo Terminal at New Rewari", 18.04.2023), New Mandi Govind Garh (Container Rail Terminal, 16.07.2024) and "CONCOR PFT at New Swarupganj" (20.09.2021); 18/2026 covers BLCS wagons at 25-tonne axle load over WDFC. No reefer-container wording seen.
- **Other.** Circular 07/2026 (24.04.2026): "Liberalised Automatic Freight Rebate Scheme for traffic loaded in traditional Empty Flow Direction (TEFD)" - a freight discount, commodity not stated in the title.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://dfccil.com/Home/DynemicPages?MenuId=327 | 1st try: `chrome-error://chromewebdata/`, 0 characters; opened on the 2nd try | 2 (15:12 and 15:19) |
| https://dfccil.com/Home/DynemicPages?MenuId=79 -> https://dfccil.com/Home/ProgressStatusImage | Loads, but the document is empty (`<html><head></head><body></body></html>`, title blank) | 2 (about 15:20 and 15:47) |
| https://dfcprog.dfccil.com/Account/Login1 | Opens, but is a login form with UserId, Password and a captcha; nothing behind it was read | 1 |
| https://dfccil.com/Home/DynemicPages?MenuId=324 (menu "Sonnagar - Dankuni") | The browser tool itself answered "[browse] Command timed out after 30s (server still alive — busy, not restarting). Retry, or raise load." on the open and on the read. This is the shared browser being busy, not an error from the site | 2 (15:50-15:53 and 15:57-16:00) |
| https://dfccil.com/Home/DynemicPages?MenuId=325 (menu "New Corridor") | Same browser-tool timeout message | 1 (15:53-15:56) |
| https://dfccil.com/Home/DynemicPages?MenuId=375 (second visit, to search the whole Media Post page) | Same browser-tool timeout message on four probes (16:00, 16:01, 16:02, 16:03) and on one more full try (16:04-16:06); gave up | 5 |

### Not checked

- The Map View PNG was not kept. I fetched the first 3,110,215 of 26,380,976 bytes (enough to read the size from the header), then deleted the partial file because the link ran at about 20 KB/s. It is under the 30 MB limit and can be fetched later; note that it would decode to roughly 15001 x 14093 x 4 bytes in memory (my arithmetic: about 850 MB), so open it with care.
- Annexure B (inter-station distances) on page 4 of Circular 13/2026, and all other station-detail circulars.
- Circular 16/2026 (JPP-RCS), the Expression-of-Interest files, the GCT policy files, all Annual Reports, the two land-acquisition PDFs, the Salient Features image (https://dfccil.com/images/uploads/img/Chart-Alakh_9JI5.png), the Operating Manual and Operating Instructions.
- Pages not tried: Project Funding (MenuId=78), DFCCIL Overview (3), Field Units (70), Corporate Plan (310), SSOD (295), Safety (287), Annual Return (307), Environment (377), Stakeholders/Customers (358), Copyright Policy (151), Terms (155), Site Map (https://dfccil.com/Home/SiteMap). So the licence / reuse terms of the site were not read.
- Sub-domains linked from the home page and not opened: https://dfcportal.dfccil.com/ , https://dfchero.dfccil.com/ , http://dashboard.dfccil.com/letter , https://it.dfccil.com/SAPR/DfccilPayment , https://dfccil.com/Account/Login .
- The chainage of every station was copied by script from the drawings and spot-read, not checked row by row against a rendering of the drawing.

### Leads on other domains

- https://www.fois.indianrail.gov.in/RailSAHAY/index.jsp ("Freight Business Portal" on the DFCCIL home page)
- www.parcel.indianrail.gov.in (Parcel Management System named in the NMGHS circular, OCR-read)
- https://nad.ncog.gov.in/gatishakti/login
- https://govtoffice.ncog.gov.in/Railway_India ("Railway Portal")
- Three x.com posts linked from the Logistics page (not opened)

Browser tab for session `ports-rail` closed with `$B closetab` at 16:06 ("Closed tab").
