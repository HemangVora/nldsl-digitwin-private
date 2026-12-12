# AAI website (www.aai.aero) and AAI cargo subsidiary: drill-down

Session: `aai-site`. Work done 11 Dec 2026, 14:22 to 16:25 by the machine clock (the machine prints CST, UTC+8; that is 11:52 to 13:55 IST). STATUS: FINAL.

How to read this file: every statement comes from a page opened or a file downloaded and parsed in this session. "Not seen" means I looked in the places named and did not find it. Anything I worked out rather than read is labelled "Inference". Numbers are copied as printed, with their units.

Three sources are covered, one section each:

1. www.aai.aero (the assigned site), everything except the monthly Traffic News.
2. aaiclas-ecom.org, the cargo subsidiary's e-commerce portal. www.aai.aero links to it ("Click here to visit AAICLAS Website"), so the assignment allowed drilling it.
3. aaiclas.aero, the cargo subsidiary's corporate site. Disclosure: www.aai.aero does not link to this domain on any page I opened. I reached it from a link on aaiclas-ecom.org (and aaiclas.aero links back to aaiclas-ecom.org). I opened it on the reading that it is "the cargo subsidiary's own website". If that reading is too wide, treat section 3 as a lead.

Counts: 81 pages opened (54 on www.aai.aero, 11 on aaiclas-ecom.org, 16 on aaiclas.aero), plus 34 station panels on one aaiclas.aero page. 5 files downloaded (one of them only in part). Failures: 1 page (HTTP 500), 2 file links (HTTP 404), 1 year picker (HTTP 403), 2 pages that returned the wrong content. Details are in each "Did not open" table.

## Short answer for the team

What exists that a cold-chain freight tool could use:

- A per-station facility panel for 34 AAICLAS cargo stations, with a yes/no flag "Dedicated Cold Storage" (21 stations say yes, including Ahmedabad and Surat), agencies present, and equipment counts. No capacities. (Section 3.)
- Cargo tariff schedules as page text, with separate rates for perishable cargo and for cargo "stored in cold storage". (Section 2.)
- AAICLAS Annual Report FY 2024-25: top ten stations by tonnage, region totals, and a 60-airport presence list that places Ahmedabad, Surat, Vadodara, Hirasar (Rajkot), Jamnagar and Bhavnagar. (Section 3.)
- Older cargo detail pages for Chennai and Lucknow on www.aai.aero with cold storage figures (Chennai 40 MT perishable centre, 0 to 10 Deg. C cold store; Lucknow 2.5 MT and "3 ton" cold stores). (Section 1.)
- Krishi Udaan 2.0 scheme document with a year-by-year list of locations planned for cargo terminals (Ahmedabad and Rajkot 2022-23, Vadodara 2023-24). (Section 3.)

What is not there (where I looked is given in each section):

- No airport-wise cargo statistics on www.aai.aero outside Traffic News (other agent) and the 2012-13 to 2015-16 "Review of Traffic" PDFs.
- No cold storage capacity (tonnes, area or temperature range) for any Gujarat airport on any of the three sites.
- No cargo page content at all for Ahmedabad, Vadodara, Surat or Rajkot on www.aai.aero ("No data available.").
- No open data page, API, GIS layer or downloadable airport coordinate list on www.aai.aero.
- No commodity-wise (perishable, pharma) tonnage anywhere on the three sites.
- AAICLAS's own cargo traffic page stops at August 2021 and its year picker is broken.

## 1. Airports Authority of India website (www.aai.aero), excluding monthly Traffic News

- Portal link: https://www.aai.aero/en/corporate/resources      Checked: 11 Dec 2026, 14:22 to 16:20
- Result: opened. Very slow on first load: the browser's 15 s limit expired, text appeared after about 2.5 minutes and the page reported "complete" after about 5 minutes. Later pages took 15 to 75 s. Page title: "Public Documents | AIRPORTS AUTHORITY OF INDIA". Footer: "Last Updated Date : 11 Dec, 2026".
- What the portal link really is: not a traffic statistics page. It is a document library called "Public Documents" under the "Public Info" menu (mostly circulars). The airport-wise monthly statistics are under "Business Info > Traffic News" (https://www.aai.aero/en/business-opportunities/aai-traffic-news), which agent `aai-traffic` covers. I did not open it.
- Site technology seen in page source: Drupal 7.
- Transfer speed measured from this machine: 7,645 to 9,962 bytes per second on file downloads (three measurements). A 26 MB PDF needs about 45 to 55 minutes. This shaped what could be downloaded (see "Not checked").
- Login gate seen on every page: an "Emp Login" box asking for username, password and a maths captcha. Not used.

### Site map

Top navigation as shown on every page (read 14:27), plus the sitemap page. OPENED = I opened it.

| Menu group | Item | URL (under https://www.aai.aero unless full) | Opened? | Carries data or documents? |
|---|---|---|---|---|
| Home | Home | /en | OPENED | News tickers and links only. No cargo link, no link to the cargo subsidiary's site. |
| About Us | AAI at a Glance | /en/corporate/organization | OPENED | Text with national totals for 2023-24 (see "What is inside"). |
| About Us | Mission & Vision; AAI Board; Organizational Structure; Chairman's Message; AAI Corporate Film | /en/corporate/mission-vision, /en/corporate/aai-board-member, /en/corporate/origanization-structure, /en/corporate/chairmans-message, /en/corporate/aai-corporate-film | no | Not opened (corporate text, people, video by title). |
| Business Info | Traffic News | /en/business-opportunities/aai-traffic-news | no (agent `aai-traffic`) | Monthly traffic statistics (other agent). |
| Business Info | Annual Reports > AAI | /en/business-opportunities/investors-annual-reports | OPENED | 16 annual report PDFs. |
| Business Info | Annual Reports > Operational Subsidiaries > AAI Cargo Logistics & Allied Services Company Limited | /en/business-opportunities/investors-operational-subsidiaries1 | OPENED | 3 balance sheet PDFs only. |
| Business Info | ... > Chandigarh International Airport Limited; Deoghar Airport Limited | /en/business-opportunities/investors-operational-subsidiaries2, ...subsidiaries3 | no | Not opened. |
| Business Info | MoU between AAI & MoCA | /en/mou-between-aai-moca | OPENED | 12 MoU PDFs, 2015-16 to 2026-27. |
| Business Info | Traffic Survey Result | /en/business-opportunities/traffic-survey-result | OPENED | Passenger service quality surveys (ACI-ASQ, CSS) as PDFs. Despite the name, not traffic counts. |
| Business Info | Corporate Plan | https://www.aai.aero/sites/default/files/AAI_CORPORATE_PLAN_2017-26_with_revised_vision_&_mission.pdf | size checked only | One PDF, 25,374,448 bytes, last-modified 28 Aug 2024. Not downloaded. |
| Services | Air Navigation Services > ATM; CNS | /en/services/air-traffic-management, /en/services/communication-navigation-surveillance-planning | no | Not opened. |
| Services | Airport Services > Airports Charges | /en/services/airport-charges | OPENED | Aeronautical tariff order PDFs. No cargo tariff. |
| Services | Airports Credit Policy; Fire Services | /en/services/airport-creditpolicy, /en/services/fire-service | no | Not opened. |
| Tender | Tender Search, E-Tender, Notice Inviting Tenders, Restraint on Issue of Tender, Contract Award, Status of Tenders/Contracts, Independent External Monitors | /en/tender/... , /en/corporate/status-of-tenders-contracts, /en/iem | no | Tenders, not opened. |
| Vigilance | About Us, Citizen Charter, Role & Functions, Publications, Systemic Improvement, Integrity Pact, Do Not Pay Bribe, Photo Gallery, Contact, Online Vigilance Complaint (https://cmsvig.aai.aero/) | /en/vigilance/... | no | Not opened. |
| Public Info | Citizen Charter | /en/business-opportunities/citizen-charter | no | Not opened. |
| Public Info | Right to Information | /en/rti | OPENED | RTI index: act, officer lists, Section 4(1)(b) information, RTI application and appeal lists (PDF), "Agreement with JVs". No cargo item by title. |
| Public Info | Public Grievance | /en/corporate/public-grievance, /en/corporate/corporate-grievance-officer | no | Not opened. |
| Public Info | Public Documents (the portal link) | /en/corporate/resources | OPENED | 441-item document library (see below). |
| Public Info | AAI Startup Initiative; Sports Control Board; Major Procurement Projections; No Cost No Commitment Policy; Latest Updates on Rules & Policies; AAI ISO Certification; Best Practices > New Initiatives | /en/important-links/aai-startup-initiative-innovate-airports, /en/important-links/aai-sports-control-board, /en/corporate/procurement-projections, /en/corporate/procurementud, /en/corporate/latest-rules-policies, /en/business-opportunities/aai-iso-certification, /en/new-initiatives | no | Not opened. |
| Public Info | Dashboard on Backlog Vacancies | /en/backlog-vacancies | no | Staffing by title, not opened. The only menu item called "dashboard". |
| CSR | About AAI CSR, Committee, Policy, Annual Plan, Case Stories, Programmes, Impact Assessment Reports and others | /en/corporate/about-aai-csr etc. | no | Not opened. |
| AAI Airports | Eastern / North Eastern / Northern / Southern / Western Region; Chennai; Kolkata | /en/eastern-region-airports, /en/north-eastern-region-airports, /en/northern-region-airports, /en/southern-region-airports, /en/western-region-airports | Western OPENED | Lists of airport pages. Western: Ahmedabad, Akola, Aurangabad, Bhavnagar, Bhopal, Bhuj, Diu, Goa, Gondia, Indore, Jabalpur, Jalgaon, Jamnagar, Juhu, Kandla, Keshod, Kolhapur, Mumbai, Porbander, Pune, Rajkot, Rewa, Solapur, Surat, Vadodara. |
| (not in menu) | Cargo page | /en/services/cargo/aaiclas | OPENED | Reached only from the "Cargo" link on airport pages. Short text and the link to the subsidiary's site. |
| (not in menu) | Per-airport cargo pages | /en/airports/cargo/<airport> | 30 OPENED | Content for 5 airports, "No data available." for 23, 2 unclear (table below). |
| Quick links (side strip) | Careers, Media, Medical, Grievances (airsewa.gov.in), Lost & Found, SHG Application, CPP Portal, AIM - India (aim-india.aai.aero), Nocas (nocas2.aai.aero), RCS UDAN (/en/rcs-udan), Gagan (gagan.aai.aero), Retired Emp Portal, MoCA | various | RCS UDAN OPENED | RCS UDAN: scheme documents and lists of RCS airports and routes (PDF). Others not opened. |
| Important Links (footer) | AAI Startup Initiative, Other AAI Websites Link, External Links, Union Election, NAC, GST, AAI EDCPS, Arbitration & Mediation, Voluntary Safety Reporting, App Based Cab Aggregator, FTO Slot Portal | /en/important-links/other-aai-websites, /en/important-links/external-links and others | those two OPENED | Link lists. Neither lists a cargo site. |
| Media (footer) | Press Releases, Latest News, Coverage, Photo Gallery | /en/media/... | no | News, not opened. |
| Training Centres (footer) | CATC Allahabad (catc.aai.aero), Indian Aviation Academy (iaa.edu.in), Fire Training Institutes (ftc.aai.aero, fstc.aai.aero), ASTI (asti.aai.aero) | external | no | Not opened. |
| Footer | Right to Information, Contact Us, Feedback, AAI Email, Sitemap, Privacy Policy, Disclaimer, Terms and Conditions, FAQs | /en/sitemap, /en/terms-and-conditions and others | Sitemap and Terms OPENED | Terms page: general disclaimer text. I searched the saved page text for "copyright", "reproduc" and "permission"; the only hit is a sentence about linked websites. No data licence or reuse terms for AAI's own content seen. |
| Sitemap only | Domestic Projects | /en/services/domestic-projects | OPENED | 29 small tables on terminal building projects (area, capacity, cost, dates 2018 to 2022). Stale; passenger terminals. |
| Sitemap only | Biometric Boarding System; AVSECQC (https://avsecqc.aai.aero/) | /biometric-boarding-system | no | Not opened. |

No item in the top menu or on the sitemap page contains the word "cargo" except the subsidiary's name under Annual Reports.

### Pages opened

54 pages. Grouped where the pattern is the same.

| URL | What is on it |
|---|---|
| https://www.aai.aero/en/corporate/resources | "Public Documents" library: category checkboxes (Policy, Circulars, Manuals, Reports), department list of 45 entries including "AAICLAS(Cargo)", airport list of 117 names, keyword box. Results come from https://www.aai.aero/en/corporate/resource_search. |
| https://www.aai.aero/en/sitemap | Flat list of menu links. |
| https://www.aai.aero/en | Home page. No cargo link. |
| https://www.aai.aero/en/corporate/organization | "AAI at a Glance": text with airport counts and 2023-24 totals. |
| https://www.aai.aero/en/business-opportunities/investors-annual-reports | 16 annual report links, FY 2007-08 to FY 2024-25. |
| https://www.aai.aero/en/business-opportunities/investors-operational-subsidiaries1 | Title "AAI Cargo Logistics & Allied Services Company Limited". Only three links: 2024-25, 2023-24, 2022-23 balance sheet PDFs. No text, no terminal list, no link to the subsidiary's website. |
| https://www.aai.aero/en/mou-between-aai-moca | 12 links "MoU 2015-16" to "MoU 2026-27". "Last Updated On: 12 October, 2026". |
| https://www.aai.aero/en/business-opportunities/traffic-survey-result | Two tabs: "Airports Council International - Airport Service Quality (ACI-ASQ) Survey" and "Customer Satisfaction Survey (CSS)". Quarterly score PDFs, latest "Quarter-III (July-September) 2026". 116 links. |
| https://www.aai.aero/en/services/airport-charges | Aeronautical tariff notices: "Aeronautical Tariff for Calicut International Airport w.e.f. 16.12.2026", Srinagar tariff order, "Non Major Airports Aeronautical Charges" FY 2026-27, "List of AAI Non Major Airports FY 2026-27", ANS tariff 01/10/2020 to 31/03/2030, Archives. The word "cargo" does not appear in the page text. |
| https://www.aai.aero/en/rti | RTI index (see site map). |
| https://www.aai.aero/en/rcs-udan | RCS UDAN documents; newest items "96-RCS Airports operationalized as on 13.11.2026" and "691 RCS Routes Operationalised as on 13.11.2026" (PDF). |
| https://www.aai.aero/en/terms-and-conditions | General terms. |
| https://www.aai.aero/en/services/domestic-projects | Terminal building project write-ups (Lucknow, Chennai, Guwahati, Patna, Port Blair, Tiruchirappalli, Leh, Kolkata, Dehradun, Agartala and others). |
| https://www.aai.aero/en/important-links/other-aai-websites | Five links: Kalyanmayee (kalyanmayee.aai.aero), AAI Land Requisition Portal (landmngt.aai.aero), Aeronautical Information Management (aim-india.aai.aero), FTO No Objection Certificate Application System (atm-ftonoc.aai.aero), Civil Aviation Training College (catc.aai.aero). No cargo site. |
| https://www.aai.aero/en/important-links/external-links | External link list. No link to the cargo subsidiary's site. |
| https://www.aai.aero/en/western-region-airports | 25 airport names (listed in the site map table). |
| https://www.aai.aero/en/airports/ahmedabad (lands on /en/airports-ahmedabad) | Only a notice that the airport was taken over by AIAL (Adani) for 50 years w.e.f. 07.11.2020, with two PDFs (`CoD-Notification-Ahmedabad.pdf`, `Concession-Agreement-Ahmedabad-Airport.pdf`) and a link to https://ahmedabad.adaniairports.com/. No airport data. |
| https://www.aai.aero/en/airports/vadodara | News PDFs, contact block, sub-pages (flight schedule, passenger info, transport, city info, security info, FAQs), a Google Maps link carrying coordinates 22.3324668,73.2148654, and a "Cargo" link that goes to the generic page /en/services/cargo/aaiclas. |
| https://www.aai.aero/en/airports/flights-schedule/vadodara | Two buttons, "Download Arrival Flight Schedule" and "Download Departure Flight Schedule", and a disclaimer that times are tentative. No table on the page. Buttons not clicked. |
| https://www.aai.aero/en/airports/surat | Airport page; "Cargo" link goes to /en/airports/cargo/surat. |
| https://www.aai.aero/en/airports/rajkot | Text on the new greenfield airport at Hirasar (2534 acres, Rs. 1405 Cr as printed), PDF `Hirasar_July%202023_0.pdf`, "Cargo" link to the generic page. |
| https://www.aai.aero/en/airports/mumbai | "No data available." in each block; "Cargo" link goes to /en. |
| https://www.aai.aero/en/airports/chennai | Airport page; "Cargo" link to the generic page. |
| https://www.aai.aero/en/services/cargo/aaiclas | Text: "AAI has capability of handling needs of express and general cargo with facilities for temperature sensitive cargo, perishable, pharmaceutical and dangerous goods"; says AAICLAS was incorporated on 11th August 2016; link "Click here to visit AAICLAS Website" to http://aaiclas-ecom.org/. No list of terminals, no figures. |
| https://www.aai.aero/en/airports/cargo/<airport> for 30 airports | See the next table. |

Per-airport cargo pages (text of 28 saved in `downloads/aai-site/aai_airport_cargo_pages/`; Surat and Vadodara were read on screen):

| Airport page | Result |
|---|---|
| chennai | Long page. Says cargo terminal established 1 Feb 1978. Export facility 17,828 Sqm, 02 ETVs with 178 multilevel stackers, "Centre for perishable cargo storage facility with a holding capacity of 40 MT", 10 x-ray machines. Import facility 42,000 Sqm, "temperature controlled cold storage consisting 03 chambers for storage of perishable cargo such as Pharmaceuticals, Fruits, Vegetables, Meat", ASRS with 8000 bins. "New cold storage facility has been commissioned at Import Phase-III effective from May 2014 which have a temperature of 0 – 10 Deg. C". Average 700 MT per day (Export 350, Import 350). Tariff table headed "[Period of validity (2013 – 2016)]". Stale. |
| lucknow | Terminal areas; "Cold Storage Room - 20 Sq Mtrs"; "Cold Storage facility(3 ton) Available for perishable Cargo"; "Walk-in type cold storage for perishables. Capacity 2.5 MT." Table "International Cargo Handled", FY 2002-2003 to 2018-19. Examples: 2018-19 Export 3341.00 MT, Import 307.00 MT, Total 3648.00 MT; 2017-18 Export 3596.00, Import 402.0, Total 3998.00 MT. Stops at 2018-19. |
| jaipur | Three terminals: about 2000 sqm domestic by AAI; 723.97 Sq Mt international by Rajasthan Small Scale Industries; 191.4 Sq Mt Jaipur Gems Stone Exchange. |
| varanasi | Two lines: cargo complex is in the premises of UP Export Co. Ltd. |
| trivandrum | Headings Terminal / Airlines Handled / Commodities handled / Facility; "The cargo handling (Import and Export) at Trivandrum is handled by M/s.KSIE (A Kerala State Government Enterprise)"; airline names. |
| surat, vadodara, ahmedabad, rajkot, kolkata, amritsar, coimbatore, goa, guwahati, indore, pune, madurai, bhubaneswar, tiruchirapalli, calicut, visakhapatnam, patna, raipur, ranchi, bagdogra, aurangabad, srinagar, bhopal (23 pages) | "No data available." |
| mangalore, portblair | Unclear. See "Did not open". |

### The document library ("Public Documents")

How verified: the page's search button sends the filter form to https://www.aai.aero/en/corporate/resource_search (seen in the site's own script aai.js). On my load the button's script had not attached, so I sent the same form request from inside the page. Results come back as one HTML list with no pagination. Full list of titles, links and labels saved at `~/nldsl-digitwin/tools/scratch-aai-site/doclib_all.tsv`.

- No filter: 441 items. By category label: Circulars 228, Reports 127, Manuals 40, Policy 20, no category shown 26. By file type of the link: 311 PDF, 29 XLSX, 13 PPT, 1 XLS; 87 items have a title but no file link.
- Department "AAICLAS(Cargo)" (filter value 13): 1 item only, "Appointment of Independent External Monitor (IEM) in AAICLAS", https://www.aai.aero/en/system/files/resources/Document_260903_173601.pdf?download=1 (Circulars). Not a data document; not downloaded.
- Category "Reports" (filter value 1075): 127 items, in these groups (titles and links seen, files not opened):
  - Customer satisfaction / ACI ASQ survey score sheets, 2013 to 2018 (about 75 PDFs).
  - RCS UDAN weekly and cumulative reports as XLSX; dates in titles run from "07th October to 14th October 2019" to "6th-12th June 2022" (30 files), plus "unserved_RCS_Airports 1&2" (PDF).
  - "Review of Traffic at Indian Airports" annual PDFs, 2012-13 to 2015-16 only:
    - https://www.aai.aero/en/system/files/resources/AnnualReviewTraffic2012-13.pdf?download=1
    - https://www.aai.aero/en/system/files/resources/Review_Traffic_2013-14.pdf?download=1
    - https://www.aai.aero/en/system/files/resources/Review_Traffic_2014-15.pdf?download=1
    - https://www.aai.aero/en/system/files/resources/Review_Traffic_2015-16_21nov16.pdf?download=1
  - Safety booklets, vigilance presentations (PPT), "Report of IMG: Norms and Standards for Determining the Capacity of Airport Terminals" (https://www.aai.aero/en/system/files/resources/IMG_Norms1_3.pdf?download=1), an EIA test report (Dehradun), a noise mapping report (Chennai).
- Category "Policy" (value 1044): 20 items. None about cargo by title.
- Category "Manuals" (value 1074): 40 items (safety, ATS, CNS, Commercial Manual 2019 and amendments, Procurement Manual and others). None about cargo by title.
- Keyword box: "cargo" 0 results, "cold" 0, "perishable" 0, "pharma" 0, "freight" 0, "temperature" 0. Each returned "No data available for matching search criteria." Control searches: "Traffic" returned 18 items and "AAICLAS" returned 1, so the search works. Inference: it matches titles only.
- Other items that may matter to a freight tool (by title only, not opened): "Regarding Major Airports" (https://www.aai.aero/system/files_force/filefield_paths/declaration-of-major-airports.docx_.pdf?download=1); Concession Agreements for Ahmedabad, Lucknow, Mangaluru, Jaipur, Guwahati, Thiruvananthapuram airports (Ahmedabad: https://www.aai.aero/en/system/files/resources/Ahmedabad-Airport.pdf?download=1); AAI (Ground Handling Services) Regulations 2018 and amendments; "AAI Corporate Plan 2017-26".

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Public Documents library | https://www.aai.aero/en/corporate/resources | HTML list linking PDF, XLSX, PPT, XLS | All India; one row per document | Titles from 2012-13 to 2025 | Not stated | Open, no login | Sent the site's own search form; counted 441 items; saved list |
| AAI Annual Reports | https://www.aai.aero/en/business-opportunities/investors-annual-reports | PDF, one per year | National totals (freight split international / domestic); no airport-wise cargo in the pages I read | FY 2007-08 to FY 2024-25; 16 files; 2008-09 and 2017-18 not listed | Not stated (Inference: yearly) | Open | Opened the page; downloaded part of FY 2024-25 and read it |
| AAICLAS balance sheets | https://www.aai.aero/en/business-opportunities/investors-operational-subsidiaries1 | PDF | Company level | FY 2022-23, 2023-24, 2024-25 | Not stated | Open | Links seen; size of 2024-25 file checked (4,839,234 bytes); not downloaded |
| AAI Corporate Plan 2017-26 | https://www.aai.aero/sites/default/files/AAI_CORPORATE_PLAN_2017-26_with_revised_vision_&_mission.pdf | PDF, 25,374,448 bytes | Not known | 2017-26 by title | Not stated | Open | Size and date checked; not downloaded |
| Per-airport cargo pages | https://www.aai.aero/en/airports/cargo/chennai (same pattern for other airports) | HTML text and tables | One airport per page; content only for Chennai, Lucknow, Jaipur, Varanasi, Trivandrum | Chennai tariff 2013 to 2016; Lucknow tonnage 2002-03 to 2018-19 | Not stated; content is old | Open | Opened 30 pages; text saved |
| "AAI at a Glance" totals | https://www.aai.aero/en/corporate/organization | HTML text | AAI-run airports total and all-India total | 2023-24 | Not stated | Open | Read on page |
| Review of Traffic at Indian Airports | four URLs listed above | PDF | Not opened | 2012-13 to 2015-16 | Not stated | Open | Links seen in library; not opened |
| RCS UDAN weekly reports and airport/route lists | https://www.aai.aero/en/rcs-udan and the library | XLSX (2019 to 2022), PDF (lists as on 13.11.2026) | Not opened | Oct 2019 to Jun 2022 (XLSX); Nov 2026 (PDF lists) | Not stated | Open | Titles and links seen; not opened |
| MoU between AAI and MoCA | https://www.aai.aero/en/mou-between-aai-moca | PDF | AAI level targets (not opened) | 2015-16 to 2026-27 | "Last Updated On: 12 October, 2026" | Open | Links seen; not opened |
| Airport charges (aeronautical tariffs) | https://www.aai.aero/en/services/airport-charges | PDF | Per airport or airport group | Current orders dated 2026; archive link | Not stated | Open | Page read; files not opened |
| Traffic Survey Result (service quality) | https://www.aai.aero/en/business-opportunities/traffic-survey-result | PDF | Airport scores (by title) | Quarterly, up to Jul-Sep 2026 | Not stated (titles are quarterly) | Open | Page read; files not opened |
| Flight schedule per airport | https://www.aai.aero/en/airports/flights-schedule/vadodara | Download buttons; format not checked | One airport | Not known | Not stated | Open | Page read; buttons not clicked |

### What is inside

AAI Annual Report FY 2024-25 (https://www.aai.aero/sites/default/files/Final_AAi_Annual%20Report_English_29%20jan.pdf, 26,035,973 bytes, last-modified 30 Jan 2026, 188 pages). I downloaded 11,075,521 bytes by byte ranges (bytes 0 to 7,942,207; 9,690,818 to 12,424,130; and the last 400,000) and read PDF pages 1 to 63 and printed pages 70 to 88. Printed page number = PDF page number minus 1. Partial file: `downloads/aai-site/AAI_Annual_Report_FY2024-25_PARTIAL.pdf` (holes are zero-filled; only the pages named can be read).

- Contents page: About AAI p05, Board's Report p20, MD&A p34, Corporate Governance p64, Capital Schemes (Region-Wise) p70, CSR p90, Sustainability p108, MoU Parameters p112, Financial Statements p116.
- PDF page 24 (printed 23), table "Traffic Handled (2024-25 Vs 2023-24)":

  | Item | 2024-25 | 2023-24 | Change |
  |---|---|---|---|
  | Aircraft movements ('000), International | 465.12 | 425.17 | 9.4% |
  | Aircraft movements ('000), Domestic | 2,421.93 | 2252.46 | 7.5% |
  | Aircraft movements ('000), Total | 2887.05 | 2677.63 | 7.8% |
  | Passengers (Million), International | 77.06 | 69.64 | 10.7 |
  | Passengers (Million), Domestic | 334.70 | 306.83 | 9.1 |
  | Passengers (Million), Total | 411.77 | 376.47 | 9.4 |
  | Freight (in '000 MT), International | 2325.10 | 2045.51 | 13.7 |
  | Freight (in '000 MT), Domestic | 1394.17 | 1320.18 | 5.6 |
  | Freight (in '000 MT), TOTAL | 3719.26 | 3365.69 | 10.5 |

- PDF page 28: list of subsidiaries and joint ventures, including AAICLAS (100%) and Dholera International Airport Company Limited (51%).
- PDF page 54: describes an internal "Air Traffic Data Management System (ATDM)" module holding daily and monthly traffic data including cargo. Nothing on the website gives public access to it.
- PDF page 56: SWOT weakness "Limited Cargo and Non-Aero Diversification".
- Annexure 3 "Details of Capital Schemes (Region-Wise)", printed pages 70 to 88. One table heading reads "(Amount in ₹ Crores)" (printed p.85). The word "cargo" appears in five rows only:
  - Hisar: "Construction of Integrated Terminal Building, Cargo Terminal, ATC Tower cum Technical Block ..." 660.80, Apr-27 (printed p.73).
  - Lucknow: "Construction of AAICLAS Cargo at Lucknow (Balance work)", "Planning Stage" (printed p.76).
  - Chennai: "... construction of cargo bays in the Old ceremonial lounge and Air India Cargo location ..." 14.56, Jul-24 (printed p.77).
  - Kolkata: "Construction of Common User Domestic Cargo Terminal (CUDCT) at NSCBI Airport, Kolkata. SH: Construction of a subway/ underpass ..." 229.43, Jun-26 (printed p.82; the row layout in the extracted text is tight, so check the figure against the PDF before use).
  - Imphal: "Construction of International cargo terminal at Imphal Airport." 16.22*, Oct-24 (printed p.87, table "Capital Schemes Completed").
- Gujarat rows in Annexure 3, Western Region (printed pp.84 to 86), none of them cargo: Vadodara "Resurfacing of Runway and Taxiway at C.A. Vadodara." 24.22, Jun-24; Rajkot "Construction of Greenfield Airport at Hirasar (Rajkot)." 1307.96, Dec-24; Surat "Extension of Terminal Building" 178.41, Sep-23, "Extension of Apron and construction of Parallel Taxi Track" 90.93, Mar-25, "Construction of Canopy" 23.28, Jan-24, "Reconfiguration of existing Terminal Building" 49.80, May-25; Dholera "Development of New Greenfield Airport at Dholera, Ahmedabad (Gujarat)." 1,305.00, Jun-26; Bhuj 9.75, Dec-25; Kandla 18.77; Keshod 363.10. I did not record which sub-table (completed, ongoing, planning) each row sits in.
- No airport-wise cargo table in the pages read.

"AAI at a Glance" page text: "AAI owns 134 Operational Airports, which include 26 International Airports (including 3 Civil Enclaves), 12 Custom Airports (including 4 Civil Enclaves) and 96 Domestic Airports (including 22 Civil Enclaves)." For 2023-24, at AAI airports "(excluding JV and PPP Airports)": freight handled 688.38 thousand MT [International 338.85 & Domestic 349.53]. All Indian airports together: freight 3365.68 thousand MT [International 2045.51 & Domestic 1320.17].

Annual report list (all under https://www.aai.aero/sites/default/files/): FY 2024-25 `Final_AAi_Annual%20Report_English_29%20jan.pdf`; 2023-24 `AAI%20AR_2024_ENG_05.12.2024.pdf`; 2022-23 `AAI_AR_2023_ENG_LARGE.pdf`; 2021-22 `AAI_Annual_Report_English_Final.pdf`; 2020-21 `Eng_AAI_Annual_Report_2021_for_web.pdf`; 2019-20 `AAI_Annual_Report_English.pdf`; 2018-19 `annual-report-2018-19.pdf`; 2016-17 `AAI%20Annual%20Report%202016-17%20English.pdf`; 2015-16 `ENGLISH-ANNUAL-REPORT15-16-080117.pdf`; 2014-15 `AAI-Annual-Report2014-15English.pdf`; 2013-14 `AAI%20Feedback%20ver%204_0.pdf`; 2012-13 `AR18_English-2012-13-060514.pdf`; 2011-12 `AAI_Annual_report_2012_Eng_11jan13.pdf`; 2010-11 `eng_report_2011.pdf`; 2009-10 `Annual_Report_Eng_2009-10.pdf`; 2007-08 `Annual_Report_2007_08_English.pdf`.

AAICLAS balance sheets (same folder): `Balance%20sheet%20FY%2024-25%20Signed%20on%2010.10.25.pdf`, `Balance%20Sheet%20FY%2023-24%20Signed%20on%2020.09.24.pdf`, `Balance%20Sheet%20FY%2022-23%20Signed%20on%2021.09.23.pdf`.

MoU files: https://www.aai.aero/sites/default/files/MOU-2015-16.pdf through `MOU-2019-20.pdf`, `MoU_2020-21_Exemption.pdf`, `MoU_2021-22_Exemption.pdf`, `MoU_2022-23.pdf`, `MoU_2023-24_(Signed_Copy).pdf`, `MoU_2024-25.pdf`, `MoU_2025-26.pdf`, `MoU_2026-27.pdf`.

Airport coordinates: the only coordinates I saw are inside the Google Maps link on the Vadodara airport page (22.3324668,73.2148654). No coordinate table or map layer.

### Cold-chain content

- Generic cargo page: one sentence saying AAI has "facilities for temperature sensitive cargo, perishable, pharmaceutical and dangerous goods". No list, no figures.
- Chennai cargo page: 40 MT perishable centre (export); import cold storage of 03 chambers for pharmaceuticals, fruits, vegetables, meat; cold storage at Import Phase-III from May 2014 at 0 to 10 Deg. C. Page content dates from about 2013 to 2016 by its own tariff heading.
- Lucknow cargo page: "Cold Storage Room - 20 Sq Mtrs", "Cold Storage facility(3 ton)", "Walk-in type cold storage for perishables. Capacity 2.5 MT."
- Gujarat: not seen. The cargo pages for Ahmedabad, Vadodara, Surat and Rajkot each say "No data available." The four airport main pages carry no cargo or cold storage text.
- Annual Report FY 2024-25: I searched the text of PDF pages 1 to 63 and printed pages 70 to 88 for perish, cold, pharma, temperature, reefer, vaccine and Krishi. No hits.
- Document library: keyword searches for cold, perishable, pharma, temperature, cargo, freight each returned 0 items.
- No commodity-wise tonnage (perishable, pharma) seen on any page opened.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.aai.aero/en/airports/cargo/mangalore | Page loaded with title "International Kite Festival \| AIRPORTS AUTHORITY OF INDIA" and no cargo block; only footer text was captured. Not the expected page. | 2 (the result of the first try was not kept in my notes) |
| https://www.aai.aero/en/airports/cargo/portblair | Same as above. | 1 |
| https://www.aai.aero/sites/default/files/Final_AAi_Annual%20Report_English_29%20jan.pdf (whole file) | Not an error: the standard download stopped at its 240 s limit with 1.95 MB of 26 MB (link speed about 8 to 10 KB/s). Read in part by byte ranges instead. | 1 full try, then ranges |

### Not checked

- Traffic News (other agent).
- Annual Report FY 2024-25: PDF pages 64 to 70 (end of MD&A, Corporate Governance), printed pages 89 to 187 (end of Capital Schemes, CSR, Sustainability, MoU Parameters at printed p112, Financial Statements). Not downloaded because of link speed.
- The 15 older annual reports, the Corporate Plan PDF (25,374,448 bytes), the three AAICLAS balance sheets, the 12 MoU PDFs, the four "Review of Traffic" PDFs, the RCS UDAN XLSX files, the airport charges PDFs: links recorded, files not opened.
- Airport pages other than Ahmedabad, Vadodara, Surat, Rajkot, Mumbai, Chennai. Delhi was not opened. Region pages other than Western were not opened.
- Cargo pages for airports other than the 30 listed (for example Bhavnagar, Jamnagar, Bhuj, Kandla, Porbandar, Keshod, Jammu, Leh, Tirupati, Vijayawada, Hubballi).
- Vadodara sub-pages other than the flight schedule; the flight schedule download buttons.
- Menu sections marked "no" in the site map table (Tender, Vigilance, CSR, Media, Citizen Charter, grievance pages, Startup, procurement pages, Rules & Policies, ISO, New Initiatives, backlog vacancies dashboard, ATM, CNS, Credit Policy, Fire Services, Chandigarh and Deoghar subsidiary pages, Biometric Boarding System, RTI sub-pages, airport charges archive, Privacy Policy, Disclaimer, FAQs, Contact Us, Feedback).
- Hindi version of the site.
- Open data, API, GIS: I looked at the top menu, the sitemap page, the home page links, the "Other AAI Websites" page and the "External Links" page. I saw no item named open data, API, GIS, map or data download. I did not test for hidden endpoints.

### Leads on other domains

- https://ahmedabad.adaniairports.com/
- https://aim-india.aai.aero/
- https://nocas2.aai.aero/
- https://gagan.aai.aero/
- https://landmngt.aai.aero/
- https://atm-ftonoc.aai.aero/
- https://avsecqc.aai.aero/
- https://cmsvig.aai.aero/
- https://sansad.in/ls
- https://sansad.in/rs
- https://airsewa.gov.in/ (named in the quick links; exact URL not copied)

## 2. AAICLAS e-commerce portal (aaiclas-ecom.org)

- Portal link: http://aaiclas-ecom.org/ (redirects to https://www.aaiclas-ecom.org/Live/index.aspx)      Checked: 11 Dec 2026, 14:50 to 15:45
- Result: opened. Reached from the link "Click here to visit AAICLAS Website" on https://www.aai.aero/en/services/cargo/aaiclas. Footer: "© 2016 AAICLAS", built by "Hans Infomatic Pvt. Ltd." Speed about 17 KB/s.
- Gates: "New User Registration" (Term.aspx) and "Member Login". Not used.

### Pages opened

11 pages, all under https://www.aaiclas-ecom.org/Live/.

| URL | What is on it |
|---|---|
| index.aspx | Home. Menu: Corporate (AboutUs.aspx, Vision.aspx, Disclaimer.aspx, RTI.aspx, CSR_Activities.aspx, SafetyPolicy.aspx); Cargo Operations (Term.aspx, ChargesCalculator.aspx, DefaultCMS.aspx?LinkID=mnuCargoProcedures, ...mnueTradeServices, ...mnuCargoTariff); Cargo Tracking (ExportCargoTracking.aspx, ImportCargoTrackingNew.aspx); FAQs; NewsEventCMS.aspx; NotificationCMS.aspx; ContactCMS.aspx?LinkID=mnuContact; Career.aspx; Tender.aspx. A "Krishi Udaan 2.0" link goes to https://aaiclas.aero/news/details/6. |
| AboutUs.aspx | Company description. |
| RTI.aspx | Content area empty. |
| DefaultCMS.aspx?LinkID=mnuCargoTariff | Full schedule of charges as page text (see below). Text saved: `downloads/aai-site/aaiclas-ecom_CargoTariff_page_text.txt`. |
| DefaultCMS.aspx?LinkID=mnuCargoProcedures | Collapsed sections, including a table of cargo operations at 27 airports and a facilities matrix for 6 airports. Text saved: `downloads/aai-site/aaiclas-ecom_CargoProcedures_page_fulltext.txt`. |
| DefaultCMS.aspx?LinkID=mnueTradeServices | Citizen Charter and Web-EDI handbook sections (collapsed; not extracted). |
| DefaultCMS.aspx?LinkID=mnuFAQs | FAQ sections: website overview, GSTN list, cargo operations (not extracted). |
| ContactCMS.aspx?LinkID=mnuContact | Contact table for 25 terminals and helplines for Chennai and Kolkata. Table saved: `downloads/aai-site/aaiclas-ecom_Contact_terminals_table.txt` (it holds officials' names and phone numbers; this report lists airports only). |
| ChargesCalculator.aspx | Public calculator form (see below). |
| ExportCargoTracking.aspx | Public form: location and AWB number; result headings AWB, shipping bill, payment, activity, ULD, EGM details. Needs a real AWB number; not submitted. |
| ImportCargoTrackingNew.aspx | Public form: AWB/HAWB; result headings IGM, DO, BC, BOE, location, gate pass. Not submitted. |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Cargo tariff schedule (AAI airports under AERA other than Chennai and Kolkata) | https://www.aaiclas-ecom.org/Live/DefaultCMS.aspx?LinkID=mnuCargoTariff | HTML text | One schedule for a group of airports; rate per kg and minimum per consignment by cargo class | Cites "Authority Order No. 11/2010-11 dated 05.01.2011" | Not stated | Open | Page read; text saved |
| Kolkata international cargo tariff | https://aaiclas-ecom.org/Live/images/tarrif/international_cargo_tarrif_kolkata.pdf | PDF, scanned, 4 pages, 578,444 bytes | Kolkata | 01.04.2019 to 31.03.2024 | Not stated | Open | Downloaded; page 1 read from image; other pages by OCR |
| Kolkata domestic cargo tariff | https://aaiclas-ecom.org/Live/images/tarrif/Domestic_cargo_tarriff_kolkata.pdf | PDF, scanned, 5 pages, 673,837 bytes | Kolkata | Same control period | Not stated | Open | Downloaded; OCR only |
| "Present Status of International, Domestic & Courier Cargo Operations" | https://www.aaiclas-ecom.org/Live/DefaultCMS.aspx?LinkID=mnuCargoProcedures | HTML table | 27 airports; existing and proposed operation types | Undated | Not stated | Open | Read from page source (collapsed section); text saved |
| "Facilities Available at International Airports" | same page | HTML table | 6 airports (MAA, CCU, CJB, ATQ, LKO, IDE); yes/no per facility | Undated | Not stated | Open | Same |
| Terminal contact table | https://www.aaiclas-ecom.org/Live/ContactCMS.aspx?LinkID=mnuContact | HTML table | 25 terminals | Undated | Not stated | Open | Page read; table saved |
| Charges Calculator | https://www.aaiclas-ecom.org/Live/ChargesCalculator.aspx | Web form | 13 locations | Live tool | Not stated | Open form, no captcha, no login | Form read; one test did not return figures |
| Export and import cargo tracking | https://www.aaiclas-ecom.org/Live/ExportCargoTracking.aspx and .../ImportCargoTrackingNew.aspx | Web form | One consignment per query | Live tool | Not stated | Open form; needs an AWB number | Form read; not submitted |

### What is inside

Cargo Tariff page.

- 1.1 Chennai: "Refer AERA Order No. 16/2020-21" with a link to aera.gov.in (lead).
- 1.2 Kolkata: the two PDFs above.
- 1.3 Other AAI airports, citing Authority Order No. 11/2010-11 dated 05.01.2011:

  | Charge | General | Special | Perishable | Valuable |
  |---|---|---|---|---|
  | Export TSP, Rs per kg (minimum per consignment) | 0.74 (125.00) | 1.47 (245.00) | 0.74 (125.00) | - |
  | Export demurrage, Rs per kg (minimum) | 0.76 (125.00) | 1.50 (245.00) | 0.76 (125.00) | - |
  | Import TSP, Rs per kg (minimum) | 4.96 (135.00) | 9.89 (265.00), "Special and Valuable" | - | as Special |
  | Import demurrage, Rs per kg per day, three slabs (minimum) | 1.44 / 2.87 / 4.31 (325.00) | 2.87 / 5.73 / 8.60 (640.00) | - | 5.73 / 11.47 / 17.20 (1280.00) |

  Export free period: one working day. Import free period: 72 hrs. 20% discount between 1000 and 1500 hrs. MOT Rs. 200.00 per consignment.
- Domestic outbound and inbound: General minimum 110, 0.75 per kg; Special (AVI) 220.00, 1.50; "PER/DGR/VAL" 220.00, 1.50; demurrage or storage per day at the same rates, with the line "PER/DGR/VAL (If cold storage is used) 220.00 / 1.50"; courier 120.00, 1.00. Airline handling charges: unloading or loading 100.00 minimum per flight, 0.75 per kg; container or pallet 250.00, 1.33 and 1.03 per kg.
- The page states that Chennai, Kolkata, Jaipur, Calicut, Goa, Pune, Trivandrum & Guwahati are the major airports.

Kolkata tariff PDFs: scans of "AERA APPROVED TARIFF CARD ... (AAICLAS) ... Netaji Subhas Chandra Bose International Airport, Kolkata for the 1st Control Period (01.04.2019 to 31.03.2024)", "Order no. 60/2020-21 dated 31.12.2020". Read from the page 1 image of the international file, existing up to 31.03.2021 then with effect from 01.04.2021 to 31.03.2024: Export TSP General 0.91 then 1.01 Rs per kg (minimum 160.00 then 178.40); Special & Valuable 1.79 then 2.00 (305.00 then 340.08); Perishable 0.91 then 1.01 (160.00 then 178.40). Export demurrage General 0.93 then 1.04; Special & Valuable 1.86 then 2.07; Perishable 0.93 then 1.04. Export free period 12 hours. Other pages were read by OCR only; digits there are not verified (for example import free storage 48 hrs, X-ray charge 0.83 per kg with minimum 112).

Cargo operations table, 27 airports (existing; proposed in brackets): Ahmedabad (International Cargo, Common User Domestic Cargo Terminal, CPC under O&M); Amritsar (International, Domestic, CPC); Aurangabad (CUDCT; International proposed); Bagdogra (CUDCT); Bhubaneswar (International, CUDCT); Calicut (International Export; CUDCT and parallel international proposed); Chennai (International, CUDCT, International Courier); Coimbatore, Goa, Guwahati, Indore (International, CUDCT); Jaipur (CUDCT; International proposed); Lucknow (International, CUDCT); Kolkata (International, CUDCT; International Courier proposed); Madurai, Mangalore (International, CUDCT); Port Blair (CUDCT); Pune (International; CUDCT proposed); Raipur, Ranchi (CUDCT); Srinagar (Domestic; CUDCT to be established); Surat (existing column blank; CUDCT proposed); Trichy (International; International Courier proposed); Trivandrum (International, CUDCT; International Courier proposed); Varanasi (International Export, CUDCT); Vijayawada (CUDCT); Vizag (International, CUDCT). Vadodara and Rajkot are not in this table. Inference: the table is several years old (Surat is shown as only "proposed" here but has a station panel on aaiclas.aero).

Charges Calculator: location options AMRITSAR, BHUBANESWAR, CHENNAI, COIMBATORE, GOA, GUWAHATI, INDORE, JAIPUR, KOLKATA, LUCKNOW, MADURAI, PUNE, TRICHY. Commodity codes GEN, VAL, SPL, CPC, NWS, HUM; there is no perishable code. Outputs named TSP, Demurrage, Total, GST, Amount Payable. I ran one test with made-up cargo values and no personal details (Kolkata, GEN, 1 package, 100 kg): a row was added but no computed figures appeared. Not verified as working. No Gujarat airport is in the location list.

Contact table, 25 terminals. Northern: Amritsar, Ahmedabad, Jaipur, Lucknow, Varanasi. Western: Aurangabad, Goa, Indore, Pune, Srinagar (as printed). Eastern: Bagdogra, Bhubaneswar, Patna, PortBlair, Raipur, Ranchi; Kolkata. Southern: Calicut, Coimbatore, Madurai, Mangalore, Trichy, Trivandrum, Visakhapatnam; Chennai.

### Cold-chain content

- Tariff: perishable cargo has its own export rate line (same figures as general cargo). Note on the page: "Special Import cargo consists of cargo stored in cold storage, live animals and hazardous goods." Domestic line "PER/DGR/VAL (If cold storage is used)".
- Facilities matrix, columns MAA, CCU, CJB, ATQ, LKO, IDE: Cold Storage YES / YES / YES / - / Yes / -. "State of Art 'Centre for Perishable Centre'" YES / - / - / Yes / - / -. Pharma Zone YES / - / - / - / - / -. Cargo apron for freighter YES / YES / - / Yes / - / YES. Live Animal Shed YES / YES / - / - / - / -. Hazardous cargo shed YES / YES / YES / - / - / -. Bonded Trucking YES / - / YES / - / - / YES. Undated.
- No cold storage capacity figures, no temperature ranges, no Gujarat airport in the matrix.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://www.aaiclas-ecom.org/Live/images/Document%201.pdf (linked from the Cargo Tariff page) | HTTP 404 | 2 (more than an hour apart) |
| https://www.aaiclas-ecom.org/Live/images/Document%202.pdf | HTTP 404 | 2 |
| The two Kolkata tariff PDFs through the browser's own download on the www host | Reported 404; the plain download from https://aaiclas-ecom.org/... returned 200 and the files are saved | 1 failed, 1 succeeded |

### Not checked

- Vision.aspx, Disclaimer.aspx, CSR_Activities.aspx, SafetyPolicy.aspx, Term.aspx (registration terms; gate), NewsEventCMS.aspx, NotificationCMS.aspx, Career.aspx, Tender.aspx.
- Text of the eTrade Services and FAQ sections.
- Anything behind Member Login or New User Registration.
- Tracking results (need a real AWB number).

### Leads on other domains

- http://www.aera.gov.in/aera/upload/order/Order16.pdf
- https://aaiclas.aero/news/details/6

## 3. AAICLAS corporate site (aaiclas.aero)

- Portal link: https://aaiclas.aero/      Checked: 11 Dec 2026, 15:40 to 16:15
- Result: opened. Reached from the "Krishi Udaan 2.0" link on the aaiclas-ecom.org home page; its Help Center page links back to http://aaiclas-ecom.org/. Not linked from any www.aai.aero page I opened. Inference: it is the subsidiary's official corporate site (it hosts AAICLAS annual reports, RTI officer details and tenders). Footer: "Powered by: Sassy Infotech Pvt. Ltd." Speed about 23 to 34 KB/s.
- Gates: "Employee Corner" (/auth) and "Customer Login". Not used.

### Pages opened

16 pages, plus 34 station panels on the Facilities page.

| URL | What is on it |
|---|---|
| https://aaiclas.aero/ | Home. Counters (see below), recruitment notices and tenders, and a link to https://aaiclas.aero//assets/uploads/Krishi_udan.pdf. |
| https://aaiclas.aero/information/details/aboutus | Company description. |
| https://aaiclas.aero/information/details/sitemap | Site list: About Us (About, Mission & Vision, Team, Social Initiatives & CSR, Quality and Safety, IEM); Services (Cargo Terminal Operator, Terminal Storage and Processing, Commodities, Facilities, Regulated Agency, ILHBSS); E-Services (New-User Registration, Tariff Calculator); News & Resources (Annual Reports, Cargo Traffic Data, Tariff Schedules, Right To Information); Media Centre; Reach Us (Contact Us, Help Center); Employee Corner. |
| https://aaiclas.aero/cargo_trafic | "Cargo Traffic Data of AAICLAS", "Source: CP & MS, AAI". Two charts with the numbers in the page script. |
| https://aaiclas.aero/ground_handling_capabilities | "Facilities": a station picker with 34 stations. |
| https://aaiclas.aero/information/details/cargo_terminal_operator | Says the Cargo Terminal Operator concept runs since February 2021, introduced at Chennai and Kolkata. |
| https://aaiclas.aero/information/details/terminal_storage_processing | "50+ facilities at 25+ airports pan India". Warehousing list: Cold Storage, Pharma Products, Agriculture Products, Marine Products, Meat And Meat Products, Floriculture Products, Food Products, Live Animals, Dangerous Goods, Valuable Goods. No figures. |
| https://aaiclas.aero/information/details/regulated_agency | Says AAICLAS is a BCAS certified Regulated Agent and EU RA3 validated; RA services at Chennai, Kolkata, Surat, Bhopal. |
| https://aaiclas.aero/annualreport | Years 2017-2018 to 2024-2025; PDF viewer showing https://aaiclas.aero/uploads/annual_report/Annual_Report_FY_2024-25.pdf. |
| https://aaiclas.aero/annualreturn | Years 2020-2021 to 2024-2025; viewer showing https://aaiclas.aero/uploads/annual_return/Annual_Return_FY_2024-25.pdf. |
| https://aaiclas.aero/policies | One item: "AAI(Storage and Processing of Cargo, Courier and Express Goods and Postal Mail) Regulations, 2003" (PDF in a viewer under https://aaiclas.aero/uploads/manuals/). |
| https://aaiclas.aero/Right_to_information | RTI officer details, a link https://aaiclas.aero/uploads/rti/rti-act.pdf, and a table with headings "S.No, Title, Updated Date, Requested Date, Response Date" and no rows. |
| https://aaiclas.aero/contact_us | Tabs CHQ, Northern, Western, Eastern, North Eastern, Southern Region. CHQ address: AAICLAS Complex, Delhi Flying Club Road, Safdarjung Airport, New Delhi 110003. Regional tabs not expanded. |
| https://aaiclas.aero/help_center | 19 FAQ headings on clearance procedures, free periods, charges, waiver of demurrage, volumetric weight, special cargo facilities, timings, penalties. Answers not expanded. |
| https://aaiclas.aero/news | One item: "2021-10-27 BLOG Krishi Udaan 2.0". |
| https://aaiclas.aero/news/details/6 | Text beginning "Krishi Udaan is launched by the Ministry of Civil Aviation on international and national routes...". |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Station facilities | https://aaiclas.aero/ground_handling_capabilities | HTML panel per station, chosen from a picker (form post) | 34 stations; yes/no facilities, agencies present, equipment counts | Undated | Not stated | Open, no login, no captcha | Picked each of the 34 stations; panels saved in `downloads/aai-site/aaiclas-aero_facilities/` |
| Cargo Traffic Data of AAICLAS | https://aaiclas.aero/cargo_trafic | Charts; numbers sit in the page script; no download link | AAICLAS total, international and domestic; yearly and monthly | Yearly 2010-2011 to 2020-2021; monthly April to August 2021 | Not stated | Open; year picker broken (HTTP 403) | Read the numbers from the page script |
| Home page counters | https://aaiclas.aero/ | HTML text | AAICLAS total | "Data pertains upto 31-12-2022" | Not stated | Open | Read on page |
| AAICLAS Annual Reports | https://aaiclas.aero/annualreport | PDF | Company; top ten stations by tonnage; region totals | 2017-2018 to 2024-2025 | Not stated (Inference: yearly) | Open | FY 2024-25 downloaded in full and read in part |
| AAICLAS Annual Returns | https://aaiclas.aero/annualreturn | PDF | Company filing | 2020-2021 to 2024-2025 | Not stated | Open | List seen; not downloaded |
| Krishi Udaan 2.0 scheme document | https://aaiclas.aero//assets/uploads/Krishi_udan.pdf | PDF, 31 pages, text layer, 1,875,148 bytes | National scheme; lists of airports | Created 25 Oct 2021; plans to 2024-25 | Not stated | Open | Downloaded and read |
| Cargo regulations 2003 | https://aaiclas.aero/policies | PDF in viewer | Regulation text | 2003 | Not stated | Open | Title seen; not downloaded |

### What is inside

Station facilities. Each panel gives State, Region, Status, station in-charge contact, "Facilities Available", "PGA" (agencies present: ADC, APHO, AQCS, Customs, FSSAI, Jewellery Expert, PQ, WCCB), cargo equipment counts and security equipment counts. 17 stations are "Operational AERA Airport" and 17 "Operational Non-AERA Airport". There are no tonnes, areas or temperature figures on any panel. All 34 as captured:

| Station (as shown) | State | Region | Status | Dom. terminal | Intl. terminal | Intl. express | Dedicated Cold Storage | PGA marked "Yes" | Cargo equipment counts shown |
|---|---|---|---|---|---|---|---|---|---|
| Ahmedabad (AMD) | Gujarat | West | AERA Airport | - | Yes | Yes | Yes | ADC, APHO, AQCS, Customs, FSSAI, PQ, WCCB | Pallet Truck 31, Trolley 53, Weighing scale 13 |
| Amritsar (ATQ) | Punjab | North | AERA Airport | Yes | Yes | Yes | Yes | APHO, Customs, FSSAI, PQ | Forklift 1, Pallet 10, Pallet Truck 1, Trolley 25, Weighing scale 5 |
| Aurangabad (IXU) | Maharashtra | West | Non-AERA Airport | Yes | Yes | - | - | Customs | Pallet 7, Pallet Truck 2, Trolley 2, Weighing scale 2 |
| Bagdogra (IXB) | West Bengal | East | Non-AERA Airport | Yes | - | - | Yes | - | Weighing scale 1 |
| Bhopal (BHO) | Madhya Pradesh | West | Non-AERA Airport | Yes | - | - | Yes | - | Pallet 23, Pallet Truck 3, Trolley 15, Weighing scale 3 |
| Bhubaneswar (BBI) | Odisha | East | AERA Airport | Yes | Yes | - | Yes | APHO, Customs | - |
| Chennai (MAA) | Tamil Nadu | South | AERA Airport | Yes | Yes | Yes | Yes | ADC, APHO, Customs, PQ | ASRS Bins 8,020, Conveyor 8, ETV Chambers 180, Forklift 28, Lazy Bed Roller 53, Pallet 280, Pallet Truck 82, Tow Tug 3, Trolley 565, Weighing scale 24 |
| Coimbatore (CJB) | Tamil Nadu | South | Non-AERA Airport | Yes | Yes | - | Yes | APHO, Customs, FSSAI, PQ | Forklift 2, Pallet Truck 5, Trolley 63, Weighing scale 8 |
| Goa (GOI) | Goa | West | AERA Airport | Yes | Yes | - | Yes | APHO, Customs, PQ | Trolley 6, Weighing scale 2 |
| Guwahati (GAU) | Assam | North-East | AERA Airport | Yes | Yes | - | Yes | ADC, APHO, Customs, PQ | Trolley 47, Weighing scale 15 |
| Hubballi (HBX) | Karnataka | South | Non-AERA Airport | Yes | - | - | - | - | Pallet 9, Pallet Truck 2, Trolley 6, Weighing scale 1 |
| Indore (IDR) | Madhya Pradesh | West | Non-AERA Airport | Yes | Yes | - | Yes | APHO, Customs | Forklift 1, Pallet 30, Pallet Truck 8, Trolley 20, Weighing scale 7 |
| Jaipur (JAI) | Rajasthan | North | AERA Airport | Yes | Yes | - | Yes | APHO, Customs | Pallet 30, Trolley 36, Weighing scale 4 |
| Jammu (IXJ) | Jammu & Kashmir | North | Non-AERA Airport | Yes | - | - | - | - | - |
| Kolkata (CCU) | West Bengal | East | AERA Airport | Yes | Yes | Yes | Yes | ADC, APHO, AQCS, Customs, PQ, WCCB | ASRS Bins 1,944, ETV Chambers 72, Forklift 8, Lazy Bed Roller 35, Pallet Truck 25, Trolley 134, Weighing scale 16 |
| Kozhikode (CCJ) | Kerala | South | AERA Airport | Yes | Yes | - | Yes | Customs, PQ, WCCB | - |
| Leh (IXL) | Ladakh | North | Non-AERA Airport | Yes | - | - | - | - | - |
| Lucknow (LKO) | Uttar Pradesh | North | AERA Airport | - | - | - | Yes | APHO, Customs | Trolley 8, Weighing scale 2 |
| Madurai (IXM) | Tamil Nadu | South | Non-AERA Airport | Yes | Yes | - | Yes | ADC, APHO, Customs, Jewellery Expert, PQ | Pallet Truck 2, Trolley 15, Weighing scale 2 |
| Mangaluru (IXE) | Karnataka | South | AERA Airport | Yes | Yes | - | Yes | Customs | Pallet Truck 1, Trolley 48, Weighing scale 4 |
| Patna (PAT) | Bihar | East | AERA Airport | Yes | - | - | - | - | - |
| Port Blair (IXZ) | Andaman & Nicobar | East | Non-AERA Airport | Yes | - | - | Yes | - | Pallet Truck 4, Trolley 10, Weighing scale 3 |
| Pune (PNQ) | Maharashtra | West | AERA Airport | Yes | Yes | - | - | Customs | Trolley 3, Weighing scale 2 |
| Raipur (RPR) | Chhattisgarh | East | AERA Airport | Yes | - | - | - | - | Trolley 14, Weighing scale 2 |
| Rajahmundry (RJA) | Andhra Pradesh | South | Non-AERA Airport | Yes | - | - | - | - | - |
| Ranchi (IXR) | Jharkhand | East | Non-AERA Airport | Yes | - | - | - | - | Pallet Truck 2, Trolley 20, Weighing scale 5 |
| Srinagar (SXR) | Jammu & Kashmir | North | Non-AERA Airport | Yes | - | - | - | - | Trolley 4 |
| Surat (STV) | Gujarat | West | Non-AERA Airport | Yes | - | - | Yes | - | Pallet 8, Pallet Truck 4, Trolley 8, Weighing scale 2 |
| Thiruvananthapuram (TRV) | Kerala | South | AERA Airport | Yes | Yes | - | - | ADC, APHO, Customs, FSSAI, PQ | Trolley 36, Weighing scale 3 |
| Tiruchirappalli (TRZ) | Tamil Nadu | South | AERA Airport | - | Yes | - | Yes | APHO, Customs, PQ | Trolley 21, Weighing scale 4 |
| Tirupati (TIR) | Andhra Pradesh | South | Non-AERA Airport | Yes | - | - | - | - | Trolley 4, Weighing scale 1 |
| Varanasi (VNS) | Uttar Pradesh | North | AERA Airport | Yes | Yes | - | Yes | Customs | Trolley 12, Weighing scale 2 |
| Vijayawada (VGA) | Andhra Pradesh | South | Non-AERA Airport | Yes | - | - | - | - | - |
| Visakhapatnam (VTZ) | Andhra Pradesh | South | Non-AERA Airport | Yes | Yes | - | Yes | APHO, Customs | Pallet Truck 4, Trolley 15, Weighing scale 2 |

Vadodara and Rajkot are not in the station picker. "-" means the label was not listed on that panel. The Ahmedabad panel also shows security equipment CCTV 111 and XBIS 5.

Cargo Traffic Data page.

| Year | International (Lakh MT) | Domestic (Lakh MT) |
|---|---|---|
| 2010-2011 | 4.26 | 3.14 |
| 2011-2012 | 4.14 | 3.00 |
| 2012-2013 | 3.67 | 2.96 |
| 2013-2014 | 3.43 | 3.08 |
| 2014-2015 | 3.51 | 3.45 |
| 2015-2016 | 3.66 | 3.76 |
| 2016-2017 | 4.14 | 4.15 |
| 2017-2018 | 4.81 | 4.60 |
| 2018-2019 | 4.89 | 4.74 |
| 2019-2020 | 4.54 | 4.63 |
| 2020-2021 | 3.11 | 3.46 |

Month-wise chart, default year 2021-2022, April to August (Lakh MT): domestic 0.36, 0.25, 0.27, 0.34, 0.36; international 0.35, 0.31, 0.31, 0.34, 0.34; total 0.71, 0.56, 0.58, 0.68, 0.7; September to March are 0. No station-wise split. No commodity split.

Home page counters (Lakh MT): International Export 1.78, International Import 1.34, International Tonnage 3.12, Domestic Outbound 1.32, Domestic Inbound 1.70, Domestic Tonnage 3.02; "20 International Terminals", "33 Domestic Terminals", "15 Cargo through Passenger Terminals"; "Data pertains upto 31-12-2022".

AAICLAS Annual Report FY 2024-25 ("9th Annual Report"; https://aaiclas.aero/uploads/annual_report/Annual_Report_FY_2024-25.pdf; 22,807,350 bytes; 131 pages; saved in full as `downloads/aai-site/AAICLAS_Annual_Report_FY_2024-25.pdf`). Only 25 pages carry a text layer (1 to 11, 42 to 50, 76 to 78, 84 to 85); the rest are scans. I ran OCR on pages 12 to 41 and checked the figures below against page images where marked.

- PDF p.10, Chairman's message (text layer): "total cargo throughput of 0.87 lakh MT (Domestic: 0.43, International: 0.44), reflecting an overall growth of 11.55%"; revenue ₹62,423 lakh (+13.48%); O&M operators appointed at Vijayawada, Visakhapatnam and Surat; "export of perishable goods commenced from AAICLAS Indore, with the first consignment of 5 tons of bitter gourd from Indore to Sharjah"; Chennai exported over 3,800 MT of electronics between December 2024 and March 2025.
- PDF p.17 (Directors' Report "Page 2 of 26"; scan, checked against the image), throughput in Lakh MT, 2023-24 then 2024-25: AAICLAS 7.68 then 8.52 (10.94%); JV/PPP/State Govt. 25.98 then 28.67 (10.38%); India 33.66 then 37.19 (10.51%). Market share AAICLAS 22.81% then 22.90% (OCR only).
- Inconsistency inside the report, not resolved: p.10 says 0.87 lakh MT; p.17 and the MoU table on p.84 say 8.52 lakh MT.
- PDF p.84 (text layer), MoU table: "Cargo Handled by AAICLAS", Lakh MT, target 9.9, achieved 8.52; "Terminal Capacity utilisation for AAI Airports (%)" target 23.9, achieved 22.08; Revenue from Operations target Rs. 633 Cr, achieved 599.80.
- PDF p.18 (scan, checked against the image), "AAICLAS Presence – 60 Airports":
  - Dom + Intl (15): Amritsar, Aurangabad, Bhubaneswar, Chennai*, Coimbatore, Goa, Guwahati, Indore, Jaipur, Kolkata*, Madurai, Pune, Srinagar, Varanasi, Visakhapatnam.
  - International (3): Ahmedabad, Kozhikode, Tiruchirappalli.
  - Domestic (18): Agartala, Bagdogra, Bhopal, Darbhanga, Dehradun, Hubballi, Imphal, Jammu, Leh, Patna, Port Blair, Raipur, Rajahmundry, Ranchi, Surat, Tirupati, Vadodara, Vijayawada.
  - Cargo through PAX (24): Adampur, Agra, Belagavi, Bhavnagar, Dibrugarh, Dimapur, Gwalior, Hindon, Hirasar, Hollongi, Jabalpur, Jalgaon, Jamnagar, Jodhpur, Jorhat, Kalaburagi, Kanpur, Kolhapur, Lilabari, Mysuru, Prayagraj, Tezpur, Tuticorin, Udaipur.
  - Legend: * = International Courier Terminal; underlined = "Operations through O&M" (Visakhapatnam, Ahmedabad, Kozhikode, Ranchi, Surat, Vijayawada look underlined in the scan); "Map for representation purposes only".
  - New facilities with dates: Patna 25 Feb 2025; Goa 06 Sep 2024; Guwahati 14 Nov 2024; Coimbatore 16 Jul 2024; Agartala 10 Mar 2025.
- PDF p.34 (OCR only, "Page 19 of 26"), Lakh MT: Southern Region 4.28 (3.84 the year before), with Chennai 3.79, Kozhikode 0.21, Coimbatore 0.12; Eastern 2.12 (1.96), with Kolkata 1.66, Guwahati 0.27; North-Eastern 0.41 (0.30); Northern and Western 1.69, with Jaipur 0.22, Srinagar 0.1, Ahmedabad 0.51, Pune "0.42 MT" (as printed), Indore 0.1.
- PDF p.35 (scan, checked against the image, "Page 20 of 26"), top ten stations by tonnage: MAA 3,79,154; CCU 1,65,618; AMD 51,287; PNQ 42,293; GAU 26,607; JAI 21,762; CCJ 21,246; CJB 12,139; IDR 10,143; SXR 9,892. The chart has no unit label; the text beside it says these "accounted for 7.40 lakh MT, or roughly 87% of total throughput" (Inference: the unit is MT). Top growth: IXA 81.57%, VGA 74.52%, GAU 41.14%, IMF 38.48%, CJB 36.07%, VNS 27.79%, IXZ 26.57%, IXU 26.15%, IXJ 20.20%, CCJ 16.27%.
- No station-wise table beyond the top ten, and no figure for Surat, Vadodara or Rajkot, in pages 1 to 41.

Krishi Udaan 2.0 document (`downloads/aai-site/aaiclas-aero_Krishi_udan.pdf`; printed page number = PDF page minus 2).

- PDF p.8: "Airside transit and transhipment infrastructure will be created at Bagdogra and Guwahati airports, and at Leh, Srinagar, Nagpur, Nashik, Ranchi, and Raipur airports".
- PDF p.15, Annex 1, airports under the scheme: 25 "North-Eastern Region, Hill Airports, Tribal Airports & Island" and 28 "Other Airports". The second list includes Bhuj, Jamnagar and Rajkot (also Amritsar, Bagdogra, Coimbatore, Goa, Indore, Kolkata, Nasik, Patna, Pune, Trichy, Trivandrum, Varanasi, Visakhapatnam and others).
- PDF p.16, Annex 2, "List of locations planned for cargo terminals" (domestic locations): 2021-2022 (13) Agartala, Srinagar, Dibrugarh, Dimapur, Hubballi, Imphal, Jorhat, Lilabari, Lucknow, Silchar, Tezpur, Tirupati, Tuticorin; 2022-2023 (8) Ahmedabad, Bhavnagar, Jharsuguda, Kozhikode, Mysuru, Puducherry, Rajkot, Vijayawada (new); 2023-2024 (10) Agra, Darbhanga, Gaya, Gwalior, Pakyong, Pantnagar, Shillong, Shimla, Udaipur, Vadodara; 2024-2025 (2) Holangi, Salem; Total 33. These are plans dated 2021, not confirmation that the terminals exist.
- PDF p.18, Annex 4: product clusters with nearest airport (apple, mango, banana, grapes, pineapple, pomegranate, turmeric). The mango row lists clusters Lucknow, Kutch, Mahbubnagar; the column alignment in the extracted text is muddled, so read the PDF before quoting airport pairings.
- PDF pp.19 to 20, Annex 5: MIDH assistance norms including cold storage cost norms per MT.
- PDF p.25, Annex 8: eligible airports under the "OG-TOP to TOTAL" scheme (North-East and hilly states, plus Bagdogra).

### Cold-chain content

- "Dedicated Cold Storage" is listed on 21 of 34 station panels: Ahmedabad, Amritsar, Bagdogra, Bhopal, Bhubaneswar, Chennai, Coimbatore, Goa, Guwahati, Indore, Jaipur, Kolkata, Kozhikode, Lucknow, Madurai, Mangaluru, Port Blair, Surat, Tiruchirappalli, Varanasi, Visakhapatnam. Not listed on 13: Aurangabad, Hubballi, Jammu, Leh, Patna, Pune, Raipur, Rajahmundry, Ranchi, Srinagar, Thiruvananthapuram, Tirupati, Vijayawada.
- Gujarat: Ahmedabad (International Air Cargo Terminal, International Express Cargo Terminal, Dedicated Cold Storage; FSSAI, PQ, AQCS, APHO, ADC, Customs, WCCB present) and Surat (Domestic Air Cargo Terminal, Dedicated Cold Storage; no agencies marked). No capacity, area or temperature figure for either. Vadodara and Rajkot have no panel.
- FSSAI is marked present at Ahmedabad, Amritsar, Coimbatore and Thiruvananthapuram only. Plant quarantine (PQ) is marked at 11 stations.
- Commodities page names Cold Storage, Pharma Products, Agriculture, Marine, Meat, Floriculture and Food Products as warehousing types. No figures, no station list.
- Annual Report FY 2024-25: the only cold-chain related facts found in pages 1 to 41 are the Indore perishable export (5 tons of bitter gourd to Sharjah, 28 September 2024 by the OCR of p.36) and general outlook sentences naming pharmaceuticals and perishables as growth drivers (pp.32, 33, 37, OCR). I searched the text layer and the OCR of pp.12 to 41 for cold, temperature, reefer and Krishi: no hits.
- Krishi Udaan 2.0 document: scheme text on air transport of agri-produce (p.4 calls air cargo "critical for time-sensitive and temperature-controlled Agri-produce"), the planned cargo terminal list and the airport lists above. No cold storage inventory by airport.
- No commodity-wise or temperature-class tonnage anywhere on the site.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://aaiclas.aero/Tariff_schedule | First try: blank page, empty title, 0 characters. Second try: HTTP 500, 0 characters. | 2 (second try at 16:09, first try earlier in the session) |
| Year picker on https://aaiclas.aero/cargo_trafic (years 2016-2017 to 2021-2022) | HTTP 403, "The action you have requested is not allowed." Only the default year loads. | 6 years by sending the page's own form request from inside the page, then 5 years through the on-screen picker |

### Not checked

- AAICLAS Annual Report FY 2024-25 pages 42 to 131 (governance, auditor's report, financial statements; mostly scans). Annual reports for 2017-2018 to 2023-2024.
- Annual returns, the 2003 regulations PDF, the RTI Act PDF.
- Pages: mission, management, team, Social_initiatives_csr, safetypolicy, iem, ilhbss, media pages, career, tender, privacy and other footer policies.
- Regional tabs on the contact page; answers under the 19 Help Center questions.
- "E-Services" items (New-User Registration, Tariff Calculator): the menu entry had no working link ("#") on the pages I read. Customer Login and Employee Corner are gates.
- Security equipment counts were captured for all stations but only Ahmedabad's are quoted here; the rest are in the saved panels.

### Leads on other domains

- http://aaiclas-ecom.org/

## Method notes and deviations (for the coordinator)

- Slow link: the standard download helper stops after 240 s. For the two large PDFs I used plain downloads with byte ranges and resume (same user agent, certificate checking left on). The AAI annual report was read in part only.
- Scanned PDFs were read with OCR. Every figure quoted from a scan is marked either "checked against the image" or "OCR only".
- Look-up forms used, none with personal details and none with a captcha: the AAI document library search; the aaiclas.aero station picker; the aaiclas.aero cargo traffic year picker (failed); one test of the aaiclas-ecom.org Charges Calculator with made-up cargo values.
- Some long page-opening loops and range downloads ran as background jobs of the tool harness so the 3-minute command limit would not cut them. Requests to any one site were kept one at a time.
- Total downloaded: about 46 MB on disk including saved page text (limit 150 MB). No single file over 30 MB.
- Saved material: `~/nldsl-digitwin/data-sources/downloads/aai-site/` (files and page text), `~/nldsl-digitwin/tools/scratch-aai-site/` (scripts, OCR output, `doclib_all.tsv`, `stations.json`, `stations_table.md`).
