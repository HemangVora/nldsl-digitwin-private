# 07 - Cold-chain-specific Indian public data sources

Agent session: `coldchain`. Work started Fri 11 Dec 2026, 14:22 (machine clock, shown as CST).
Every statement below comes from a page opened or a file downloaded in this session unless it is
labelled "inference" or "not seen". The machine reaches the internet through a non-Indian exit.
Times are the machine clock. "Tries" means separate attempts at least a minute apart.

STATUS: finished 11 Dec 2026, about 16:00. Sources are numbered as in the assignment (1 AGMARKNET, 2 NCCD, 3a NHB, 3b MIDH, 4 WDRA, 5 CWC, 6 MoFPI, 7 APEDA, 8 IMD, 9 e-NAM, 10 Gujarat). Sections 4, 5, 8, 9, 10 follow section 7 in this file. The two summary lists are at the end.

How files were fetched: `tools/fetch.sh` first. Where its plain-download step was cut off by the 4-minute limit, the same plain download was resumed (`tools/scratch-coldchain/resume.sh`, certificate checking on). Where plain download failed on a certificate error (mofpi.gov.in), the file was fetched from inside the already-open page (`tools/scratch-coldchain/pagefetch.sh`). Tables shown on result pages were saved as TSV text by reading the page.

---

## 1. AGMARKNET (agriculture ministry market information system)

- Lead link: https://agmarknet.gov.in/      Checked: 11 Dec 2026 at 14:22, 14:35, 14:37 and 15:39
- Result: **did not open**. The server answered HTTP 403 every time over 77 minutes (page title "403", body text exactly "403 Forbidden"). No report, form or sample look-up could be reached, so nothing about AGMARKNET's own reports, commodities, history, formats or exports is verified from the site itself.
- Inference (not stated by the page): the block is by network location, because midh.gov.in (same ministry) answers with the identical 403 page and this machine leaves through a non-Indian exit.

### Pages opened
None on agmarknet.gov.in.

### What could be verified about AGMARKNET from elsewhere
| Where | What was seen | How verified |
|---|---|---|
| e-NAM page https://enam.gov.in/dashboard/agmarknet ("Agmarknet Price Dashboard") | A query form with State, District, APMC's, Commodity, From date, To date and a result grid with the columns: State / District / APMC's / e-NAM or Non e-NAM / Commodity / Commodity Arrivals / Commodity Variety / Price in Rs. (Min Price, Modal Price, Max Price) / Commodity Traded / Unit / Date. The State list never filled and no rows came back, because e-NAM's data calls returned HTTP 500 (see section 9). | Page opened 15:39; headers copied from the page |
| ULIP document `ULIP_AGMARKET_Integration_Document.pdf` (43 pages, version 1.0 dated 24/09/2026), downloaded by another agent of this team into `data-sources/downloads/ulip/` and read here with pdftotext. I did not open the ULIP site myself. | ULIP exposes one AGMARKET service, "AGMARKET/01", at `https://www.ulip.dpiit.gov.in/ulip/v1.0.0/AGMARKET/01` (POST, JSON body, bearer token). Inputs: `state` (required), `offset`, `limit`, `district`, `commodity`, `arrivalDate` (DD/MM/YYYY) - all optional except state. The sample response is titled "Variety-wise Daily Market Prices Data of Commodity", organisation "Directorate of Marketing and Inspection (DMI)", `updated_date` "2026-09-23T23:38:05Z" in the sample, and lists these fields: Arrival_Date, Commodity, Commodity_Code, District, Grade, Market, Max_Price, Min_Price, Modal_Price, State, Variety. | Text of the PDF. Not called: it needs a ULIP login token |

Inference from that field list: the ULIP AGMARKET service gives prices by market, commodity, variety and date; no arrival-quantity field is in the list shown in the document.

### Datasets
None verified on the site. See the table above for the ULIP route.

### Cold-chain content
Not checkable (site blocked).

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://agmarknet.gov.in/ | HTTP 403, body "403 Forbidden" | 3 (14:22, 14:35, 15:39) |
| https://www.agmarknet.gov.in/ | HTTP 403, body "403 Forbidden" | 1 (14:37) |
| https://agmarknet.gov.in/PriceAndArrivals/CommodityDailyStateWise.aspx | HTTP 403, body "403 Forbidden" | 1 (14:37) |
| https://agmarknet.gov.in/home | HTTP 403, body "403 Forbidden" | 1 (14:37) |
| http://agmarknet.gov.in/ (plain http) | browser timed out after 15 s and ended on a browser error page (no HTTP status) | 1 (14:35) |
| https://agmarknet.nic.in/ (older address suggested by a web search) | browser error page at once, no HTTP status | 1 (15:39) |
| https://agmarknet.dac.gov.in/ (older address suggested by a web search) | browser error page at once, no HTTP status | 1 (15:39) |

### Not checked
- Everything on the site: report types, commodity and market lists (whether Deesa or Modasa are listed), history depth, export formats, any API page.

### Leads on other domains (from a web search used only to find addresses; none opened)
- https://data.gov.in/resource/current-daily-price-various-commodities-various-markets-mandi
- https://www.india.gov.in/official-website-agmarknet
- https://pib.gov.in/PressReleasePage.aspx?PRID=2204750 (search snippet mentions an "Agmarknet Portal 2.0"; not opened, not verified)

---

## 2. National Centre for Cold-chain Development (NCCD)

- Lead link: https://nccd.gov.in/      Checked: 11 Dec 2026, 14:22 to 14:40
- Result: **opened in part**. The home page, site map, "General Reports" and "Annual Reports" pages opened (each took 30 to 90 s and the browser reported "Timeout 15000ms exceeded" before the page finished). Two pages rendered with an empty body. File downloads work but are very slow from here (about 14 to 15 KB per second).

### Pages opened
| URL | What is on it |
|---|---|
| https://nccd.gov.in/ | Home. Says NCCD "was established in 2011 as an autonomous body to promote integrated cold chain infrastructure for perishable agriculture and allied products". Menu: Home, About Us, Magazine, Gallery, Reports, Future Pathways, Recruitments, Contact Us, "Sheet Bharat Mission". Announcements list with 8 files (CII Awards 2026; "New revised guidelines 2026"; JIT Checklist forms dated 29/01/2026 and 12/09/2025; Cold Chronicle 7th & 8th edition 31/07/2025; Notice for Stakeholders 04/02/2025; NCCD Basic Data Sheet 04/02/2025; Engineering Guidelines & Minimum System Standards 2025). Footer: "Designed, Developed, and Maintained by Krishitantra". |
| https://nccd.gov.in/sitemap | Site map: About (structure, objectives, councils, technical committees, visitors), Magazine, Gallery, Reports (Annual Reports, General Reports, Members), Guidelines (NCCD new/old, MIDH new/old), Forms, JIT Checklist, Future Pathways, Contact. No "data", "directory", "dashboard", "statistics" or "API" entry is listed. |
| https://nccd.gov.in/reports/general | "General Reports": 7 PDF files (listed under Datasets). |
| https://nccd.gov.in/reports/annual | "Annual Reports": 2023-24 (36 pages), 2022-23 (33), 2020-21 (26), 2019-20 (26), 2018-19 (26), 2017-18 (24), 2016-17 (30), 2015-16 (28), 2014-15 (30), 2013-14 (30), 2012-13 (22), 2011-12 (14), each in English and Hindi. No 2021-22 and nothing after 2023-24 is listed. |

### Datasets
NCCD publishes documents, not datasets. No searchable directory of cold stores, no table download, no API was seen on any page opened.

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| All India Cold-chain Infrastructure Capacity (Assessment of Status & Gap), NABARD Consultancy Services for NCCD | https://nccd.gov.in/uploads/All_India_Cold_Chain_Infrastructure_2015_5da1279baa.pdf | PDF, 114 pages, 3,725,518 bytes | All India and state level | Study dated 2015 (PDF created 23 Aug 2015); cold-store table "As of March'14" | One-off study; none stated | Free download | Downloaded (plain download cut off at 4 minutes, finished with a resume), opened with pdfinfo and pdftotext |
| All India Cold Storage Capacity And Technology Baseline Study 2014 | https://nccd.gov.in/uploads/All_India_Cold_Storage_Capacity_And_Technology_Baseline_Study_2014_ea29729a10.pdf | PDF, "368 Pages" per the page; 11,629,750 bytes per the server | Not read | 2014 | One-off | Free download | Size checked only (one-byte range request). NOT downloaded - see "Not checked" |
| Energy Transition in Cold Chain Infrastructure | https://nccd.gov.in/uploads/ET_in_cold_chain_sector_in_India_v8_3bfe3b8148.pdf | PDF, "156 Pages"; 13,807,723 bytes per the server | Not read | Not read | - | Free download | Listing and size only |
| Post Harvest Losses of Agri Produces | https://nccd.gov.in/uploads/Post_Harvest_Lossess_of_Agri_Produces_2a90bc9096.pdf | PDF, "338 Pages" | Not read | Not read | - | Free download | Listing only |
| Agricultural Statistics at a Glance 2024-25 / 2023 | https://nccd.gov.in/uploads/Agricultural_Statisitcs_at_a_Glance_2024_25_11da3cd37d.pdf , https://nccd.gov.in/uploads/Agricultural_Statistics_at_a_Glance_2023_64c3ac54bf.pdf | PDF, "476 Pages" / "484 Pages" | Not read | - | - | Free download | Listing only (these are agriculture ministry publications re-hosted here) |
| Household Consumption Expenditure 2023-24 | https://nccd.gov.in/uploads/Household_Consumption_Expenditure2023_24_d9fcc28952.pdf | PDF, "225 Pages" | Not read | - | - | Free download | Listing only |
| NCCD Basic Data Sheet (January 2025) | https://nccd.gov.in/uploads/NCCD_Basic_Data_Sheet_03aa1d1869.pdf | PDF, 20 pages, 2,645,055 bytes | - | January 2025 | - | Free download | Downloaded and read. It is a set of BLANK application forms, not data (see below) |
| Engineering Guidelines & Minimum System Standards for Implementation in Cold Chain Components (Second Print 2025) | https://nccd.gov.in/uploads/ENGINEERING_GUIDELINES_AND_MINIMUM_SYSTEM_STANDARDS_FOR_IMPLEMENTATION_IN_COLD_CHAIN_COMPONENTS_Second_Print_2d4bc6727d.pdf ; also https://nccd.gov.in/uploads/NCCD_ENGINEERING_GUIDELINES_AND_MINIMUM_SYSTEM_STANDARDS_Second_Print_2025_c2493d42e7.pdf | PDF | Standards document | 2025 | - | Free download | Link seen; not downloaded |
| NCCD System Guidelines 2014-15 (old) | https://nccd.gov.in/uploads/NCCD_System_Guidelines_2014_15_a58017624f.pdf | PDF | Standards | 2014-15 | - | Free | Link seen only |
| MIDH Operational Guidelines 2025 / 2014 | https://nccd.gov.in/uploads/MIDH_Operational_Guidelines_2025_478eb946da.pdf , https://nccd.gov.in/uploads/MIDH_Operational_Guidelines_2014_50b0c724ae.pdf | PDF | Scheme rules | 2025, 2014 | - | Free | Link seen only |
| NCCD annual reports 2011-12 to 2023-24 | page https://nccd.gov.in/reports/annual | PDF | - | 2011-12 to 2023-24 (2021-22 not listed) | Yearly | Free | Page listing only; none downloaded |

### What is inside
**All_India_Cold_Chain_Infrastructure_2015.pdf** (downloads/nccd/). PDF title: "Assessment & Gap in Cold Chain Infrastructure (2015)".
- Executive summary table (text lines 800-807 of the extracted text), copied exactly:

  | Type of Infrastructure | Infrastructure Requirement (A) | Infrastructure Created (B) | All India Gap (A-B) |
  |---|---|---|---|
  | Pack-house | 70,080 nos. | 249 nos. | 69,831 nos. |
  | Cold Storage (Bulk) | 341,64,411 MT | 318,23,700 MT (bulk and hub together) | 32,76,962 MT |
  | Cold Storage (Hub) | 9,36,251 MT | (same cell) | (same cell) |
  | Reefer Vehicles | 61,826 nos. | 9,000 nos. | 52,826 nos. |
  | Ripening Chamber | 9,131 nos. | 812 nos. | 8,319 nos. |

  The report adds: "A baseline survey conducted by NHB (December 2014), estimates that a total of 5367 cold stores of size 26.85 million tons remain in operation."
- "Annexure VI: State-wise Cold Stores Created (As of March'14)", columns: S.No | State/UTs | Number of Cold Storages | Size in MT. Sample rows: `10 Gujarat 560 20,30,873`; `26 Punjab 606 20,04,778`; `31 Uttar Pradesh 2,176 1,36,33,039`; `33 West Bengal 502 59,01,925`; `Total 6,891 3,18,23,700.6`. Source line: "Task force on Cold-chain Projects - MoFPI (DMI, DAC & MoFPI)".
- "Annexure XIV: State-wise breakup of cold-chain infrastructure requirement", columns: State | Urban Population (2014-15) | % Share Population | Pack-house (No) | CS Bulk (MT) | CS Hub (MT) | Onion Storage (MT) | Ripening Chamber (MT). Gujarat row: `Gujarat 28523771 6.90 4835 2174886 64590 305066 6299`.
- Geography: state level only (no district table found by searching the text for "Gujarat": only these two hits).

**NCCD_Basic_Data_Sheet.pdf** (downloads/nccd/): title page "ALL ANNEXURES - BASIC DATASHEETS ... USE WHEN SUBMITTING COLD-CHAIN PROJECT PROPOSALS, JANUARY 2025". It is the blank form an applicant fills in (Form 1: identification of the applicant; then per-component sheets such as "FARMGATE PACKHOUSE / STANDALONE COLD ROOM" with fields Room size, Total capacity (MT), Room Temperature (deg C), Relative Humidity (%), Produce loading rate (kg/day), Pull Down Time (hr), insulation thickness, Refrigeration capacity (kW)). It lists the cold-storage unit types CS-1, CS-1-Onion, CS-2, CS-2-CA, CS-4, Ripening Chamber (CS-3), and temperature zones "< -18 C", "0-10 C", "10-20 C". Useful as a schema of what a cold-chain facility record looks like; it holds no facility data.

### Cold-chain content
The whole site is about cold chain. What was looked for: a directory or list of cold stores, capacity tables, data downloads, dashboards, an API. Found: studies and standards as PDFs only (above). Not seen anywhere on the pages opened: a facility directory, a map, a search form, CSV/XLS downloads, an API.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://nccd.gov.in/reports/members | Page loaded but showed only header and footer the first time (no member list, no links) and a completely empty body on the second load and on a re-read | 2 loads (14:27, 14:38) |
| https://nccd.gov.in/sheetbharatmission | Page state "complete" with an empty body (0 characters) | 1 |
| Browser download of any NCCD file | "Command timed out after 30s"; the plain download fallback worked | 2 files |

### Not checked
- "All India Cold Storage Capacity And Technology Baseline Study 2014" (11.6 MB, 368 pages): NOT downloaded (the line gave about 14 KB per second, roughly 13 minutes). Its contents are unknown to this report. It is the most likely place for district-level baseline capacity and should be fetched by whoever continues.
- Energy Transition report (13.8 MB), Post Harvest Losses report, annual reports, magazine, gallery, https://nccd.gov.in/bds-forms , https://nccd.gov.in/jit-checklist , https://nccd.gov.in/focus/demonstration-centre , https://nccd.gov.in/about : not opened.

### Leads on other domains
- none shown on the pages opened (footer credit only: Krishitantra).

---

## 3a. National Horticulture Board (NHB)

- Lead link: https://nhb.gov.in/      Checked: 11 Dec 2026, 14:40 to 15:09
- Result: **opened**. Slow (most pages 20 to 60 s; the browser prints "Timeout 15000ms exceeded" and the page then finishes). The site rewrites each address to an encrypted form (`...aspx?enc=...`). This is the richest cold-chain source found: it has a project-level list of subsidised cold stores with district, address and capacity.

### Pages opened
| URL | What is on it |
|---|---|
| https://nhb.gov.in/ | Home. Menus: About Us, General Info (annual reports 2008-09 to 2024-25, budget, beneficiary lists 2009-10 to 2025-26, guidelines), Schemes Guidelines, NHB Interactive (applications, "Progress / Achievements", "Area & Production Estimates ... Interactive Query based Module"), "Statistic & Market Info" (price and arrival reports, area production statistics), "Integrated Cold Chain Availability Platform (ICAP)", "Export Information (Source APEDA)". Notices include "Suspension of Receipt of New Application for Grant of Clearance under the Schemes of NHB". |
| https://nhb.gov.in/IcapMap/ICAPMap_rpt.aspx | "Integrated Cold Chain Availability Platform (ICAP)": map of India and summary tables (see below). First try at 14:41 ended on a browser error page; second try at 14:58 opened (HTTP 200). |
| https://nhb.gov.in/OnlineClient/rptMISCrops_midh.aspx | ICAP "detailed report" query form: Name of Agency (NHM/HMNEH, NHB, MOFPI, RKVY, APEDA, DMI, NCDC), Financial Year, Component Category (COLD / CA STORAGE, POST HARVEST INFRASTRUCTURE), State, Component, District; Search button. No captcha, no login. Note on page: "Please allow pop-up window in your browser to open detailed / sub-report for this website." |
| https://nhb.gov.in/OnlineClient/DetailReportforICAP.aspx?stateName=Gujarat&StateCode=24&District=All&DistrictName=All&CropCode=All&CropName=All&Category=CS&CategoryName=COLD / CA STORAGE&ReportCategory=1&ReportCategoryName=NHB&Year=All&fromDate=01/04/1990&toDate=31/03/2100 | ICAP project list: NHB-assisted cold / CA storages in Gujarat, 97 projects. Buttons "Print", "Export To Excel Sheet", "Close" (export not pressed). |
| same page with `Category=All&CategoryName=All&ReportCategory=2&ReportCategoryName=NHM/HMNEH` | ICAP project list: NHM/HMNEH-assisted cold chain projects in Gujarat (form said 256 projects; 256 component rows in the saved table). |
| https://nhb.gov.in/OnlineClient/SubsidyReleasedSummary_Rpt.aspx | "Subsidy Release Report" query form: Scheme (All Scheme, Scheme 1, Scheme 2), From Date, To Date (pre-filled 01/04/2026 to 11/12/2026), Search. State table, then "District Wise Report" per state. |
| https://nhb.gov.in/OnlineClient/MISDailyReport.aspx?&menu.Menu=11 | "Daily Price and Arrival One Crop market Report" query form: Category (FLOWERS, FRUITS, VEGETABLES, Karonda), 31 centres, Crop, Date. |
| https://nhb.gov.in/OnlineClient/MonthlyPriceAndArrivalReport.aspx?&menu.Menu=11 | Monthly price and arrival report form: Year (2000 to 2026), Month, 31 centres, Category, Crop, Variety. |
| https://nhb.gov.in/nbard_discloser.aspx?&menu.Menu=10128 | "Progress Report for Project through NABARD (List of some state under updation!)": 14 states listed (Andhra Pradesh, Chhatisgarh, Delhi, Himachal Pradesh, Haryana, Karnatka, Kerala, Maharashtra, Madhya Pradesh, Odisha, Tamilnadu, Uttar Pradesh, Uttrakhand, West Bengal). Gujarat is not in the list. State links not opened. |
| https://nhb.gov.in/PDFViwer.aspx?&menu.Menu=96&MainChildMenu_ID=1111 | "NHB Beneficiaries": yearly PDF list, 2009-10 to 2025-26. |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| ICAP project list (cold storage, CA storage, pre-cooling, ripening chamber, reefer vehicle, integrated cold chain) | Form: https://nhb.gov.in/OnlineClient/rptMISCrops_midh.aspx ; result page pattern as in the table above | HTML table; "Export To Excel Sheet" button on the result page | One row per assisted project: state, district, beneficiary name, project address (village/taluka), capacity in MT | NHB list for Gujarat: sanction years 2000-01 to 2018-19. NHM/HMNEH list for Gujarat: 2006-07 to 2014-15 | Not stated. Inference: not updated after 2018-19 (latest sanction year seen), since the separate subsidy report shows 12 newer Gujarat cold-store projects that are absent here | Free, query form, no captcha | Ran the form for Gujarat for two agencies; saved both tables as TSV |
| ICAP state summary (what the map page loads) | Page https://nhb.gov.in/IcapMap/ICAPMap_rpt.aspx ; the page itself posts to https://nhb.gov.in/Handlers/GeoIndiaHandler.ashx with `CommandName=GetTotalComponentsDataOnMap` (also `GetTotalComponentsData`, `GetTotalComponentsData1`) and `StateCode=All` | JSON (returned to the page's own script) | State x component: number of projects, capacity MT, subsidy | Page text: cold/CA storages "upto 2012-13 (5003 Nos.) is as per the Survey got conducted by NHB in the year 2013 from M/s Hansa Research Organisation. From 2013-14 onwards, Cold/CA Storages funded by respective agencies have been included." | Not stated | Free; undocumented handler, no key | Repeated the page's own three requests from inside the page and saved the JSON (98, and two more, record sets) |
| Subsidy Release Report, Scheme 2 = cold storage scheme | https://nhb.gov.in/OnlineClient/SubsidyReleasedSummary_Rpt.aspx | HTML table | State and district: number of projects, amount (Rs lakh), capacity (MT) for any date range | Ran 01/04/2024 to 11/12/2026; the form accepts dates up to today | Live (date range to today returns data) | Free, query form, no captcha | Ran it; copied rows |
| Yearly beneficiary lists | https://nhb.gov.in/pdf/beneficiary%20list%20YYYY-YY.pdf (2009-10 ... 2025-26, 17 files) | PDF | One row per project: state, name and address of project, project cost, amount released (Rs lakh). No capacity column | 2009-10 to 2025-26 | Yearly | Free download | Downloaded 2025-26 (18 pages, 669,266 bytes) and read it |
| Daily / monthly price and arrival reports (NHB market information service) | https://nhb.gov.in/OnlineClient/MonthlyPriceAndArrivalReport.aspx?&menu.Menu=11 and five sibling reports (daily bulletin, all-crop/all-market, weekly, monthly comparison, annual) | HTML table | 31 city centres (only Ahmedabad in Gujarat); per day: min, max, modal, retail price (Rs/quintal) and arrival (MT); potato split into "POTATO FRESH" and "POTATO STORE" | Year list 2000 to 2026, but data found only up to December 2022; every month tried from January 2023 on returned "Search Not Found !" | Not stated. Finding: stale since end of 2022 | Free, query form, no captcha | Ran the monthly form 15 times and the daily form 4 times |

### What is inside
**ICAP map page** (text copied from the page, 14:58):
- "Agency | No. of Project(s) | Capacity (In MT)": `NHB 6111 22739954.10`.
- "COLD CHAIN Components | No. of Project(s) | Capacity (In MT)": `COLD STORAGE 5431 21935346.30`; `CONVEYOR BELT 29 -`; `GRADING PACKING UNIT 388 -`; `PACK HOUSE 20 4024.13`; `PRE-COOLING 23 1024.10`; `REFER VAN 67 1751.84`; `RIPENING CHAMBER 119 43249.12`; `SPECIALIZED TRANSPORT VEHICLE 32 144.70`.
- Saved JSON (downloads/nhb/icap_GetTotalComponentsDataOnMap.json, 98 records, keys StateCode, StateName, StateReportCode, totalproject, TypeOfAgency, Component, Subsidy, AGENCYORDER, Capacity1, Capacity). Gujarat records: `COLD STORAGE totalproject 405, Capacity 1376216.66`; `GRADING PACKING UNIT 9`; `PRE-COOLING 2, 845.00`; `REFER VAN 1, 14.04`; `RIPENING CHAMBER 3, 111.56`. Only one agency value (NHB) appears in these three responses even though the heading says "State Wise/Agency Wise".

**ICAP detailed list, NHB, Gujarat, COLD / CA STORAGE** (downloads/nhb/icap_detail_gujarat_nhb_cold_storage.tsv; page heading "Integrated Cold Chain Availability Platform (ICAP) of GUJARAT for Year: 2010 - 2011 onwards as on date"; form summary "Gujarat 97 3760.41" = projects and Rs lakh sanctioned).
Columns: Sl. No. | Project Code | State | Year of Subsidy Sanctioned | District | Name of Beneficiary | Project Address | Total Project Cost (In Lakhs) | Total Amount Sanctioned (In Lakhs) | Supported By | Current Status of Project | Component Category | Component | No. of Unit(s) / Chamber(s) | Capacity | Unit of Capacity.
Sample rows copied exactly:
- `7 | AHM-CS-7 | Gujarat | 2000-01 | Banas Kantha | M/s. Nataraj CS | Tal. Deesa, | 0.00 | 24.55 | Through NABARD | Completed | COLD / CA STORAGE | COLD STORAGE | 0 | 2455.00 | MT`
- `90 | 24AGJ0CS000003 | Gujarat | 2013-14 | Sabar Kantha | Balram FreshTech Private Limited. | Village- Borvai (Vadagam), Taluka- Dhansura, Distt.- Sabarkantha (Gujarat) | 1149.00 | 209.16 | NHB | Completed | COLD / CA STORAGE | CA STORAGE | 8 | 1571.60 | MT`
- `95 | 24AGJ0CS000009 | Gujarat | 2016-17 | Aravalli | Aastha Hightech Storage LLP | Village- Ramos, Taluka- Dhansura, Distt.- Aravali (Gujarat) | 2002.00 | 160.00 | NHB | Completed | COLD / CA STORAGE | COLD STORAGE | 8 | 6860.00 | MT`
- `97 | 24AGJ0CS000021 | Gujarat | 2018-19 | Gandhinagar | Nilkanth Cold Storage | Village-Kadjodara, Taluka-Dahegam, Dist-Gandhinagar (Gujarat) | 598.32 | 130.20 | NHB | Completed | COLD / CA STORAGE | COLD STORAGE | 4 | 7398.00 | MT`
- Total row: project cost 8988.92, amount sanctioned 3760.41. Rows per sanction year: 2000-01 24, 2003-04 13, 2004-05 10, 2005-06 5, 2006-07 8, 2007-08 15, 2008-09 10, 2009-10 2, 2010-11 2, 2013-14 1, 2014-15 1, 2015-16 1, 2016-17 4, 2018-19 1.
- No latitude/longitude, no commodity, no occupancy, no contact field.

**ICAP detailed list, NHM/HMNEH, Gujarat, all categories** (downloads/nhb/icap_detail_gujarat_nhm_all.tsv; heading "... of GUJARAT for Year: 2006 - 2007 onwards as on date"; components named in the heading: CA STORAGE, COLD STORAGE, INTEGRATED COLD CHAIN, PRE-COOLING UNIT, REFRIGERATED TRANSPORT VEHICLE, RIPENING CHAMBER). Same columns minus "Supported By". Sanction years 2006-07 to 2014-15. Component counts in the saved table: Cold Storage 186, Ripening chamber 48, Pre-Cooling Unit 12, Refrigerated Transport Vehicle 10. Rows around the pilot site, copied exactly:
- `2 | EC 23.01.07-GJ-6 | Gujarat | 2006-07 | Sabar Kantha | M/s Laxmi Cold Storage | Modasa | 211.00 | 48.00 | Completed | Cold / CA Storage | Cold Storage | 1 | 4800.00 | MT`
- `22 | 21/21-EMC/ GJ-106 | Gujarat | 2009-10 | Sabar Kantha | M/s Ashtha Cold Storage | Kishorpura, Taluka - Modasa | 1175.00 | 120.00 | Completed | Cold / CA Storage | Cold Storage | 1 | 5000.00 | MT`
- `82 | 8/10-EMC /GJ-44 | Gujarat | 2010-11 | Sabar Kantha | M/s Aditya Cold Storage | Block No. 223, Rasulpur, Ta. Modasa | 381.60 | 120.00 | Completed | Cold / CA Storage | Cold Storage | 1 | 6500.00 | MT`
- `131 | 5/3 EMC/ MIDH /GJ-150 | Gujarat | 2011-12 | Aravalli | Aekta Cold Storage | Sabalpur, Ta: Modasa | 820.03 | 140.00 | Completed | Cold / CA Storage | Cold Storage | 1 | 5000.00 | MT`
- (Older Modasa rows are filed under district "Sabar Kantha"; Aravalli appears as a district from 2011-12 rows on. Whoever uses this must match on taluka/village text, not only on the district column.)

**Subsidy Release Report, Scheme 2, 01/04/2024 to 11/12/2026** (run 14:53). Columns: State Name | No. of Projects Sanctioned (I) No. / Amount (lakh) | (II) No. / Amount | Total No. / Amount | Area (in Acre) | Capacity (in MT) | District Wise Report. Rows copied exactly:
- `10 Gujarat 12 3,444.888 0 0.000 12 3,444.888 0.00 99,675.00`
- `30 Punjab 57 6,946.000 0 0.000 57 6,946.000 0.00 265,679.90`
- `Total 181 24,652.870 0 0.000 181 24,652.870 0.00 971,162.00`
- "MIS Subsidy Sub-report For Gujarat" (district level): `4 Arvalli 1 101.260 0 0.000 1 101.260 0.00 4,255.00`; `13 Gandhinagar 3 546.607 ... 18,227.00`; `19 Mahesana 5 1,941.501 ... 55,202.00`; `28 Sabar Kantha 3 855.520 ... 21,991.00`; all other Gujarat districts 0; `Total 12 3,444.888 ... 99,675.00`.
- The project counts are links, but clicking them (state level and district level, one try each) changed nothing on the page; no project list appeared.

**beneficiary_list_2025-26.pdf** (downloads/nhb/, 18 pages). Two parts: (1) "Release of subsidy under the Scheme Development of Commercial Horticulture through Production and Post Harvest Management of Horticulture Crops, Financial Year 2025-26, (Rs. in lakhs)" with columns Name of the State | Funds released under the Category | S. No. | Name & Address of project | Main Activity | Eligible Project Cost (EPC) | Amount Released | State Total; (2) from text line 1506, "Release of subsidy under the Scheme Capital Investment subsidy scheme for construction/expansion/modernization of cold storage and storages for Horticulture Products, Financial Year 2025-26, (Rs in lakhs)" with columns Name of the State | Funds released under the Category | S.No. | Name & Address of project | Project Cost | Amount Released | State Wise Total | Remarks. Gujarat has 4 cold-storage rows, e.g. `Gujarat GEN 1 SHREE RAMDEV COLD STORAGE 520 R.S.NO.991, LALPUR ROAD, AT- RAMOS ... 101.26` and `GEN 2 AP COLD CHAIN 1563.62 ... TAL-VIJAPUR, DIST-MEHSANA-382860, STATE-GUJARAT 410.65`; Gujarat state total 1242.86. (The 101.26 figure equals the Arvalli amount in the subsidy report above; "Ramos" is the village named in the Aravalli ICAP row - inference: the same district, not proven to be the same project.) The first part of the file lists private individuals by name and address.

**Monthly Price and Arrival Report** (form run 14:48-14:52). Result table header: S.No. | Center Name | Variety Name | Parameter Price (Rs/Qtl., Arrival(MT.)) | Day1 ... Day31; each day cell holds five values in the order Min.Price / Max.Price / Model.Price / Retail.Price / ArrivalQty.
- POTATO, variety POTATO STORE, AHMEDABAD, December 2022 (latest month that returned data): Day1 `600/1700/1150/4000/0`, Day2 `500/1750/1125/3000/0`, Day3 `500/1800/1150/3000/0`, Day6 `600/1800/1200/3000/0`, ... Day29 `600/2000/1300/3000/0`; days 4, 5, 11, 18, 25-28, 30, 31 empty. Arrival is 0 on every day of that month.
- Same, November 2021: Day1 `600/1700/1150/3000/550`, Day2 `600/1700/1150/3000/583`, Day3 `600/1250/900/3000/602`.
- Same, November 2019: Day1 `900/1700/1300/2500/954`.
- Returned "Search Not Found !": Ahmedabad POTATO STORE Nov 2023, Nov 2025, Nov 2026, Jan 2023; Ahmedabad POTATO FRESH Jan 2023, Mar 2023, Mar 2024, Mar 2026; Delhi POTATO FRESH Jan 2023; Delhi POTATO STORE Nov 2026. Daily bulletin for Ahmedabad potato on 10/12/2026, 09/12/2026, 10/12/2025, 10/12/2024: "Search Not Found !" (the daily form may also have been mis-set by script, so only the monthly result is relied on).
- Crops offered under VEGETABLES: BITTER GOURD, BRINJAL, Brinjal (GI Product), CABBAGE, CAULIFLOWER, GARLIC, GINGER, GREEN CHILLY, OKRA, ONION, PEAS, Pointed Gourd, POTATO, Spine Gourd, TOMATO.
- Centres offered (31): AHMEDABAD, AMRITSAR, BANGALURU, BARAUT, BHOPAL, BHUBANESHWAR, CHANDIGARH, CHENNAI, DEHRADUN, DELHI, GANGATOK, GUWAHATI, HYDERABAD, JAIPUR, JAMMU, KOLKATA, LASALGAON, LUCKNOW, MUMBAI, NAGPUR, NASHIK, PATNA, PIMPALGAON, PUNE, RAIPUR, RANCHI, SHIMLA, SRINAGAR, TRIVENDRUM, VARANASI, VIJAYAWADA. Deesa and Modasa are not offered.


**Monthly_Report_on_Potato_June_2020.pdf** (downloads/nhb/, 10 pages, from https://nhb.gov.in/Statistics.aspx?Type=Reports&menu.Menu=130 ). That page lists 90 PDF files: monthly reports on Onion, Potato and Tomato, the oldest named "... September 2017", the newest "... June, 2020". File names are irregular (for example `Monthly Report on Potato for June, 2020.pdf`, `Potato_for_August_2019.pdf`, `Potato-for-October-2019.pdf`). Inside the June 2020 potato report: Table-1.2 state-wise potato production (Gujarat row `3564.85 7.38 3706.00 7.39 3616.46 7.11`, units as in the table); a national cold-storage stock sentence: "the Potato in cold storage this year is around 214.25 Lakh Tonne (earlier reported 211.29 Lakh Tonne), against 238.50 Lakh Tonne in 2018-19"; Table-3.1 state-wise market arrivals and average wholesale prices, Gujarat row for June 2020 / May 2020 / June 2019: `49016.10 1634.06 44624.13 1499.36 72090.90 959.21` (tonnes and Rs/Qtl); Tables 3.2 to 3.5 all-India and Delhi monthly arrivals and prices; Table-5.1 monthly export of potato.

**Other NHB statistics pages** (opened 15:07-15:09):
- https://nhb.gov.in/Statistics.aspx?Type=Other&menu.Menu=129 : 2 files (`Other_Statistics/Yieldhort2032015.xlsx` "Yield Comparison of Horticulture Crops State Wise"; `Other_Statistics/productivity_0.pdf`). Not downloaded.
- https://nhb.gov.in/Statistics.aspx?Type=Publication&menu.Menu=131 : 6 files; the newest is "Horticultural Statistics at a Glance-2018" (3735.18 KB); others 2017, 2016, an undated one, "Pocket Book" and "Handbook on Horticulture Statistics 2014". Not downloaded.
- https://nhb.gov.in/OnlineClient/rptProduction.aspx "Area & Production Estimates for Horticulture Crops [Interactive Query based Module]": category, crop, state and a year list that runs only from 2000-2001 to 2011-2012. Not run.

### Cold-chain content
- Found: project-level cold storage lists with capacity (ICAP), live district-level subsidy totals for the cold storage scheme, yearly beneficiary PDFs with a separate cold-storage section, national potato cold-storage stock figures in old monthly reports (to June 2020).
- Not seen: any occupancy or vacancy figure for a cold store, tariffs, temperature ranges per store, coordinates, contact details, reefer vehicle registers (only counts by state in ICAP).
- "ICAP Login" (http://nhb.gov.in/ICAP/Login.aspx) is a login page; not opened.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://nhb.gov.in/IcapMap/ICAPMap_rpt.aspx | First try 14:41: browser timeout then browser error page. Second try 14:58: opened | 2 |
| Project list behind the count links on SubsidyReleasedSummary_Rpt.aspx | Clicking the links reloaded the same page with no project list | 2 (state link, district link) |
| Daily bulletin MISDailyReport.aspx for 2024-2026 dates | "Search Not Found !" | 4 dates |

### Not checked
- ICAP lists for agencies MOFPI, RKVY, APEDA, DMI, NCDC and for other states; "Export To Excel Sheet" button (not pressed).
- https://nhb.gov.in/OnlineClient/SubsidyReleased_Report.aspx (old design), https://nhb.gov.in/Statistics.aspx?Type=State&menu.Menu=12 , weekly/annual/comparison price reports, the 14 state links on the NABARD progress page, annual reports, beneficiary lists other than 2025-26, https://nhb.gov.in/KnowledgeCenter.aspx .

### Leads on other domains
- http://agriexchange.apeda.gov.in/ (linked as "Export Information (Source APEDA)")

---

## 3b. Mission for Integrated Development of Horticulture (MIDH)

- Lead link: https://midh.gov.in/      Checked: 11 Dec 2026, 15:09 and 15:39
- Result: **did not open** - HTTP 403, page title "403", body text exactly "403 Forbidden". Same behaviour as agmarknet.gov.in.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://midh.gov.in/ | HTTP 403 "403 Forbidden" | 2 (15:09, 15:39) |

### Leads
- MIDH Operational Guidelines 2025 are mirrored on sites that do open: https://nccd.gov.in/uploads/MIDH_Operational_Guidelines_2025_478eb946da.pdf and https://nhb.gov.in/writereaddata/MIDH_Guidelines.pdf (links seen, files not downloaded).
- MIDH-assisted cold-chain projects are listed inside NHB's ICAP report under agency "NHM/HMNEH" (verified above for Gujarat).

---

## 6. Ministry of Food Processing Industries (MoFPI)

- Lead link: https://www.mofpi.gov.in/      Checked: 11 Dec 2026, 15:13 to 15:23
- Result: **opened**. Pages load in 20 to 40 s. File downloads are a problem: the browser's download command failed, and the plain download failed with `curl: (60) SSL certificate problem: unable to get local issuer certificate` (certificate checking was left on). Files were obtained by fetching them from inside the open page; each took 2 to 4 minutes.

### Pages opened
| URL | What is on it |
|---|---|
| https://www.mofpi.gov.in/ | Home. Menu: Ministry, Offering, Documents, Media, Connect, Online Services. Announcements include "Compulsory Registration of Cold storage facilities created under Cold Chain scheme with Warehousing Development and Regu..." and cold-chain irradiation EoI notices. Links to the SAMPADA portal, PLI portal and "ODOP GIS Map". Annual Report (2025 - 2026) linked. |
| https://www.mofpi.gov.in/schemes/pmksy | Pradhan Mantri Kisan SAMPADA Yojana: sub-scheme list (Mega Food Park, Cold Chain, Unit Scheme, Agro Processing Cluster, Backward and Forward Linkages, Food Safety & Quality Assurance, Operation Greens, R&D) and technical committee minutes. |
| https://www.mofpi.gov.in/schemes/cold-chain-scheme | "Integrated Cold Chain and Value Addition Infrastructure" scheme page: "The scheme is under implementation since 2008", project lists, approval-committee minutes, guidelines, circulars. |
| https://www.mofpi.gov.in/schemes/mega-food-park-scheme | Mega Food Park scheme: "The scheme has been discontinued by the Government with effect from 01.04.2021 with provision for committed liabilities for ongoing projects only"; status list of 41 parks; lists of "Designated Food Parks". |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Consolidated List of State-Wise 409 Approved Cold Chain Projects (As on 30.06.2026) | https://www.mofpi.gov.in/api/documents/file/consolidated_list_for_website_updation_as_on_30.06.2026_1.pdf | PDF, 29 pages, 607,774 bytes (text PDF) | One row per project: district and state | Approvals from 2009 to 2026; "as on 30.06.2026". An earlier edition "408 ... as on 31.03.2026" is also listed | Not stated. Inference from the two editions: about quarterly | Free | Fetched through the open page, read with pdftotext |
| Details of Total Projects under the Scheme of "Integrated Cold Chain and Value Addition Infrastructure" (as on 27.10.2026) | https://www.mofpi.gov.in/api/documents/file/List%20of%20cold%20chain%20projects.pdf | PDF | Not read | as on 27.10.2026 | - | Free | Link and title seen; NOT downloaded (slow line) |
| State wise details of 41 Mega Food Park Projects ... as on 30.09.2026 | https://www.mofpi.gov.in/api/documents/file/41%20MFP%20AS%20ON%2030.09.2026.pdf | PDF, 3 pages, 396,654 bytes | One row per park: state and district/town in the name | as on 30.09.2026 | Not stated | Free | Fetched through the open page, read |
| Consolidated list of 325 Designated Food Parks as on 15-05-2024 | https://www.mofpi.gov.in/storage/schemes/docs/7ca313ab2de490967eb155eb9a606ea2.pdf | PDF, "2.11 MB" | Not read | 15-05-2024 | - | Free | Listing only |
| State wise capacity created by various Ministries/Departments during 12th Plan for Cold storage Infrastructure | https://www.mofpi.gov.in/storage/schemes/docs/423b05364966fc208ec0f3b8a9986d08.pdf | PDF, "67.07 KB", dated 31/03/2014 on the page | State (per the title) | 2014 | - | Free | Listing only |
| Status of approved projects of CEFPPC Scheme as on 01.07.2026 | https://www.mofpi.gov.in/api/documents/file/1-1.pdf | PDF | Not read | 01.07.2026 | - | Free | Listing only |
| Compulsory Registration of Cold storage facilities created under Cold Chain scheme with WDRA (notice dated 14/07/2026 on the page) | https://www.mofpi.gov.in/api/documents/file/5.pdf | PDF | - | 2026 | - | Free | Title seen; download failed (see below); not read |

### What is inside
**consolidated_list_409_cold_chain_projects_30.06.2026.pdf** (downloads/mofpi/). Columns: S. No | Project | Sector | District | State | Date of Approval | Project cost (Rs in crore) | Revised approved amount of grant-in-aid, in case of any changes (Rs in crore) | Amount of grant released (Rs in crore) | Physical Progress. Each state block starts with a count line.
- Gujarat block header: "Gujarat Total 29, completed 25, ongoing 04"; block total line: `Total 1114.70 233.27 203.77`.
- Sample rows copied exactly: `1 Hi-Tech Facilities Pvt Ltd. | Frozen F&V | Surat | Gujarat | 27-03-2009 | 16.83 | 7.19 | 7.19 | Completed`; `14 Teknofine Foods Pvt Ltd | F&V | Banaskantha | Gujarat | 26-04-2017 | 46.00 | 10.00 | 10.00 | Completed`; `11 Sabarkantha District Co-operative Milk Producers' Union Limited | Dairy | Sabarkantha | Gujarat | 17-04-2017 | 33.32 | 9.61 | 9.61 | Completed`; `27 Fanidhar Mega Food Park Pvt.Ltd | Irradiation | Mehsana | Gujarat | 24-09-2025 | 50.46 | 10.00 | 0.00 | Ongoing`.
- Sectors seen: F&V, Frozen F&V, Dairy, Marine & Fishery, RTE/RTC, Irradiation.
- A search of the text for "Aravalli"/"Arvalli" found 0 rows.
- No capacity in tonnes, no address below district, no coordinates.

**41_MFP_as_on_30.09.2026.pdf** (downloads/mofpi/). Columns: S. No | State/UT | SPV/IA Name | Date of Final Approval | Project Cost (INR in Cr) | Amount of Grant Approved (INR in Cr) | Amount of Grant Released (INR in Cr) | Status. Gujarat (2 projects): `9. Gujarat Agro Infrastructure Mega Food Park Pvt Ltd, Surat | 22.05.2014 | 121.86 | 46.69 | 46.69 | Operational and Complete`; `10. Fanidhar Mega Food Park Pvt Ltd, Mehsana | 16.08.2017 | 151.05 | 50 | 50 | Operational and Complete`.

### Cold-chain content
The cold-chain scheme page is the content. It names the facility types the scheme funds: "pre-cooling, weighing, sorting, grading, waxing facilities at farm level, multi product/multi temperature cold storage, CA storage, packing facility, IQF, blast freezing in the distribution hub and reefer vans, mobile cooling units". Lists are PDF only; no searchable table, map or API was seen on the pages opened (the "ODOP GIS Map" and SAMPADA portal are on other hosts and were not opened).

### Did not open
| URL | Error | Tries |
|---|---|---|
| Any https://www.mofpi.gov.in/api/documents/file/... via the browser download command | download command failed ("16 consecutive failures" hint) | 3 files |
| Same files via plain download | `curl: (60) SSL certificate problem: unable to get local issuer certificate` | 5 (3 files, then 2 repeat tests) |
| https://www.mofpi.gov.in/api/documents/file/5.pdf and .../List%20of%20cold%20chain%20projects.pdf | not obtained (failures above; not retried through the page) | 1 |

### Not checked
- https://www.mofpi.gov.in/documents?category=report , https://www.mofpi.gov.in/sitemap , annual report, Operation Greens page (https://www.mofpi.gov.in/schemes/opgs), the approval-committee minutes, designated food park lists.

### Leads on other domains
- https://sampada-mofpi.gov.in/ (SAMPADA portal, PMKSY)
- https://odop.mofpi.gov.in/odop/ (ODOP GIS Map)
- https://plimofpi.ifciltd.com/

---

## 7. APEDA

- Lead link: https://apeda.gov.in/      Checked: 11 Dec 2026, 15:23 to 15:31
- Result: **opened** (main site and https://agriexchange.apeda.gov.in/ ). Pages take 20 to 40 s.

### Pages opened
| URL | What is on it |
|---|---|
| https://apeda.gov.in/ | Home. Menu: Get Started, Trade Information, Traceability Systems, Schemes, AgriExchange, Organic, BHARATI Programme, Quality. Links: Recognized Packhouses, Recognized Organizations, Exporter's Directory, "List of Beneficiaries under FAS Scheme (2021-26)", Abbatoirs / Meat Plants. |
| https://apeda.gov.in/recognized-packhouses | Search form (Pack House Name, State, Product, Search). No captcha is active (the page script has its captcha lines commented out). The State and Product lists stayed empty here (only "--All--"), but Search with no filter returned the full list. |
| https://agriexchange.apeda.gov.in/ | AgriExchange home: Indian Export Analytics, Global Trade Analytics, Market Intelligence, Trade Leads, Directory (Exporter Directory, Packhouses, Meat Units, Peanut Units). Has "Sign In" and registration for importers/exporters; the statistics pages opened without signing in. |
| https://agriexchange.apeda.gov.in/India/port/Index | "Export Statistics - State/Port" query form (see Datasets). No captcha. |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| List of Active Packhouse(s) (APEDA-recognised packhouses for fresh fruit and vegetables) | Page https://apeda.gov.in/recognized-packhouses ; the page script posts JSON to https://traceability.apeda.gov.in/apedamobile/api/ApedaWebsite/PhViewActiveReport_activePackHolderList (`qType "117"`, phName, phStateCode, product) and to `..._state` / `..._product` for the lists | HTML table filled from a JSON call | One row per packhouse with full postal address and PIN code, state | 201 records on 11 Dec 2026; certificate issue dates seen from 21/02/2024 to 09/10/2026; each certificate valid about 2 years | Not stated. Inference: live register (a certificate issued 09/10/2026 is present) | Free, search form, no captcha, no login. The JSON endpoint is undocumented and needs no key (as called by the page) | Pressed Search with no filter; saved the 201 rows as TSV |
| Export Statistics - State/Port | https://agriexchange.apeda.gov.in/India/port/Index | HTML table | Report type: Port wise, State wise, Product wise, Country wise; filters: state (33), country (267), region (21), port name/type, product (45 "APEDA Major Products" or "HS Code 8 digit") | Year list from 1987-88 to "2026-27 (April-September)"; a month option exists | Not stated; the newest period offered is April-September 2026 | Free, query form, no captcha | Ran one look-up (below) |
| Other AgriExchange reports | https://agriexchange.apeda.gov.in/India/GenerateAPEDAProductReport/Index , .../India/generatereport/Index , .../India/ExportAnalyticalReport/Index , .../India/Home/QuickReports , .../Production/Indiacat/Index ("India Production State Wise"), .../AgriDirectory/SProvider/Index ("Packhouses") | - | - | - | - | - | Links seen on the home page only; not opened |

### What is inside
**recognized_packhouses_all_2026-12-11.tsv** (downloads/apeda/, saved from the page table). Page text: "List of Active Packhouse(s) - Search Criteria: PackHouse Name: All, State: --All--, Product Scope: --All-- - Number of Records :201". Columns: S.No. | APEDA Certificate No. | Packhouse Name | Address | State | Certificate Issued On (DD/MM/YYYY) | Certificate Valid till (DD/MM/YYYY) | Product(s).
- Rows per state: Maharashtra 145, Gujarat 9, Tamil Nadu 9, Karnataka 8, Uttar Pradesh 8, Andhra Pradesh 6, Kerala 5, Telangana 4, West Bengal 4, Bihar 1, Delhi 1, Punjab 1.
- Gujarat rows copied exactly (two of nine): `140 | APEDA/FFV/PH/486 | S K COLD STORAGE | Survey no 203, 204, Nr Bhatiya Bus Stand, Talod-Majra Road, Talod, TALOD,383340 | Gujarat | 21/02/2024 | 20/02/2027 | Other Vegetables`; `180 | APEDA/FFV/PH/534 | KUNJ COLD-WARE SOLUTIONS PVT.LTD. | PLOT NO. 27 TO 31, RK INDUSTRIAL ZONE-9, KUVADVA VANKANER ROAD, RANPAR,360023 | Gujarat | 27/04/2026 | 26/04/2028 | Mango,Pomegranate,Other Fruits,Okra,Bitter Gourd,Chilly,Herbs,Other Vegetables,Pomegranate Arils`.
- No capacity, no cold-room size, no coordinates. No Gujarat row lists potato as a product (products are named as above; "Other Vegetables" is the nearest).

**Export Statistics - State/Port**, look-up run 15:30: Report Type "State Wise", product "OTHER FRESH VEGETABLES", Year 2025-26, all states/ports/countries, values in USD Million, quantity in MT. Result heading "India Export Statistics-APEDA Major Products ... Source: DGCIS". Rows copied exactly: `Total 363.14 890,060.23`; `Maharashtra 102.04 114,786.56`; `West Bengal 50.69 172,392.99`; `Tamil Nadu 50.57 78,012.79`; `Kerala 46.39 50,985.26`; `Gujarat 46.04 161,505.39`; `Uttar Pradesh 21.33 162,154.99`; `Bihar 16.82 108,001.48`. (Potato is not a separate item in the 45-item "APEDA Major Products" list; switching the product list to "HS Code 8 digit" did not change the options in this session, so a potato-only export figure was not obtained.)

### Cold-chain content
- Searched the home-page links for packhouse, cold, recognised, statistics, directory, facility: found the packhouse register and AgriExchange. A list of "cold storages" as such was not seen on apeda.gov.in; two Gujarat packhouses carry "cold" in their names.
- https://apeda.gov.in/abbatoirs-meat-plants (meat plants, a frozen chain) was seen as a link, not opened.

### Did not open
| URL | Error | Tries |
|---|---|---|
| State and Product drop-down lists on https://apeda.gov.in/recognized-packhouses | lists stayed at "--All--" (browser console showed `net::ERR_TIMED_OUT` and `net::ERR_HTTP2_PROTOCOL_ERROR` for some resources) | 2 reads, 10 s apart |
| https://apeda.gov.in/apedahindi/Announcements/PwC_APEDA_Project%20Report_Identification%20of%20Export%20Oriented%20Infrastructure_Maharashtra%20%26%20Gujarat_Rev_Oct%202016.pdf (a 2016 report that a web search described as holding a "List of cold storages in Gujarat") | HTTP 404 Not Found (an HTML error page came back) | 1 (15:53) |

### Not checked
- AgriExchange directories (Packhouses, Meat Units, Exporter Directory), "Build your own Report", port-wise and month-wise look-ups, production pages; apeda.gov.in Trade Information and Traceability Systems menus.

### Leads on other domains
- https://traceability.apeda.gov.in/ (data host behind the packhouse page)


---

## 4. Warehousing Development and Regulatory Authority (WDRA)

- Lead link: https://wdra.gov.in/      Checked: 11 Dec 2026 at 15:09, 15:39 and 15:40
- Result: **did not open**. The connection never completed. Nothing about the register of warehouses (searchable or not, cold-storage flag, fields) could be seen.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://wdra.gov.in/ | Browser: "Timeout 15000ms exceeded", then a browser error page. Plain connection test: `curl: (28) Connection timed out after 25005 milliseconds` | 2 in the browser (15:09, 15:39) + 1 plain test (15:41) |
| https://www.wdra.gov.in/ | Browser: "Timeout 15000ms exceeded", then a browser error page | 1 (15:40) |

### What other sites say about WDRA (titles only)
- MoFPI lists a notice dated 14/07/2026: "Compulsory Registration of Cold storage facilities created under Cold Chain scheme with Warehousing Development and Regulaory Au..." (https://www.mofpi.gov.in/api/documents/file/5.pdf ; title seen, file not obtained). Inference: cold stores funded under the MoFPI scheme are meant to appear in the WDRA register; not verified.
- e-NAM has a menu item "eNWR Trade" (https://enam.gov.in/enwr-trade ; not opened).
- CWC's site map links to https://wdra.gov.in/ .

### Not checked
- Everything. A retry from an Indian network is needed.

---

## 5. Central Warehousing Corporation (CWC)

- Lead link: https://cewacor.nic.in/      Checked: 11 Dec 2026, 15:10 to 15:15 (first try) and 15:43 to 15:52 (second try)
- Result: **opened in part, very slow**. The site is a single JavaScript application; nothing shows until a 3,984,157-byte script has loaded. First try: after more than 3 minutes only an "AI assistant" chat box was visible. Second try: the script took about 80 s and the site then rendered. Pages came up in Hindi and the English switch could not be operated by script, so the Hindi text below is given in my own translation (marked).

### Pages opened
| URL | What is on it |
|---|---|
| https://cewacor.nic.in/ | Home (Hindi). Menu: Home, About us, Services, Tariff and rebate, Tenders/public notices, Important links, Contact, Careers, Employee corner. Service tiles: ICD/CFS services, custom bonded warehouse, food grain warehouses, coastal movement, road transport, rail transport. Links to three tariff PDFs and a monthly bulletin (December 2025). |
| https://cewacor.nic.in/Service/Temperature_control_warehouse | "Temperature controlled warehouse" (Hindi). General text about the Indian cold-chain market only. No list of CWC cold stores, no locations, no capacities, no table (0 tables on the page). |
| https://cewacor.nic.in/Home/sitemap | Site map. Pages listed: About us (at a glance, board, administrative set-up, SWCs, CSR, annual report, MoU), Services (food grain, industrial warehouse, road, container rail, parcel train, waterway, consulting, ICD/CFS, bond facility, air cargo, temperature controlled warehouse, private freight terminal, engineering consultancy, farmers extension), Tariff and rebate with three PDFs, Regional offices, RTI, tenders. No "warehouse list", "warehouse locator", "capacity" or "occupancy" page is listed. |
| https://cewacor.nic.in/AboutUs/CWCataGlance | "CWC at a glance" (Hindi). Corporate totals (below). |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Corporate totals | https://cewacor.nic.in/AboutUs/CWCataGlance | Web page text | All India only | "31 March 2026" | Not stated | Free | Page text read |
| Warehouse-wise tariff FY 2025-26 | https://cewacor.nic.in/Docs/Warehouse_wise_tariff2526.pdf | PDF, 35 pages, 10,170,838 bytes; pages 8 to 35 are scanned images (no text layer) | Per warehouse (per the covering letter) | Tariff from 01.04.2025 | Yearly (letter says "revision of tariff for FY 2025-26") | Free download | Downloaded (plain download, resumed twice); text pages read; annexures NOT read (would need OCR) |
| Commodity tariff FY 2025-26 | https://cewacor.nic.in/Docs/Tariff_commodity_Fy_2025_26.pdf | PDF, 3,726,767 bytes per the server | Not read | FY 2025-26 | - | Free | Size checked only |
| Region-wise and state-wise list of GST numbers of CWC | https://cewacor.nic.in/Docs/Region_Wise_and_State_wise_List_of_GST_No_Of_CWC.pdf | PDF, 437,359 bytes per the server | Region/state | Not read | - | Free | Size checked only |
| Special commodity tariff for farmers and traders 2024-25 | https://cewacor.nic.in/Docs/Special_Commodity_Tariff_for_Farmers_Traders2425.pdf | PDF | Not read | 2024-25 (the 2025 letter says this special tariff "has been discontinued for FY 2025-26") | - | Free | Link seen |

### What is inside
**"CWC at a glance" page** (Hindi original; my translation): "As of 31 March 2026, CWC operates 986 warehouses through 18 regional offices and 4 satellite offices. CWC's total storage capacity is 164.15 lakh metric tonnes, including 18 custom bonded warehouses, 19 CFS/ICD, 03 private freight terminals (PFT), 25 rail side warehouses (RWC), 01 accompanied baggage warehouse (ABW), 03 temperature controlled / cold storage units. Average capacity utilisation for financial year 2024-25 is 89.82%." It also gives 89.57% for 2023-24 and 87.09% for the year before. The numbers are copied exactly; only the words are translated.

**Warehouse_wise_tariff2526.pdf** (downloads/cwc/): covering letter dated 03.03.2025, "Sub.: Revision of storage tariff w.e.f. 01.04.2025 at Central Warehouses". It says: "All Warehouses have been categorised under 13 warehouse categories"; "The Warehouse wise category, DWT Area Rates (Gross) in Sq. ft., AIM Area Rates (Gross/Net) in Sq. ft., Bonded Rates (Gross) in Sq. ft. and Fertilizer Rates in MT are enclosed as Annexure-I"; commodity tariff (bag basis) "increased by 3%" as Annexure-II; and "Tariff for Weighment Charges other than storage at CWC WHs, Metals storage, Cold Storage Vashi, Ambad (Nashik) charges has also been revised and attached as Annexure-III." The annexures themselves are scanned pages and were not read. A text search of the readable pages for "Gujarat", "Ahmedabad", "potato", "temperature", "reefer" found nothing.

### Cold-chain content
- Found: the count "03 temperature controlled / cold storage units"; two cold-storage sites named in the tariff letter (Vashi; Ambad, Nashik); a descriptive service page.
- Not seen: a list of the three units with capacities, any CWC cold store in Gujarat, occupancy by warehouse, an API or data download. The per-warehouse tariff annexure may list every warehouse but is a scan.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://cewacor.nic.in/ (first try, 15:10) | Page stayed at 141 characters (chat widget only) for over 3 minutes; main script `build/assets/app-6HKl3teB.js` had not finished loading | 1; second try worked |
| English language switch | no clickable element found by script; pages stayed in Hindi | 2 pages |

### Not checked
- https://cewacor.nic.in/Aboutus/Regional-Offices , /AboutUs/annual_report , /AboutUs/SWCs , /Home/TariffandRebate , /MasterStatic/information_facilitation_report , the monthly bulletin, the commodity tariff and GST-list PDFs.
- The ULIP "CWC (Warehouse)" service: a file `ULIP_CWCWAREHOUSE_Integration_Requirement.pdf` sits in `data-sources/downloads/ulip/` (another agent's download); I did not read it.

### Leads on other domains
- https://www.google.com/maps/d/viewer?mid=1fgHwvxAbwmMCUyD3ZaeykF-56BrZPVbB (a Google map linked from the CWC site map; not opened)
- https://cwceportal.com/
- https://crwc.in/en
- https://wdra.gov.in/ , https://fci.gov.in/ , https://dfpd.gov.in/

---

## 8. India Meteorological Department (IMD)

- Lead link: https://mausam.imd.gov.in/      Checked: 11 Dec 2026, 15:31 to 15:35
- Result: **opened** (mausam.imd.gov.in, api.imd.gov.in reference page, city.imd.gov.in). The public web pages work without a key; the API itself answered "API key missing".

### Pages opened
| URL | What is on it |
|---|---|
| https://mausam.imd.gov.in/ | Home (Hindi by default, "English Website" switch). Links seen: local forecast, "IMD API" (https://api.imd.gov.in/), warnings sub-division wise and district wise, nowcast district wise and station wise, highway forecast (https://mausam.imd.gov.in/responsive/highwayForecast.php), agromet advisories (https://mausam.imd.gov.in/responsive/agromet_adv_ser_state_current.php), 5-day district-wise rainfall forecast (https://mausam.imd.gov.in/responsive/5d_statewisedistricts_rf_forecast.php), quantitative precipitation forecast, extended range and seasonal forecasts, a "database login" (https://mausam.imd.gov.in/Forecast/login.php ; not opened), press releases dated 10 December 2026. |
| https://api.imd.gov.in/public/api_reference.html | "List of APIs of India Meteorological Department": an index of 29 API names in 11 groups and numbered detail sections 1 to 20 with address, field list and sample. Full text saved. |
| https://api.imd.gov.in/api/v1/cityforecast_mapping | HTTP 401, body exactly `{"error":"API key missing"}` |
| https://city.imd.gov.in/ (lands on https://city.imd.gov.in/citywx/responsive/) | "Local Weather Report & Forecast": state list, station list per state, and for the chosen station the past-24-hour observations and a 7-day forecast. Opened by default on "New Delhi-Safdarjung - 42182". |
| https://city.imd.gov.in/citywx/city_weather.php?id=42539 | Deesa (sample below) |
| https://city.imd.gov.in/citywx/city_weather.php?id=101174 | MALPUR (sample below) |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| City weather page: yesterday/today observations and 7-day forecast | https://city.imd.gov.in/citywx/city_weather.php?id=STATION_ID (the page loads its data from https://city.imd.gov.in/citywx/responsive/api/fetchCity_static.php) | Web page; buttons "Download SVG", "Download PNG", "Download CSV" under the temperature chart (not pressed) | Station/town. The list that starts at "Ahmedabad" and ends at "VIRPUR" has 64 names (taken as the Gujarat group; the group boundary is inferred from where the alphabet restarts, and it also holds Daman, Silvassa and Dadra Nagar Haveli), including Deesa [42539], Idar [42651], HIMMATNAGAR [100252], MALPUR [101174], VADALI APMC [100253], Gandhinagar [42654], Ahmedabad [42647]. Modasa is not in the list | Today (11 Dec 2026) plus 7 days | Not stated on the page; the API reference describes maximum temperature "at 1730 Hr IST" and minimum "at 0530 Hr IST", so daily | Free, no key, no login | Opened two Gujarat stations |
| IMD APIs (city forecast, current weather, district and station nowcast, AWS/ARG data, district and sub-division warnings, district and state rainfall, 5-day state-district rainfall forecast, highway warnings, agromet advisory and others) | Reference: https://api.imd.gov.in/public/api_reference.html ; endpoints of the form https://api.imd.gov.in/api/v1/NAME , e.g. `cityforecast?id=42182`, `current_wx?id=StationId`, `districtnowcast?id=1`, `districtrainfall?id=164`, `districtwarning?id=573`, `stationnowcast?id=Adilabad`, `aws_data?id=NDL` or `aws_data?sid=7`, `state_district_rainfall_forecast`, `sunmoon?lat=..&lon=..` | JSON (samples on the reference page) | Station, district, sub-division, state | Live services | Not stated | **API key required**: the endpoint tried returned 401 "API key missing". IMD's one-page note (API_doc.pdf, PDF created 25 Apr 2026) says: "If any organization is interested to use these APIs following IMD's terms and condition then they can contact to the Nodal officer" and names the officer with an email address and mobile number | Reference page read and saved; one endpoint tried; API_doc.pdf downloaded and read |
| CAP alert feed | https://cap-sources.s3.amazonaws.com/in-imd-en/rss.xml | RSS (per the link name "latest CAP alerts") | - | - | - | Link seen on the IMD home page; other domain, not opened | Link only |

### What is inside
**city.imd.gov.in, "Deesa - 42539", Friday, December 11, 2026** (copied from the page): Past 24 Hours Overview - Maximum | Dep (1730 IST) `31.2°C | 0.7`; Minimum | Dep (0830 IST) `16.8°C | 3.8`; Rainfall (0830 IST) `000.0mm`; Humidity 1730 IST | 0830 IST `55% | 84%`; Sunset 17:54, Sunrise 07:14. 7 days forecast (max, min temperature; two humidity values; text; warning): `11-DEC 31° 16° | 85 55 | Mainly Clear sky | No warning`; `12-DEC 30° 14° | 80 50 | Partly cloudy sky | No warning`; `13-DEC 29° 13° | 70 50 | Partly cloudy sky | No warning`; 14-DEC to 17-DEC similar (29-31° / 13-15°).

**"MALPUR - 101174"** (same date): all past-24-hour observation fields show "NA"; the 7-day forecast is filled, e.g. `11-DEC 31° 17° | 74 26 | Mainly Clear sky | No Warning`, `12-DEC 31° 18° | 71 29`, `13-DEC 29° 17° | 46 23 | Partly cloudy sky`. So some listed places are forecast-only points with no observations.

**API reference page** (downloads/imd/api_reference_page_text_2026-12-11.txt). Index groups: Weather Forecast APIs (City Weather Forecast (7 Days); City Weather Forecast with Latitude & Longitude; Subdivision Rainfall Forecast (7 Days); State District Rainfall Forecast (5 Days); All India Weather Forecast Bulletin; Weather at your location (Mausamgram)), Current Weather & Nowcast (Current Weather API; District-wise Nowcast; Station-wise Nowcast; AWS/ARG Data), Warning APIs (District-wise, Subdivision-wise), Rainfall APIs (District-wise, State-wise, River Basin (QPF)), Marine APIs (Port Warning, Sea Area Bulletin, Coastal Bulletin, Fishermen Warning), Cyclone APIs (3), Astronomical API, NHAI API (Highway Nowcast Warning; Highway Warning - 5 Days), RADAR & Lightning API, Agromet Advisory API, Seasonal Rainfall Forecast API.
- City forecast fields: Date, Station_Code, Station_Name, Today_Max_temp, Today_Max_Departure_from_Normal, Previous_Day_Max_temp, Today_Min_temp, Today_Min_Departure_from_Normal, Past_24_hrs_Rainfall, Relative_Humidity_at_0830, Relative_Humidity_at_1730, sunrise/sunset/moonrise/moonset, Todays_Forecast_Max_Temp, Todays_Forecast_Min_temp, Todays_Forecast, and Day_2 ... Day_7 Max_Temp / Min_temp / Forecast.
- Current weather fields: Station Id, Station, Date of Observation, Time of Observation (UTC), M.S.L.P (hPa), Wind Direction, Wind Speed (KMPH), Temperature (deg C), Weather Code, Nebulosity, Humidity (%), Last 24 hrs Rainfall (mm).
- The page text does not say how to get a key; a search of the saved text for "api key", "header", "authori", "whitelist" found nothing.

### Cold-chain content
None as such. Ambient temperature and humidity (observed and forecast) are the cold-chain-relevant items; the "Highway Warning" APIs are relevant to reefer trucking but were seen only as names in the index.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://api.imd.gov.in/api/v1/cityforecast_mapping | HTTP 401 `{"error":"API key missing"}` | 1 |
| Browser download of API_doc.pdf | "Command timed out after 30s"; plain download worked (HTTP 200, 779,838 bytes) | 1 |

### Not checked
- district-wise warning and nowcast map pages, highway forecast page, agromet advisory page, 5-day district rainfall page, climate services, the "Download CSV" button, numbered API sections after 20 (highway, radar, lightning, agromet, seasonal are in the index; their detail was not read), the English version of the home page.

### Leads on other domains
- https://cap-sources.s3.amazonaws.com/in-imd-en/rss.xml
- http://internal.imd.gov.in/pages/city_weather_main_mausam.php

---

## 9. e-NAM (National Agriculture Market)

- Lead link: https://enam.gov.in/      Checked: 11 Dec 2026, 15:35 to 15:39
- Result: **opened in part**. Every page shell opened (HTTP 200), but every data call the pages make to the site's own back end returned **HTTP 500**, so all drop-downs and tables stayed empty. No price or arrival row could be seen. One static file (the 2021 directory) was downloaded.

### Pages opened
| URL | What is on it |
|---|---|
| https://enam.gov.in/ | Home. Menu: e-NAM Mandis, Aspirational Districts, Stakeholders, Dashboard, eLearning Videos, Resources, Events Gallery, e-NAM-Logistics, Kisan Rath, FPO, Co-operative, Weather Forecast, "e-NAM Platform of Platforms", Advance Demand/Supply, eNWR Trade, Commodity, State Unified License, Price Details. "Registration" and "Login Here" buttons. News items: "New 21 Mandis integration in Rajasthan", "New 56 Mandis integration in Tamilnadu". |
| https://enam.gov.in/dashboard/trade-data | "Trade Details" form: State, APMC's, Commodity, From date, To date, "Refresh" button. Result grid columns: State / APMC's / Commodity / Price in Rs. (Min Price, Modal Price, Max Price) / Commodity Arrivals / Commodity Traded / Unit / Date. Shown text "Trading detail on: 29-01-2021 to 29-01-2021" (the date boxes were pre-filled with 2021-01-29). No captcha. No export button seen. No rows. |
| https://enam.gov.in/web/dashboard/trade-data | Same site, shell only, no form rendered. |
| https://enam.gov.in/dashboard/agmarknet | "Agmarknet Price Dashboard" form (columns listed in section 1). No rows. |
| https://enam.gov.in/eNam-mandi-status | "e-NAM Mandi Status": links to "Contact Details" (https://enam.gov.in/apmc-contact-details) and "Trading Details" (https://enam.gov.in/trading-details), and a heading "e-NAM Coverage". |
| https://enam.gov.in/apmc-contact-details | "eNam Mandis Contact Details": State, District, APMC drop-downs (empty), text "No. of eNam Mandis 1000". The count call failed with 500, so "1000" may be a placeholder and not a live figure (inference). |

### Datasets
| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Trade details (mandi price and arrival) | https://enam.gov.in/dashboard/trade-data | HTML grid | State, APMC (mandi), commodity, date | none - no data loaded | Not stated | Free form, no captcha; today the back end fails | Form and column headers seen; data NOT seen |
| e-NAM Directory | https://enam.gov.in/assest/download/eNAM_Directory_20210720.pdf | PDF, 188 pages, 11,116,583 bytes, PDF created 14 Apr 2021 | One row per mandi: mandi, district, postal address, contact number, commodity group, commodity name | 2021 | Not stated | Free download | Downloaded (plain download), read with pdftotext |
| Other static files | https://enam.gov.in/web/assest/download/Revised-Operational-Guidelines-of-e-NAM.pdf ; https://enam.gov.in/assest/download/LabsMandiesUnder_ename.pdf ("Assaying Equipments") ; https://enam.gov.in/assest/download/sul/State%20Coordinators%20list%2003-Sep-2025.pdf | PDF | - | - | - | Free | Links seen; not downloaded |

### What is inside
**eNAM_Directory_20210720.pdf** (downloads/enam/). Page 10 table "e-NAM State | Total No. of Mandis Integrated": `1 Andhra Pradesh 33`, `2 Chhattisgarh 14`, `3 Gujarat 122`, `4 Haryana 81`, `5 Himachal Pradesh 19`, `6 Jharkhand 19`, `7 Karnataka 2`, `8 Kerala 6`, `9 Madhya Pradesh 80`. State sections have the columns Sr. no | Mandi | District | Mandi Postal Address | Mandi contact number | Commodity Group | Commodity Name.
- GUJARAT section: `25 | Deesa | Banaskantha | Sardar Bhavan, Main Market, Deesa. -385535 | (number) | ...`; `72 | Modasa | Aravalli | Market Yard, Modasa, Dist.Aravalli 383315 | (number) | ...`. Commodities printed beside the Modasa row: Bajra (Cereals), Cotton (Fiber Crops), Castor Seed (Oil Seeds), Tur/Arhar (Pulses). Row boundaries in the extracted text are approximate. Potato is not among the commodities printed beside Modasa.
- So in 2021 both Deesa and Modasa were e-NAM mandis. Whether potato is traded on e-NAM there could not be checked today.

### Cold-chain content
- Looked for cold storage, warehouse, logistics: menu items "e-NAM-Logistics", "Kisan Rath", "eNWR Trade" and "Weather Forecast" exist; none was opened. No cold-storage data seen.

### Did not open
| URL (data call made by the pages) | Error | Tries |
|---|---|---|
| https://enam.gov.in/ajax_ctrl/states_name | HTTP 500 | 1 page load |
| https://enam.gov.in/Ajax_ctrl/trade_data_list | HTTP 500 | 1 |
| https://enam.gov.in/Ajax_ctrl/hooks_fun | HTTP 500 | 5 page loads between 15:35 and 15:39 |
| https://enam.gov.in/Ajax_ctrl/menu_activate/enam-mandi-status | HTTP 500 | 1 |
| https://enam.gov.in/Ajax_ctrl/mandi_count , https://enam.gov.in/Ajax_ctrl/state_namedetail | HTTP 500 | 1 |

### Not checked
- https://enam.gov.in/dashboard/live_price , https://enam.gov.in/dashboard/Agm_Enam_ctrl , https://enam.gov.in/dashboard/rems , https://enam.gov.in/dashboard/stakeholder-data , https://enam.gov.in/trading-details , https://enam.gov.in/commodity , https://enam.gov.in/enwr-trade , https://enam.gov.in/pop-dashboard , https://www.enam.gov.in/NAMV2/screen-board/index.html ("Live Trade"), the Gujarat list of mandis from the live site.
- https://enam.gov.in/NAMREPORT/faces/infrastructure/SLogin.jsf ("NAM Report") is a login page by its name; not opened.

---

## 10. Gujarat state agriculture / horticulture department

- Result: **did not open**. No Gujarat list of cold storages was obtained from a state site.
- The official address was not confirmed. A web search (address discovery only) returned no page of the Gujarat horticulture directorate; `doh.gujarat.gov.in` and `agri.gujarat.gov.in` were my own guesses.

### Did not open
| URL | Error | Tries |
|---|---|---|
| https://doh.gujarat.gov.in/ | Browser: "Timeout 15000ms exceeded", then a browser error page. Plain connection test: no reply in 20 s (HTTP code 000) | 2 in the browser (15:51, 15:53) + 1 plain test |
| https://agri.gujarat.gov.in/ | Browser: "Timeout 15000ms exceeded", then a browser error page | 1 (15:55) |

### Where Gujarat cold-store lists were found instead (verified, earlier sections)
- NHB ICAP detailed report: 97 NHB-assisted cold/CA stores and 256 NHM/HMNEH-assisted cold-chain components in Gujarat, with district, address and capacity (section 3a).
- NHB subsidy report by district, MoFPI list of 29 Gujarat cold-chain projects, APEDA list of 9 Gujarat packhouses.

### Leads on other domains (from the web search; not opened)
- https://gaic.gujarat.gov.in/Home/RelatedLink (Gujarat Agro Industries Corporation; the search described it as listing the Director of Horticulture)
- https://rsdebate.nic.in/bitstream/123456789/751708/1/PQ_266_06122024_S127_p56_p61.pdf (a Rajya Sabha answer that the search described as having state-wise cold storage data in an annexure)

---

# What a cold-chain tool could really pull today

Only items seen in this session. "Today" = 11 Dec 2026, from a non-Indian network exit.

| Data item | Source and URL | Level of detail | Freshness | Access method | Restrictions |
|---|---|---|---|---|---|
| Subsidised cold stores, CA stores, ripening chambers, pre-cooling units, reefer vehicles: project code, beneficiary, village/taluka address, district, year, cost, subsidy, units, capacity (MT), status | NHB ICAP detailed report, https://nhb.gov.in/OnlineClient/rptMISCrops_midh.aspx (result page `DetailReportforICAP.aspx?...`) | One row per project; any state and district; agencies NHB and NHM/HMNEH verified | Old: NHB rows end at sanction year 2018-19, NHM/HMNEH rows at 2014-15 (Gujarat) | Query form, then a pop-up page whose address can be opened directly; "Export To Excel Sheet" button exists (not tried) | No login or captcha. Slow. No coordinates, no commodity, no occupancy. Only subsidised projects. Older Modasa rows sit under district "Sabar Kantha" |
| Cold-chain totals by state and component (projects, capacity MT, subsidy) | NHB ICAP map, https://nhb.gov.in/IcapMap/ICAPMap_rpt.aspx (its JSON handler `/Handlers/GeoIndiaHandler.ashx`) | State x component | Undated; page says the base is a 2013 survey plus agency-funded stores since 2013-14 | Web page; JSON as loaded by the page | Undocumented handler; only agency "NHB" present in the data seen |
| Cold-storage-scheme subsidy released: number of projects, Rs lakh, capacity MT | NHB, https://nhb.gov.in/OnlineClient/SubsidyReleasedSummary_Rpt.aspx (Scheme 2) | State and district, any date range | Live (range up to 11/12/2026 returned data; Arvalli: 1 project, 101.260 lakh, 4,255.00 MT since 01/04/2024) | Query form, HTML tables | Totals only; the project names behind the counts did not open |
| Yearly list of NHB-subsidised projects incl. a cold-storage section: project name and address, project cost, amount released | NHB, https://nhb.gov.in/pdf/beneficiary%20list%20YYYY-YY.pdf | One row per project | Yearly, 2009-10 to 2025-26 | PDF download | No capacity column; PDF layout needs parsing; other sections list private individuals |
| Wholesale and retail price and arrival, potato ("POTATO FRESH", "POTATO STORE") and 14 other vegetables, fruits, flowers | NHB, https://nhb.gov.in/OnlineClient/MonthlyPriceAndArrivalReport.aspx?&menu.Menu=11 | 31 city centres (Ahmedabad only in Gujarat), per day | **Stale: data found only up to December 2022** (year list runs 2000-2026) | Query form, HTML table | History only. No Deesa or Modasa |
| Monthly potato / onion / tomato reports: state production, state arrivals and prices, national potato cold-storage stock, exports | NHB, https://nhb.gov.in/Statistics.aspx?Type=Reports&menu.Menu=130 | State and all-India, monthly | Stale: files from September 2017 to June 2020 | PDF downloads (90 files, irregular names) | History only |
| Approved integrated cold-chain projects (409): project, sector, district, state, approval date, cost, grant, status | MoFPI, https://www.mofpi.gov.in/api/documents/file/consolidated_list_for_website_updation_as_on_30.06.2026_1.pdf | One row per project, district level | As on 30.06.2026 | PDF | Plain download fails on a certificate error; fetched through the browser, slowly. No capacity, no address |
| Mega food parks (41): state, SPV name with place, approval date, cost, grant, status | MoFPI, https://www.mofpi.gov.in/api/documents/file/41%20MFP%20AS%20ON%2030.09.2026.pdf | One row per park | As on 30.09.2026 | PDF | Same download problem |
| APEDA-recognised packhouses (201): certificate no., name, full address with PIN, state, certificate dates, products | APEDA, https://apeda.gov.in/recognized-packhouses | One row per packhouse | Live register (certificates issued up to 09/10/2026 present) | Search form (JSON call to traceability.apeda.gov.in behind it) | No capacity; fresh fruit and vegetable export packhouses only; 9 in Gujarat |
| Export statistics for agricultural products: quantity and value | APEDA AgriExchange, https://agriexchange.apeda.gov.in/India/port/Index | By state, port, product, country; yearly (1987-88 to April-September 2026-27) and monthly option | Newest period offered: April-September 2026 | Query form, HTML table | Potato is not a separate item in the default product list; 8-digit code list did not load here |
| Weather: yesterday/today max and min temperature, humidity, rainfall, and 7-day forecast | IMD, https://city.imd.gov.in/citywx/city_weather.php?id=42539 (Deesa) and other station ids | Station/town; 64 Gujarat names; Modasa absent, Malpur and Idar present | Daily, current | Web page, no key; "Download CSV" button (not tried) | Web page, not an API. Some places are forecast-only (Malpur showed "NA" observations) |
| List and field definitions of IMD APIs | IMD, https://api.imd.gov.in/public/api_reference.html | - | Current | Web page | Using the APIs needs a key (401 without one); key is requested from an IMD nodal officer |
| Directory of e-NAM mandis: mandi, district, address, commodities | e-NAM, https://enam.gov.in/assest/download/eNAM_Directory_20210720.pdf | One row per mandi; Gujarat 122 mandis incl. Deesa and Modasa | 2021 | PDF (11 MB) | Old; PDF layout needs parsing |
| State-wise cold stores (number, MT) as of March 2014 and state-wise cold-chain requirement and gap | NCCD, https://nccd.gov.in/uploads/All_India_Cold_Chain_Infrastructure_2015_5da1279baa.pdf | State | 2014-15 | PDF (3.7 MB, slow line) | One-off study |
| CWC corporate totals: 986 warehouses, 164.15 lakh MT, 03 temperature-controlled units, 89.82% utilisation | CWC, https://cewacor.nic.in/AboutUs/CWCataGlance | All India | As of 31 March 2026 | Web page (slow JavaScript site, Hindi) | No per-warehouse data |
| Template of the data a cold-chain facility record holds (room size, capacity, temperature, humidity, loading rate, insulation, refrigeration kW) | NCCD, https://nccd.gov.in/uploads/NCCD_Basic_Data_Sheet_03aa1d1869.pdf | Form only | January 2025 | PDF | Blank form, no data |

## Not verified (do not build on these without checking)

- **AGMARKNET itself**: blocked (HTTP 403) from this network on every try. Reports, commodities, markets, history, export formats: unknown.
- **ULIP AGMARKET/01 API**: described in a ULIP document another agent downloaded (inputs state/district/commodity/arrivalDate; price fields by market and variety). Not called; needs a ULIP token. Whether it returns Deesa or Modasa potato rows is unknown.
- **e-NAM live prices and arrivals, and the live list of Gujarat mandis**: the pages exist but their data calls returned HTTP 500 today.
- **WDRA register of warehouses**: site unreachable (connection timeout, 3 tries).
- **MIDH site**: blocked (HTTP 403, 2 tries).
- **IMD API data**: needs a key; the terms of use were not seen.
- **CWC warehouse-by-warehouse list, categories and tariffs**: in a scanned annexure (needs OCR); CWC cold-store locations other than the two named in the letter: not seen. The ULIP "CWC (Warehouse)" document was not read by me.
- **Gujarat state list of cold storages**: state sites did not open; official address not confirmed.
- **NCCD 2014 baseline study** (368 pages, 11.6 MB): not downloaded; may hold district-level capacity.
- **MoFPI "Details of Total Projects ... (as on 27.10.2026)"** and the WDRA-registration notice: titles seen, files not obtained.
- **ICAP lists for agencies MOFPI, RKVY, APEDA, DMI, NCDC**, other states, and the Excel export: not tried.
- **APEDA potato-only export figures**, AgriExchange packhouse directory, port-wise and monthly outputs: not obtained.
- **A 2016 APEDA/PwC report said (by a web search) to list Gujarat cold storages**: the address returned 404.
- **data.gov.in AGMARKNET daily price dataset** (address from a web search): not opened (outside this assignment).

## Inferences made (labelled in the text above)

1. agmarknet.gov.in and midh.gov.in refuse this network by location (identical 403 pages; not stated by the sites).
2. ICAP is no longer updated (latest sanction years 2018-19 and 2014-15, while the live subsidy report shows newer Gujarat cold-store projects).
3. MoFPI's consolidated list is refreshed about quarterly (editions dated 31.03.2026 and 30.06.2026).
4. The ULIP AGMARKET service carries prices but no arrival quantity (from the field list in the document).
5. "No. of eNam Mandis 1000" on e-NAM may be a placeholder, since the count call failed.
6. The NHB 2025-26 cold-storage subsidy row at "Ramos" (101.26) and the Arvalli district total (101.260) probably refer to the same project.

## Counts

- Pages opened with content: 41 (NCCD 4, NHB 14, MoFPI 4, APEDA 4, IMD 5 plus one 401 answer, e-NAM 6 shells, CWC 4).
- Addresses that failed: 16 (AGMARKNET 7, MIDH 1, WDRA 2, Gujarat 2, NCCD 2 blank pages, IMD API 1, APEDA PDF 1), plus 6 e-NAM data calls answering HTTP 500.
- Files saved: 16 (about 30 MB) under `data-sources/downloads/` in the folders nccd, nhb, mofpi, apeda, imd, enam, cwc.
