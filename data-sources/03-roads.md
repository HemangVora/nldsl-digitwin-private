# 03 Roads: IHMCL, MoRTH, PMGSY GeoSadak, NHLML

Session `roads`. All checks made on 11 Dec 2026 from this machine (laptop clock shows CST; times below are laptop clock times).
Every statement below comes from a page opened in the gstack browser or a file downloaded and parsed in this session.
"Inference" marks anything that is my reading rather than the page's own words.

Downloads are in `~/nldsl-digitwin/data-sources/downloads/{ihmcl,morth,pmgsy,nhlml}/`. Scripts are in `~/nldsl-digitwin/tools/scratch-roads/`.

---

## IHMCL (Indian Highways Management Company Ltd): FASTag / ETC transaction reports

- Portal link: https://ihmcl.co.in/etc-transaction-reports/      Checked: 11 Dec 2026, 14:22 (laptop clock)
- Result: **opened** (HTTP 200, page complete, 2,840 characters of text). All 17 files I tried downloaded on the first attempt.

### Short answer to the key question

| Question | Verified answer |
|---|---|
| Per toll plaza or national totals? | **Per toll plaza.** One row per plaza. The November 2026 Excel file has 1,279 plaza rows. No national total row is in the file. |
| Per vehicle class? | **Yes, six classes**, each with a transaction count and an amount: `CAR_JEEP`, `LCV`, `BUS_TRUCK`, `AXLE_3` (3-axle), `AXLE_4_6` (4 to 6 axle), `OSV` (not expanded in the file; the MLFF file calls the same slot "7 OSV" / "OSV"). |
| Are trucks separate? | **Partly.** 2-axle trucks are merged with buses in one column (`BUS_TRUCK`). 3-axle and 4-6-axle vehicles are separate columns. LCV is separate. There is no "goods vs passenger" flag and no commodity or reefer field. |
| Monthly or daily? | **Monthly only.** One file per calendar month. No daily or hourly file seen anywhere on the site. |
| Location of each plaza? | Not in the monthly file (only plaza name, PIU, RO). Two separate list files on the same site give state, district, highway and, in one of them, latitude/longitude (see "Plaza lists"). The monthly file has **no plaza code**, so joining is by plaza name. |
| Direction, origin-destination, vehicle identity? | Not present. |

### Pages opened (14)

| URL | What is on it |
|---|---|
| https://ihmcl.co.in/etc-transaction-reports/ | The portal link. Yearly table, monthly VC-wise report links 2021-2026, Annual Pass reports, MLFF plaza reports, disclaimer. |
| https://ihmcl.co.in/bank-performance-reports/ | "Banks Performance Report" page. One year tab "2020" with two PDFs: September 2020 and October 2020. Nothing later. (Found through the sitemap; on the ETC page the sentence "You can access the month and year wise Banks Performance Report here" is plain text with **no link**.) |
| https://ihmcl.co.in/nh-toll-plaza/ | "National Highways Fee Plazas" with one PDF link (list of NH fee plazas). |
| https://ihmcl.co.in/etc-infrastructure/ | Text about ETC. Says "Currently the program is live on 1200+ toll plazas". Links to `Plaza-Master-for-IHMCL.xlsx` and a live bank list xlsx. |
| https://ihmcl.co.in/national-electronic-toll-collection/ | Same text; says "live on 1400+ toll plazas"; links to an older `Plaza_master_23-Aug-2020.pdf`. |
| https://ihmcl.co.in/netc/ | Older copy of the same page; says "live on 1000+ toll plazas"; same 2020 plaza master PDF. |
| https://ihmcl.co.in/traffic-survey/ | Text about ATCC traffic surveys: "Over 5100 locations", "Seven-day traffic surveys at these locations would be conducted twice annually"; a table of 10 zones with agency, contract date and number of locations. Points to a map on another domain (see Leads). No survey data on this page. |
| https://ihmcl.co.in/launch-of-live-monitoring-system-for-toll-plazas-by-union-minister-shri-nitin-gadkari/ | News text only. Says "The portal will be available in public domain." No link to any portal on the page. |
| https://ihmcl.co.in/ | Home page. Links to the pages above; "Daily FASTag collection" goes to a PIB press release (other domain). No dashboard seen. |
| https://ihmcl.co.in/wp-sitemap.xml (and /sitemap.xml, which redirects to it) | WordPress sitemap index. |
| https://ihmcl.co.in/wp-sitemap-posts-page-1.xml | 45 page URLs. |
| https://ihmcl.co.in/wp-sitemap-posts-post-1.xml | 21 post URLs. |
| https://ihmcl.co.in/wp-json/ | Opens (HTTP 200). This is the generic WordPress content API (namespaces listed: oembed, contact-form-7, wordfence, awb, google-site-kit, wp/v2 ...). It serves pages and posts, **not** toll data. No data API seen. |

### The yearly table, copied exactly from https://ihmcl.co.in/etc-transaction-reports/

Heading on the page: "2016 - November 2026".

| Financial Year | Financial Year Wise ETC FASTag Transaction (In Lakhs) for NH,MoRTH,SH Toll Plazas | Financial Year Wise ETC FASTag Collection (In Rs. Crore) for NH,MoRTH,SH Toll Plazas |
|---|---|---|
| FY-16-17 | 236 | 661 |
| FY-17-18 | 1,271 | 3,352 |
| FY-18-19 | 2,544 | 5,760 |
| FY-19-20 | 5,830 | 11,306 |
| FY-20-21 | 13,269 | 22,755 |
| FY-21-22 | 24,352 | 38,069 |
| FY-22-23 | 33,887 | 54,068 |
| FY-23-24 | 38,152 | 64,594 |
| FY-24-25 | 41,638 | 72,390 |
| FY-25-26 | 47,817 | 82,342 |
| FY-26-27 (Nov-26) | 34,970 | 57,617 |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| VC Wise Monthly ETC FASTag Report, 2026 | Jan `…/uploads/2026/02/Jan-2026.pdf`; Feb `…/2026/03/Feb-2026.pdf`; Mar `…/2026/04/Mar-2026.pdf`; Apr `…/2026/08/Apr-2026.pdf` + `…/2026/12/Apr-2026_2.xlsx`; May `…/2026/08/May-2026.pdf` + `…/2026/12/May-2026_2.xlsx`; Jun `…/2026/08/June-2026.pdf` + `…/2026/12/June-2026_2.xlsx`; Jul `…/2026/08/Jul-2026-1.pdf` + `…/2026/12/Jul-2026_2.xlsx`; Aug `…/2026/09/Aug-2026.pdf` + `…/2026/12/Aug-2026_2.xlsx`; Sep `…/2026/10/VC-wise-ETC-Data-Sept-2026.pdf` + `…/2026/12/VC-wise-ETC-Data-Sept-2026_2.xlsx`; Oct `…/2026/11/VC-wise-ETC-Data-Oct-2026.pdf` + `…/2026/12/VC-wise-ETC-Data-Oct-2026_3.xlsx`; Nov `…/2026/12/VC_wise_etc_data_nov-26.pdf` + `…/2026/12/VC_wise_etc_data_nov-26.xlsx` (all under `https://ihmcl.co.in/wp-content/`) | PDF for every month Jan-Nov; Excel as well for Apr-Nov (Jan-Mar are PDF only) | One row per toll plaza; 6 vehicle classes, count and amount | Jan 2026 to Nov 2026. December row says "Will be published soon" | Not stated. Inference from upload folders: each month appears in the following month (Nov 2026 PDF was created 9 Dec 2026) | Free, direct link, no form | Downloaded and parsed Nov 2026 xlsx and PDF, and Jan 2026 PDF. Other months: links listed from the page, not opened |
| Same, 2025 | Twelve PDFs, e.g. `https://ihmcl.co.in/wp-content/uploads/2025/07/Jan-2025.pdf` … `https://ihmcl.co.in/wp-content/uploads/2026/01/Dec-2025.pdf` (full list in "File names" below) | PDF only | Per plaza, 6 classes | Jan 2025 to Dec 2025 | Not stated | Free | Downloaded and parsed Jan 2025 |
| Same, 2024 | https://ihmcl.co.in/wp-content/uploads/2025/07/reuploadthevcwisemonthlyetcfastagreportonihmclwe.zip | One ZIP (13.6 MB) holding 12 PDFs, `Jan 2024.pdf` … `Dec 2024.pdf` | Per plaza, 6 classes | Jan-Dec 2024 | Not stated | Free | Downloaded; listed archive; parsed `Dec 2024.pdf` |
| Same, 2023 | https://ihmcl.co.in/wp-content/uploads/2025/07/reuploadthevcwisemonthlyetcfastagreportonihmclwe-2.zip | One ZIP (12.0 MB) holding 12 PDFs, `Jan 2023.pdf` … `Dec 2023.pdf` | Per plaza, 6 classes | Jan-Dec 2023 | Not stated | Free | Downloaded; listed archive; parsed `Jun 2023.pdf` |
| Same, 2022 | https://ihmcl.co.in/wp-content/uploads/2026/01/vcwisemonthlyetcfastagreportandannualpass-2022.zip | One ZIP (10.2 MB) holding 12 PDFs, `Jan 2022 ETC Data.pdf` … `Dec 2022 ETC Data.pdf` | Per plaza, 6 classes | Jan-Dec 2022 | Not stated | Free | Downloaded; listed archive; parsed `Jan 2022` and `Dec 2022` |
| Same, 2021 | none | The "2021" tab exists on the page but its panel is **empty** (checked the page HTML: `<div class="panel-body toggle-content fusion-clearfix"></div>`) | | | | | Page HTML inspected |
| Monthly Annual Pass Report | 2026: Jan to Nov, e.g. `https://ihmcl.co.in/wp-content/uploads/2026/12/Annual-Pass-Data-Nov-2026-1.pdf`; 2025: Aug to Dec, e.g. `https://ihmcl.co.in/wp-content/uploads/2025/09/Aug-2025-Annual-Pass-Data-2.pdf` | PDF | Per plaza; count of annual-pass transactions (private cars; no vehicle class split) | Aug 2025 (first file covers "15–31 Aug 2025") to Nov 2026 | Not stated | Free | Downloaded and parsed Nov 2026 and Aug 2025 |
| Monthly Data for Toll Plazas on MLFF based tolling | 2026 May to Nov, e.g. `https://ihmcl.co.in/wp-content/uploads/2026/12/VC_Wise_Monthly_Data_Nov_2026.pdf`, `https://ihmcl.co.in/wp-content/uploads/2026/06/MLFF-Plaza-Data-May-26_v1.pdf` | PDF, 1 page each | Per MLFF (barrier-free) plaza: 2 plazas in May 2026, 9 in Nov 2026; by vehicle class | May 2026 to Nov 2026 | Not stated | Free | Downloaded and parsed May and Nov 2026 |
| Plaza Master (with coordinates) | https://ihmcl.co.in/wp-content/uploads/2023/03/Plaza-Master-for-IHMCL.xlsx (linked from /etc-infrastructure/ as "the complete list") | XLSX, 1 sheet | 1,233 plazas: code, name, city, state, **lat/long**, concessionaire, bank, live date | Latest "Live Date" in file is 23 Feb 2023; file sits in the March 2023 upload folder | Not stated | Free | Downloaded and parsed |
| National Highway (NH) Fee Plazas list | https://ihmcl.co.in/wp-content/uploads/2026/07/NH-Fee-Plazas-5.pdf (linked from /nh-toll-plaza/) | PDF, 17 pages | 1,221 numbered plazas: NETC plaza code, name, state, district, highway section, NH number, PIU, NHAI Regional Office. No coordinates | Undated inside; in the July 2026 upload folder | Not stated | Free | Downloaded and parsed |
| Plaza master 2020 | https://ihmcl.co.in/wp-content/uploads/2020/08/Plaza_master_23-Aug-2020.pdf | PDF, 14 pages | Plaza code, type, plaza type, city, state, concessionaire, name. No coordinates | 23 Aug 2020 | | Free | Downloaded; first page read |
| NETC Banks Performance Report | https://ihmcl.co.in/wp-content/uploads/2020/11/NETC-Banks-Performance-Report-Sep-2020-1.pdf and https://ihmcl.co.in/wp-content/uploads/2020/11/NETC-Banks-Performance-Report-Oct-2020-v2.pdf | PDF (Oct 2020: 14 pages) | Bank level (tag issuance, acquirer performance, top 10 plazas by growth) | Only Sep 2020 and Oct 2020 are listed | Not stated | Free | Downloaded Oct 2020; read contents page |
| NETC Impact Assessment (dated April 2025 inside) | https://ihmcl.co.in/wp-content/uploads/2026/07/Web_ready_Report-Workstream-1-NETC-Impact-Assessment.pdf | PDF, 140 pages, 2.8 MB | National study; has a "Freight transporters" survey chapter (4.2) and a congestion analysis (5) | One-off | | Free | Downloaded; contents page read; keyword search |
| Annual Report 2025-26 | https://ihmcl.co.in/wp-content/uploads/2026/10/ANNUAL-REPORT-2025-26.pdf (older years listed in the Reports menu back to 2014-15) | PDF, 129 pages, 7.5 MB | Company report | Yearly | | Free | Downloaded; keyword search only |

File names for 2025 monthly PDFs, as linked on the page: `2025/07/Jan-2025.pdf`, `2025/07/Feb-2025.pdf`, `2025/07/Mar-2025.pdf`, `2025/07/Apr-2025.pdf`, `2025/07/May-2025.pdf`, `2025/07/Jun-2025.pdf`, `2025/08/Jul-2025.pdf`, `2025/09/Aug-2025-ETC-Data.pdf`, `2025/10/Sept-2025-ETC-Data.pdf`, `2025/11/Oct-2025-ETC-Data.pdf`, `2025/12/Nov-2025.pdf`, `2026/01/Dec-2025.pdf` (all under `https://ihmcl.co.in/wp-content/uploads/`). File naming is **not regular**; a tool must read the links from the page rather than build URLs.

Other 2026 links listed on the page (not all opened): Annual Pass 2026 `2026/02/Jan-2026-Annual-Pass-Data.pdf`, `2026/03/Feb-2026-…`, `2026/04/Mar-2026-…`, `2026/05/Apr-2026-…`, `2026/06/May-2026-…`, `2026/07/Jun-2026-…`, `2026/08/Jul-2026-…`, `2026/10/Aug-2026-…`, `2026/10/Set-2026-Annual-Pass-Data.pdf`, `2026/11/Oct-2026-…`, `2026/12/Annual-Pass-Data-Nov-2026-1.pdf`; Annual Pass 2025 `2025/09/Aug-2025-Annual-Pass-Data-2.pdf`, `2025/10/Sept-2025-…`, `2025/11/Oct-2025-…`, `2025/12/Nov-2025-…`, `2026/01/Dec-2025-Annual-Pass-Data.pdf`; MLFF `2026/06/MLFF-Plaza-Data-May-26_v1.pdf`, `2026/08/VC_Wise_Monthly_Data_June_2026.pdf`, `2026/08/VC_Wise_Monthly_Data_July_2026-1.pdf`, `2026/09/VC_Wise_Monthly_Data_Aug_2026.pdf`, `2026/10/VC_Wise_Monthly_Data_Sep_2026.pdf`, `2026/11/VC_Wise_Monthly_Data_Oct_2026-1.pdf`, `2026/12/VC_Wise_Monthly_Data_Nov_2026.pdf`.

### What is inside

**1. VC-wise monthly file, Excel form** (`downloads/ihmcl/VC_wise_etc_data_nov-26.xlsx`, sheet `Sheet1`, range A1:R1281)

- Row 1 title: "VC Wise Monthly ETC FASTag Data for the Month of Nov 2026"
- Row 2 header, exactly: `MONTH_YEAR | PLAZA_NAME | PIU | RO | CAR_JEEP_CNT | CAR_JEEP_AMT | LCV_CNT | LCV_AMT | BUS_TRUCK_CNT | BUS_TRUCK_AMT | AXLE_3_CNT | AXLE_3_AMT | AXLE_4_6_CNT | AXLE_4_6_AMT | OSV_CNT | OSV_AMT | TOTAL_CNT | TOTAL_AMT`
- 1,279 data rows, every plaza name distinct. `PIU` has 185 distinct values, `RO` has 28 (for example Jaipur 160 plazas, Chandigarh 119, Bhopal 97, Vijayawada 96, Gandhinagar 76, Bangalore 69, plus "Morth RJ", "Morth MP", "Morth MH"; two rows have PIU and RO equal to "0").
- Units are not written in the file. Inference: `_CNT` is number of FASTag transactions and `_AMT` is rupees (the amounts are plain integers such as 103536465).
- Sample rows (file row 3, 4, 7):

| MONTH_YEAR | PLAZA_NAME | PIU | RO | CAR_JEEP_CNT | CAR_JEEP_AMT | LCV_CNT | LCV_AMT | BUS_TRUCK_CNT | BUS_TRUCK_AMT | AXLE_3_CNT | AXLE_3_AMT | AXLE_4_6_CNT | AXLE_4_6_AMT | OSV_CNT | OSV_AMT | TOTAL_CNT | TOTAL_AMT |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Nov-26 | Kherki Daula Toll Plaza | Dwarka | Delhi | 1334459 | 40596515 | 99132 | 11606375 | 113886 | 27275305 | 13225 | 4416455 | 42082 | 19630570 | 21 | 11245 | 1602805 | 103536465 |
| Nov-26 | Hingonia Toll Plaza | Jaipur | Jaipur | 381150 | 8239320 | 11661 | 1060850 | 35758 | 6675690 | 16417 | 3219665 | 116969 | 36511565 | 299 | 71760 | 562254 | 55778850 |
| Nov-26 | Raibha | Agra | Lucknow - West | 164346 | 6329840 | 22486 | 2966740 | 75743 | 21353280 | 47350 | 14700715 | 114163 | 49698440 | 92 | 49785 | 424180 | 95098800 |

- Column sums that I computed from the 1,279 rows (not printed in the file): CAR_JEEP_CNT 252,759,756; LCV_CNT 15,206,264; BUS_TRUCK_CNT 43,048,455; AXLE_3_CNT 13,428,145; AXLE_4_6_CNT 52,896,135; OSV_CNT 86,881; TOTAL_CNT 377,425,636; TOTAL_AMT 58,556,120,064.

**2. VC-wise monthly file, PDF form.** Each PDF is a print of a spreadsheet (PDF title fields: `VC_wise_etc_data_nov-26.xlsx`, `20260203_050911.csv`, `Jan 2025.csv`, `Dec 2022.xlsx`). Text extracts cleanly with `pdftotext -layout`.

- Jan 2022 to Jan 2026 header: `PLAZA_NAME | PIU | RO | CAR_JEEP_CNT | CAR_JEEP_AMT | LCV_CNT | LCV_AMT | BUS_TRUCK_CNT | BUS_TRUCK_AMT | 3_AXLE_CNT | 3_AXLE_AMT | 4_6_AXLE_CNT | 4_6_AXLE_AMT | OSV_CNT | OSV_AMT | TOTAL_CNT | TOTAL_AMT` (no MONTH_YEAR column; numbers printed with Indian comma grouping, e.g. `1,29,807`; zero shown as `-`).
- Nov 2026 PDF has the same header as the Excel file (adds MONTH_YEAR, renames to AXLE_3 / AXLE_4_6, plain digits).
- Sample row, `Jan-2026.pdf` page 1: `18th Mile Toll Plaza | Malda | Kolkata | 1,29,807 | 1,19,95,815 | 16,426 | 31,68,595 | 48,218 | 2,03,77,350 | 21,293 | 1,44,15,175 | 1,73,117 | 10,55,97,810 | 47 | 34,165 | 3,88,908 | 15,55,88,910`
- Lines of extracted text per file (roughly one line per plaza, plus 2 header lines): Jan 2022: 731; Dec 2022: 825; Jun 2023: 873; Dec 2024: 1,055; Jan 2025: 1,058; Jan 2026: 1,159; Nov 2026: 1,281. So the plaza count grows over time.
- Quirk seen in `Dec 2024.pdf` and `Jan-2025.pdf`: some plazas appear on two rows, one with blank PIU and RO (example: "3M Toll Plaza" and "Zalimpura Toll Plaza"). A loader must add them up or keep them apart on purpose.

**3. Annual Pass file** (`Annual-Pass-Data-Nov-2026-1.pdf`, 19 pages): header `Month-Year | Plaza_Name | RO | PIU | QUALIFIED_SJ_TXN | QUALIFIED_RJ_TXN | TOTAL_QUALIFIED_TXN`. Sample: `Nov-26 | Kherki Daula Toll Plaza | Delhi | Dwarka | 482028 | 229475 | 711503`. The first file (`Aug-2025-Annual-Pass-Data-2.pdf`, 14 pages) has `Month - Year | Plaza Name | PIU | RO | Total number of Annual Pass Transaction count, including single journey, return journey etc.`, with the period shown as "15–31 Aug 2025". Not freight data (the Annual Pass is a car/jeep/van product according to the MLFF table, where "Annual Pass Count" sits only under Car/Van/Jeep).

**4. MLFF file** (`MLFF_VC_Wise_Monthly_Data_Nov_2026.pdf`): title "VC Wise Monthly Data for Toll Plazas on MLFF based tolling for the Month of Nov 2026". Columns: `Month-Year | Plaza Name | PIU | RO`, then for each of `Car/Van/Jeep`, `LCV`, `Bus/Truck 2 Axles`, `Bus/Truck 3 Axles`, `MAV`, `OSV`, `Total`: `ETC Txn Count | ETC Txn Amount | E-notice Count` (Car/Van/Jeep also has `Annual Pass Count`; Total also has `E-notice Amount Received`). Nine plazas in Nov 2026: Choryasi, Mundka, Daulatpura, Gharaunda, Manoharpura, Shahjahanpur, Paranur, Nemili (from 12-11-2026), Chennasamaduram (from 21-11-2026). Sample: `From 01-11-2026 to 30-11-2026 | Choryasi | Surat | Gandhinagar | 3,80,913 | 3,32,28,000 | 3,46,221 | 82,283 | …`. The May 2026 file has two plazas ("Choryast" as printed, and Mundka from 11-05-2026) and the class labels `Car / Jeep, LCV, Bus / Truck, 3-Axle, 4-6 Axle, 7 OSV`.

**5. Plaza lists (how to put the monthly data on a map)**

- `Plaza-Master-for-IHMCL.xlsx` (Sheet1, A1:M1234): header `Plaza Code | Plaza Name | Concessionaire Type | Plaza Type | City | State | Concessionaire Name | Bank Name | Geo Codes | Govt. Body | Live Date | ICD Status | SI Name`. 1,233 rows; every row has `Geo Codes` in "lat,long" form (e.g. `Rohad Toll Plaza | Rohtak | Haryana | 28.754563,76.795216`). `Plaza Type`: National 852, State 338 (+4 "state"), MoRTH 39. `Live Date` is an Excel date serial; earliest 27 Nov 2016, latest 23 Feb 2023. So this list stops in early 2023 and is older than the monthly files.
- `NH-Fee-Plazas-5.pdf`: header `S. No. | NETC Plaza Code | Fee Plaza Name | State | District | Section of Highway | National Highway | PIU | NHAI Regional Office`; serial numbers run to 1221. Sample: `1 | 1002 | Bharthana Toll Plaza | Gujarat | Vadodara | Vadodara - Bharuch | 48 (old NH-8) | Ekta Nagar | Gandhinagar`. Some late rows show no plaza code in the extracted text (e.g. `1221 | Katri Toll Plaza | Maharashtra | Wardha | … | 361 B | Chandrapur | Nagpur`).
- Join test I ran: of the 1,279 plaza names in the Nov 2026 monthly file, 777 match a name in the 2023 Plaza Master exactly (ignoring case) and 821 match after stripping "toll plaza" and punctuation. The rest need manual or fuzzy matching (examples that fail: "Kherki Daula Toll Plaza", "L&T Vadodra (Bharthana)", "Thakurtola"). I did not test the join against the NH Fee Plazas PDF.

**6. Disclaimer on the ETC page, copied:** "The ETC (Electronic Toll Collection) transaction data reflected against toll plazas is subject to change due to various factors, including but not limited to post-settlement adjustments, reconciliation processes, or other operational considerations like distribution of toll revenue among multiple agencies in closed tolling plazas located on access-controlled highways. IHMCL makes no representation or warranty regarding the accuracy, completeness, or finality of this data, and shall not be held responsible for any consequences arising out of its use, including for bidding or any other commercial or decision-making purposes. Users are advised to exercise their own discretion and conduct independent verification before relying on the data for any critical applications."

No licence statement seen on the pages opened. Footer says "© Copyright 2012 - 2026 | IHMCL Website | All Rights Reserved".

### Cold-chain content

- Searched the extracted text of `NETC-Impact-Assessment.pdf` (140 pages) and `ANNUAL-REPORT-2025-26.pdf` (129 pages) for: cold, refrigerat, reefer, perishab, vaccine, pharma, dairy, fruit, vegetable, temperature.
  - Impact Assessment: 0 hits for every one of these words. ("freight" 33 hits, "commercial vehicle" 7, "truck" 6: it has a freight transporter survey chapter.)
  - Annual Report 2025-26: "cold" 2 hits, both about computer storage ("14 TB of hot storage and 78 TB of cold storage for transaction data"); nothing about cold chain.
- The monthly files have no commodity, body-type or reefer field. **Nothing about cold chain found on this site.** The site's own search box was not used.

### Did not open

None. Every IHMCL page and file I tried opened on the first attempt.

### Not checked

- The 2026 Excel files for April to October (only November opened). Inference, not verified: same layout as November.
- Most monthly PDFs (opened: Jan 2022, Dec 2022, Jun 2023, Dec 2024, Jan 2025, Jan 2026, Nov 2026).
- `https://ihmcl.co.in/wp-content/uploads/2026/10/Fastag-Booklet-.pdf` ("FASTag Annual Pass Report", 14.0 MB by header check): not downloaded.
- `https://ihmcl.co.in/wp-content/uploads/2023/12/Parking-Sites-Onboarded.pdf` (0.5 MB), the two live bank list xlsx files, the September 2020 bank report, Annual Reports before 2025-26, Annual Returns, circulars, gazette notifications, tenders.
- Whether any plaza appears under two different names across months.

### Leads on other domains (not opened, per the rules)

- https://ihmcltrafficsurvey.in/guest/index.php (the Traffic Survey page says "To view the locations on the map please click here". This is the ATCC traffic survey site: over 5,100 locations, 7-day classified counts twice a year according to the page text. **Likely the most valuable truck-volume lead; needs someone to open it.**)
- http://tis.nhai.gov.in/miscellaneousinfo.aspx?language=en (menu item "NH Fee Rule"; NHAI toll information system)
- https://pib.gov.in/PressReleasePage.aspx?PRID=1921359 (menu item "Daily FASTag collection")
- https://rajmargyatra.nhai.gov.in/nhai/api/monthlypassredirect (menu item "Buy Monthly FASTag Pass")
- https://www.npci.org.in/netc-tag-status and https://www.npci.org.in/what-we-do/netc-fastag/check-your-netc-fastag-status

---

## MoRTH (Ministry of Road Transport and Highways): reports and yearbook

- Portal link: https://morth.gov.in/#/documents/reports      Checked: 11 Dec 2026, 14:32 (laptop clock)
- Result: **opened** (after a wait). The browser's first "goto" printed "Command timed out after 30s"; about 15 seconds later the page showed the heading "Reports/Presentation and Publications", "Total Document : 264" and a list of document groups. Title: "Reports | Ministry of Road Transport & Highways, Government Of India". A cookie banner sits at the bottom (Customize / Decline / Accept); I did not press any of its buttons.

### How the page works (verified)

- The page is a JavaScript app. It loads its list from the site's own address `https://morth.gov.in/backend/api/reports?page=1&per_page=10&wings=&order_by=desc&search=` (seen in the page's network log). That address returns JSON (HTTP 200, `application/json`) without any login. With `per_page=20` it returned all 18 groups in one reply; its `pagination` block says `total_groups: 18, total_files: 264, last_page: 1`.
- Each file entry has `title`, `published_date`, `file` (a path), `file_size`, `wings_division`. The real file address is `https://morth.gov.in/backend/` + the `file` path (verified: the one direct link on the page is `https://morth.gov.in/backend/documents/uploaded/…pdf`, and header checks on five files built this way returned HTTP 200).
- The menu is loaded from `https://morth.gov.in/backend/api/all-menu`.
- Warning: the `published_date` values for older publications are placeholders (for example "2019-01-01" for the 2019-20 yearbook, whose own cover says "13th April 2023"). Do not treat them as real release dates.

### The 18 document groups on the Reports page (from the JSON, 264 files)

| Group | Files |
|---|---|
| Arbitral Award | 35 |
| Presentations made on 22.04.2016 for Finalization of the agenda for Group of Ministers | 13 |
| Road Transport Year Book | 12 |
| Performance of State Road Transport Undertakings (SRTUs) | 10 |
| Basic Road Statistics of India | 11 |
| Road Accidents in India | 19 |
| (no group) "Regarding Uploading of Departmental Terminology and Glossary Words on Ministry Website" | 1 |
| Annual Reports | 22 |
| Detailed Demands for Grants | 19 |
| Presentations of Working Groups on Road Safety (Presentations & Reports) | 9 |
| Reports of Working Group on 4 E's of Road Safety (Presentations & Reports) | 5 |
| Monthly Summary of Principal Activities of the Ministry | 74 |
| Cyber Crime | 2 |
| Annual Report on Motor Vehicle Accident Fund & Compensation to Victims of Hit & Run Motor Accidents Scheme, 2022 | 1 |
| World Bank's Report on Environmental and Social Systems Assessment (ESSA) | 1 |
| Outcome Budget | 11 |
| Results Framework Document (RFD) | 6 |
| Black Spots | 13 |

The complete 264-line list (title | date field | file path | size) is saved at `~/nldsl-digitwin/tools/scratch-roads/morth_reports_list.txt`.

### Statistical publications, every edition listed (title | size as listed | URL = `https://morth.gov.in/backend/` + path)

**Road Transport Year Book (12 entries)**

| Edition | Size listed | File path |
|---|---|---|
| "View Metadata Road Transport Year Book (RTYB)" (2-page data note, dated 2026-10-16) | 74.71 KB | `documents/uploaded/Road Transport Year Book.pdf` |
| 2020-21 & 2021-22 (**latest**) | 38,685.85 KB | `documents/uploaded/RTH-Road-Transport-Year-Book-2020-21 _ 2021-22.pdf` |
| 2019-20 | 17,933.51 KB | `documents/uploaded/RTYB_Publication_2019_20 (1).pdf` |
| 2017-18 & 2018-19 | 5,647.57 KB | `documents/uploaded/RTYB-2017-18-2018-19.pdf` |
| 2016-17 | 26,641.89 KB | `documents/uploaded/Road Transport Year Book 2016-17.pdf` |
| 2015-16 | 2,000.06 KB | `documents/uploaded/Road_Transport_Year_Book_2015_16_reduce.pdf` |
| 2013-14 and 2014-15 | 8,329.16 KB | `documents/uploaded/Road_Transport_Year_Book_2013_15.pdf` |
| 2012-13 | 2,780.24 KB | `documents/uploaded/Road_Transport_Year_Book_2012_13.pdf` |
| 2011-12 | 1,598.93 KB | `documents/uploaded/Road_Transport_Year_Book_2011_12.pdf` |
| 2009-10 & 2010-11 | 2,070.89 KB | `documents/uploaded/Road_Transport_Year_Book_2009_11.pdf` |
| 2007-09 | 2,260.18 KB | `documents/uploaded/Road_Transport_Year_Book_2007_09.pdf` |
| 2006-07 | 4.00 KB | (no file path in the JSON) |

**Basic Road Statistics of India (11 entries)**

| Edition | Size listed | File path |
|---|---|---|
| "View Metadata Basic Road Statistics of India (BRS)" (dated 2026-10-16) | 75.44 KB | `documents/uploaded/Basic Road Statistics in India_1792175349.pdf` |
| 2020-22 (**latest**) | 8,933.33 KB | `documents/uploaded/Basic Road Statistics of India 2020_22.pdf` |
| 2019-20 | 8,870.04 KB | `documents/uploaded/1755601133_Basic Road Statistics of India-2019-20.pdf` |
| 2018-19 | 6,828.67 KB | `documents/uploaded/1755601133_Basic Road Statistics in India-2018-19.pdf` |
| 2017-18 | 3,095.43 KB | `documents/uploaded/1755601133_BRS_Final.pdf` |
| 2016-17 | 23,328.29 KB | `documents/uploaded/Basic _Road_Statics_of_India.pdf` |
| 2015-16 | 23,328.29 KB | `documents/uploaded/Basic _Road_Statics_of_India_1763967659.pdf` |
| 2013-14 and 2014-15 | 23,328.29 KB | `documents/uploaded/Basic _Road_Statics_of_India_1763967660.pdf` |
| 2012-13 | 4.00 KB | (no file path) |
| 2011-12 | 4.00 KB | (no file path) |
| 2004-05 To 2007-08 | 4.00 KB | (no file path) |

Note: the 2016-17, 2015-16 and 2013-15 entries all list the identical size 23,328.29 KB. Inference: they may be the same file uploaded three times. Not opened.

**Road Accidents in India (19 entries):** metadata note (2026-10-01, `documents/uploaded/Road Accidents in India.pdf`); 2024 (36,711.14 KB, `documents/uploaded/Road Accidents in India - 2024.pdf`); 2023 (8,394.63 KB, `documents/uploaded/Road-Accident-in-India-2023-Publications.pdf`); 2022 (38,039.59 KB, `documents/uploaded/1755600426_RA_2022_30_Oct.pdf`); 2021 (7,095.26 KB, `…/1755600426_RA_2021_Compressed.pdf`); 2020 (13,186.77 KB, `…/1755600426_RA_2020.pdf`); 2019 (9,467.66 KB, `…/1755600426_RA_Uploading.pdf`); 2018 corrigendum (661.33 KB, `…/1755600426_Corrigendum.pdf`); 2018 (32,946.18 KB, `…/1755600426_Road_Accidednts.pdf`); 2017 (9,015.93 KB, `…/1755600426_Road_Accidents_in_India_2017.pdf`); 2016 to 2008, one each (`…/Road_Accidents_in_India_2016.pdf`, `…_2015.pdf`, `…_2014.pdf`, `…_2013 (1).pdf`, `…_2012.pdf`, `…_2011.pdf`, `…_2010.pdf`, `…_2009.pdf`, `…_2008_compressed (1).pdf`). None opened.

**Performance of State Road Transport Undertakings (10 entries; buses, not freight):** metadata note (2026-10-16); 2019-20 to 2021-22 (7,526.72 KB, dated 2025-07-29); 2017-18 & 2018-19; 2016-2017; 2015-2016; 2014-2015; 2013-2014; 2012-2013; 2011-2012; 2010-2011. None opened.

**Annual Reports (22 entries):** 2025-26 English (79,462.21 KB, dated 2026-03-30, `documents/uploaded/RTH Annual Report English.pdf`); 2025-26 Hindi (259,040.75 KB); 2024-25 (19,018.23 KB, `documents/uploaded/1755600919_Annual-Report-English-with-Cover.pdf`); 2023-24 (29,342.77 KB); 2022-23 (56,550.20 KB); 2021-22 (24,269.44 KB); 2020-21 (18,272.89 KB); 2019-20 (30,358.41 KB); 2018-19 (15,175.96 KB); 2017-18 (4,657.97 KB); 2016-17 (6,984.41 KB); 2015-2016 (8,318.26 KB); 2013-2014 (17,695.77 KB); 2012-2013 (15,367.08 KB); 2011-2012 (552.02 KB); 2010-2011 (440.79 KB); 2008-2009 (17,349.72 KB); 2007-2008 (1,652.06 KB); 2006-2007 (2,414.73 KB); 2005-2006, 2003-2004 Supplement and 2003-2004 (4.00 KB each, no file path). Note that 2014-15 and 2009-10 are **not in the list**. None opened.

### Pages opened (MoRTH: 6 app pages, 7 backend list addresses)

| URL | What is on it |
|---|---|
| https://morth.gov.in/#/documents/reports | The portal link. "Reports/Presentation and Publications", "Total Document : 264", filter boxes (Latest/Oldest; Wings/Divisions: Highways, Road Transport, Road Safety, Land Acquisition, Others; 10/15/20 per page), group rows with "VIEW ALL". |
| https://morth.gov.in/backend/api/reports?page=1&per_page=20&wings=&order_by=desc&search= | JSON behind the page: 18 groups, 264 files. |
| https://morth.gov.in/backend/api/all-menu | JSON menu. Top items: Ministry, Offerings, Documents, Media, Connect, Archives, Website Policies, Sitemap. **No "Statistics", "Data", "Dashboard" or "Open data" item in the menu.** |
| https://morth.gov.in/backend/api/guidelines?… , …/gazettes-notifications?… , …/orders-and-notices?… , …/acts-and-rules?… , …/policies-and-regulations?… (same query string as above) | JSON lists. Totals reported: guidelines 431 files, gazettes-notifications 915, orders-and-notices 2,193, acts-and-rules 22, policies-and-regulations 6. Used only to scan titles (see Cold-chain content). |
| https://morth.gov.in/#/sitemap | List of all app routes. |
| https://morth.gov.in/#/offerings/get-research | Table of research schemes (name, institute, sanctioned cost); road and bridge engineering topics. Shown in Hindi in my session. No datasets. |
| https://morth.gov.in/#/offerings/service-delivery-platform | List of outside portals (see Leads). |
| https://morth.gov.in/#/website-policies/copyright-policy | Copyright policy (shown in Hindi; see below). |
| https://morth.gov.in/#/archives/reports | Archive: "Total Document : 21", one group "Dhabas and Truck repair shops opened during COVID-19" (21 files). Not opened further. |

### Datasets

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| Road Transport Year Book (RTYB) | List above; 2019-20 edition: https://morth.gov.in/backend/documents/uploaded/RTYB_Publication_2019_20%20(1).pdf | PDF (150 pages, 18.4 MB), tables as text | National and State/UT; million-plus cities; annual | Editions listed from 2006-07 to "2020-21 & 2021-22". Data in the 2019-20 edition is as on 31 March 2020 | Metadata note says "Frequency of dissemination: Annual", "Timeliness: 12 Months", "Last Posted Date 13-05-2026". Inference: in practice the newest edition listed covers 2021-22, so the lag is several years | Free PDF, no form | Downloaded 2019-20 edition and the metadata note; read contents and annexures |
| RTYB 2020-21 & 2021-22 (latest) | https://morth.gov.in/backend/documents/uploaded/RTH-Road-Transport-Year-Book-2020-21%20_%202021-22.pdf | PDF, 39,614,313 bytes by header check | Same (inference; not opened) | 2020-21, 2021-22 | | Free | **Not downloaded: over the 30 MB limit.** Header check returned HTTP 200 |
| Basic Road Statistics of India (BRS) | 2020-22 edition: https://morth.gov.in/backend/documents/uploaded/Basic%20Road%20Statistics%20of%20India%202020_22.pdf | PDF (190 pages, 9.1 MB) | National and State/UT road length by category and surface; annual | Editions listed 2004-05 to 2020-22; data as on 31 March 2021 and 31 March 2022 | Metadata note: "Annual"; "generally released with a time lag of more than a year" | Free | Downloaded 2020-22 edition and its metadata note |
| Road Accidents in India | List above | PDF | Not opened | 2008 to 2024 | Not checked | Free | Listed only |
| Review of Performance of SRTUs | List above | PDF | Not opened (state bus undertakings) | 2010-11 to 2019-22 | Not checked | Free | Listed only |
| MoRTH Annual Report | List above | PDF | Not opened | 2003-04 to 2025-26 | Yearly | Free | Listed only |
| Document list JSON | https://morth.gov.in/backend/api/reports?page=1&per_page=20&wings=&order_by=desc&search= | JSON | Catalogue of documents (not statistics) | Live | n/a | Open, no key | Read in session |

### What is inside

**Road Transport Year Book 2019-20** (`downloads/morth/RTYB_Publication_2019_20.pdf`; cover date "13th April 2023"; compiled by the Transport Research Wing). Sections: 1 Road Transport Sector; 2 Registered Motor Vehicles in India; 3 State Wise Distribution; 4 Million-Plus Cities; 5 International Comparison; 6 Taxation; 7 Initiatives. Tables that concern goods vehicles, freight and registered vehicles by type and state:

| Table / Annexure (page as printed in the contents) | What it holds | Sample copied from the file |
|---|---|---|
| Annexure 1.6, Freight and Passenger Movement by Road Transport: 1999-2000 to 2019-20 (p. 64) | National only. Columns: Year, Freight (Billion Tonnes km), Passenger (Billion Passengers km), GDP Growth Rate used | 2017-18: 2,484.8; 2018-19: 2,697.0; 2019-20: 2,927.3 billion tonne-km |
| Annexure 2.2, Newly Registered and Total Registered Motor Vehicles (Category-wise) 2019-20 (p. 70) | National. Transport classes: I Multiaxled / Articulated Vehicles; II Trucks & Lorries; III Light Motor Vehicles (Goods) a) four wheelers b) three wheelers; IV Buses; V Taxis; VI LMV (Passengers); VII Motor cycles on hire; VIII Other | Multiaxled / Articulated: 1,50,890 newly registered in 2019-20; 16,32,594 total as on 31 March 2020. Trucks & Lorries: 3,70,354; 58,26,471. LMV (Goods) total: 4,91,332; 68,29,196. Total Transport: 21,47,825; 2,81,62,924 |
| Annexure 2.3, Commercial Vehicles in Use, detailed category-wise, as per Primary Permit valid as on 31.3.2020 (p. 71) | National. "D. Goods carriages": Lorry (SP), Lorry (NP), Tankers (SP), Tankers (NP), Tractor & Trailer, Light Motor Vehicles, Multiaxled/Articulated (SP), Multiaxled/Articulated (NP), Any other. SP = State Permit, NP = National Permit | Lorry (SP) 16,39,291; Lorry (NP) 6,97,608; Multiaxled/Articulated (SP) 3,47,149; (NP) 2,35,074; Goods carriages total 74,44,781; Grand Total 1,42,77,049. Note in file: "Vertical summation may not tally with total as some states/UTs did not provide the breakup." |
| Annexure 3.1 / 3.2 (p. 72-73) | State/UT-wise total registered vehicles, 2018-19 & 2019-20; and 2008-2020 | |
| Annexure 3.3, 3.3(a) to 3.3(d) (p. 74-78) | State/UT × category: newly registered transport vehicles in 2019-20 (columns Multiaxled/Articulated, Trucks & Lorries, LMV Goods four-wheelers and three-wheelers, buses, taxis, LMV passengers…), newly registered non-transport, and total registered transport and non-transport as on 31.3.2020 | Andhra Pradesh, newly registered transport 2019-20: Multiaxled/Articulated 376; Trucks & Lorries 14,228; total transport 1,19,315. Footnote: "* : Data relates to 2018-19" for some states |
| Annexure 3.5 (p. 80) | Commercial vehicles in use, state-wise, 2019-20 | Andhra Pradesh 8,87,796; Assam 6,92,548; Bihar 1,12,457 |
| Annexure 3.6 (p. 81-82) | State × detailed category of commercial vehicles in use, incl. goods carriages: Lorry (SP), Lorry (NP), Tankers (SP), Tankers (NP), Tractors & Trailer, LMV, Multiaxled/Articulated, Any other | Gujarat row is all zeros in this table (so missing, not zero: my inference) |
| Annexure 4.1 to 4.4 (p. 83-86) | Registered vehicles in million-plus cities (transport / non-transport, by category) | |
| Annexure 5.3 (p. 89) | Revenue from taxes on motor vehicles and on passengers & goods, by state | |
| Tables 1.7, 1.10, charts 1.8, 1.12 | Production and sale of commercial vehicles (national) | |

Important caveats written in the yearbook itself:
- On freight: "The availability of data on passenger traffic and freight traffic movement by roads poses a serious challenge as there is no availability of data for this segment unlike the Airways and Railways". Note to Annexure 1.6: figures for 2007-08 to 2019-20 "have been estimated by Transport Research Wing … on the basis of actual GDP growth rate and elasticity of freight traffic (1.4)"; "Formula : (previous year freight movement figure) X (1+(GDP growth rate X elasticity of Freight movement)". So the road freight series is a **model estimate, not a measurement**, and it is national only: no state, corridor, commodity or vehicle-type split.
- There is **no vehicle body-type breakdown** (no reefer / refrigerated / insulated / container class) in any table I read. The finest goods classes are those listed above.
- Metadata note (`RTYB-metadata.pdf`): data are "based on the data received from the Transport Department of States/UTs"; "Not based on a sample survey. Based on complete enumeration"; reference period "One Financial Year (1st April to 31st March)"; "The dataset is available in the public domain".

**Basic Road Statistics of India 2020-22** (`downloads/morth/Basic-Road-Statistics-of-India-2020_22.pdf`, 190 pages). Sections: Road Network in India; National Highways; State Highways; District Roads; Rural Roads; Urban Roads; Project Roads; Major Schemes. It is about **road length**, not traffic. Annexures are State/UT-wise: total and surfaced length by category and by type of surface as on 31.03.2021 and 31.03.2022 (National Highways, State Highways, District Roads, Rural Roads incl. PMGSY roads, PWD/RWD roads, Panchayati Raj roads, Urban/Municipal roads, port roads). Samples: Table 1.1, National Highways 1,32,995 km (2020), 1,38,376 km (2021), 1,41,344 km (2022); State Highways 1,78,749; 1,91,609; 1,93,741. Table 2.5, Andhra Pradesh NH length 7,759 km (2020-21), 8,207 km (2021-22). No district-level tables (0 hits for "district-wise"/"district wise"; "District Roads" here is a road category). No traffic counts.

**Copyright policy** (page displayed in Hindi; my translation): material on the site may be reproduced free of charge in any format or media without specific permission, provided it is reproduced accurately, not used in a derogatory manner or misleading context, and the source is prominently acknowledged; this does not cover material identified as third-party copyright.

### Cold-chain content

- Text search of `RTYB_Publication_2019_20.pdf` (150 pages) for cold, refrigerat, reefer, perishab, vaccine, pharma, dairy, fruit, vegetable, temperature: **0 hits for every word**.
- Text search of `Basic-Road-Statistics-of-India-2020_22.pdf` (190 pages): 0 hits for all except "perishab" (1 hit, a general sentence that road transport "can handle a wide range of cargo types, from perishables and consumer goods to heavy machinery"). No data.
- Title scan of every document listed in six MoRTH lists (reports 264, guidelines 431, gazette notifications 915, orders and notices 2,193, acts and rules 22, policies 6; 3,831 titles) for: cold, refrigerat, reefer, perishab, vaccin, pharma, dairy, milk, fruit, vegetab, potato, meat, fish, temperature, frozen, insulated. Two hits:
  1. **"AUTOMOTIVE INDUSTRY STANDARD-164 Guidelines on Provisions Constructional and Functional Requirements for Insulated Vehicles"** (list date 2021-06-07), https://morth.gov.in/backend/old_files/ASI/AIS%20164%20FOR%20PROVISIONS%20REGARDING%20Constructional%20and%20Functional%20Requirements%20for%20Insulated%20Vehicles.pdf . Downloaded (`downloads/morth/AIS-164-Insulated-Vehicles.pdf`, 63 pages). It is marked "DRAFT … Date of Hosting on website: 07.06.2021 Duration: 30 days" and names its base reference as the "ATP document on international carriage of perishable food". Word counts in its text: refrigerat 140, temperature 214, insulated 59, frozen 36, perishab 14. This is a **vehicle construction standard for reefer/insulated truck bodies, not a dataset**.
  2. "Guidelines for Health Care Workers Database for COVID-19 Vaccination" (2020-11-09): an internal staff circular, not cold chain.
- The list's own `search=` parameter does not filter (every search word returned the full 264 files), so I scanned titles myself. Only titles were scanned, not the text inside the 3,800 documents.
- Other freight-related titles seen in the scan (not opened): "Model Concessionaire Agreement for Multi-modal Logistics Parks (MMLPs) being developed under the Bharatmala Pariyojana" (2021-10-07, `documents/uploaded/MCA_for_MMLP (2).pdf`); "Presentation on Effective Movement of Goods Traffic across the States to Reduce Logistic Cost in India" (2016-04-22); "G.S.R. 617(E) regarding VLT for dangerous hazardous goods vehicle" (2022-08-04); AIS-093 "Code of Practice for Construction and Approval of Truck Cabs, Truck Bodies and Trailers". The full hit list is in `tools/scratch-roads/morth_title_scan.txt`.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://morth.gov.in/#/documents/reports (first load) | Browser printed "Command timed out after 30s (server still alive — busy, not restarting)"; the page then finished loading by itself | 1 (worked on re-read) |
| Browser download of `RTYB_Publication_2019_20 (1).pdf` and of the BRS 2020-22 PDF | Browser download "timed out after 30s"; the plain download fallback then succeeded with HTTP 200 (the site is slow: about 9 MB took over a minute) | 1 each |

### Not checked

- RTYB 2020-21 & 2021-22 (39.6 MB, over the size limit). Anyone with a larger allowance should take this one: it is the latest edition.
- All Road Accidents, SRTU, Annual Report, Demands for Grants, Monthly Summary PDFs (listed, not opened). The Annual Report 2025-26 English is 79 MB.
- The 87 "National Permit System" documents, the Brochures and Comprehensive Compendium pages, Press Releases, Parliament Questions.
- The text inside guidelines, notifications and circulars (only titles were scanned).
- Older RTYB editions, to see whether table numbering is stable.

### Leads on other domains (from the Service Delivery Platform page; not opened)

- https://parivahan.gov.in/ (Parivahan Sewa; the page links it as the transport services portal)
- https://dashboard.morth.gov.in/#/login ("Integrated Dashboard"; the link itself points to a login route)
- https://pmg.dpiit.gov.in/ , https://infracon.nic.in/index.asp , https://inampro.nic.in/ , https://bims.gov.in/ , https://indiainvestmentgrid.gov.in/national-infrastructure-pipeline , https://pmis.morthedisha.gov.in/ , https://bhoomirashi.gov.in/auth/revamp/login1.cshtml , https://nhquality.morth.gov.in/auth/users/login.cshtml , https://morth-owc.nic.in/auth/users/index.asp
- https://morth.nic.in/#/documents/reports/details/Road%20Transport%20Year%20Book ("Link of Dataset" printed in the RTYB metadata note)

---

## PMGSY GeoSadak: rural and other district road network

- Portal link: https://pmgsygeosadak.dord.gov.in/OpenData      Checked: 11 Dec 2026, 14:49, 14:49:56 and 14:51:58 (laptop clock; three tries)
- Result: **did not open.** HTTP 401 every time. The whole reply is the 39-character text `{"code":"401","message":"Unauthorized"}` (content type `application/json`). No page, no login form, no menu, nothing to click.

### What exactly happened

| URL | Result | Tries |
|---|---|---|
| https://pmgsygeosadak.dord.gov.in/OpenData | HTTP 401, body `{"code":"401","message":"Unauthorized"}` | 3 (14:49:10, 14:49:56, 14:51:58) |
| https://pmgsygeosadak.dord.gov.in/ (site root) | HTTP 401, same body | 1 |
| https://pmgsygeosadak.dord.gov.in/opendata (lower case) | HTTP 401, same body | 1 |
| Same host, paths `/robots.txt`, `/Home`, `/index.html`, `/OpenData/Index`, `/sitemap.xml` | HTTP 401, same body for every path. Only notable response headers: `content-type: application/json` and an `x-request-id` | 1 each |
| http://pmgsygeosadak.dord.gov.in/OpenData (plain http) | `net::ERR_CONNECTION_REFUSED` | 2 |

Because even `/robots.txt` and the root answer 401, there is no site navigation to walk. **Inference (not verified):** the refusal is applied by a gateway in front of the whole site, possibly because this machine's internet exit is outside India. The reply does not say why. It is not a login page: it offers no way to sign in.

### Looking for the right address (web search used only to find official URLs, as the rules allow)

Search results are not evidence. I opened each candidate address they suggested:

| URL (where the lead came from) | Result | Tries |
|---|---|---|
| https://geosadak-pmgsy.nic.in/opendata/ (older GeoSadak open data address named in search results) | `net::ERR_NAME_NOT_RESOLVED` | 2 |
| https://omms.nic.in/Home/PMGSYRuralDataset (OMMAS "PMGSY Rural Dataset" page named in search results) | `net::ERR_NAME_NOT_RESOLVED` | 1 |
| https://pmgsy.dord.gov.in/ (address that search results say OMMAS moved to) | HTTP 401, body `{"code":"401","message":"Unauthorized"}` | 1 |
| https://pmgsygrris.dord.gov.in/ (sister "GRRIS" address named in search results) | HTTP 401, same body | 1 |
| https://dord.gov.in/ (parent domain; redirects to https://www.dord.gov.in/) | HTTP 403, page title "Access Denied": "You don't have permission to access "http://www.dord.gov.in/" on this server." with an `errors.edgesuite.net` reference | 1 |
| https://pmgsy.nic.in/ (my own guess at the programme site, not from a page) | "Timeout 15000ms exceeded", then a browser error page | 1 |

### Pages opened

None with content.

### Datasets

None seen. I cannot say what the GeoSadak open data page contains: no layer list, file format, state coverage, date or licence was visible from this machine. Search-result snippets described state-by-state downloads of layers (habitations, facilities, roads, block boundaries, proposals) under a government open data licence, but **I did not see any of that on an official page**, so treat it as unverified.

### What is inside

Not seen.

### Cold-chain content

Not seen (site did not open). Nothing could be searched.

### Did not open

See the two tables above (15 addresses in all: 9 on the assigned host, 6 others; all failed).

### Not checked

- Everything. This source needs a retry from an Indian network connection.
- One indirect, verified fact from another source in this report: MoRTH's "Basic Road Statistics of India 2020-22" has a State/UT-wise annexure "Length of Pradhan Mantri Gram Sadak Yojana Roads - By Type of Surface" (lengths only, no map data).

### Leads on other domains (from search results only; not opened, not verified)

- https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=1909253 ("GIS Data for Pradhan Mantri Gram Sadak Yojana")
- https://pib.gov.in/PressReleasePage.aspx?PRID=1814139
- https://github.com/datameet/pmgsy-geosadak (community mirror named in a search summary; not official)
- https://aikosh.indiaai.gov.in/home/datasets/details/physical_and_financial_progress_of_pradhan_mantri_gram_sadak_yojna_pmgsy_as_on_date.html

---

## NHLML (National Highways Logistics Management Ltd): Multimodal Logistics Parks

- Portal link: https://nhlml.org/multi-modal-logistics-park      Checked: 11 Dec 2026, 14:52 (laptop clock)
- Result: **opened in part.** The browser's "goto" printed "Timeout 15000ms exceeded" but the page text (5,918 characters, title "Multi Modal Logistics Parks (MMLPs)") was readable about a minute later. The page never reached the "complete" state because its large map image stalled (see below). The site is very slow: one 0.7 MB picture took 320 seconds to arrive in the browser.
- Page footer says "Last updated on : 01/12/2026".

### The list of parks, copied in full from the page

The page has no table of parks with area, cost or dates. It has (a) a two-column list headed "List of 14 MMLPs" and (b) six numbered status sentences. Both are copied here exactly.

**"List of 14 MMLPs" (LOCATION | STATE), in page order**

| # | LOCATION | STATE |
|---|---|---|
| 1 | Hyderabad | Telangana |
| 2 | Bangalore | Karnataka |
| 3 | Pune | Maharashtra |
| 4 | Anantapur | Andhra Pradesh |
| 5 | Chennai | Tamil Nadu |
| 6 | Nagpur | Maharashtra |
| 7 | Patna | Bihar |
| 8 | Silchar | Assam |
| 9 | Nashik | Maharashtra |
| 10 | Jogighopa(Guwahati) | Assam |
| 11 | Visakhapatnam | Andhra Pradesh |
| 12 | Jalna | Maharashtra |
| 13 | Varanasi | Uttar Pradesh |
| 14 | Indore | Madhya Pradesh |

(The numbering is mine; the page shows no numbers.)

**"Progress status of MMLP Development across India." (page text, exact)**

1. "MMLP Jalna, Maharashtra. Commercial Operation started from June 2026"
2. "Bids awarded for development of 04 (Four) MMLP’s i.e MMLP at Chennai, Bengaluru, Indore & Nagpur. All these four (04) MMLP’s are at various stages of development."
3. "Bid for development of MMLP Varanasi, Uttar Pradesh is invited on PPP-DBFOT basis."
4. "Feasibility Study/DPR completed for 02 (Two) MMLP’s i.e MMLP at Nashik and Patna"
5. "Feasibility Study/DPR is in progress for 5 other locations: Anantapur, Hyderabad, Pune, Jogighopa & Vishakhapatnam."
6. "Pre-feasibility studies for remaining locations are in various stages of development."

Other statements on the page: "Cabinet Committee of Economic Affairs (CCEA), Govt. of India has approved 35 locations across India for development of Multi Modal Logistics Park (MMLP)"; development is "through Public Private Partnership (the “PPP”) on Design, Build, Finance, Operate and Transfer (the “DBFOT”) basis"; "The Status of 14 MMLP projects are presented in the map below".

**Status per park, combining the list and the six sentences (my arrangement of the page's words):**

| Park | State | Status as worded on the page |
|---|---|---|
| Jalna | Maharashtra | Commercial Operation started from June 2026 |
| Chennai | Tamil Nadu | Bid awarded; "at various stages of development" |
| Bangalore ("Bengaluru" in the status line) | Karnataka | Bid awarded; "at various stages of development" |
| Indore | Madhya Pradesh | Bid awarded; "at various stages of development" |
| Nagpur | Maharashtra | Bid awarded; "at various stages of development" |
| Varanasi | Uttar Pradesh | Bid invited on PPP-DBFOT basis |
| Nashik | Maharashtra | Feasibility Study/DPR completed |
| Patna | Bihar | Feasibility Study/DPR completed |
| Anantapur | Andhra Pradesh | Feasibility Study/DPR in progress |
| Hyderabad | Telangana | Feasibility Study/DPR in progress |
| Pune | Maharashtra | Feasibility Study/DPR in progress |
| Jogighopa (Guwahati) | Assam | Feasibility Study/DPR in progress |
| Visakhapatnam | Andhra Pradesh | Feasibility Study/DPR in progress |
| Silchar | Assam | **Not named in any of the six status sentences** (inference: it falls under sentence 6, "remaining locations") |

**Not on the page:** area of any park, project cost, developer name, award date, expected completion date, coordinates, the other 21 of the 35 approved locations, cargo volumes. Only one date appears (Jalna, "June 2026").

### Cold storage on the MMLP page (verified)

- Page text: "The MMLPs shall function as inter-modal freight-handling facilities with mechanized material handling provisions which contains warehouses, **specialized cold chain facilities**, freight / container terminals and bulk / break-bulk cargo terminals."
- Page text: "Ancillary offerings of MMLP include value added services such as customs clearance, provisions for late- stage processing activities such as sorting / grading, aggregation / disaggregation, **cold storage** etc."
- The picture under "Key Components of MMLP" (`https://nhlml.org/public/frontend_assets/img/Key.jpg`, saved as `downloads/nhlml/mmlp-key-components.jpg`, read by eye) is a labelled drawing of a generic park. Its labels: Convention Centre; Value Added Services-Packaging, Assembling etc.; Utilities (Water, Power); Open Warehouse; Admin Building; Closed Warehouse; Internal Roads; Staff Housing; Workshop-Maintenance & Repair; **Cold Storage**; Commercial Zone; Custom Building; Truck Parking; Container Yard; Truckers Amenities; Automobile Yard; Fire Station; Container Handling Equipment (RTG); Rail Siding.
- **Cold storage is mentioned only as a generic component of the programme. No specific park is described as having cold storage, and no cold storage capacity is given for any park.**

### The status map image

`https://nhlml.org/public/frontend_assets/img/map.png` (4200 x 2550 pixels) only arrived in part, both in the browser (image still "not complete" after several minutes) and by plain download (2,390,786 bytes received when the 4-minute limit cut it off; saved as `downloads/nhlml/mmlp-map.png`, **incomplete file**). The top part that did arrive shows a map of India with highway corridors (legend: HSC, National EXP, GQ NSEW, NH network, State EXP) and coloured dots: red dots at Varanasi, Patna, Jogighopa (Guwahati) and Silchar (Assam); green dots at Indore and Nagpur. The lower part (southern and western parks, and any legend explaining the dot colours) was not received, so **I cannot say what the colours mean**.

### Pages opened (9)

| URL | What is on it |
|---|---|
| https://nhlml.org/multi-modal-logistics-park | The portal link: programme text, list of 14 parks, six status sentences, two pictures (key components, status map). |
| https://nhlml.org/sitemap | Same items as the menu: About NHLML; Logistics Sector (Wayside Amenities, Ropeways, Inter Modal Station, Multimodal Logistics Parks, Warehousing, Digital Highway - Optical Fiber Cable, Port Connecting Roads); Performance (Annual Reports); Media; Procurement (Tenders); Careers; Help. No data, statistics, dashboard or map section. |
| https://nhlml.org/warehousing-zones | Three paragraphs of general text about using NHAI land for warehousing. No list of sites, no numbers, no cold storage mention. |
| https://nhlml.org/port-connecting-roads | Text plus a list of 7 port road companies with road length (see below). |
| https://nhlml.org/annual-reports | Eight PDF links, "Annual Report_2017-18" to "Annual Report_2024-25". Opened only on the third try. |
| https://nhlml.org/brouchure | One file: "Parvatmala_Pariyojana(3371KB)" (ropeways; https://nhlml.org/public/assets/pdf/1756109463_515.pdf). Nothing on logistics parks. |
| https://nhlml.org/press-release | Five albums: Kashi Ropeways (15) (2024-06-06); Kedarnath & Hemkund Sahib Ropeways (1) (2025-03-06); Bijli Mahadev Ropeways (1) (2024-10-22); Multi Modal Logistics Park (2) (2025-01-20); Varanasi Ropeway_Gondola Installation (10) (2025-07-31). |
| https://nhlml.org/press-release/multi-modal-logistics-park | "ALBUM NAME: MULTI MODAL LOGISTICS PARK": two pictures, both scans of newspaper cuttings (see below). |
| https://nhlml.org/tenders | Current tender list (tender no., title, start and end dates). Its search form asks for a "Verification Code" (captcha), so I did not use the search; I read only the default list. |

### Datasets

There is **no downloadable dataset** on the pages I opened: no CSV, Excel, map layer or API. What exists is page text and PDFs.

| Name | Exact URL | Format | Geography and granularity | Period seen | Update frequency as stated | Access | How verified |
|---|---|---|---|---|---|---|---|
| List of 14 MMLPs with status sentences | https://nhlml.org/multi-modal-logistics-park | Web page text | 14 named locations with state; status in 6 sentences | Footer "Last updated on : 01/12/2026" | Not stated | Free | Read in browser; copied above |
| Port road companies | https://nhlml.org/port-connecting-roads | Web page text | 7 companies with state and km | Undated | Not stated | Free | Read in browser |
| NHLML Annual Reports | 2024-25: https://nhlml.org/public/assets/pdf/1775464581_309.pdf ; 2023-24: https://nhlml.org/public/assets/pdf/1763462680_536.pdf ; 2022-23: https://nhlml.org/public/assets/pdf/1763455952_377.pdf ; 2021-22: https://nhlml.org/public/storage/uploaded_files/1711798733.pdf ; 2020-21: …/1711798095.pdf ; 2019-20: …/1711798163.pdf ; 2018-19: …/1711798254.pdf ; 2017-18: …/1711797790.pdf | PDF | Not opened | 2017-18 to 2024-25 | Yearly | Free | Links listed. Header check on the 2024-25 file: HTTP 200, 18,426,797 bytes, last modified 06 Apr 2026. **Not downloaded** (see Not checked) |
| Tender list | https://nhlml.org/tenders | Web page | Per tender | Tenders with start dates 21-10-26 to 01-12-26 on the first page | Not stated | Free to read; search needs a captcha | Read first page |

### What is inside

**Port Connecting Roads page, "CURRENT PORT CONNECTIVITY PROJECTS" (exact wording, including what looks like a site error for Tuticorin):**

| Company | Page wording | km |
|---|---|---|
| MUMBAI JNPT PORT ROAD COMPANY LIMITED (MJPRCL) | "Located in Maharashtra, covering a road length of 44.4 km." | 44.4 |
| TUTICORIN PORT ROAD COMPANY LIMITED (TPRCL) | "Located in Delhi, covering a road length of 47.2 km." (the page says Delhi) | 47.2 |
| CALCUTTA HALDIA PORT ROAD COMPANY LIMITED (CHPRCL) | "Located in West Bengal, covering a road length of 52.7 km." | 52.7 |
| COCHIN PORT ROAD COMPANY LIMITED (CPRCL) | "Located in Kerala, covering a road length of 16.75 km." | 16.75 |
| VISHAKHAPATNAM PORT ROAD COMPANY LIMITED (VPRCL) | "Located in Andhra Pradesh, covering a road length of 12.47 km." | 12.47 |
| PARADIP PORT ROAD COMPANY LIMITED (PPRCL) | "Located in Jagatsinghpur district, Odisha, covering a road length of 77 km." | 77 |
| CHENNAI ENNORE PORT ROAD COMPANY LIMITED (CEPRCL) | "Located in Tamil Nadu (Chennai/Ennore corridor), covering a road length of 29.138 km." | 29.138 |

Page total: "7 Port Road Company projects across 7 states 279.658 km". Other figures on that page: "a total of 227 ports. Currently, 89 of these ports are operational or being built"; "MoRT&H has planned the development of 108 Port Connectivity Road (PCR) projects … covering a total length of 3,700 km".

**MMLP items in the tender list (first page of https://nhlml.org/tenders):**

- Tender 2026_NHAI_298987_1: "Appointment of Safety Consultant for carrying out Safety Audit of the Project Facilities at Multi Modal Logistics Park (MMLP) Chennai (Phase-I) at Tiruvallur District in the state of Tamil Nadu" (start 25-11-26, end 16-12-26).
- Tender 2026_NHAI_295669_1: "Authority Engineer services for Development of Rail Connectivity to MMLP Chennai from Kadambattur Railway station" (start 26-10-26, end 26-11-26).
- So the tender list gives two extra facts about one park: MMLP Chennai Phase-I is in Tiruvallur District, and its rail link is planned from Kadambattur station. Tender documents themselves were not opened.

**The two newspaper cuttings in the "Multi Modal Logistics Park" press album** (pictures `https://nhlml.org/public/assets/gallery/1737367301_511.jpg` and `…/1741171256_473.jpg`; read by eye from screenshots in `tools/scratch-roads/nhlml-pr1.png`, `nhlml-pr2.png`). These are **newspaper reports hosted by NHLML, not NHLML statements**, low resolution, and the translations are mine:

1. A Marathi newspaper cutting (masthead "पुण्य नगरी"), dateline Jalna. Headline says the multi-modal logistics park will be working by March. The body says the park (called a "dry port") at Jalna is being developed jointly by Jawaharlal Nehru Port Authority and NHLML through an SPV, and gives "March-2025" as the target. (The NHLML page itself says commercial operation started from June 2026.)
2. A Hindi cutting marked "इंदौर 05-03-2025" (Dainik Bhaskar logo) about the **Indore** park.
   - Box "ये होंगे मल्टी मॉडल लॉजिस्टिक पार्क के जोन" (zones of the park): Zone 1 rail yard and other facilities; Zone 2 agricultural warehouse and container stuffing/de-stuffing; Zone 3 general warehousing; **Zone 4 "कोल्ड स्टोरेज और मंडी क्षेत्र" (cold storage and mandi area)**; Zone 5 buildings other than warehouses and other facilities.
   - Phase table: "फेज - 1 लागत- ₹284 करोड़" with items starting "कोल्ड स्टोरेज" (cold storage), general warehouse, staff canteen, fire station, container workshop …; "फेज - 2 लागत- ₹290 करोड़" with items including mandi area, "अन्य कोल्ड स्टोरेज" (other cold storage), railway workshop, grain store (silo), export-import yard, agricultural warehouse; "फेज - 3 लागत- ₹183 करोड़".
   - Box "कहां कौन बना रहा मल्टी मॉडल लॉजिस्टिक पार्क" (who is building which park): Indore: GR Infra Limited (Gurugram); Nagpur: Delta Corp (Goa); Chennai: Reliance Infrastructure Limited (Mumbai); Bengaluru: Path India Limited (Indore). **Small print read by eye; verify before use.**

### Cold-chain content

- Method: I read the full visible text of each NHLML page opened, looking for cold chain, cold storage, refrigerated, reefer, perishable, temperature, fruit, vegetable, dairy, pharma. No separate search tool was used (the site's search box was not tried). On the tenders page I read only the first ten entries.
- Found on the MMLP page: "specialized cold chain facilities" and "cold storage" in the general description, and "Cold Storage" as a label in the key-components picture (quoted above). Programme-level only.
- Found in the press album: the Indore newspaper cutting names a cold storage and mandi zone and lists cold storage in Phase 1 and Phase 2 (newspaper source, see caveat above). This is the **only park-specific cold storage mention** I saw, and it is not an official NHLML table.
- Warehousing, port roads, brochure, annual-reports list, tenders first page: no cold-chain words.
- No cold storage capacity (tonnes, pallets, square metres) for any park anywhere on the pages opened.

### Did not open

| URL | Error | Tries |
|---|---|---|
| https://nhlml.org/public/frontend_assets/img/map.png (status map picture) | Incomplete: 2,390,786 of 3,223,436 bytes arrived before the 240-second download limit; in the browser the picture stayed "not complete" for several minutes. Top part readable, bottom part missing | 2 (browser view, plain download) |
| https://nhlml.org/annual-reports | "Timeout 15000ms exceeded", then every read command "timed out after 30s" for about 10 minutes | 2 failed (15:01, 15:16); 3rd try at 15:26 worked |
| https://nhlml.org/brouchure | Same time-outs | 1 failed (15:17); 2nd try at 15:28 worked |
| https://nhlml.org/press-release | Same time-outs (tab stuck from 15:19 to 15:23) | 1 failed; 2nd try at 15:29 worked |

The site alternates between answering in 3 seconds and not answering for minutes. Plan for retries and long time-outs.

### Not checked

- **Annual Report 2024-25** (18.4 MB) and the seven older annual reports: not downloaded. At the speed seen (about 10 KB per second on the two pictures) an 18 MB file would not finish inside the download tool's 4-minute limit. These reports are the most likely place for park area, cost and dates; someone on a faster or Indian connection should fetch them.
- The lower half of the status map picture (see above).
- Tender detail pages and tender documents (the MMLP Chennai and Varanasi bid papers would hold site area and facility lists). Tender search not used: captcha.
- Pages not opened: Wayside Amenities, Ropeways, Inter Modal Station, Digital Highway, NHLML in News, Newsletter, Photo and Video Gallery, Archives, About pages, policies, External Links.
- The remaining 21 of the "35 locations" approved: not named on the page I read.

### Leads on other domains (not opened)

- https://etenders.gov.in/eprocure/app (menu item "E-Tender Portal")
- MoRTH lists a "Model Concessionaire Agreement for Multi-modal Logistics Parks (MMLPs) being developed under the Bharatmala Pariyojana" (2021-10-07) at https://morth.gov.in/backend/documents/uploaded/MCA_for_MMLP%20(2).pdf (seen in the MoRTH title scan above; URL built from the list's file path, not opened).

---

## Summary for the coordinator

| Source | Opened? | Most useful verified content |
|---|---|---|
| IHMCL | Yes | Monthly FASTag counts and amounts **per toll plaza** (1,279 plazas in Nov 2026), six vehicle classes, Jan 2022 to Nov 2026; Excel from Apr 2026, PDF before. Plaza lists with state/district/highway, and one 2023 list with latitude/longitude. |
| MoRTH | Yes (slow JavaScript app with an open JSON list behind it) | 264 documents in 18 groups. Road Transport Year Book and Basic Road Statistics: national and state tables of registered vehicles by class and road length. Road freight tonne-km is a national model estimate only. Latest yearbook covers 2021-22. |
| PMGSY GeoSadak | **No** (HTTP 401 on every path, three tries) | Nothing seen. |
| NHLML | In part (very slow) | 14 parks with state and a status sentence; no area, cost or capacity table. Cold storage only as a generic park component, plus one newspaper cutting about Indore. |

Counts: 36 pages or list addresses opened with content (IHMCL 14, MoRTH 13, PMGSY 0, NHLML 9); 24 files downloaded and parsed or viewed (IHMCL 17 including 3 ZIPs of 12 PDFs each; MoRTH 5; NHLML 2 pictures, one of them incomplete). Total download size about 80 MB. Addresses that failed: 15 for PMGSY (all), 1 picture on NHLML, plus temporary time-outs on MoRTH and NHLML that worked on retry. The web search tool was used twice, only to look for the correct PMGSY address.

