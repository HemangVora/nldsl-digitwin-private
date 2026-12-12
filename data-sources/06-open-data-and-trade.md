# 06 - Open data and trade sources (data.gov.in, GST statistics, DPIIT Logistics, DGCIS trade data bank)

Session: `opendata-trade`. Work started Fri 11 Dec 2026 14:22 (machine clock, zone shown as CST).
Web pages were opened with the gstack browser in this session's own tab; files were fetched with
`tools/fetch.sh`. Every statement below comes from a page opened or a file downloaded in this session;
anything else is labelled "inference", "not seen" or "unverified". Web search was used seven times, only
to find official file addresses after the assigned DPIIT and GST links failed; search results are
never used as evidence here.

STATUS: complete (finished 11 Dec 2026, about 15:45 machine clock).

## Summary of the four sources

| # | Source | Result | One-line finding |
|---|---|---|---|
| 1 | data.gov.in | did not open | Browser: HTTP 403 "Access Denied" on every URL, 3 rounds. Plain download: HTTP 503. Nothing about its catalogues could be verified. |
| 2 | GST statistics (e-way bills) | did not open | `www.gst.gov.in` fails name resolution (SERVFAIL); `gst.gov.in` resolves but the connection times out. No file seen. |
| 3 | DPIIT Logistics Division | opened in part | Web pages refused (HTTP 403) and the page is an empty script shell, so no listing was seen. Six PDFs on the same host did download, including the full LEADS 2023 report (150 pages), which was parsed. |
| 4 | DGCIS TRADESTAT | opened | Free look-ups, no login or captcha. National trade by HS code (2 to 8 digit), annual and monthly, by partner country. **No port-level and no state-level data.** |

Terms used below: "browser" = the gstack browser tab. "Plain download" = the fallback inside
`tools/fetch.sh` (an ordinary file download with a 4-minute limit), which that helper uses when the
browser's own download fails.

---

## 1. data.gov.in (Open Government Data Platform India)

- Portal link: https://www.data.gov.in/      Checked: 11 Dec 2026 at 14:22, 14:34 and 15:34 (machine clock)
- Result: **did not open.** Browser: HTTP 403, page title "Access Denied", text
  `You don't have permission to access "http://www.data.gov.in/" on this server. Reference #18.940e4dc1.1796970137.150a4431`
  followed by `https://errors.edgesuite.net/18.940e4dc1.1796970137.150a4431` (the reference number changes each time).
  Plain download of the home page at 15:02: HTTP 503, body
  `Error - An error occurred while processing your request. Reference #102.840e4dc1.1796972589.1984b927`.

### Pages opened
None. No page of this site showed any content.

### Datasets
None verified. Because the site never opened, **nothing** is known from this session about its
catalogues on cold storage, cold chain, reefer, refrigerated, perishable, potato, horticulture, warehouse,
mandi arrivals or pharma: no titles, ministries, formats, periods, update dates or API terms were seen.
Nobody should read this section as "data.gov.in has nothing"; it was simply unreachable from this network.

### What is inside
Not seen.

### Cold-chain content
Not searched: the search page itself returned HTTP 403
(`https://www.data.gov.in/search?title=cold%20storage`).

### Did not open

| URL | Error (exact) | Tries |
|---|---|---|
| https://www.data.gov.in/ | Browser: HTTP 403 "Access Denied ... You don't have permission to access "http://www.data.gov.in/" on this server." Plain download: HTTP 503 "An error occurred while processing your request." | 3 in browser (14:22, 14:34, 15:34) + 1 plain download (15:02) |
| https://www.data.gov.in/catalogs | HTTP 403 "Access Denied", Reference #18.940e4dc1.1796970148.150a5e79 | 1 |
| https://www.data.gov.in/search?title=cold%20storage | HTTP 403 "Access Denied", Reference #18.940e4dc1.1796970152.150a6638 | 1 |
| https://www.data.gov.in/apis | HTTP 403 "Access Denied", Reference #18.940e4dc1.1796970871.151003dd | 1 |
| https://www.data.gov.in/sector/agriculture | HTTP 403 "Access Denied", Reference #18.940e4dc1.1796970874.15100b2b | 1 |
| https://data.gov.in/ | Browser: `net::ERR_CONNECTION_REFUSED`. Port check: "Connection refused" on port 443. Name resolves to 164.100.61.218. | 2 |
| https://api.data.gov.in/ | Browser: `net::ERR_CONNECTION_REFUSED`. Port check: "Connection refused" on port 443. Name resolves to 164.100.61.198. | 2 |

Notes:
- The paths `/catalogs`, `/apis`, `/sector/agriculture` and the search URL pattern were my own guesses at
  entry points, since no page opened to show the site's real links. A 403 on them says nothing about
  whether those paths exist.
- `www.data.gov.in` resolves through `www.data.gov.in.edgesuite.net` to `a1221.dscb.akamai.net`
  (193.77.14.152 and 193.77.14.136). Inference: the refusal comes from the content-delivery layer in
  front of the site (the error pages point to errors.edgesuite.net), not from the data portal itself.

### Not checked
Everything: catalogues, resources, formats, API terms, licence. All need a retry from an Indian network.

### Leads on other domains
None seen on the site (it did not open).

---

## 2. GST portal, GST statistics ("Monthly State-wise e-way bills and value of inter-State supply")

- Portal link: https://www.gst.gov.in/download/gststatistics      Checked: 11 Dec 2026, 14:22 to 14:33 and 15:34
- Result: **did not open** (name resolution failure for `www.gst.gov.in`; connection time-out for `gst.gov.in`)

### Name resolution, exactly as returned
- `nslookup www.gst.gov.in` (machine's resolver 100.100.100.100, then fd7a:115c:a1e0::53), at 14:22 and again at 15:34:
  `;; Got SERVFAIL reply from 100.100.100.100, trying next server` ... `** server can't find www.gst.gov.in: SERVFAIL`
- `nslookup www.gst.gov.in 8.8.8.8`: `** server can't find www.gst.gov.in: SERVFAIL`
- `nslookup www.gst.gov.in 1.1.1.1`: answered, `Address: 103.83.78.25`
- `nslookup gst.gov.in`: `Name: gst.gov.in  Address: 103.83.78.25`
- `nslookup -type=NS gst.gov.in`: `** server can't find gst.gov.in: SERVFAIL`
- `nslookup services.gst.gov.in`: `Address: 103.83.79.61`
- `nslookup tutorial.gst.gov.in`: SERVFAIL at 14:31; at 14:49 it answered
  (`tutorial.gst.gov.in.edgekey.net` -> `e11713.b.akamaiedge.net`, 23.217.49.169)
- Port check `gst.gov.in:443`: `Operation timed out`

So the name `www.gst.gov.in` fails on two of three resolvers tried, and even where an address is
returned (103.83.78.25) that address does not accept a connection from this network.

### Pages opened
None.

### Datasets
None verified. The list of statistics files, the e-way bill file and its columns were **not seen**.

### What is inside
Not seen on the GST portal. One relevant thing was verified from a different source: a DPIIT / NCAER
report downloaded for source 3 (`downloads/dpiit/Assessment_of_Logistics_Cost_in_India_Sep2025.pdf`)
describes the e-way bill record and its limits. That is a description of GSTN's underlying data,
not of what the GST portal publishes as statistics.
- PDF page 48 (printed page 22), "3.1.4. E-way Bill Data": "This document must be generated on the e-way
  bill portal when transporting goods worth more than Rs 50,000 ... The data is maintained by Goods and
  Services Tax Network (GSTN)." Fields listed. PART A: Supply Type (Outward or Inward); Sub-Type; Document
  Number; Document Date; Transaction Type; Bill From (Name of firm, GSTIN, State); Dispatch From (Address,
  Place, PIN Code); Bill To (Name of firm, GSTIN, State); Ship To (Address, Place, PIN Code); Item Details
  (Product Name, Description, HSN Code, Quantity, Unit of quantity, Value of product, CGST and SGST Rate,
  IGST Rate, Cess Rate, Total Value); Transportation Details (Transporter ID, Transporter Name,
  "Approximate Distance – (auto-calculated using PIN to PIN)"). PART B: "Mode – Road/Rail/Air/Ship";
  "Vehicle type – Regular/Over dimensional Cargo"; Vehicle No.; Transporter Document Number and Date.
- PDF page 52 (printed page 26), "Box 3.2.: Limitations of E-Way Bill Data": "an e-way bill is not generated
  when the value of goods is less than Rs 50,000; further, goods like fruits, vegetables, meat, cereals,
  and precious or semi-precious stones are exempt from the need to generate an e-way bill. Therefore,
  these bills do not capture the universe of freight movements." and "E-way bills are predominantly issued
  for road transportation, while compliance across other modes remains weak."

### Cold-chain content
Not searched on the GST portal (no page opened). The quoted passage above matters for cold chain: per
that DPIIT / NCAER report, fruits, vegetables and meat are exempt from e-way bills. Inference: published
e-way bill counts would under-represent fresh perishables even when the file can be obtained.

### Did not open

| URL | Error (exact) | Tries |
|---|---|---|
| https://www.gst.gov.in/download/gststatistics | Browser: "Command timed out after 30s" (14:23), then tab on `chrome-error://chromewebdata/` with no text; "Operation timed out: goto: Timeout 15000ms exceeded." (14:25); timed out again (14:32 and 15:34). Resolver: SERVFAIL. | 4 |
| https://gst.gov.in/download/gststatistics | Browser: "Operation timed out: goto: Timeout 15000ms exceeded."; tab ended on `chrome-error://chromewebdata/`. Plain download: HTTP 000 (no response). Port 443: "Operation timed out". | 3 in browser (14:25, 14:27, 14:29) + 1 plain download (14:30) |
| https://services.gst.gov.in/services/login | Browser: "Command timed out after 30s". Opened only to test whether the host answers; nothing was typed. | 1 |
| https://tutorial.gst.gov.in/offlineutilities/gst_statistics/9YearsReport.pdf (URL from a web search, see leads) | HTTP 503 | 1 |
| https://tutorial.gst.gov.in/ | HTTP 503, title "Service Unavailable", text "Service Unavailable - DNS failure. The server is temporarily unable to service your request. Please try again later. Reference #11.84792617.1796971825.108d5255" | 1 |

### Not checked
Everything on the portal: the file list, formats, months covered, inter-state versus intra-state split,
commodity or HSN detail. All need a retry from an Indian network.

### Leads on other domains
From one web search made only to find an official URL. Search results are not evidence; none of these
were opened except where marked.
- https://tutorial.gst.gov.in/offlineutilities/gst_statistics/9YearsReport.pdf (official GST sub-site; tried, HTTP 503)
- https://dgciskol.gov.in/writereaddata/Downloads/20241009154102Report_GSTN_2022_23.pdf (search title: "Report GSTN 2022 23")
- https://www.dgciskol.gov.in/writereaddata/Downloads/20260116130259Draft_Final_report_23_24.pdf (search title: "Draft Final report 23 24")
- Third-party re-publishers that appeared in the search (not official): https://www.ceicdata.com/en/india/general-government-goods-and-services-tax-gst-eway-bill-inter-state-outward-by-states and https://ckandev.indiadataportal.com/dataset/goods-and-services-tax/resource/06fa159f-8d1d-4372-b3eb-f6c545c84135

---

## 3. DPIIT Logistics Division ("LEADS reports and National Logistics Policy")

- Portal link: https://www.dpiit.gov.in/documents/guidelines?page=1      Checked: 11 Dec 2026, 14:34 to 15:05
- Result: **opened in part.** Web pages: did not open in the browser (HTTP 403 "Access Denied" on every
  URL, two rounds). PDF files on the same host: downloaded (HTTP 200) through the helper's plain download.

### What happened, step by step
1. Browser, every page: HTTP 403, title "Access Denied", text `You don't have permission to access
   "http://www.dpiit.gov.in/documents/guidelines?" on this server. Reference #18.8e0e4dc1.1796970881.140443e`
   plus an errors.edgesuite.net link. `https://dpiit.gov.in/...` redirects to `https://www.dpiit.gov.in/...`
   and gets the same 403.
2. The helper's plain download of the same page returned HTTP 200, 9,047 bytes
   (`downloads/dpiit/pages/documents_guidelines_page1.html`). It is an empty script shell: no title, no
   visible text, and a data block that only says `"page":"/documents/[slug]"`. The page fills itself by
   script from the site's own content back-end after loading. This matches the earlier observation of
   "a page whose visible text was only its own path".
3. I looked once at two of the page's script files to see how it gets its content (it asks the site's
   back-end for a document list by category), then deleted them. I made one attempt to request that
   document list directly; this session's permission system refused it as unauthorised access. I stopped
   there and did not try another way. **So the listing on the guidelines page, the site's menus, and any
   "Logistics Division" page were not seen.**
4. Because the assigned link was dead, I used web search (limited to dpiit.gov.in) only to find official
   file addresses, then downloaded those files and opened each one. Every fact below comes from the
   downloaded PDFs, not from the search results. File sizes were checked with a header-only request
   before downloading.

Inference: the 403 is aimed at the automated browser, not at this network, because an ordinary download
from the same machine gets HTTP 200 from the same host.

### Pages opened

| URL | What is on it |
|---|---|
| https://www.dpiit.gov.in/documents/guidelines?page=1 | Browser: 403. Plain download: empty script shell, no content (see step 2). |

### Datasets (files downloaded and opened)

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| LEADS 2023 report, "Logistics Ease Across Different States" | https://www.dpiit.gov.in/static/uploads/2025/07/54df328bcdceeff75188644557d2dacb.pdf | PDF, 17,258,744 bytes, 150 pages | State and UT level (36 States and UTs); no district level | 2023 edition (PDF created 15 Dec 2023); compares with 2022 and 2019 | "annual LEADS report"; "fifth edition" (p24) | Free file | Downloaded, `pdftotext -layout`, read pages 9 to 40, 117 to 128, 137 to 146 and all keyword hits |
| LEADS, first edition, "January 2018" | https://www.dpiit.gov.in/static/uploads/2025/07/f5ba3f8e900222dd405c4c6b52db2e27.pdf | PDF, 5,951,343 bytes, 124 pages | State level; numeric scores for 22 states | January 2018 | n/a | Free file | Downloaded, read pages 27 to 28 and keyword hits |
| LEADS 2024 annexures (survey questionnaires only) | https://www.dpiit.gov.in/static/uploads/2025/07/099346801d76a5535318c78a21944733.pdf | PDF, 1,288,996 bytes, 19 pages | n/a (questionnaire) | PDF created 17 Jan 2025; "sixth edition of LEADS" | n/a | Free file | Downloaded, keyword hits read |
| "Assessment of Logistics Cost in India", Logistics Division, DPIIT, "September, 2025", by NCAER | https://www.dpiit.gov.in/static/uploads/2025/09/c0d7c33f0b737ed71728ff6c2a35f1e7.pdf | PDF, 11,250,889 bytes, 144 pages | National; costs by transport mode, five zones, distance classes, commodity groups | Estimates for 2023-24 | Not stated | Free file | Downloaded, read PDF pages 20 to 25, 48, 52 and keyword hits |
| "Report on Logistics Cost in India: Assessment and Long-term Framework" ("Copyright@ Logistics Division, DPIIT, 2023") | https://www.dpiit.gov.in/static/uploads/2025/07/b6c9db15ce083fd10caa9787bf8a281f.pdf | PDF, 1,174,021 bytes, 35 pages | National | 2023 | n/a | Free file, but page 2 carries: "Disclaimer: This report contains confidential information and its disclosure to any third party is strictly prohibited without the written consent of the Logistics Division." | Downloaded, first pages and keyword counts only |
| "Tamil Nadu Logistics Policy & Integrated Logistics Plan 2023" (a State document hosted on the DPIIT site) | https://www.dpiit.gov.in/static/uploads/2025/07/749f70881e00745562e854e00b349c2c.pdf | PDF, 7,107,307 bytes, 155 pages | Tamil Nadu | 2023 | n/a | Free file | Downloaded to identify it (search title was only "Table of Exhibits"); contents list read; not analysed |

**Is LEADS 2023 the latest edition? No.** The annexure file proves a 2024 (sixth) edition exists. I did not
find an address for the LEADS 2024 main report, for any LEADS 2025 report, for LEADS 2022, or for the text
of the National Logistics Policy on dpiit.gov.in, so those were **not seen**. LEADS 2023 is the latest full
report I could download and read. (Unverified, from search result summaries only: LEADS 2024 was launched
on 3 January 2025 and a seventh edition called LEADS 2025 has been released.)

### What is inside

**LEADS 2023** (`downloads/dpiit/LEADS_2023_report.pdf`; page numbers are both the PDF page and the printed page, which match)

- What it measures (p14): "assessing performance of logistics eco-system across States and Union Territories".
  Three pillars: "Quality of Logistics Infrastructure, Quality of Logistics Services, and Operating &
  Regulatory Environment" (p15).
- Level: State / UT only. "A total of 7,321 responses spread across 36 States and UTs"; "more than 750
  stakeholder consultations" (p26). Four groups (p27): Coastal (Andhra Pradesh, Goa, Gujarat, Karnataka,
  Kerala, Maharashtra, Odisha, Tamil Nadu, West Bengal), Landlocked (11 States), North-East (8), Union
  Territory (8).
- Output: three performance levels, "Achievers, Fast Movers and Aspirers" (p15, p28). **The 2023 report
  gives no numeric score and no rank per State.** Indicator results are heat maps marked only "Above
  Average / Below Average" and charts; these are pictures, so no numbers came out in the text (Tables 3
  to 5, pp. 33 to 34).
- Perception indicators (Exhibit 3 p25; row labels of Tables 3 to 5 pp. 33 to 34), rated "on scale of 1 to 5":
  - Logistics Infrastructure: Road; Rail; Terminal; First/ Last Mile Connectivity; Warehouse; Packaging
  - Logistics Services: Transport; Terminal; Cost/Pricing of logistics; Timeliness; Skilled Manpower; Track and Trace; Safety & Security
  - Operating & Regulatory Environment: Govt. Facilitation; Warehousing Approvals; Ease of Entry; Grievance Redressal
- Objective indicators (Exhibit 2 p25): Utilizing PMGS NMP for Infrastructure Planning; Extent of fund
  utilization under Scheme for Special Assistance; Mapping of mandatory and additional data layers on PMGS;
  Studies to assess Infra / Capacity Gaps; Preparation of City Logistics Plan; Initiatives to promote skill
  development; Measures towards sustainable logistics and cost effectiveness; Formulation of State Logistics
  policy; plus "7 objective parameters ... National Highway, District Roads, Urban Roads, Road Accidents,
  Number of Registered Drivers, Capital Outlay on Logistics Infrastructure, Business Reforms Action Plan
  (BRAP) Rankings".
- Weights (p28): "a weight distribution of 23% for Objective data and 77% for Subjective data".
- Who answered (p26): Trader / Shipper; Logistics Service Provider; Transport Service Provider; Terminal
  Infrastructure Service Provider (Exhibit 4 shows 10%, 17%, 46%, 27%; the chart does not let me match
  each percentage to a group with certainty).
- All results, Table 1 p15 and Table 2 p28 (two-column table, read together with the sentences on p28):
  - Coastal: Achievers Andhra Pradesh, Gujarat, Karnataka, Tamil Nadu; Fast Movers Kerala, Maharashtra; Aspirers Goa, Odisha, West Bengal
  - Landlocked: Achievers Haryana, Punjab, Telangana, Uttar Pradesh; Fast Movers Madhya Pradesh, Rajasthan, Uttarakhand; Aspirers Bihar, Chhattisgarh, Himachal Pradesh, Jharkhand
  - North-East: Achievers Assam, Sikkim, Tripura; Fast Movers Arunachal Pradesh, Nagaland; Aspirers Manipur, Meghalaya, Mizoram
  - Union Territories: Achievers Chandigarh, Delhi; Fast Movers Andaman & Nicobar, Lakshadweep, Puducherry; Aspirers Daman & Diu/ Dadra & Nagar Haveli, Jammu & Kashmir, Ladakh
  (The table layout is jumbled in the extracted text; the Coastal, Landlocked and North-East rows are
  confirmed by the sentences on p28. The Fast Mover / Aspirer split for the Union Territories and the
  Landlocked group is my reading of the jumbled table and should be checked against the PDF page image.)

**Gujarat in LEADS 2023** (section 2.1.3, pp. 39 to 40)
- "State Performance Snapshot  2023 ACHIEVER  2022 ACHIEVER" (p39). "Gujarat has maintained its Achiever
  status within the Coastal group."
- Infrastructure (p39): "The user perception performance assessment for 'Logistics Infrastructure'
  indicators surpasses the average for Coastal Group. Stakeholder feedback suggests opportunities for
  enhancing First/Last-mile connectivity to select Inland Container Depots (ICDs) and Industrial Estates."
- Services (p39): "consistently above the Coastal States' group. Gujarat stands out in the Coastal Group
  with the highest user satisfaction performance assessment for the 'Pricing of Logistics Services'
  indicator"; "User satisfaction is generally uniform across all Service pillar indicators, except for
  'Availability of Skilled Manpower,' where industry interactions suggest there is room for improvement."
- Regulatory (p40): "Across all the indicators of 'Operating & Regulatory Environment', except 'Ease of
  Entry,' the State, surpasses the Coastal States' average. Gujarat leads in the Coastal Group with the
  highest user satisfaction performance assessment for the 'Grievance Redressal' indicator".
- Policy facts stated (pp. 39 to 40): "notification of the Gujarat Integrated Logistics & Logistics Park
  Policy in 2021"; "the State has granted "Industry" status to logistics sector"; the Gujarat Pollution
  Control Board "has categorized certain warehousing activities as 'White' category industries";
  "guidelines have been issued to reserve 5% of land within industrial parks for logistics and storage
  facilities"; "CONCOR is developing its first GatiShakti Multimodal Cargo Terminal in Varnama village,
  Vadodara"; "NHLML is exploring the establishment of multi-modal logistics parks at five designated areas
  in Gujarat along the DMIC & DFC corridor"; PM Gati Shakti Gujarat: "Integration of over 1100 data layers
  and 84 departmental portals"; "The State is in the process of formulating of State Logistics Master Plan
  and City Logisics Master Plan".
- Elsewhere: p29 "In 2022-23, Coastal States account for 75% of total exports from the country of which
  Gujarat accounts for 33% followed by Maharashtra with 16%" (two-column page; read from the left column);
  p22 "Assam, Gujarat, Kerala, Odisha and Tamil Nadu have given Priority sector status to Logistics.";
  p117 "Gujarat Coastal Corridor: Planning Gujarat Coastal corridor (300km) using NMP has reduced NoC
  permission required for clearance ... from 28 to 13."
- Gujarat's indicator charts on p39 and p40 are pictures; no Gujarat number can be read from the text.
- **The Gujarat section (pp. 39 to 40) says nothing about cold chain, cold storage, reefers, perishables or pharma.**

**Gujarat in LEADS January 2018** (`downloads/dpiit/LEADS_2018_report_Jan2018.pdf`, p28, "Exhibit 15: LEADS
scores for 22 states", "Source: Deloitte analyses of perception-based data"). Gujarat is the first row:
Infrastructure 3.70 | Services 3.62 | Timeliness 3.55 | Track & Trace 3.38 | Competitiveness of Pricing 2.73 |
Safety of Cargo 3.45. (Only these six columns were on the page I read; the overall rank table was not read.)

**Assessment of Logistics Cost in India, September 2025** (`downloads/dpiit/Assessment_of_Logistics_Cost_in_India_Sep2025.pdf`;
page numbers below are PDF pages; printed numbers differ, for example PDF page 20 is printed "viii")
- p20: "The aggregate logistics cost is estimated at ₹24.01 lakh crore at current prices (i.e., 2023-24
  prices)"; "This total logistics cost accounts for 7.97 per cent of India's GDP and 9.09 per cent of
  non-services output in 2023-24."
- p21: "sample survey of more than 3,000 logistics service providers". Cost per tonne per km (PTPK):
  Road ₹3.78; Rail ₹1.96; Air ₹72; Waterways (average) ₹2.30; Coastal ₹1.80; Inland ₹3.30. Light trucks
  ₹11.03 PTPK; heavy-duty trailers (55 tonne capacity) ₹1.51 PTPK.
- p22: road cost break-up: fuel 42.1 per cent; 'Annual costs' 40.5 per cent; toll 6.9 per cent; drivers and
  support staff 4.7 per cent; miscellaneous 4.6 per cent.
- The word "Gujarat" does not appear in this report (0 hits). It is national and zonal, not State-wise.

### Cold-chain content

Searched each PDF text for: cold, reefer, refrigerat, perishab, pharma, temperature, vaccine, dairy/milk,
fruit/vegetable/horticult, fish/marine/seafood.

**LEADS 2023** hit counts: cold 25, reefer 3, perishab 11, temperature 2, vaccine 1, pharma 0, refrigerat 0,
dairy/milk 0. Passages (State named from the contents list on p9 to 10, where each State's section starts):
- p26 (who was surveyed): "Terminal Infrastructure Service Provider including surface terminal based
  operators (ICD, CFS, PFT, AFS), Air Cargo Terminal, Port Terminal, Warehouse, Cold Store, etc."
- p37 (Goa): "e) Construction of cold storage facilities."
- p42 (Karnataka): "infrastructure projects, including logistics parks, Multi-Modal Logistics Parks (MMLPs),
  dry ports, cold storages, truck terminals, and warehouses, among others."
- p49 (Tamil Nadu): "State is also investing in cold chain facilities, processing capabilities, and export
  infrastructure across several districts, including Ramanathapuram, Tuticorin, Dindigul, Theni, ..."
- p50 (Tamil Nadu): "5. Implementing the development of Solar-Based cold storages on a pilot basis in select
  districts of Tamil Nadu. These facilities aim to handle perishable commodities effectively."
- p65 (Himachal Pradesh): "iv. Construction of Cold Storage facilities and promotion of reefer vehicles for
  transporting horticulture produce."
- p67 (Himachal Pradesh): "6. Formation of Controlled Atmosphere (CA) and Cold Storage facilities and
  promotion of reefer vehicles for transporting horticulture produce in the state: This initiative has been
  instrumental in creating comprehensive cold chain infrastructure, spanning from the farm gate to the end
  consumer. This holistic approach aims to minimize the wastage of perishable items such as fruits and
  vegetables ... The expansion of CA and cold storage facilities has been particularly beneficial to apple
  farmers".
- p74 (Rajasthan): "To address the issue of warehousing and cold storage the State has introduced Investment
  Promotion Incentives for Logistics Parks, Warehouses & Cold ..." and "building a distribution support
  with logistics warehouses, and cold chains."
- p76 (Telangana): "State has initiated development of multiple cold storage facilities e.g., 12 new projects
  have been sanctioned on PPP basis along with the State Food Corporation. Further, the State Cold Storage
  Development Policy aims to add another 5,00,000 metric tons of cold storage capacity by 2025."
- p77 (Telangana): "1. Cold Storage supply chain efficiency: The Telangana Centre of Excellence for
  Sustainable Cooling and Cold Chain aims to facilitate the promotion of rapid deployment of demand-driven,
  equitable cooling solutions ..."; "c) Improve access to essential health services like vaccines, blood,
  and insulin"; "d) Optimize temperature-controlled supply chains, facilitating increased imports and exports".
- p79 (Uttar Pradesh): "MMLP's are also planned at Kanpur, Gorakhpur, and Tappal Bajna, offering handling
  facilities with components such as warehousing, cold storage, and rail platforms".
- p84 and p91 (Assam): "an MoU between the Assam Industrial Development Corporation and Guwahati
  International Airport for the operationalization of a Perishable Air Cargo Complex at Guwahati Airport";
  p91 "inputs received from stakeholder consultations indicate that temperature-controlled storage
  facilities for Tea should be developed".
- p98 (Tripura): "creation of aggregation hubs as a centre for storage of perishable and non-perishable commodities".
- p111 (Jammu & Kashmir): "... at Srinagar Airport. Both measures aim to provide sufficient storage and
  expedite the evacuation of perishable as well as non-perishable produce."
- **p128, Table 18 "Stages in Objective Data": variables 8 to 16, which include "14 Cold Storage" and
  "15 Warehouses", are marked "Dropped from further analyses due to absence of data".** The text on p127
  says "many States did not provide information for all the parameters."
- p146 (data form sent to States): "16 Cold Storages (including state owned, central owned, private owned) |
  State | Capacity (MT)" and "17 Warehouses (...) | State | Capacity (MT)", for 2019-20, 2020-21, 2021-22.
  So cold storage capacity was asked for, but (p128) was not used, and no State-wise cold storage figure is
  printed anywhere in the report.
- p137 (questionnaire, cargo type): "Containerized Cargo (Reefer Cargo, Dry Cargo, Special Cargo)";
  "Non-Containerized (Perishable/Non-perishable Cargo)". No results are reported separately for reefer or
  perishable cargo anywhere in the report text.
- p139: "5. Rate the availability of Warehousing, cold storages, pack-houses, etc. in your chosen States/UTs".
  Inference: cold storage is rated only as part of the single "Warehouse" indicator.
- p142: "(Warehousing Infrastructure includes silos/bulk storage, consolidation centres, cold storages, packhouses, etc."
- p144 (list of issues to tick): "4. Shortage of warehouses/cold storages/packhouses".

**LEADS 2024 annexures**: p5 "5) Rate the adequacy and quality of warehousing, cold storages, pack-houses,
etc. in your chosen States/UTs"; p10 separate issue options "3. Shortage of warehouses and packhouses" and
"4. Shortage of cold storages"; p17 objective item "11 Capacity of Cold Storages ... In Million tonnes ...
(a) State owned cold storages (b) Centrally owned cold storages (c) Private owned cold storages".
The results of that survey were not seen (main report not found).

**LEADS January 2018**: cold 15 hits, reefer 5, perishab 2, pharma 3.
- p88 (meat export case): "Meat is transported in refrigerated trucks (at -18 degree Celsius) to cold storages
  at ICD Dadri (UP). This typically takes 8-16 hours depending on distance and costs approximately INR
  12,000- INR 18,000 per 28-ton load (capacity of a forty foot container)." and "Availability of reefer
  trucks can also be improved if encouraged by governments".
- p93: "Buffalo meat export –Araria/Forbesganj (Bihar) to Haiphong/Vietnam via JNPT ... Empty forty-foot
  reefer container (FEU) is positioned on a road trailer from an ICD in Kanpur (UP) to Araria, 900 km away,
  stuffed with 28 tonnes of buffalo meat and sealed."
- p77: "In Telangana, clean storage and quality cold warehouses are essential for meeting pharmaceutical
  company requirements. The available infrastructure does not meet industry needs today".

**Assessment of Logistics Cost in India, Sep 2025** (PDF pages): cold 7 hits, refrigerat 3, perishab 16,
pharma 17, temperature 12, reefer 0.
- p25 and p118: "Temperature-controlled warehouses, commonly used for perishables, pharmaceuticals, and
  certain chemicals, cost approximately ₹58.5 per square foot per month, nearly double the standard rate."
- p93: "According to responses to the survey, perishables suffer the most due to the lack of cold storage and
  their time sensitivity." and "Transporting frozen seafood from Visakhapatnam to Kolkata costs 25 per cent
  more than dry cargo, due to the need for refrigeration units and the tight delivery window."
- p106: "pharmaceutical shipments from Hyderabad or Pune often require temperature-controlled packaging and
  cold-chain infrastructure at the airport, significantly raising handling costs."
- p107: "Expand cold-chain infrastructure to meet the growing demand."
- p120: "Utilities constitute 7 per cent of the overall costs ... cold chain warehouses storing vaccines or
  dairy require constant cooling, raising utility bills."
- p23: "For specialised cargo (such as pharmaceuticals), temperature-controlled packaging and handling add to
  costs".
- Pages 48 and 52 on e-way bill data are quoted under source 2 above.

**Logistics Cost in India: Assessment and Long-term Framework (2023)**: cold 0, reefer 0, pharma 0,
perishab 4 (pp. 7, 23); e-way bill mentioned on pp. 4, 6, 8, 22 to 24. Not read in detail (see the
confidentiality disclaimer in the table above).

### Did not open

| URL | Error (exact) | Tries |
|---|---|---|
| https://www.dpiit.gov.in/documents/guidelines?page=1 | Browser: HTTP 403 "Access Denied" (References #18.8e0e4dc1.1796970881.140443e and #18.8e0e4dc1.1796971739.14a67bb). Plain download gives only the empty shell. | 2 in browser (14:34, 14:48) |
| https://www.dpiit.gov.in/ | Browser: HTTP 403 "Access Denied" | 1 |
| https://dpiit.gov.in/ | Redirected to https://www.dpiit.gov.in/, HTTP 403 "Access Denied" | 1 |
| https://www.dpiit.gov.in/logistics-division (my guess at a path; also tried as https://dpiit.gov.in/logistics-division) | Browser: HTTP 403 "Access Denied" | 2 (14:35, 14:49) |
| https://www.dpiit.gov.in/sitemap | Browser: HTTP 403 "Access Denied" | 1 |
| https://www.dpiit.gov.in/static/uploads/2025/07/54df328bcdceeff75188644557d2dacb.pdf | Browser: HTTP 403 (and "Download failed: HTTP 403 Forbidden" for every file); the same file then came through the plain download with HTTP 200 | 1 in browser |
| The site's document-list back-end (the address the page's own script calls) | Not requested: refused by this session's permission system before any request was sent | 1 attempt, not repeated |
| https://logistics.gov.in/states-uts/logistics-ease-across-different-states-leads-report/ (URL from web search) | Browser: "Operation timed out: goto: Timeout 15000ms exceeded.", tab on `chrome-error://chromewebdata/` | 1 (14:50) |
| https://logistics.gov.in/ | Same time-out. Port 443 check: "Operation timed out". Name resolves to 164.100.195.23. | 1 (14:52) |

### Not checked
- The actual listing on the guidelines page, the site's menus and any Logistics Division page (not reachable).
- LEADS 2019, 2021, 2022, the LEADS 2024 main report, LEADS 2025, and the National Logistics Policy text.
- Files found by search but not downloaded (titles are from search results, not verified; sizes from a
  header-only request): `.../2025/07/f90f273a66a303fb87c7cbb8df6f1c65.pdf` 11,395,104 bytes (search summary
  suggests LEADS 2021); `.../2025/07/88552715397f5bcbe005f6d40d43d9bc.pdf` 15,770,250 bytes (search title
  "LEADS 2019"); `.../2025/07/7d0bade86018b8b259832d37c078c41b.pdf` 5,891,206 bytes (search title "LEADS ...
  January 2018", possibly a second copy); `.../2025/07/113b02531c3263d3fe85d85758b44aa7.pdf` 13,816,002 bytes
  (search title "Integrated Logistics & Logistics Park Policy 2023"; State not known). All under
  https://www.dpiit.gov.in/static/uploads/.
- Most of the 2018 report, the Tamil Nadu policy and the 2023 cost framework were only skimmed by keyword.

### Leads on other domains
From web search or from inside the PDFs; not opened unless marked.
- https://logistics.gov.in/states-uts/logistics-ease-across-different-states-leads-report/ (tried; timed out)
- https://logistics.gov.in/policy-regulation/national-logistics-policy/
- https://www.pib.gov.in/PressReleasePage.aspx?PRID=2168992&reg=48&lang=2 (search title: launch of LEADS 2025)
- https://pib.gov.in/PressReleasePage.aspx?PRID=1838178 (cited on p128 of LEADS 2023 as the source of BRAP rankings)

---

## 4. DGCIS Export-Import Data Bank (TRADESTAT)

- Portal link: https://tradestat.commerce.gov.in/      Checked: 11 Dec 2026, 14:35 to 14:47 (machine clock)
- Result: **opened**. The link redirects to `https://tradestat.commerce.gov.in/eidb/commodity_wise_export`
  (page title "TRADESTAT"). The browser's first `goto` printed "Timeout 15000ms exceeded" but the page
  finished loading inside the 120-second wait. A full page load, and each form submit done by clicking,
  took roughly 60 to 100 seconds from this network (the page stayed in the "loading" state while its
  scripts arrived); the server's own answer to a look-up came back in 1 to 5 seconds.
- No login, no registration, no captcha, no personal details on any look-up form I used
  (checked the page for captcha elements: none found). The forms carry a hidden anti-forgery token only.

### How the look-ups were run (so the method is clear)
1. The first look-up (exports of HS 0701, year 2025-2026, US $ Million) was done by clicking in the page:
   "Specific HSCode" radio, typed `0701`, pressed Submit, waited, read the result table.
2. All later look-ups posted the same form fields from inside the same browser tab with a page script
   (`tools/scratch-opendata-trade/q.js`), reading the result table out of the page the site returned.
   The scripted result for HS 0701 was identical to the clicked result, which is the check that the
   two methods give the same data. One request at a time, 2 seconds apart.
3. Form layouts of report types I did not query were read the same way (the form page fetched from
   inside the tab and its dropdowns listed). These are marked "form read" below, not "queried".

### Pages opened

| URL | What is on it |
|---|---|
| https://tradestat.commerce.gov.in/ | Redirects to the EIDB commodity-wise export form (below). |
| https://tradestat.commerce.gov.in/eidb/commodity_wise_export | Header: "SYSTEM ON INDIA's Export Import (DATA BANK-TRADESTAT)", "Data available 2017-2018 to 2025-2026   Last data updated on 07/08/2026". Four section tabs: EIDB, MEIDB, FTPA, FTSPCC (the page does not spell these out; expansions not seen). Trade type: EXPORTS, IMPORTS, TOTAL TRADE. Query form: Year, All Commodity level (2, 4, 6, 8 digit) or Specific HSCode, Values in (US $ Million, ₹ Crore, Quantity). Footer buttons: Data Source, Metadata on DGCI&S, Ownership, feedback, Disclaimer, help. Queried (clicked and scripted). |
| https://tradestat.commerce.gov.in/eidb/country_wise_ttrade | "Total Trade" country-wise form: Year, Country (251 options), Values in (US $ Million, ₹ Crore). Opened by navigation. Carries the note quoted under "Port-level data" below. Sub-menu: Country-wise, Top n Countries. |
| https://tradestat.commerce.gov.in/eidb/chapter_wise_all_commodities_export | Queried (chapters 07, 08, 30). Form: Year, Values in (US $ Million, ₹ Crore, Quantity), Chapter (All, 01 ... 99; 100 options). Result has an extra column "HS Code digit level option" with drill-down links 4 / 6 / 8. |
| https://tradestat.commerce.gov.in/eidb/commodity_wise_all_countries_export | Queried (HS 0701). Form: HSCode, Year, Values in (US $ Million, ₹ Crore). |
| https://tradestat.commerce.gov.in/eidb/commodity_wise_import | Queried (HS 30, HS 86090010). Same form as the export one. Its menu mirrors the export menu (11 report types), see "Query types" below. |
| https://tradestat.commerce.gov.in/eidb/commodityx_countries_wise_export | Form read: HS Code, Year, Country (251), Values in (US $ Million, ₹ Crore). |
| https://tradestat.commerce.gov.in/eidb/country_wise_export | Form read: Year, Country (All + 251), Values in (US $ Million, ₹ Crore). |
| https://tradestat.commerce.gov.in/eidb/country_wise_all_commodities_export | Form read: Year, Country, Values in (US $ Million, ₹ Crore, Quantity), level (2, 4, 6, 8 digit). |
| https://tradestat.commerce.gov.in/eidb/region_wise_export | Form read: Year, Region (--All--, Europe, Africa, America, Asia, CIS & Baltics, ...; 7 options), Values in. |
| https://tradestat.commerce.gov.in/eidb/region_wise_all_countries_export | Form read: Year, Region, Values in. |
| https://tradestat.commerce.gov.in/eidb/region_wise_all_commodities_export | Form read: Year, Region or sub-region (27 options, e.g. "EU Countries", "Southern African Customs Union (SACU)"), level (2, 4, 6, 8 digit), Values in (US $ Million, ₹ Crore, Quantity). |
| https://tradestat.commerce.gov.in/eidb/predefined_group_of_countries_export | Form read: Year, Group (BIMSTEC; CAR and other CIS Countries; EAEU (Eurasian Economic Union)), Values in. |
| https://tradestat.commerce.gov.in/eidb/customised_group_of_countries_export | Form read: Year, a free-text group name box, a country multi-select (251), Values in. |
| https://tradestat.commerce.gov.in/eidb/top_n_countries_ttrade | Form read: Year, Top n (5, 10, 15), Values in (US $ Million, Rs. Crore). |
| https://tradestat.commerce.gov.in/meidb/commoditywise_export | Queried (HS 0701, September 2026). Header: "Data available:Jan 2018 to Sep 2026 ((R) Revised Final upto Mar 2026, (F) Final upto Sep 2026)". Form: Month, Year (2018 to 2026), All commodity level (2, 4, 6, 8 digit) or specific HS code, Values in (US $ Million, ₹ Crore, Quantity), Year type (Financial Year, Calendar Year). |
| https://tradestat.commerce.gov.in/meidb/commoditywise_import | Menu and form names read (same layout as export). |
| https://tradestat.commerce.gov.in/meidb/principal_commodity_wise_all_HSCode_export | Form read: Month, Year, Principal commodity (169 options), Values in (US $ Million, ₹ Crore, Quantity), Financial or Calendar year. Inference from the title only: lists every HS code under one principal commodity group. Not queried. |
| https://tradestat.commerce.gov.in/ftpa/export_commodity_group_new | Queried (Summary Report, October 2026). Header: "Data available from January 2010 to Oct 2026   Data last updated on 30/11/2026". Form: Report type (Summary Report, Detailed Report), Month, Year (2010 to 2026), Values in (US$ Millions, ₹ Crore). |
| https://tradestat.commerce.gov.in/ftpa/import_commodity_group_new | Menu read. |
| https://tradestat.commerce.gov.in/ftspcc/export_commodity_wise | Queried (7 principal commodities, October 2026). Same availability header as FTPA. Form: Month, Year (2018 to 2026), Principal commodity (--All-- + 169 groups), Values in (US $ Million, ₹ Crore, Quantity, ₹/Unit, US$/ Unit). |
| https://tradestat.commerce.gov.in/ftspcc/import_commodity_wise | Menu read. |
| https://tradestat.commerce.gov.in/ftspcc/ttrade_country_wise | Menu read. Its header reads "Data available from January 2010 to May 2025 Oct 2026 Data last updated on 30/11/2026" (copied as shown; it looks garbled). |
| https://tradestat.commerce.gov.in/ftspcc/export_commodity_xcountry_wise_monthly | Form read: From month/year, To month/year (17 year options), Principal commodity (169), Country (251). Not queried. |
| https://tradestat.commerce.gov.in/ftspcc/export_commodity_wise_fiveyears | Form read: Month, Year, Principal commodity, Values in (US $ Millions, ₹ Crores). Not queried. |
| https://tradestat.commerce.gov.in/meidb/hscode (HS Code Search box, posted from the page) | Returns HS code, unit and description for a code or a description text. Queried for 0701, 300241 and several words. |

### Query types on offer (every menu entry seen)

| Section | Trade type | Report types listed in the menu |
|---|---|---|
| EIDB (annual, April to March) | Exports and Imports (same 11 each) | Commodity-wise; Chapter-wise all commodities; Commodity-wise all Countries; Commodity x Country-wise; Country-wise; Country-wise all Commodities; Region-wise; Region-wise all Countries; Region-wise all Commodities; Predefined Group of Countries; Customised Group of Countries |
| EIDB | Total Trade | Country-wise; Top n Countries |
| MEIDB (monthly) | Exports and Imports (same 11 each; no Total Trade tab) | Commodity-wise; Principal commodity wise all HSCode; Commodity-wise all Countries; Country-wise; Country-wise all Commodities; Country-wise Principal commodity wise all HSCode; Region-wise; Region-wise all Countries; Region-wise all Commodities; Predefined Group of Countries; Customised Group of Countries |
| FTPA (monthly, provisional, commodity groups) | Exports and Imports (same 6 each) | Commodity Group-wise; Region-wise; Region x Country-wise; Top n Commodities; Top n Countries; Top n x n Countries x Commodities Matrix |
| FTSPCC (monthly, provisional, principal commodities) | Exports and Imports (same 13 each) | Commodity-wise; Commodity-wise 5 years; Commodity-wise all Countries; Commodity x Country wise (Monthly); Commodity x Country wise (Annual); Country wise; Country-wise all Commodities; Region-wise; Region-wise all Commodities; Region-wise all Countries; Predefined Group of countries; Customised Group of countries; Commodity x Country (n x n) Matrices |
| FTSPCC | Total Trade | Country wise; Region-wise; Region-wise all Countries; Predefined Group of countries; Customised Group of countries |

**Port-level data: NOT on offer on this site.** I read the menus of all four sections for exports,
imports and total trade (table above). No menu entry, dropdown or form field for port, customs station,
state, district or mode of transport appears anywhere. The only place the word "port-wise" appears is a
footnote on the EIDB Total Trade page: "Note:Since 2006-07, Petroleum figures are being computed from
Import Daily trade Returns (DTRs) to genetate country-wise/port-wise tables. Up to 2005-06 consolidated
petroleum import figures were being received from the Petroleum Ministry." So the portal's description
("Export and import trade by HS code and port") is confirmed for HS code and **not confirmed for port**.
The geography here is India as a whole, against partner country or region.

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| EIDB annual trade by HS code | https://tradestat.commerce.gov.in/eidb/commodity_wise_export (and `_import`) | HTML result table; page offers Excel, PDF, Print buttons | All-India; HS 2, 4, 6 or 8 digit; value in US $ Million or ₹ Crore; quantity at 8 digit | Year dropdown 2018-2019 to 2025-2026 (each result shows the chosen year and the year before); header says "2017-2018 to 2025-2026" | Not stated as a frequency. Header: "Last data updated on 07/08/2026" | Free, no login, no captcha | Queried: HS 0701, 07, 08, 30, 300241, 07019000, 07011000, all 98 chapters |
| EIDB chapter drill-down | https://tradestat.commerce.gov.in/eidb/chapter_wise_all_commodities_export | same | All-India; all HS lines inside one chapter at 2, 4, 6, 8 digit | same | same | Free | Queried: chapters 07, 08, 30 at 4 digit |
| EIDB commodity by partner country | https://tradestat.commerce.gov.in/eidb/commodity_wise_all_countries_export | same | All-India by destination country | same | same | Free | Queried: HS 0701, 36 country rows |
| MEIDB monthly trade by HS code | https://tradestat.commerce.gov.in/meidb/commoditywise_export (and `_import`) | same | All-India; HS 2 to 8 digit; one month plus cumulative April-to-month, against the same period a year earlier | "Jan 2018 to Sep 2026 ((R) Revised Final upto Mar 2026, (F) Final upto Sep 2026)" | Not stated; latest month on 11 Dec 2026 was Sep 2026 (inference: about a 2 to 3 month lag) | Free | Queried: HS 0701, Sep 2026 |
| FTPA monthly provisional trade by commodity group | https://tradestat.commerce.gov.in/ftpa/export_commodity_group_new (and import) | same | All-India; 21 broad commodity groups (summary) | "January 2010 to Oct 2026"; "Data last updated on 30/11/2026" | Not stated; (P) Provisional | Free | Queried: summary, Oct 2026 |
| FTSPCC monthly provisional trade by principal commodity | https://tradestat.commerce.gov.in/ftspcc/export_commodity_wise (and import) | same | All-India; 169 principal commodity groups; value, quantity and unit value | "January 2010 to Oct 2026" in header; year dropdown on this form 2018 to 2026 | Not stated; (P) Provisional; "Data last updated on 30/11/2026" | Free | Queried: 7 groups, Oct 2026 |
| HS code directory search | HS Code Search box on each form (posts to https://tradestat.commerce.gov.in/meidb/hscode) | JSON list shown as a table | HS code, unit, description | "latest HS Code Directory provided by DGCIS Kolkata on April 2024" (help text); a footnote on the forms says "from April 2026" | n/a | Free | Queried, see below |

File export: each result page's script sets up three table buttons, "Excel", "PDF" and "Print"
(read from the page script; the result page also shows "Excel PDF Print" above the table, with a
"Show 10 / 25 / 50 / 100 / 500 / 1,000 entries" selector and a Search box). I did **not** press the
Excel or PDF button, so I have not seen the exported file itself. No bulk download, no CSV link and no
API are offered anywhere I looked. The result tables I captured are saved as JSON under
`data-sources/downloads/dgcis/lookups/`.

### What is inside (real result rows, copied exactly)

All below: "Report Dated: 11 Dec 2026". Year labels are April-to-March financial years (help text item 7:
"2024–2025 means Apr-2024 to Mar-2025").

**A. EIDB, Export :: Commodity Wise, year 2025-2026** (columns: S.No. | HSCode | Commodity | 2024 - 2025 | %Share | 2025 - 2026 | %Share | %Growth)

Values in US $ Million:

| HSCode | Commodity | 2024 - 2025 | %Share | 2025 - 2026 | %Share | %Growth |
|---|---|---|---|---|---|---|
| 0701 | POTATOES, FRESH OR CHILLED | 120.26 | 0.0275 | 86.39 | 0.0196 | -28.16 |
| 07 | EDIBLE VEGETABLES AND CERTAIN ROOTS AND TUBERS. | 2,192.81 | 0.5010 | 2,258.40 | 0.5116 | 2.99 |
| 08 | EDIBLE FRUIT AND NUTS; PEEL OR CITRUS FRUIT OR MELONS. | 1,695.09 | 0.3873 | 1,890.99 | 0.4284 | 11.56 |
| 30 | PHARMACEUTICAL PRODUCTS | 24,577.81 | 5.6152 | 25,073.39 | 5.6798 | 2.02 |
| 300241 | VACCINES FOR HUMAN MEDICINE | 1,207.84 | 0.2759 | 1,531.64 | 0.3470 | 26.81 |
| 02 | MEAT AND EDIBLE MEAT OFFAL. | 4,159.00 | 0.9502 | 5,215.41 | 1.1814 | 25.40 |
| 03 | FISH AND CRUSTACEANS, MOLLUSCS AND OTHER AQUATIC INVERTABRATES. | 6,296.53 | 1.4385 | 7,016.18 | 1.5893 | 11.43 |
| 04 | DAIRY PRODUCE; BIRDS' EGGS; NATURAL HONEY; EDIBLE PROD. OF ANIMAL ORIGIN, NOT ELSEWHERE SPEC. OR INCLUDED. | 853.99 | 0.1951 | 918.81 | 0.2081 | 7.59 |
| (footer row) India's Total Export | | 437,704.58 | | 441,452.14 | | 0.86 |

Values in ₹ Crore, HS 0701: 2024 - 2025 = 1,015.05 (share 0.0274); 2025 - 2026 = 760.28 (share 0.0195);
%Growth -25.10. Footer: India's Total Export 3,703,412.02 and 3,901,152.92, growth 5.34.

Values in Quantity (columns: S.No. | HSCode | Commodity | Unit | 2024 - 2025 | 2025 - 2026 | %Growth):

| HSCode | Commodity | Unit | 2024 - 2025 | 2025 - 2026 | %Growth |
|---|---|---|---|---|---|
| 0701 | POTATOES, FRESH OR CHILLED | (blank) | 514,914,666 | 426,959,134 | -17 |
| 07019000 | POTATOES FRESH OR CHILLED OTHER THAN SEEDS | KGS | 514,435,727 | 421,617,778 | -18 |
| 07011000 | POTATO SEEDS FRESH OR CHILLED | KGS | 478,939 | 5,341,356 | 1,015 |

The unit is shown only at 8 digit level (help text: "Unit of commodity is available only at 8 digit level").
For the "All Commodity" option the page script refuses Quantity below 8 digit ("Quantity is available
only at 8 digit level"); with a specific 4 digit code it still returned a quantity with a blank unit, as above.

Whether 2025-2026 is a complete year: the page prints a %Growth for it, and help item 8 says
"If current data is partial (i.e. quarterly) then %Growth is not available"; the monthly section says
"Revised Final upto Mar 2026". Inference: 2025-2026 (April 2025 to March 2026) is the latest full year.

**B. EIDB, Export :: Chapter-wise all commodities, 2025-2026, US $ Million, 4 digit lines**
(columns as in A plus "HS Code digit level option"). Full tables saved in
`downloads/dgcis/lookups/out_chap07_4d.json`, `out_chap08_4d.json`, `out_chap30_4d.json`.

Chapter 07 (14 lines; 2024 - 2025 | 2025 - 2026 | %Growth):
- 0701 POTATOES, FRESH OR CHILLED | 120.26 | 86.39 | -28.16
- 0702 TOMATOES, FRESH OR CHILLED | 24.20 | 33.70 | 39.22
- 0703 ONIONS, SHALLOTS, GARLIC, LEEKS AND OTHER ALLIACEOUS VEGETABLES, FRESH OR CHILLED | 480.82 | 434.96 | -9.54
- 0704 CABBAGES, CAULIFLOWERS, KOHLRABI, KALE AND SIMILAR EDIBLE BRASSICAS, FRESH OR CHILLED | 2.61 | 2.48 | -4.98
- 0705 LETTUCE (LACTUCASATIVA) AND CHICORY ( CICHORIUM SPP. ), FRESH OR CHILLED LETTUCE: | 0.11 | 0.17 | 55.63
- 0706 CARROTS, TURNIPS, SALAD BEETROOT, SALSIFY, CELERIAC, RADISHES AND SIMILAR EDIBLE ROOTS, FRESH OR CHILLED | 1.93 | 2.67 | 38.25
- 0707 CUCUMBERS OR GHERKINS, FRESH OR CHILLED | 1.14 | 1.69 | 47.83
- 0708 LEGUMINOUS VEGETABLES, SHELLED OR UNSHELLED, FRESH OR CHILLED | 3.10 | 3.31 | 6.97
- 0709 OTHER VEGETABLES, FRESH OR CHILLED | 172.02 | 181.16 | 5.31
- 0710 VEG COOKED OR NOT BY STMNG/BOILNG,FRZN | 95.59 | 99.13 | 3.70
- 0711 VEGTABLS PROVISIONALLY PRESERVED BUT UNSUITABLE IN THAT STATE FOR IMMEDIATE CONSUMPTION | 125.19 | 121.50 | -2.95
- 0712 DRIED VEGETABLES, WHOLE, CUT, SLICED, BROKEN OR IN POWDER, BUT NOT FURTHER PREPARED | 299.50 | 309.96 | 3.49
- 0713 DRID LEGUMINOUS VEG SHLD W/N SKINNED/SPLIT | 855.01 | 969.58 | 13.40
- 0714 MANIOC, ARROWROOT, SALEP, JERUSALEM ARTICHOKES, SWEET POTATOES AND SIMILAR ROOTS AND TUBERS WITH HIGH STARCH | 11.31 | 11.70 | 3.39

Chapter 08 (14 lines):
- 0801 COCONUTS, BRAZIL NUTS AND CASHEW NUTS, FRESH OR DRIED, WHETHER OR NOT SHELLED OR PEELED | 432.27 | 504.67 | 16.75
- 0802 OTHER NUTS, FRESH OR DRIED, WHETHER OR NOT SHELLED OR PEELED | 24.08 | 30.20 | 25.43
- 0803 BANANAS, INCLUDING PLAINTAINS, FRESH OR DRIED | 380.12 | 496.04 | 30.49
- 0804 DATES, FIGS, PINEAPPLES, AVOCADOS, GUAVAS, MANGOES, AND MANGOSTEENS, FRESH OR DRIED | 164.07 | 156.88 | -4.38
- 0805 CITRUS FRUIT, FRESH OR DRIED | 25.66 | 28.07 | 9.39
- 0806 GRAPES, FRESH OR DRIED | 428.45 | 397.51 | -7.22
- 0807 MELONS (INCLUDING WATERMELONS) AND PAPAWS (PAPAYAS), FRESH | 22.42 | 24.49 | 9.24
- 0808 APPLES, PEARS AND QUINCES, FRESH | 14.28 | 16.06 | 12.48
- 0809 APRICOTS, CHERRIES, PEACHES (INCLUDING NECTARINES), PLUMS AND SOLES, FRESH | 0.19 | 0.18 | -9.96
- 0810 OTHER FRUIT, FRESH | 103.49 | 123.33 | 19.18
- 0811 FRUIT AND NUTS, UNCOOKED OR COOKED BY STEAMING OR BOILING IN WATER, FROZEN, WHETHER OR NOT CONTAINING ADDED SUGA | 44.97 | 46.59 | 3.60
- 0812 FRUT AND NUTS PROVSNLY PRSVD BUT UNSUTBLE FOR IMMDT CONSMPTION | 0.69 | 0.62 | -10.54
- 0813 FRUIT, DRIED, OTHER THAN THAT OF HEADINGS 0801 TO 0806; MIXTURES OF NUTS OR DRIED FRUITS OF THIS CHAPTER | 54.04 | 66.07 | 22.26
- 0814 PEEL OF CITRUS FRUIT OR MELONS (INCLUDING WATERMELONS), FRESH, FROZEN, DRIED OR PROVISIONALLY PRESERVED IN BRINE | 0.37 | 0.29 | -21.88

Chapter 30 (6 lines):
- 3001 GLANDS AND OTHER ORGANS FOR ORGANOTHERAPEUTIC USES, DRIED,WHETHER OR NOT POWDERED; EXTRACTS OF GLANDS OR | 56.45 | 236.63 | 319.20
- 3002 HUMN,ANML,BLD FR MDCNL USE; MDFD IMUNLGCL PRDT W/N_BITECH PRCS;VCCNS,TXNS,CLTR_MCRGNSM,ETHER SMLR P; CELL CLTR ,W/N MDFD | 1,777.65 | 2,246.68 | 26.39
- 3003 MEDICAMENTS (EXCL GOODS HDG NO 3002 3005 OR 3006) CNSISTNC OF TWO/MORE CONSTUNTS MXD TOGETHER FOR HMN MEDCNE NT FR RT | 324.96 | 360.30 | 10.88
- 3004 MDCMNTS (EXCL ITMS OF 3002,3005 / 3006) FR THRPUTC/PRPHYLCTC USES IN MEASURD DOSESOR IN PCKNGS FR RTL SALE | 22,026.14 | 21,866.01 | -0.73
- 3005 WADDING, GAUZE, BANDAGES AND SIMILAR ARTICLES (FOR EXAMPLE, DRESSINGS, ADHESIVE PLASTERS, POULTICES), IMPREGNATED O | 94.98 | 79.11 | -16.70
- 3006 MISCELLANEOUS PHARMACEUTICAL GOODS | 297.63 | 284.65 | -4.36

**C. EIDB, Export :: Commodity wise all Countries, HS 0701, 2025-2026**
(header rows: S.No. | Country / Region | Values in US $ Million [2024-2025, 2025-2026, %Growth] |
Values in Quantity [2024-2025, 2025-2026, %Growth]; the quantity cells were blank at this 4 digit level).
36 destination-country rows. Largest by 2025-2026 value (2024-2025 | 2025-2026 | %Growth):
NEPAL 37.65 | 31.71 | -15.79; OMAN 17.78 | 13.60 | -23.53; INDONESIA 11.48 | 12.30 | 7.11;
MALAYSIA 5.06 | 5.36 | 6.03; U ARAB EMTS 4.67 | 4.16 | -10.88; SRI LANKA DSR 4.31 | 4.08 | -5.49;
VIETNAM SOC REP 5.05 | 3.66 | -27.50; MALDIVES 3.92 | 2.68 | -31.54.
Footer rows: Total 120.26 | 86.39 | -28.16; India's Total 437,704.58 | 441,452.14 | 0.86; %Share 0.0275 | 0.0196.
File: `downloads/dgcis/lookups/out_0701_countries.json`.

**D. EIDB, Import :: Commodity Wise, 2025-2026, US $ Million**
30 PHARMACEUTICAL PRODUCTS | 2,980.96 (share 0.4133) | 3,607.43 (share 0.4650) | %Growth 21.02.
Footer: India's Total Import 721,200.22 | 775,713.17 | 7.56.

**E. MEIDB, Exports :: Commodity Wise, September 2026, Financial Year, US $ Million**
(columns: S. | HS Code | Commodity | Sep-2025 (R) | Sep-2026 (F) | % Growth | Apr-Sep 2025 (R) | Apr-Sep 2026 (F) | % Growth)
0701 POTATOES, FRESH OR CHILLED | 6.71 | 6.93 | 3.22 | 50.40 | 44.50 | -11.70.
Footer: India's Total Export | 36,084.64 | 44,355.26 | 22.92 | 219,296.51 | 259,541.89 | 18.35.

**F. FTSPCC, Exports :: Commodity Wise, October 2026, "(P) Provisional"**
(columns: S.No. | Commodity | Unit | Oct 2025 | %Share | Oct 2026 (P) | %Share | %Growth | Apr-Oct 2025 | %Share | Apr-Oct 2026 (P) | %Share | %Growth)

Values in US$ Million:

| Commodity | Unit | Oct 2025 | Oct 2026 (P) | %Growth | Apr-Oct 2025 | Apr-Oct 2026 (P) | %Growth |
|---|---|---|---|---|---|---|---|
| C8, FRESH VEGETABLES | TON | 68.26 | 77.79 | 13.96 | 486.82 | 489.19 | 0.49 |
| C7, FRESH FRUITS | TON | 87.33 | 53.08 | -39.22 | 617.19 | 465.84 | -24.52 |
| H8, DRUG FORMULATIONS, BIOLOGICALS | KGS | 2,016.66 | 2,140.53 | 6.14 | 14,222.77 | 14,777.44 | 3.90 |
| E2, DAIRY PRODUCTS | (blank) | 36.99 | 65.52 | 77.13 | 373.65 | 408.89 | 9.43 |
| E7, MARINE PRODUCTS | KGS | 899.07 | 1,022.76 | 13.76 | 4,874.02 | 5,523.03 | 13.32 |
| D7, BUFFALO MEAT | TON | 503.98 | 687.09 | 36.33 | 2,691.06 | 4,051.05 | 50.54 |
| Total (footer) | | 34,105.36 | 49,418.75 | 44.90 | 253,401.87 | 308,768.81 | 21.85 |

Values in Quantity: C8, FRESH VEGETABLES | TON | Oct 2025 210,390.00 | Oct 2026 (P) 250,598.00 | 19.11 |
Apr-Oct 2025 1,420,662.00 | Apr-Oct 2026 (P) 1,412,357.00 | -0.58.

The 169 principal commodity groups include these cold-chain relevant ones (codes as shown in the dropdown):
C7 FRESH FRUITS; C8 FRESH VEGETABLES; C9 PROCESSED VEGETABLES; D1 PROCESSED FRUITS AND JUICES;
D7 BUFFALO MEAT; D8 SHEEP/GOAT MEAT; D9 OTHER MEAT; E1 PROCESSED MEAT; E2 DAIRY PRODUCTS;
E3 POULTRY PRODUCTS; E4 FLORICLTR PRODUCTS; E7 MARINE PRODUCTS; H5 BULK DRUGS, DRUG INTERMEDIATES;
H8 DRUG FORMULATIONS, BIOLOGICALS; N1 AC, REFRIGERATION MACHNRY ETC. Full list saved in
`downloads/dgcis/lookups/out_ftspcc_pc.json`. There is no separate "potato" group; potato needs the HS route.

**G. FTPA, Export :: Commodity Group-wise, Summary Report, October 2026, US$ Millions, "(P) Provisional"**
(columns: Commodity | Apr-October 2025 | Apr-October 2026 (P) | %Growth | %Share). 21 groups, for example:
2 AGRI & ALLIED PRODUCTS | 23,195.07 | 24,459.45 | 5.45 | 7.92; 3 MARINE PRODUCTS | 4,874.02 | 5,523.03 | 13.32 | 1.79;
8 CHEMICALS & RELATED PRODUCTS | 35,212.80 | 39,589.20 | 12.43 | 12.82; Total | 253,401.87 | 308,768.81 | 21.85 | 100.00.
File: `downloads/dgcis/lookups/out_ftpa_summary.json`. Too coarse for cold-chain use (inference).

**Earliest periods, checked by look-up (HS 0701 or group C8, US $ Million)**
- EIDB, year 2018-2019 (the oldest in the dropdown): columns "2017 - 2018" and "2018 - 2019";
  0701 POTATOES, FRESH OR CHILLED | 69.35 | 64.34 | %Growth -7.22; India's Total Export 303,526.16 | 330,078.09.
  So annual values go back to 2017-2018, as the header says.
- MEIDB, January 2018, Calendar Year option: columns "Jan-2017 (R)" and "Jan-2018 (R)";
  0701 | 6.23 | 5.00 | % Growth -19.79; India's Total Export 22,356.32 | 25,409.37. So monthly HS values
  reach back to January 2017 as the comparison column.
- FTSPCC, January 2018: C8, FRESH VEGETABLES | TON | Jan 2017 60.59 | Jan 2018 71.83 | 18.56 |
  Apr-Jan 2017 746.26 | Apr-Jan 2018 693.41 | -7.08. (Periods before 2018 on this form were not tried;
  the header says data start in January 2010, but this form's year list starts at 2018.)

**H. HS Code Search results**
- Code `0701`: 0701 POTATOES, FRESH OR CHILLED; 070110 and 07011000 (unit KGS) POTATO SEEDS FRESH OR CHILLED;
  070190 and 07019000 (unit KGS) POTATOES FRESH OR CHILLED OTHER THAN SEEDS.
- Code `300241`: 300241 VACCINES FOR HUMAN MEDICINE and fifteen 8 digit lines, all unit KGS, e.g.
  30024112 HEPATITIS (SINGLE VACCINES FOR), 30024114 POLIO (SINGLE VACCINES FOR),
  30024123 MEASLES, MUMPS AND RUBELLA (MMR), 30024129 OTHERS-OF-VACCINES FOR HUMAN MEDICINE.
- Description searches: "frozen" 57 hits (first ones are 0304.. frozen fish fillets); "refrigerat" 3 hits
  (841850 / 84185000 REFRIGERATING OR FREEZING DISPLAY COUNTERS,CABINETS,SHOW-CASES AND THE LIKE, unit NOS;
  86090010 REFRIGERATED CONTAINERS, unit NOS); "vaccin" 3 hits; "insulin" 4 hits (17029050 INSULIN SYRUP,
  293712, 29371200 INSULIN AND ITS SALTS, 30043110 INSULIN INJECTION); "chilled" 0 hits; "reefer" 0 hits;
  "cold storage" 0 hits. Inference: the description search seems to match only the start of a
  description, because "chilled" found nothing although "POTATOES, FRESH OR CHILLED" exists.
- HS 86090010 REFRIGERATED CONTAINERS: the EIDB commodity-wise look-up for 2025-2026 returned a page with
  no result table for exports and for imports (value and quantity). I could not tell whether that means
  zero trade or that the code is not carried in that year's data.

### Notes the site itself gives (help and footer buttons, copied)
- "Data Source: DGCI&S, Kolkata (https://www.dgciskol.gov.in)"
- "Ownership : Website belongs to Department of Commerce. Designed ,Developed & Hosted by National Informatics Centre"
- "Disclaimer: The data refrenced in the system do not have any legal sanctity and is for general refrence only.
  The user may like to verify official publications for DGCI&S, Kolkata for any further refrence"
- Help: "ITC HS Code of the Commodity is from latest HS Code Directory provided by DGCIS Kolkata on April 2024.";
  "The UNIT of the commodity may be changed from April 2024 onward (e.g. If the unit of a commodity is KGS in
  April 2024, it might be TON before April 2024)"; "Unit of commodity is available only at 8 digit level.";
  "The old HS Code may be either dropped or re-allocated."; "India's Imports/Exports include
  re-imports/re-exports also."; "Imports/Exports from unspecified country includes: (a) Trade transactions
  where country of origin/consignment/destination is not specified or invalid country codes have been
  assigned in the customs declaration..."; "Where Periods are not mentioned with Year, it is yearly data
  from April to March e.g 2024–2025 means Apr-2024 to Mar-2025."; "If current data is partial (i.e.
  quarterly) then %Growth is not available."
- No licence or terms-of-use text was seen. No API was seen.

### Cold-chain content
- Searched: the HS directory for frozen, chilled, refrigerat, reefer, cold storage, vaccin, insulin; the
  principal commodity list; every menu for port, state, mode of transport or temperature fields.
- Found: trade values and quantities for every perishable and pharma HS line (chapters 02, 03, 04, 07, 08, 30
  and their 4, 6, 8 digit lines), monthly and annual, by partner country. HS descriptions themselves say
  "FRESH OR CHILLED" or "FROZEN" (for example 0701, 0710, 0811), so chilled and frozen goods can be told
  apart by HS line.
- Not found: anything on cold storage, reefer movements, temperature, shipment counts, ports, Indian states,
  transport mode, or containers used. This source gives national trade volume and value only.

### Did not open
None on this site. (One early scripted look-up returned HTTP 419 because the form token had been used
already; fixed by fetching a fresh form page before each look-up. Not a site outage.)

### Not checked
- The Excel / PDF / Print buttons were not pressed; the exported file was not seen.
- Not queried (forms only read): Commodity x Country-wise, Country-wise, Country-wise all Commodities,
  Region-wise reports, Predefined and Customised groups, Top n Countries, MEIDB principal-commodity reports,
  FTPA Detailed Report and Top n and Matrix reports, FTSPCC 5-year, commodity x country and matrix reports.
- Years before 2024-2025 and the "Calendar Year" option were not queried.
- "All commodities at 8 digit level" in one go was not run (large result; avoided to spare the site).
- The feedback button was not pressed.

### Leads on other domains
- https://www.dgciskol.gov.in (named by the site as the data source)
- https://www.dgciskol.gov.in/writereaddata/Downloads/20251010175904NMDS.pdf (named as "Metadata on DGCI&S")
